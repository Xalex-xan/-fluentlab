const RELEASE = '3.2.3';
const CACHE_PREFIX = 'xanny-english-static-';
const CACHE = CACHE_PREFIX + RELEASE;
const PREVIOUS_CACHES = new Set(['fluentlab-static-3.1.0', 'fluentlab-static-v3-20261117']);
const versioned = name => './' + name + (name.endsWith('.mp3')?'':'?v=' + RELEASE);
const SHELL = './index.html';
const assets = [
  'styles.css', 'studio.css', 'data.js', 'question-bank.js', 'mission-transfer.js',
  'missions-data.js', 'adaptive.js', 'study-profile.js', 'dialog-lab.js', 'xanny-characters.js', 'cloud-config.js', 'cloud.js', 'app.js',
  'xanny-clarify-1.mp3', 'xanny-clarify-2.mp3', 'xanny-delivery-1.mp3', 'xanny-delivery-2.mp3', 'xanny-interview-1.mp3', 'xanny-interview-2.mp3',
  'favicon.svg', 'xanny.svg', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'
];
const scope = self.registration.scope;
const assetUrls = new Set(assets.map(name => new URL(versioned(name), scope).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll([
    new Request(new URL(SHELL, scope), {cache: 'reload'}),
    ...assetUrls
  ])));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => PREVIOUS_CACHES.has(key) || (key.startsWith(CACHE_PREFIX) && key !== CACHE)).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

async function cachedAudioRange(request) {
  const cached = await (await caches.open(CACHE)).match(request.url);
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('range')||'');
  if (!cached || !range) return fetch(request);
  const body = await cached.arrayBuffer(), length = body.byteLength;
  const start = Number(range[1]), end = range[2] ? Math.min(Number(range[2]),length-1) : length-1;
  if (start >= length || end < start) return new Response(null,{status:416,headers:{'Content-Range':`bytes */${length}`}});
  return new Response(body.slice(start,end+1),{status:206,headers:{
    'Content-Type':'audio/mpeg','Content-Length':String(end-start+1),
    'Content-Range':`bytes ${start}-${end}/${length}`,'Accept-Ranges':'bytes'
  }});
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(CACHE);
      return await cache.match(new URL(SHELL, scope)) || Response.error();
    }));
  } else if (assetUrls.has(request.url) && request.url.endsWith('.mp3') && request.headers.has('range')) {
    event.respondWith(cachedAudioRange(request));
  } else if (assetUrls.has(request.url) && !request.headers.has('range')) {
    event.respondWith(caches.open(CACHE).then(async cache => await cache.match(request) || fetch(request)));
  }
});
