const assert = require('node:assert/strict');
const {createServer} = require('node:http');
const {readFile} = require('node:fs/promises');
const {join, extname} = require('node:path');
const {chromium, devices} = require('playwright');

const root = join(__dirname, '..');
const mime = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.mp3':'audio/mpeg', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png'};
const sections = ['home','missions','conversations','path','listen','speak','cards','errors','progress','account','grammar','write','resources','settings','diagnostic'];

function serve() {
  return createServer(async (request, response) => {
    const prefix = '/-fluentlab/';
    const url = new URL(request.url, 'http://localhost');
    if (!url.pathname.startsWith(prefix)) return response.writeHead(404).end();
    const name = url.pathname.slice(prefix.length) || 'index.html';
    if (!/^[a-z0-9.-]+$/.test(name) || !mime[extname(name)]) return response.writeHead(404).end();
    try {
      const content = await readFile(join(root, name));
      response.writeHead(200, {'content-type': mime[extname(name)]}).end(content);
    } catch {
      response.writeHead(404).end();
    }
  });
}

function monitor(page) {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.status() >= 400 && response.url().includes('/-fluentlab/')) {
      errors.push(response.status() + ' ' + response.url());
    }
  });
  return errors;
}

async function hasContent(locator, text) {
  await locator.getByText(text, {exact: false}).first().waitFor({state: 'visible'});
}

async function verifyNav(page, mobile) {
  for (const id of sections) {
    let target;
    if (mobile) {
      const menu = page.locator('.mobile-more');
      await menu.locator('summary').click();
      target = menu.locator('.mobile-menu-panel [data-id="' + id + '"]');
    } else {
      target = page.locator('.sidebar [data-id="' + id + '"]');
    }
    await target.click();
    await page.locator('.page h1').waitFor();
    assert.doesNotMatch(await page.locator('.page').innerText(), /FluentLab/i, id);
    assert.equal(new URL(page.url()).hash, '#' + id);
    const dimensions = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    assert.ok(dimensions[0] <= dimensions[1], id + ' desborda: ' + dimensions);
  }
}

async function progress(page) {
  return page.evaluate(() => JSON.parse(localStorage.getItem('fluentlab_v1')));
}

async function answerMission(page, expectedVariant) {
  await page.locator('.case-grid [data-id="a2-delivery"]').click();
  const chosen = (await progress(page)).missionVariants['a2-delivery'];
  assert.equal(chosen, expectedVariant);
  const data = await page.evaluate(variant => MISSIONS[0].variants[variant], chosen);
  for (const [index, q] of data.questions.entries()) {
    const questions = page.locator('.case-layout');
    const select = async option => {
      await questions.locator('[data-index="' + option + '"]').click();
      await questions.getByRole('button', {name: 'Comprobar respuesta'}).click();
    };
    if (index === 2) await hasContent(questions, 'NUEVO CONTEXTO');
    if (index === 1) {
      await select((q.answer + 1) % q.choices.length);
      await hasContent(questions, 'Prueba una vez más');
      await hasContent(questions, q.hint);
    }
    await select(q.answer);
    await hasContent(questions, q.translation);
    assert.equal(await questions.locator('.option-explanations li').count(), q.choices.length);
    await questions.locator('[data-a="missionNext"]').click();
  }
}

async function run() {
  const server = serve();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = 'http://127.0.0.1:' + server.address().port + '/-fluentlab/';
  let browser;
  try {
    browser = await chromium.launch(process.env.XANNY_CHROMIUM ? {executablePath: process.env.XANNY_CHROMIUM} : {channel: 'chrome'});
    const desktop = await browser.newContext({viewport: {width: 1366, height: 768}});
    const page = await desktop.newPage();
    const desktopErrors = monitor(page);
    await page.addInitScript(() => {
      if (localStorage.getItem('fluentlab_v1')) return;
      localStorage.setItem('fluentlab_v1', JSON.stringify({
        version: 1, xp: 37, level: 'A2', completed: {'a1-1': '2026-01-01'},
        missionHistory: {'a2-delivery': {plays: 1, totalQuestions: 2, totalFirst: 2, lastVariant: 1}}
      }));
    });
    const external = [];
    page.on('request', request => {
      if (/supabase|cloudflareinsights|cdn\.jsdelivr\.net/.test(request.url())) external.push(request.url());
    });
    await page.goto(url);
    await page.getByRole('heading', {name: 'Aprende con Xanny', exact: true}).waitFor();
    await page.locator('.xanny-hero .mascot-portrait').waitFor({state:'visible'});
    assert.equal(await page.locator('.mascot-portrait').count(),1);
    await page.locator('.brand img').evaluate(image => image.decode());
    const icons = await page.evaluate(async () => {
      const manifestUrl = document.querySelector('link[rel="manifest"]').href;
      const manifest = await (await fetch(manifestUrl)).json();
      return Promise.all(manifest.icons.map(async icon => {
        const image = new Image();
        image.src = new URL(icon.src, manifestUrl).href;
        await image.decode();
        return [image.naturalWidth, image.naturalHeight];
      }));
    });
    assert.deepEqual(icons, [[192, 192], [512, 512]]);
    await page.locator('.sidebar .nav [data-id="account"]').click();
    await page.getByText('La sincronización en la nube está desactivada.').waitFor();
    assert.ok(await page.getByRole('button', {name: 'Crear cuenta'}).isDisabled());
    assert.match(await page.title(), /Aprende con Xanny/);
    await verifyNav(page, false);
    await page.locator('.sidebar [data-id="missions"]').click();
    await answerMission(page, 0);
    await page.locator('[data-a="missionFinish"]').click();
    await hasContent(page.locator('.mission-summary'), 'Misión finalizada');
    assert.equal((await progress(page)).missionResults['a2-delivery'].free.assisted, 1);

    await page.locator('.sidebar [data-id="missions"]').click();
    await page.locator('#learningMode').selectOption('course');
    await answerMission(page, 1);
    await page.locator('#missionWrite').fill(' ');
    await page.locator('[data-a="missionFinish"]').click();
    await page.getByText('Escribe al menos tres palabras', {exact: false}).waitFor();
    await page.locator('#missionWrite').fill('Could you check the receipt number?');
    await page.locator('[data-a="missionModel"]').click();
    await hasContent(page.locator('.transfer-panel'), 'Criterios de autoevaluación');
    await page.locator('[data-a="missionFinish"]').click();
    await hasContent(page.locator('.mission-summary'), 'sin calificación lingüística');
    await page.locator('.sidebar .nav [data-id="progress"]').click();
    await hasContent(page.locator('.page'), 'Evolución reciente');
    await hasContent(page.locator('.progress-ranking'), 'Resolver problemas');
    await page.reload();
    const p = await progress(page);
    assert.equal(p.missionTimeline.length, 2);
    assert.equal(p.missionTimeline[1].mode, 'course');
    assert.equal(p.completed['a1-1'], '2026-01-01');
    assert.equal(p.missionResults['a2-delivery'].course.written, 1);
    assert.equal(p.missionDrafts['a2-delivery'], 'Could you check the receipt number?');

    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    assert.ok(await page.evaluate(async () => (await caches.keys()).includes('xanny-english-static-3.2.3')));
    await desktop.setOffline(true);
    await page.reload();
    await page.locator('.page h1').waitFor();
    assert.match(await page.title(), /Aprende con Xanny/);
    assert.deepEqual(desktopErrors, []);
    assert.deepEqual(external, []);
    console.log('Escritorio: 14 rutas, reintento, transferencia, curso, progreso legado y recarga sin conexión.');

    const mobile = await browser.newContext({...devices['Pixel 7'], viewport: {width: 360, height: 720}, reducedMotion: 'reduce'});
    const phone = await mobile.newPage();
    const mobileErrors = monitor(phone);
    await phone.goto(url);
    const mascot = phone.locator('.xanny-hero .mascot-portrait');
    await mascot.waitFor({state: 'visible'});
    assert.equal(await mascot.evaluate(image => getComputedStyle(image).animationName), 'none');
    assert.equal(await phone.locator('.xs-paw').evaluate(el=>getComputedStyle(el).animationName),'none');
    await verifyNav(phone, true);
    assert.equal(await phone.locator('.mobile-more[open]').count(), 0);
    await phone.locator('.mobile-more summary').click();
    const menu = phone.locator('.mobile-menu-panel');
    assert.equal(await menu.isVisible(), true);
    const bounds = await menu.boundingBox();
    assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= 360 && bounds.y >= 0);
    await phone.keyboard.press('Escape');
    assert.equal(await menu.isVisible(), false);
    await phone.locator('.mobile-nav > [data-id=home]').click();
    await phone.getByRole('button', {name: 'Jugar mi primera misión'}).click();
    await hasContent(phone.locator('.mission-progress'), 'DECISIÓN 1 DE 3');
    await phone.getByRole('button', {name: 'Dame una pista'}).click();
    await hasContent(phone.locator('#xannyHint'), 'Pista de Xanny');
    await phone.reload();
    await hasContent(phone.locator('#xannyHint'), 'Pista de Xanny');
    const options = (await progress(phone)).missionCheckpoints['a2-delivery'];
    const questionData = await phone.evaluate(v => MISSIONS[0].variants[v].questions, options.variant);
    await phone.locator('[data-a="missionChoice"][data-index="'+questionData[0].answer+'"]').click();
    await phone.reload();
    assert.equal(await phone.locator('[data-a="missionChoice"][aria-pressed="true"]').getAttribute('data-index'), String(questionData[0].answer));
    await phone.getByRole('button', {name:'Comprobar respuesta'}).click();
    await hasContent(phone.locator('.mission-feedback'), 'Acertaste con la pista');
    await phone.getByRole('button', {name:/Siguiente decisión/}).click();
    await phone.close();
    const reopened = await mobile.newPage();
    await reopened.goto(url);
    await reopened.getByRole('button', {name:'Continuar mi misión'}).click();
    await hasContent(reopened.locator('.mission-progress'), 'DECISIÓN 2 DE 3');
    for (let i=1;i<questionData.length;i++) {
      await reopened.locator('[data-a="missionChoice"][data-index="'+questionData[i].answer+'"]').click();
      await reopened.getByRole('button', {name:'Comprobar respuesta'}).click();
      await reopened.getByRole('button', {name:i===2?/Ir a la práctica escrita/:/Siguiente decisión/}).click();
    }
    await reopened.locator('#missionWrite').fill('Could you please check my order?');
    await reopened.reload();
    assert.equal(await reopened.locator('#missionWrite').inputValue(),'Could you please check my order?');
    await reopened.locator('[data-a="missionFinish"]').click();
    await hasContent(reopened.locator('.mission-summary'), 'Una frase que ya puedes usar');
    const resumedProgress = await progress(reopened);
    assert.equal(resumedProgress.xp,24);
    assert.equal(resumedProgress.missionCheckpoints['a2-delivery'],undefined);
    assert.equal(resumedProgress.missionResults['a2-delivery'].free.assisted,1);
    await reopened.reload();
    assert.equal((await progress(reopened)).xp,24);
    await reopened.locator('.mobile-nav > [data-id=home]').click();
    await reopened.getByRole('button',{name:'Prueba una conversación de inglés en 3 minutos',exact:true}).click();
    await reopened.getByRole('button',{name:/Empezar\s*: Mi pedido no llegó/}).click();
    await reopened.getByRole('button',{name:'Escuchar',exact:true}).click();
    await hasContent(reopened.locator('.dialog-sheet'),'Reproduciendo el audio sintético incluido.');
    await reopened.getByText('Mostrar transcripción').click();
    await hasContent(reopened.locator('.dialog-sheet'),'Thanks for calling customer support');
    assert.equal(await reopened.locator('.dialog-cast-intro .actor-portrait').count(),1);
    await reopened.getByRole('button',{name:'Empezar diálogo'}).click();
    await reopened.getByRole('button',{name:/It says delivered, but I still don/}).click();
    await hasContent(reopened.locator('.dialog-chat-history'),'Would you like me to check with the driver?');
    await reopened.locator('.mobile-nav > [data-id=home]').click();
    await reopened.reload();
    await reopened.getByRole('button',{name:'Continuar conversación',exact:true}).click();
    await hasContent(reopened.locator('.dialog-chat-history'),'Would you like me to check with the driver?');
    await reopened.getByRole('button',{name:/Yes, please. My order number/}).click();
    await reopened.locator('#dialogDraft').fill('Can you check my parcel, please?');
    await reopened.getByText('Comparar con dos respuestas posibles').click();
    await hasContent(reopened.locator('.dialog-sheet'),'Can you check my order, please?');
    await reopened.getByRole('button',{name:'Terminar conversación'}).click();
    await hasContent(reopened.locator('.dialog-sheet'),'Una frase que ya puedes usar');
    const withDialogue=await progress(reopened);
    assert.equal(withDialogue.xp,36);
    assert.equal(withDialogue.dialogLab.records.delivery.plays,1);
    assert.equal(withDialogue.dialogLab.sessions.delivery,undefined);
    await reopened.getByRole('button',{name:'Ver todas las conversaciones'}).click();
    await reopened.getByRole('button',{name:'Repasar en 3 minutos'}).click();
    await reopened.getByRole('button',{name:'Probar un repaso ahora'}).click();
    await reopened.getByRole('button',{name:'Ver dos ejemplos'}).click();
    await hasContent(reopened.locator('.dialog-sheet'),'No cambia tu calendario.');
    const w=await reopened.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);
    assert.ok(w[0]<=w[1],'Repaso desborda en móvil: '+w);
    assert.deepEqual(mobileErrors, []);
    console.log('Móvil de 360 px: guardado de pistas, selección y borrador; volver tras cerrar; recompensa sin duplicar.');
    console.log('Móvil de 360 px: 14 rutas, menú completo, cierre con Escape y sin desbordamiento horizontal.');
  } finally {
    await browser?.close();
    server.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
