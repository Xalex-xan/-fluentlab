/* Conversaciones originales. El motor y todo su estado viven en el navegador. */
const XannyDialogs = (() => {
  const choice = (text, reaction, next, useful = false) => ({text,reaction,next,useful});
  const turn = (speaker, goal, tip, choices) => ({speaker,goal,tip,choices});
  const variant = (place, clip, context, turns) => ({place,clip,context,turns});
  const mission = (id, level, title, skill, examples, checklist, variants, review) => ({id,level,title,skill,examples,checklist,variants,review});
  const items = [
    mission('clarify','A1','¿Puedes repetirlo?','Pedir que te repitan algo',
      ['Could you say that again, please?','Sorry, could you repeat that?'],
      ['Pide que repitan el dato.','Confirma lo que entendiste.'],[
      variant('Primera clase de inglés', 'Hi! Our class starts at half past four today. We usually meet in room twelve, but that room is closed. Please come to room twenty instead. If you can’t find it, wait near the main entrance.',
        'Están dando la hora de una clase. Hay ruido y no entendiste cuándo empieza.',{
        start:turn('Our class starts at half past four.','Pide que repitan la hora.','Puedes empezar con “Sorry, could you…?”',[
          choice('Sorry, could you say the time again, please?','Of course. Four thirty, not four thirteen.','confirm',true),
          choice('What room is it in?','Room twenty. Did you catch the time?','recover'),
          choice('Okay, see you at five.','Not five. Let’s check the time together.','recover')]),
        recover:turn('The room is twenty. What else do you need to know?','Vuelve a preguntar por la hora.','“What time…” pregunta por la hora, no por el salón.',[
          choice('What time does the class start again?','It starts at four thirty.','confirm',true),
          choice('Could you tell me the room number again?','Yes, room twenty. The class starts at four thirty.','confirm')]),
        confirm:turn('That’s four thirty.','Confirma lo que entendiste en voz alta o por escrito.','Puedes repetir el dato y terminar con “right?”.',[
          choice('So, four thirty, right?','Exactly. See you then!','done',true),
          choice('So, thirteen minutes past four, right?','Not quite. Four thirty means half past four.','done'),
          choice('Yes, at five.','Remember, it’s at four thirty, not five.','done')])}),
      variant('Encuentro en una cafetería', 'Let’s meet at the café next to the library. There’s another café by the station, but that one closes early. I’ll be at the library café at six. See you near the front door.',
        'Alguien te dice dónde se van a encontrar. Hay dos cafés y no distinguiste cuál.',{
        start:turn('Meet me at the café next to the library.','Pide que repitan el lugar.','Es más claro pedir el dato que te faltó.',[
          choice('Sorry, which café did you say?','The café next to the library.','confirm',true),
          choice('See you at the station!','Not the station. I meant the other place.','recover'),
          choice('What time should I come?','At six. But let’s check the place first.','recover')]),
        recover:turn('We’ve got the time. What about the place?','Pregunta cuál café es.','“Which café?” distingue dos opciones.',[
          choice('Could you repeat which café, please?','The one next to the library.','confirm',true),
          choice('Is the station open at six?','It’s not the station; it’s next to the library.','confirm')]),
        confirm:turn('Not the café by the station. The one next to the library.','Confirma el lugar correcto.','Contrasta station con library.',[
          choice('The café by the library, right?','Yes, that’s the one.','done',true),
          choice('The café by the station, right?','No, the café by the library.','done'),
          choice('So we’re meeting inside the library?','Outside the café, not inside the library.','done')])})
      ],{context:'En la terminal anuncian la puerta del bus y no logras entender el número.',answer:'Sorry, could you repeat the gate number, please?',other:'Do you mean gate fifteen?',need:'Pide que repitan el número o confirma el número que escuchaste.'}),
    mission('delivery','A2','Mi pedido no llegó','Explicar un problema y pedir una solución',
      ['Could you check what happened to my order?','Can you check my order, please?'],
      ['Describe lo que pasó, sin culpar.','Pide una solución o un siguiente paso concreto.'],[
      variant('Entrega marcada por error','Thanks for calling customer support. I see your parcel was marked as delivered this morning. Sometimes our drivers leave parcels with the building manager. If it’s not there, I can open a delivery investigation today.',
        'El pedido figura como entregado, pero no sabes dónde está.',{
        start:turn('How can I help you with your delivery?','Explica el problema y pide una acción concreta.','Combina “marked as delivered” con una petición.',[
          choice('It says delivered, but I didn’t get it. Could you check?','It might be with your building manager. Could you check there first?','manager',true),
          choice('It says delivered, but I still don’t have it.','I’m sorry about that. Would you like me to check with the driver?','driver',true),
          choice('When will my order ship?','The tracking says it already shipped and was delivered. Is the parcel missing?','driver')]),
        manager:turn('If the manager doesn’t have it, I can open an investigation.','Ya preguntaste y el paquete no está. Pide que lo investiguen.','Di lo que verificaste y solicita el siguiente paso.',[
          choice('I checked and it’s not there. Could you open an investigation?','Yes, I’ll open a case and message you with the next step.','done',true),
          choice('I’ll wait for another week.','You can wait, but I won’t open a case without your request.','done'),
          choice('I think it’s with the manager.','Please check before we open a case.','done')]),
        driver:turn('I can check with the driver if you give me your order number.','Confirma que quieres que revisen el pedido.','Puedes usar un número inventado solo para practicar.',[
          choice('Yes, please. My order number is 1842.','Thanks. I’ll ask the driver where they left the parcel.','done',true),
          choice('There’s no need to check with the driver.','All right. I won’t open a case yet.','done'),
          choice('The building manager is on holiday.','I still need the order number to check with the driver.','done')])}),
      variant('El repartidor no encontró el edificio','I found your parcel in our system. The driver couldn’t find your building, so the parcel went back to the warehouse. We can deliver it again on Thursday or leave it at a pickup point today.',
        'El pedido volvió al almacén. Lo necesitas antes del jueves.',{
        start:turn('We can deliver on Thursday or send it to a pickup point today.','Pregunta por una opción que te sirva antes del jueves.', 'Puedes preguntar por una fecha anterior o por el punto de recogida.',[
          choice('Is there an earlier delivery slot?','Wednesday morning is available. Would that work?','slot',true),
          choice('Where is the pickup point?','It’s on Oak Street, and it closes at six.','pickup',true),
          choice('Could you deliver it next Friday?','We can, but that’s later than Thursday. Is that what you need?','slot')]),
        slot:turn('We can try Wednesday between nine and eleven.','Confirma el horario o pide una franja concreta.','Puedes mencionar el día y la hora para evitar confusiones.',[
          choice('Yes, Wednesday from nine to eleven works. Thank you.','Great. I’ve confirmed Wednesday morning.','done',true),
          choice('Thursday is better.','That’s fine, but remember it’s not earlier than Thursday.','done'),
          choice('Just deliver it whenever.','Okay, but I can’t guarantee a specific time.','done')]),
        pickup:turn('The pickup point is on Oak Street. It closes at six.','Confirma que irás hoy y averigua qué debes llevar.','Pregunta por lo que necesitan para entregarte el paquete.',[
          choice('I can go today. Do I need to bring my ID?','Yes, please bring your ID and order number.','done',true),
          choice('I’ll pick it up at seven tonight.','We close at six, so please come earlier.','done'),
          choice('Could you ship it again on Thursday?','Yes, but pickup today is the faster option.','done')])})
      ],{context:'Pagaste una reserva en un hotel, pero aparece como pendiente en recepción.',answer:'I already paid for the booking. Could you check the payment, please?',other:'Can you check my payment? I have the receipt here.',need:'Explica que ya pagaste y pide que verifiquen el registro.'}),
    mission('interview','B1','Una entrevista con evidencia','Respaldar una respuesta con un ejemplo',
      ['For example, I helped a customer by checking their order and following up.', 'One example is when I trained a new colleague during a busy shift.'],
      ['Da un ejemplo específico.','Di qué hiciste tú y qué cambió.'],[
      variant('Entrevista de atención al cliente','Thanks for coming in today. This role involves helping customers when an order is delayed or something goes wrong. I’d like to hear about one time you helped someone and what happened after you took action.',
        'Te entrevistan para atención al cliente. Quieren un ejemplo concreto, no una lista de adjetivos.',{
        start:turn('Tell me about a time you helped a customer.','Escoge un ejemplo que puedas defender con resultados.','Empieza con un caso, no con “I always…”.',[
          choice('A customer’s order was late, so I checked the status and called them back.','Good. What changed after that call?','result',true),
          choice('I’m patient and I work very hard.','Those are useful qualities. Can you give me a specific example?','recover'),
          choice('I trained a new colleague to help customers find missing orders.','Interesting. What improved after the training?','result',true)]),
        recover:turn('Think of one particular time you helped someone at work.','Cuenta lo que hiciste, aunque no tengas una cifra.', 'Un ejemplo breve es mejor que una cifra inventada.',[
          choice('During a busy shift, I helped a new colleague handle a customer complaint.','What happened next?','result',true),
          choice('I always do my best.','Can you describe a result you can point to?','result')]),
        result:turn('What happened after you took action?','Da un resultado concreto que puedas sostener.', 'El resultado puede ser una reacción o un cambio observable; no necesita ser numérico.',[
          choice('We found the order, and the customer knew when to expect it.','That gives me a clear result. Thank you.','done',true),
          choice('Everything was amazing after that.','Next time, name one thing that changed.','done'),
          choice('I probably doubled our sales that day.','Only use a number when you can back it up.','done')])}),
      variant('Entrevista de soporte técnico','On this team, you’ll work with people who aren’t always comfortable with technology. Think of a time you explained something difficult to someone. Walk me through what you did and how you knew your explanation worked.',
        'La empresa quiere saber cómo explicas un problema técnico sin jerga.',{
        start:turn('Tell me about a time you explained something technical.','Describe tu acción, no solo el problema.','Un paso concreto permite que te hagan una pregunta útil.',[
          choice('A colleague couldn’t sign in, so I walked them through a password reset.','Nice. How did you check that they understood?','check',true),
          choice('I explained file sharing with screenshots and one example.','What changed after they saw the example?','check',true),
          choice('I’m very good with computers.','Can you turn that into something you actually did?','recover')]),
        recover:turn('Give me one example from work, study, or a project.','Habla de una acción y de la persona a la que ayudaste.','Puedes empezar con “I showed a teammate how to…”.',[
          choice('I showed a teammate how to share a file without making it public.','How did you confirm they could repeat the process?','check',true),
          choice('I know a lot of apps.','Tell me how you would check whether the person understood.','check')]),
        check:turn('How did you know your explanation worked?','Da una señal observable de que la persona pudo hacerlo.','“They did it themselves” aporta una señal más clara que “they said okay”.',[
          choice('I asked them to try the last step on their own, and it worked.','That shows you checked understanding. Thanks.','done',true),
          choice('I didn’t check because it was easy.','Next time, ask them to try it before you finish.','done'),
          choice('I talked faster so we could finish.','Speed doesn’t show understanding. Check what they can do.','done')])})
      ],{context:'En una entrevista de otro trabajo, te piden una vez que aprendiste algo bajo presión.',answer:'When our system changed during a busy shift, I practised the new process and showed my team the shortcuts I’d checked.',other:'I learned the new checkout steps before the rush and used them without asking a colleague to take over.',need:'Cuenta una acción concreta y un resultado que puedas respaldar.'})
  ];
  const get=id=>items.find(m=>m.id===id);
  const fresh=()=>({version:1,sessions:{},records:{},voice:'en-US'});
  const languages={'en-US':'Estados Unidos','en-GB':'Reino Unido','en-IN':'India'};
  const reasons={valid:'Mi respuesta también sirve',explanation:'No entendí la explicación',problem:'Algo no funciona'};
  const own=(obj,key)=>Object.prototype.hasOwnProperty.call(obj,key);
  function normalize(raw) {
    const v=fresh();
    if(raw?.version!==1)return v;
    if(own(languages,raw.voice))v.voice=raw.voice;
    for(const m of items){
      const x=raw.sessions?.[m.id];
      const a=Number.isInteger(x?.variant)&&m.variants[x.variant];
      if(a && (['intro','speak-back'].includes(x.step)||own(a.turns,x.step))){
        const lastNode=own(a.turns,x.last?.node)?a.turns[x.last.node]:null;
        const last=lastNode&&lastNode.choices[x.last?.choice]?.next;
        v.sessions[m.id]={variant:x.variant,step:x.step,updated:Number.isFinite(x.updated)?x.updated:0,
          draft:typeof x.draft==='string'?x.draft.slice(0,700):'',last:last===x.step?{node:x.last.node,choice:x.last.choice}:null,
          turns:Number.isInteger(x.turns)?Math.min(3,Math.max(0,x.turns)):0};
        if(x.step==='speak-back'&&last==='done')v.sessions[m.id].last={node:x.last.node,choice:x.last.choice};
      }
      const r=raw.records?.[m.id];
      if(r && /^\d{4}-\d{2}-\d{2}$/.test(r.due) && Number.isInteger(r.plays) && r.plays>0){
        v.records[m.id]={plays:Math.min(r.plays,10000),variant:r.variant===1?1:0,due:r.due,
          review:Number.isInteger(r.review)?Math.min(3,Math.max(0,r.review)):0};
      }
    }
    return v;
  }
  function begin(state,id,now) {
    const m=get(id);
    if(!m)return null;
    return state.sessions[id] ||= {variant:state.records[id]?1-state.records[id].variant:0,step:'intro',updated:now,draft:'',last:null,turns:0};
  }
  function choose(state,id,index,now){
    const s=state.sessions[id], opts=get(id)?.variants[s?.variant]?.turns[s.step]?.choices;
    if(!opts||!Number.isInteger(index)||!opts[index])return false;
    const c=opts[index];
    s.last={node:s.step,choice:index};s.step=c.next==='done'?'speak-back':c.next;
    s.turns++;s.updated=now;
    return true;
  }
  function complete(state,id,due){
    const s=state.sessions[id];
    if(s?.step!=='speak-back')return false;
    const old=state.records[id];
    state.records[id]={variant:s.variant,plays:(old?.plays||0)+1,due:old?.due||due,review:old?.review||0};
    delete state.sessions[id];
    return true;
  }
  function nextReview(state,today){
    return items.filter(x=>state.records[x.id]?.due<=today)
      .sort((a,b)=>state.records[a.id].due.localeCompare(state.records[b.id].due))[0]||null;
  }
  function review(state,id,ready,now,nextDate){
    const r=state.records[id];
    if(!r||r.due>now)return false;
    r.review=ready?Math.min(3,r.review+1):0;
    r.due=nextDate([1,3,7,28][r.review]);
    return true;
  }
  function report(id,variantIndex,step,reason){
    const m=get(id);if(!m||!m.variants[variantIndex]||!own(reasons,reason))return '';
    return ['Aprende con Xanny · reporte de práctica','Misión: '+m.title+' ('+m.id+')','Variante: '+(variantIndex+1),
      'Paso: '+(['intro','speak-back'].includes(step)||own(m.variants[variantIndex].turns,step)?step:'general'),'Motivo: '+reasons[reason]].join('\n');
  }
  return {items,get,fresh,languages,reasons,normalize,begin,choose,complete,nextReview,review,report};
})();
