/* Ilustraciones vectoriales originales. El marcado es decorativo salvo la mascota principal. */
const XannyCharacters = (() => {
  const stage = () => `<svg class="mascot-portrait" role="img" aria-labelledby="mascot-stage-title" viewBox="0 0 360 332" width="360" height="332">
    <title id="mascot-stage-title">Xanny, gato negro de ojos dorados y pañuelo violeta, saluda</title>
    <defs>
      <radialGradient id="xs-halo" cx=".48" cy=".43" r=".58"><stop stop-color="#985dff" stop-opacity=".8"/><stop offset="1" stop-color="#21164d" stop-opacity=".32"/></radialGradient>
      <linearGradient id="xs-fur" x1=".17" y1="0" x2=".87" y2="1"><stop stop-color="#3e3458"/><stop offset=".55" stop-color="#211c35"/><stop offset="1" stop-color="#110f21"/></linearGradient>
      <linearGradient id="xs-cloth" x2=".86" y2="1"><stop stop-color="#d9b4ff"/><stop offset=".48" stop-color="#a16eef"/><stop offset="1" stop-color="#6641ba"/></linearGradient>
      <linearGradient id="xs-gold" x2=".2" y2="1"><stop stop-color="#fff2a4"/><stop offset="1" stop-color="#ec9e50"/></linearGradient>
    </defs>
    <circle cx="180" cy="161" r="125" fill="url(#xs-halo)"/>
    <circle cx="180" cy="161" r="126" fill="none" stroke="#b799fa" stroke-opacity=".34" stroke-dasharray="2 7"/>
    <path d="M37 222C71 252 290 246 323 220M47 117C110 58 242 56 314 110" fill="none" stroke="#b58efa" stroke-opacity=".24" stroke-width="2"/>
    <ellipse class="xs-shadow" cx="183" cy="286" rx="87" ry="12" fill="#120b29" opacity=".47"/>
    <g class="xs-glints" fill="#f6da9d">
      <path class="xs-spark" d="M55 93q3 16 16 18-13 2-16 16-3-14-16-16 13-2 16-18Z"/>
      <path class="xs-spark xs-late" d="M294 196q3 13 14 16-11 2-14 14-2-12-13-14 11-3 13-16Z" fill="#ccaeff"/>
      <circle class="xs-spark xs-late" cx="286" cy="91" r="4"/><circle cx="76" cy="207" r="3" fill="#bba0ff"/>
      <circle cx="284" cy="241" r="2.5"/><circle cx="93" cy="52" r="2.5"/>
    </g>
    <g class="xs-cat">
      <path class="xs-tail" d="M222 254c20 20 52 7 55-17 2-14-8-19-11-13-3 5 3 14-13 18-8 2-13-3-15-9" fill="none" stroke="#25203c" stroke-width="20" stroke-linecap="round"/>
      <path d="M141 198c-14 17-24 44-18 62 6 20 37 22 58 22 32 0 59-5 62-22 3-25-9-52-23-64Z" fill="url(#xs-fur)" stroke="#141125" stroke-width="4"/>
      <path d="M156 232c-13 9-19 30-12 41l31 5 23-4c6-12 4-32-7-43" fill="#2d2644"/>
      <path d="M125 273c-3-13 11-23 25-21 14 1 20 11 18 22-12 7-30 7-43-1Zm71 1c-2-12 5-22 19-22 12 0 23 7 24 19-10 8-31 9-43 3Z" fill="#292340" stroke="#161126" stroke-width="2"/>
      <path d="M139 264l-1 7m11-7v8m64-8v8m10-9 2 7" stroke="#5d5076" stroke-width="2" stroke-linecap="round"/>
      <g class="xs-head">
        <path d="M105 139c-8-9-15-42-17-70-1-10 6-14 14-10 17 8 38 24 49 32 20-4 38-4 57 0 15-13 32-25 49-33 8-4 15 0 14 10-1 31-9 60-15 72 5 22-1 45-18 62-25 26-92 29-120 4-18-16-23-44-13-67Z" fill="url(#xs-fur)" stroke="#161127" stroke-width="5" stroke-linejoin="round"/>
        <path d="M102 75c15 7 27 17 36 25-12 5-21 12-27 21-4-14-8-29-9-46Zm156 0c-15 7-29 17-37 25 12 4 20 12 27 21 5-14 9-31 10-46Z" fill="#8964b4"/>
        <path d="M115 136q5-12 19-14m92 0q13 3 18 15" fill="none" stroke="#6b5685" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/>
        <path d="M179 103l3 6 6 3-6 3-3 7-3-7-6-3 6-3Z" fill="#b396df"/>
        <g class="xs-eye xs-eye-left"><ellipse cx="145" cy="157" rx="22" ry="25" fill="url(#xs-gold)"/><ellipse class="xs-pupil" cx="150" cy="157" rx="9" ry="17" fill="#1b1528"/><circle cx="153" cy="149" r="4.6" fill="#fff5d3"/><circle cx="143" cy="166" r="2.1" fill="#fff0b5"/></g>
        <g class="xs-eye xs-eye-right"><ellipse cx="216" cy="157" rx="22" ry="25" fill="url(#xs-gold)"/><ellipse class="xs-pupil" cx="219" cy="157" rx="9" ry="17" fill="#1b1528"/><circle cx="222" cy="149" r="4.6" fill="#fff5d3"/><circle cx="213" cy="166" r="2.1" fill="#fff0b5"/></g>
        <path d="M120 183l8 2m-9 4 10 2m112-8-8 2m9 4-10 2" fill="none" stroke="#d994b9" stroke-opacity=".58" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M172 183q8-7 16 0-1 6-8 8-7-2-8-8Z" fill="#f0a6be"/>
        <path class="xs-smile" d="M161 198q13 8 19-6 5 13 18 8" fill="none" stroke="#ded1eb" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M124 196l-27-6m27 13-30 4m144-12 27-6m-27 14 30 4" stroke="#a998c8" stroke-opacity=".74" stroke-width="2" stroke-linecap="round"/>
      </g>
      <path d="M127 207c26 18 80 22 108 0l-3 19c-10 17-36 23-51 26-23-3-43-13-52-22Z" fill="url(#xs-cloth)" stroke="#40266e" stroke-width="3"/>
      <path class="xs-scarf" d="M221 228c22 0 33 2 45 19-16 6-29 3-47-8l1 15c-11-3-17-9-18-15" fill="url(#xs-cloth)" stroke="#40266e" stroke-width="3" stroke-linejoin="round"/>
      <path d="M141 222c20 9 54 13 77 1" fill="none" stroke="#ffe6ff" opacity=".55" stroke-width="2" stroke-linecap="round"/>
      <path d="M180 229l4 7 8 3-8 4-4 7-4-7-8-4 8-3Z" fill="url(#xs-gold)"/>
      <g class="xs-paw"><path d="M226 251c5-10 12-21 16-34 2-7 7-10 12-7 4-6 10-5 13 0 6 1 8 6 6 11-3 12-10 22-18 30-8 7-17 12-26 14" fill="url(#xs-fur)" stroke="#171228" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M248 223q7-5 12 2m-10-10 1 4m9-5-1 4m8 0-3 4" fill="none" stroke="#b284ba" stroke-width="2" stroke-linecap="round"/></g>
    </g>
  </svg>`;
  const roles = {
    'teacher': {label:'Profe de inglés', glow:'#c1a4ff', field:'#422a78', skin:'#bf7a59', shadow:'#99533e', hair:'#261938', shirt:'#966cf2', pin:'#f7d28b', hairStyle:'cap', gear:'glasses'},
    'friend': {label:'Tu compañero', glow:'#ffd296', field:'#774958', skin:'#e1a278', shadow:'#ba7258', hair:'#38223c', shirt:'#f09a72', pin:'#ffe2af', hairStyle:'wave', gear:''},
    'support': {label:'Soporte al cliente', glow:'#a5f1d4', field:'#205855', skin:'#d99666', shadow:'#b36c4c', hair:'#203246', shirt:'#60c2a5', pin:'#c9ffdc', hairStyle:'wave', gear:'headset'},
    'interview': {label:'Entrevistadora', glow:'#ffbece', field:'#704057', skin:'#9b5e50', shadow:'#70374b', hair:'#261a34', shirt:'#c780c2', pin:'#ffdcaa', hairStyle:'long', gear:''}
  };
  const roleFor = (id, version = 0) => id==='clarify' ? (version===1?'friend':'teacher') : id==='delivery'?'support':id==='interview'?'interview':'teacher';
  const label = key => (roles[key]||roles.teacher).label;
  function portrait(key, mood='calm') {
    const p=roles[key]||roles.teacher;
    const hairBack=p.hairStyle==='long'?'<path d="M26 56V39c0-16 11-27 25-27 19 0 27 14 27 30v30c-10 4-17 1-24-4-11 7-21 9-31 5Z"/>':'';
    const hairFront=p.hairStyle==='wave'?'<path d="M28 48c-5-18 4-30 15-30 7-8 22-8 31 2 6 7 7 18 3 26l-5-15c-8 5-18 7-28 1-3 9-8 11-16 16Z"/>':'<path d="M27 47c-1-23 8-34 25-34 18 0 27 13 25 32-7-3-10-11-12-17-7 8-19 11-31 10l-1 11Z"/>';
    const gear=p.gear==='headset'?'<path d="M27 49c-3-17 7-31 24-31 16 0 27 13 27 29m0 10q-1 11-12 11h-6" fill="none" stroke="#f2f9f7" stroke-width="3.2" stroke-linecap="round"/><rect x="24" y="44" width="7" height="14" rx="3" fill="#f2f9f7"/><rect x="75" y="44" width="7" height="14" rx="3" fill="#f2f9f7"/>':p.gear==='glasses'?'<path d="M33 48h6m25 0h7m-15 0h3" stroke="#251836" stroke-width="2.4" stroke-linecap="round"/><rect x="38" y="44" width="16" height="11" rx="4" fill="none" stroke="#251836" stroke-width="2"/><rect x="58" y="44" width="15" height="11" rx="4" fill="none" stroke="#251836" stroke-width="2"/>':'';
    const mouth=mood==='bright'?'M47 62q7 5 14-1':mood==='thinking'?'M49 63q5-2 10 0':'M48 62q6 4 12 0';
    return `<svg class="actor-portrait" aria-hidden="true" focusable="false" viewBox="0 0 104 104" width="104" height="104">
      <circle cx="52" cy="52" r="48" fill="${p.field}"/><circle cx="52" cy="52" r="46" fill="none" stroke="${p.glow}" stroke-opacity=".62"/><path d="M17 33l3-6 3 6-3 4Zm65 32 2-5 3 5-3 3Z" fill="${p.glow}"/>
      <g class="actor-person"><g fill="${p.hair}">${hairBack}</g><path d="M16 91c4-15 17-16 27-20h21c15 2 24 10 27 21-21 13-57 13-75-1Z" fill="${p.shirt}"/><path d="M43 62v13c5 6 14 6 20-1V62" fill="${p.shadow}"/><path d="M31 44c-7-1-8 12 1 15 5 14 15 17 22 17 11 0 18-7 21-18 9-2 9-15 1-15l-2-14-43 3Z" fill="${p.skin}"/><g fill="${p.hair}">${hairFront}</g>
      <g class="actor-eyes" fill="#24172b"><ellipse cx="45" cy="49" rx="2.5" ry="3.2"/><ellipse cx="64" cy="49" rx="2.5" ry="3.2"/></g><path d="M54 51l-2 6 4 1" fill="none" stroke="${p.shadow}" stroke-width="1.4" stroke-linecap="round"/><path d="${mouth}" fill="none" stroke="#3b2031" stroke-width="2.2" stroke-linecap="round"/>${gear}<path d="M70 83l3 4 4 2-4 3-3 4-3-4-4-3 4-2Z" fill="${p.pin}"/></g>
    </svg>`;
  }
  return {stage,roleFor,label,portrait};
})();
