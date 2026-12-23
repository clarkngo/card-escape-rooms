/*
  The Midnight Glasshouse: a story for the Card Escape engine.
  Art first (plain SVG strings, 160x110 per card), then the story definition.
*/
const { svg, rep, petals } = CardEscape.h;

/* plant glyphs, drawn in a 40x40 box */
const fern=(()=>{let o='<path d="M8 39Q14 18 32 6" stroke="#2f7a4a" stroke-width="2" fill="none"/>';for(let t=.16;t<.95;t+=.1){const x=(1-t)**2*8+2*(1-t)*t*14+t*t*32,y=(1-t)**2*39+2*(1-t)*t*18+t*t*6,dx=12*(1-t)+36*t,dy=-42*(1-t)-24*t,a=Math.atan2(dy,dx)*180/Math.PI,l=(7.5*(1-t*.6)).toFixed(1);for(const s of[55,-55])o+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${l}" ry="1.9" fill="#3f9a5c" transform="rotate(${(a+s).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}return o})();
const G={
begonia:`<path d="M20 39V18" stroke="#2f6b3a" stroke-width="2"/><path d="M20 35C6 37 3 25 12 20c6-3 12 1 10 9z" fill="#4c8f55"/><path d="M21 29c9 1 14-6 9-12-3-3-8-1-9 3z" fill="#3b7a46"/><circle cx="13" cy="10" r="4.5" fill="#f07a8a"/><circle cx="20" cy="6" r="4.5" fill="#f7a1ad"/><circle cx="27" cy="10" r="4.5" fill="#f07a8a"/><circle cx="20" cy="11" r="2.5" fill="#ffd36e"/>`,
lavender:`<path d="M20 39V6" stroke="#5c8a5e" stroke-width="1.6"/><path d="M20 37c-6-2-9-6-10-11M20 34c6-2 9-6 9-11" stroke="#7fa880" stroke-width="2" fill="none"/>`+rep(7,i=>`<ellipse cx="${20+(i%2?1.8:-1.8)}" cy="${5+i*3.4}" rx="${3-i*.1}" ry="2.1" fill="#9b7fd4"/>`),
orchid:`<path d="M20 39c0-8 2-12 0-18" stroke="#2f6b3a" stroke-width="2" fill="none"/><ellipse cx="11" cy="33" rx="9" ry="3.5" fill="#3b7a46" transform="rotate(-20 11 33)"/>`+petals(20,16,5,8,'#e0367a')+`<circle cx="20" cy="17" r="4" fill="#fff0f5"/><circle cx="20" cy="18" r="1.6" fill="#ffd36e"/>`,
oleander:`<path d="M20 39V20" stroke="#3a7a4a" stroke-width="2"/><ellipse cx="13" cy="32" rx="9" ry="2" fill="#3b7a46" transform="rotate(-30 13 32)"/><ellipse cx="27" cy="30" rx="9" ry="2" fill="#3b7a46" transform="rotate(30 27 30)"/>`+rep(5,i=>`<path d="M20 15c1-7 8-10 10-7 1 3-4 7-10 7z" fill="#f6a6c1" stroke="#d9778f" stroke-width=".6" transform="rotate(${i*72} 20 15)"/>`)+`<circle cx="20" cy="15" r="2.4" fill="#ffd36e"/>`,
mint:`<path d="M20 39V8" stroke="#3f8a55" stroke-width="2"/>`+[32,23,14].map(y=>`<ellipse cx="13" cy="${y}" rx="7" ry="3.6" fill="#5fc47f" transform="rotate(-25 13 ${y})"/><ellipse cx="27" cy="${y}" rx="7" ry="3.6" fill="#5fc47f" transform="rotate(25 27 ${y})"/>`).join('')+`<ellipse cx="20" cy="7" rx="3" ry="4" fill="#86dc9f"/>`,
fern,
iris:`<path d="M20 39V18" stroke="#3a7a4a" stroke-width="2"/><path d="M26 39c2-10 0-18-4-24" stroke="#4f8f5c" stroke-width="3" fill="none"/>`+[-62,0,62].map(a=>`<ellipse cx="20" cy="22" rx="4" ry="7" fill="#4f63d9" transform="rotate(${a} 20 15)"/>`).join('')+[-28,28].map(a=>`<ellipse cx="20" cy="8" rx="3.2" ry="7" fill="#8f86f2" transform="rotate(${a} 20 15)"/>`).join('')+`<ellipse cx="20" cy="8" rx="3" ry="6.5" fill="#a49cf7"/><ellipse cx="20" cy="19" rx="1.4" ry="3" fill="#ffd36e"/>`,
sage:`<path d="M20 39V8" stroke="#6f8a72" stroke-width="2"/>`+[[12,32,-30],[28,28,30],[12,22,-30],[28,18,30]].map(([x,y,a])=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="4.5" fill="#a3b8a6" transform="rotate(${a} ${x} ${y})"/>`).join('')+`<circle cx="20" cy="9" r="2.4" fill="#7b5cc9"/><circle cx="17" cy="5" r="2" fill="#7b5cc9"/><circle cx="23" cy="5" r="2" fill="#7b5cc9"/>`
};
const g=(n,x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${G[n]}</g>`;
const moonflower=on=>svg(petals(20,20,8,9,on?'#e0367a':'#14302a1f')+`<circle cx="20" cy="20" r="4" fill="${on?'#ffd36e':'#14302a1f'}"/>`,'0 0 40 40');

/* card art, 160x110 */
const floor=y=>`<rect y="${y}" width="160" height="${110-y}" fill="#071c16"/>`;
const pot=(x,y,w=22)=>`<path d="M${x-w/2} ${y}h${w}l-3 16h-${w-6}z" fill="#c8693f"/><rect x="${x-w/2-2}" y="${y-4}" width="${w+4}" height="5" rx="1.5" fill="#dc8655"/>`;
const A={
bench:s=>floor(88)+`<ellipse cx="80" cy="97" rx="64" ry="5" fill="#000" opacity=".4"/><rect x="16" y="56" width="128" height="9" rx="2" fill="#a06f43"/><rect x="16" y="63" width="128" height="3" fill="#6b4226"/><rect x="24" y="65" width="7" height="31" fill="#6b4226"/><rect x="129" y="65" width="7" height="31" fill="#6b4226"/><rect x="60" y="66" width="40" height="11" rx="1" fill="#7d4f2d"/><circle cx="80" cy="71.5" r="2" fill="#d9b24c"/>`+[36,64,92].map(x=>pot(x,40)+`<path d="M${x} 36c0-8-6-12-11-12M${x} 36c0-6 5-10 10-10" stroke="#78c77a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`).join('')+`<path d="M112 54l12-9" stroke="#5a3b22" stroke-width="3" stroke-linecap="round"/><path d="M122 46l11-8 3 7-9 5z" fill="#b5c3bd"/>`+(s.f.bench?'':`<path d="M96 96c0-9 5-13 12-13s12 4 12 13z" fill="#c8793d" opacity=".8"/><path d="M118 88l8-5" stroke="#c8793d" stroke-width="3"/><rect x="94" y="66" width="10" height="9" fill="#f3efe2" transform="rotate(8 99 70)"/>`),
cab:s=>floor(94)+`<ellipse cx="80" cy="100" rx="46" ry="4" fill="#000" opacity=".4"/><rect x="40" y="8" width="80" height="92" rx="3" fill="#6a4226"/><rect x="40" y="8" width="80" height="5" fill="#8a5a35"/>`+rep(16,i=>{const c=i%4,r=i/4|0,x=45+c*18,y=17+r*20,o=s.f.cab&&(i===5||i===10);return o?'':`<rect x="${x}" y="${y}" width="16" height="17" rx="1" fill="#82552f"/><circle cx="${x+8}" cy="${y+9}" r="1.7" fill="#d9b24c"/>`})+(s.f.cab?`<rect x="59" y="37" width="16" height="17" fill="#2a1a0e"/><rect x="77" y="57" width="16" height="17" fill="#2a1a0e"/><rect x="55" y="42" width="22" height="16" rx="1" fill="#93623a"/><circle cx="66" cy="50" r="1.7" fill="#d9b24c"/><rect x="73" y="62" width="22" height="16" rx="1" fill="#93623a"/><circle cx="84" cy="70" r="1.7" fill="#d9b24c"/>`:`<rect x="42" y="54" width="76" height="4" fill="#3a2a1a"/><rect x="62" y="47" width="36" height="18" rx="3" fill="#d9b24c" stroke="#8a6a1f"/>`+rep(4,i=>`<rect x="${65.5+i*7.5}" y="51" width="6" height="10" rx="1" fill="#2a1d0c"/>`)),
door:s=>floor(96)+(s.f.door?`<path d="M46 98V42a34 34 0 0 1 68 0v56z" fill="#e7c46a"/><path d="M90 98c0-20 6-30 14-38M104 60c-8-6-16-4-20 0M104 60c6-6 12-4 14 2M96 72c-6-2-12 0-14 4" stroke="#3b7a46" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M46 98V42c0-14 8-26 20-31v87z" fill="#1c2f2c" stroke="#3f5a55" stroke-width="2"/><path d="M80 98 54 110H110z" fill="#e7c46a" opacity=".3"/>`:`<path d="M48 98V42a32 32 0 0 1 64 0v56z" fill="#1c2f2c" stroke="#3f5a55" stroke-width="2"/><path d="M80 10v88M48 50h64M48 74h64" stroke="#3f5a55" stroke-width="2"/><path d="M56 50c0-10 24-10 24 0M80 50c0-10 24-10 24 0" stroke="#6a8580" stroke-width="2" fill="none"/><circle cx="68" cy="62" r="5" stroke="#6a8580" stroke-width="2" fill="none"/><circle cx="92" cy="62" r="5" stroke="#6a8580" stroke-width="2" fill="none"/><circle cx="68" cy="86" r="5" stroke="#6a8580" stroke-width="2" fill="none"/><circle cx="92" cy="86" r="5" stroke="#6a8580" stroke-width="2" fill="none"/>`)+`<path d="M46 98V42a34 34 0 0 1 68 0v56" fill="none" stroke="#2f4a45" stroke-width="5"/><rect x="122" y="58" width="12" height="12" fill="#081310" stroke="#d9b24c" stroke-width="1.5"/>`+(s.f.door?`<path d="M128 64l10-16" stroke="#d9b24c" stroke-width="4" stroke-linecap="round"/><circle cx="138" cy="47" r="4.5" fill="#8a2f3f"/>`:''),
gdoor:s=>floor(98)+`<rect x="44" y="8" width="72" height="92" rx="2" fill="#2f4d43"/><rect x="50" y="14" width="60" height="80" fill="${s.done?'#f4b88e':'#16324a'}"/><rect x="50" y="14" width="60" height="26" fill="${s.done?'#f7cfa6':'#1d4360'}"/><circle cx="97" cy="27" r="7" fill="${s.done?'#ffe2a8':'#f4f1df'}"/><path d="M50 78c10-8 20-10 30-6s22 2 30-4v26H50z" fill="#0d2a20"/><path d="M60 74V60M60 62c-4-2-7 0-8 3M60 64c4-3 8-2 9 1" stroke="#0d2a20" stroke-width="3" fill="none"/><path d="M80 14v80M50 40h60M50 66h60" stroke="#2f4d43" stroke-width="3"/><rect x="100" y="54" width="9" height="17" rx="2" fill="#d9b24c"/><circle cx="104.5" cy="60" r="2" fill="#1a1208"/><path d="M103.5 61h2l.8 5h-3.6z" fill="#1a1208"/>`,
fount:s=>{const on=s.f.pipes;return floor(92)+`<path d="M26 64v12c0 8 24 13 54 13s54-5 54-13V64z" fill="#6e7c75"/><ellipse cx="80" cy="64" rx="54" ry="12" fill="#9aa8a0"/><ellipse cx="80" cy="65" rx="46" ry="8.5" fill="${on?'#3fa7d6':'#3a4843'}"/>`+(on?'<ellipse cx="64" cy="63" rx="12" ry="2" fill="#bfe8ff" opacity=".7"/>':'')+`<rect x="75" y="34" width="10" height="31" fill="#aab6af"/><rect x="75" y="34" width="4" height="31" fill="#c4cec8"/><ellipse cx="80" cy="34" rx="16" ry="4.5" fill="#b8c3bd"/>`+(on?'<path d="M80 30c0-14-16-12-22 6M80 30c0-14 16-12 22 6" stroke="#7fd0ff" stroke-width="2.5" fill="none"/><path d="M80 32V12" stroke="#bfe8ff" stroke-width="3"/>':'')+`<rect x="44" y="93" width="72" height="12" fill="#0d2a22"/>`+rep(8,i=>`<rect x="${47+i*9}" y="94" width="3" height="10" fill="#33504a"/>`)},
chair:s=>floor(94)+`<ellipse cx="70" cy="99" rx="44" ry="4" fill="#000" opacity=".4"/><circle cx="122" cy="40" r="22" fill="#e7c46a" opacity=".12"/><path d="M122 94V40" stroke="#6b5a3a" stroke-width="2.5"/><path d="M110 40h24l-5-16h-14z" fill="#e7c46a"/><path d="M14 94c4-30 10-44 18-54M32 40c-8-2-14 2-18 8M32 40c-2-8 2-14 10-16M32 40c6-4 14-2 18 4" stroke="#3b7a46" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M46 70V30c0-14 48-14 48 0v40z" fill="#7a2e3b"/><path d="M52 66V32c0-9 36-9 36 0v34z" fill="#8f3a48"/><path d="M38 78V50c0-8 12-8 12 0v28zM90 78V50c0-8 12-8 12 0v28z" fill="#6a2532"/>`+(s.f.chair?'':'<rect x="58" y="61" width="22" height="6" rx="1" fill="#5a3322" transform="rotate(-6 70 64)"/>')+`<rect x="42" y="66" width="56" height="16" rx="5" fill="#9a4452"/><rect x="44" y="82" width="5" height="12" fill="#3a2418"/><rect x="91" y="82" width="5" height="12" fill="#3a2418"/>`,
orch:s=>rep(10,i=>`<path d="M${i*20-50} 110L${i*20+30} 0M${i*20+10} 110L${i*20-70} 0" stroke="#24574a" stroke-width="2"/>`)+[[6,6],[36,22],[104,4],[128,26],[16,46],[118,56],[66,2]].map(([x,y])=>g('orchid',x,y,.5)).join('')+pot(80,86,28)+(s.f.bud?g('orchid',58,28,1.1):`<path d="M80 82c0-10 1-18 0-26" stroke="#3b7a46" stroke-width="2.5" fill="none"/><ellipse cx="80" cy="50" rx="7" ry="11" fill="#7fae6a"/><path d="M80 39c-4 6-4 16 0 22" stroke="#c55a8a" stroke-width="2" fill="none"/><path d="M70 90l4 3M88 91l-3 4" stroke="#8a4425" stroke-width="1.2"/>`),
vault:s=>`<rect x="24" y="4" width="112" height="102" rx="6" fill="#22302c"/>`+(s.f.vault?`<circle cx="80" cy="55" r="40" fill="#0b1513"/><rect x="66" y="66" width="28" height="6" rx="2" fill="#d9b24c" opacity=".6"/><path d="M40 55a40 40 0 0 1 14-30v60a40 40 0 0 1-14-30z" fill="#7e8b88"/><path d="M44 30l-14-10v70l14-10z" fill="#97a3a0"/>`:`<circle cx="80" cy="55" r="42" fill="#7e8b88"/><circle cx="80" cy="55" r="36" fill="#97a3a0"/><circle cx="80" cy="55" r="33" fill="none" stroke="#6b7774" stroke-width="1.5" stroke-dasharray="3 5"/><rect x="47" y="40" width="66" height="18" rx="3" fill="#2a3532"/>`+rep(5,i=>`<rect x="${50+i*12.4}" y="42" width="10.5" height="14" rx="1" fill="#e9ecd9"/><text x="${55.25+i*12.4}" y="52.5" font-size="9" text-anchor="middle" fill="#26332f" font-family="Fraunces,serif">?</text>`)+`<circle cx="80" cy="76" r="6" fill="#5e6a67"/><path d="M80 76V64M80 76l10 7M80 76l-10 7" stroke="#5e6a67" stroke-width="3" stroke-linecap="round"/>`),
can:full=>`<ellipse cx="80" cy="96" rx="40" ry="5" fill="#000" opacity=".4"/><path d="M58 50c0-26 34-26 34 0" stroke="#9c5a2b" stroke-width="5" fill="none"/><path d="M52 50h46l-4 44H56z" fill="#c8793d"/><path d="M52 50h46l-1 8H53z" fill="#e09a5c"/>`+(full?'<ellipse cx="75" cy="51" rx="21" ry="2.5" fill="#58c4ff"/>':'')+`<path d="M98 62l30-20 4 4-28 26z" fill="#b06a33"/><rect x="126" y="36" width="12" height="8" rx="2" fill="#e09a5c" transform="rotate(-35 132 40)"/><path d="M66 70l6 4M70 82l3-6" stroke="#8a4c22" stroke-width="2"/>`+(full?'<path d="M142 50c-3 5-3 8 0 9 3-1 3-4 0-9zM148 62c-3 5-3 8 0 9 3-1 3-4 0-9zM138 70c-3 5-3 8 0 9 3-1 3-4 0-9z" fill="#7fd0ff"/>':''),
lever:()=>`<ellipse cx="80" cy="98" rx="46" ry="4" fill="#000" opacity=".35"/><path d="M40 86L118 26" stroke="#b8902f" stroke-width="10" stroke-linecap="round"/><path d="M40 84L116 26" stroke="#f1d27a" stroke-width="3" stroke-linecap="round"/><rect x="26" y="78" width="18" height="18" fill="#9c7a26" transform="rotate(-37 35 87)"/><circle cx="120" cy="24" r="11" fill="#8a2f3f"/><circle cx="116" cy="20" r="3.5" fill="#c06070"/>`,
lens:()=>`<ellipse cx="86" cy="100" rx="44" ry="4" fill="#000" opacity=".35"/><path d="M98 72l30 24" stroke="#5a3b22" stroke-width="10" stroke-linecap="round"/><circle cx="74" cy="48" r="32" fill="#bfe3f0" opacity=".3"/><circle cx="74" cy="48" r="32" fill="none" stroke="#d9b24c" stroke-width="7"/><path d="M54 38a22 22 0 0 1 16-12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`,
key:()=>`<ellipse cx="84" cy="96" rx="50" ry="4" fill="#000" opacity=".35"/><circle cx="46" cy="54" r="20" fill="none" stroke="#d9b24c" stroke-width="8"/><path d="M44 42a12 12 0 1 0 8 22a10 10 0 0 1-8-22z" fill="#f1d27a"/><rect x="64" y="50" width="66" height="8" rx="2" fill="#d9b24c"/><rect x="112" y="57" width="6" height="15" fill="#d9b24c"/><rect x="122" y="57" width="6" height="10" fill="#d9b24c"/><path d="M68 52h58" stroke="#f1d27a" stroke-width="2"/>`,
note:()=>[['noon',8],['6 am',5],['3 pm',6],['9 am',3]].map(([t,n],i)=>{const x=22+i*39;return`<path d="M${x} 76V46" stroke="#3b7a46" stroke-width="2"/>${petals(x,34,n,11,'#e0367a')}<circle cx="${x}" cy="34" r="4" fill="#ffd36e"/>${pot(x,79,24)}<rect x="${x-15}" y="97" width="30" height="12" rx="2" fill="#fff" stroke="#14302a" stroke-width=".8"/><text x="${x}" y="106" font-size="8.5" text-anchor="middle" fill="#14302a" font-family="Work Sans,sans-serif">${t}</text>`}).join(''),
jour:()=>`<path d="M14 24c22-6 44-4 66 6v70c-22-10-44-12-66-6z" fill="#fff" stroke="#b9ad8a"/><path d="M146 24c-22-6-44-4-66 6v70c22-10 44-12 66-6z" fill="#f7f6ee" stroke="#b9ad8a"/><path d="M80 30v70" stroke="#b9ad8a"/>`+rep(13,i=>`<path d="M22 ${36+i*4.4}h${46-(i%3)*7}M88 ${36+i*4.4}h${48-((i+1)%3)*8}" stroke="#7a8a84" stroke-width=".8" stroke-dasharray="1.4 .9"/>`),
chart:()=>[['iris','Iris'],['mint','Mint'],['begonia','Begonia'],['fern','Fern'],['oleander','Oleander'],['sage','Sage'],['lavender','Lavender'],['orchid','Orchid']].map(([k,n],i)=>{const x=(i%4)*40,y=(i/4|0)*55;return`<rect x="${x+2}" y="${y+2}" width="36" height="51" rx="3" fill="#fff" opacity=".75"/>${g(k,x+6,y+5,.7)}<text x="${x+20}" y="${y+46}" font-size="7.6" text-anchor="middle" fill="#14302a" font-family="Work Sans,sans-serif">${n}</text>`}).join(''),
bloom:()=>`<path d="M8 24h134l12 31-12 31H8z" fill="#fff" stroke="#b9ad8a"/><circle cx="144" cy="55" r="3" fill="#dde8de" stroke="#b9ad8a"/>`+['begonia','lavender','orchid','oleander','mint'].map((k,i)=>g(k,13+i*25,40,.62)).join(''),
house:()=>[[14,14],[34,30],[52,10],[96,8],[150,40],[8,44],[70,26],[140,8]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1" fill="#fff" opacity=".7"/>`).join('')+`<circle cx="128" cy="24" r="11" fill="#f4f1df"/><circle cx="133" cy="21" r="10" fill="#1d4d43"/><rect y="92" width="160" height="18" fill="#06180f"/><path d="M30 92V58h100v34z" fill="#16392f"/><path d="M30 58c0-26 22-40 50-40s50 14 50 40z" fill="#1f5146"/><path d="M40 92c2-14 8-24 16-30M56 62c-6-2-12 0-16 6M56 62c4-6 10-6 14-2M108 92c0-12-4-22-10-28M98 64c4-4 10-4 14 0" stroke="#0e2e25" stroke-width="3" fill="none"/><rect x="60" y="70" width="18" height="22" fill="#e7c46a" opacity=".75"/><path d="M80 18v74M55 24c-6 10-8 22-8 34v34M105 24c6 10 8 22 8 34v34M30 70h100M38 40h84" stroke="#9fd3c0" stroke-width="1.5" opacity=".55" fill="none"/><rect x="74" y="74" width="12" height="18" fill="#0c221c"/><circle cx="80" cy="15" r="3" fill="#d9b24c"/>`,
dawn:()=>`<rect width="160" height="110" fill="#f4b88e"/><rect width="160" height="44" fill="#f7cfa6"/><circle cx="118" cy="72" r="18" fill="#ffe2a8"/><path d="M0 80c30-10 60-8 90 0s50 8 70 0v30H0z" fill="#2f6b4f"/><path d="M0 92c40-8 80-6 160 2v16H0z" fill="#1d4d38"/><path d="M14 90V68h56v22z" fill="#14302a"/><path d="M14 68c0-14 12-22 28-22s28 8 28 22z" fill="#1b3d34"/><path d="M42 46v44M14 76h56" stroke="#f4b88e" stroke-width="1.2" opacity=".6"/><rect x="38" y="76" width="9" height="14" fill="#f4b88e"/>`
};


const readJournal = game => {
  if (game.f.lens) { game.sfx('nope'); return game.say('You have already read the endpaper.'); }
  game.sfx('shimmer'); game.f.lens = 1; game.deal([16]); game.say('Under the lens, the tiny writing becomes a labelled chart of plants.');
};

/* ---------- the story ---------- */
CardEscape.run({
  id: 'midnight-glasshouse',
  title: 'The Midnight Glasshouse',
  tagline: 'An escape room played with cards',
  logo: '<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M8 52V34h48v18z" fill="#16392f"/><path d="M8 34c0-16 11-26 24-26s24 10 24 26z" fill="#1f5146"/><path d="M32 8v44M20 12c-4 6-5 14-5 22v18M44 12c4 6 5 14 5 22v18M8 40h48M13 22h38" stroke="#9fd3c0" stroke-width="1.5" fill="none" opacity=".7"/><rect x="27" y="40" width="10" height="12" fill="#e7c46a"/><circle cx="32" cy="6" r="2.5" fill="#d9b24c"/><circle cx="54" cy="10" r="5" fill="#f4f1df"/></svg>',
  mistakeWord: 'wilted',
  mistakeNoun: 'leaves',
  ratingName: 'moonflowers',
  ratingIcon: moonflower,
  par: { mistakes: 2, hints: 3, minutes: 25 },

  // Background sound: layers chosen from the game state (see engine.js, "ambience").
  ambienceVolume: 2,
  ambience: s => [
    { id: 'air', type: 'noise', color: 'pink', freq: 500, gain: .05, swell: { rate: .07, depth: .4 } },
    { id: 'crickets', type: 'events', every: [.5, 1.6], play: tone => { const f = 4300 + Math.random() * 500; for (let i = 0; i < 3; i++) tone(f, i * .06, .035, 'sine', .01); } },
    s.sc === 'B' && { id: 'drips', type: 'events', every: [1.2, 3.5], play: tone => tone(900 + Math.random() * 900, 0, .12, 'sine', .03, 420) },
    s.sc === 'B' && s.f.pipes && { id: 'fountain', type: 'noise', color: 'white', filter: 'bandpass', freq: 1700, q: .9, gain: .035, sweep: { rate: .3, depth: .2 } },
    s.done && { id: 'dawn', type: 'drone', notes: [196, 247, 294], wave: 'triangle', freq: 1200, gain: .012, swell: { rate: .1, depth: .4 } }
  ],

  start: { scene: 'A', dealt: [2, 3, 4, 5], say: 'Midnight. Start with the potting room.' },

  scenes: {
    A: { name: 'Potting room', cards: [2, 3, 4, 5], desc: 'Clay dust, moonlight, and a garden door that locked behind you.' },
    B: { name: 'Palm house', cards: [10, 11, 12, 13], desc: 'Warm, wet air and the drip of palm leaves.', open: s => s.f.door }
  },

  cards: {
    2: { k: 'loc', t: 'Workbench', art: A.bench, d: s => s.f.bench ? 'Clay pots, a trowel, a drawer that sticks. Nothing else under here.' : 'Clay pots, a trowel, and a drawer that sticks. Something glints underneath.', chip: s => s.f.bench && ['ok', 'Searched'] },
    3: { k: 'loc', t: 'Seed cabinet', art: A.cab, d: s => s.f.cab ? 'The drawers stand open. Every one is empty now.' : 'Sixteen tiny drawers, all held shut by one brass lock with four digits.', chip: s => s.f.cab ? ['ok', 'Open'] : ['', 'Locked'] },
    4: { k: 'loc', t: 'Iron door', art: A.door, d: s => s.f.door ? 'The door to the palm house stands open. Warm, wet air drifts through.' : 'A heavy door to the palm house. Beside it, an empty square socket where a lever once fitted.', chip: s => s.f.door ? ['ok', 'Open'] : ['', 'Locked'] },
    5: { k: 'loc', t: 'Garden door', art: A.gdoor, d: 'The way out. A big brass keyhole, and the moonlit garden on the other side of the glass.', chip: () => ['', 'Locked'] },
    6: { k: 'clue', t: 'Pinned note', art: A.note, d: '“Water them by the clock, morning first.” Signed O.V.' },
    7: { k: 'item', t: 'Watering can', art: () => A.can(0), d: 'Dented copper, and empty.' },
    8: { k: 'item', t: 'Brass lever', art: A.lever, d: 'A heavy lever with a square end.' },
    9: { k: 'item', t: 'Hand lens', art: A.lens, d: 'A brass-rimmed magnifying glass.' },
    10: { k: 'loc', t: 'Fountain', art: A.fount, d: s => s.f.pipes ? 'Water chuckles into the basin.' : 'A stone basin, bone dry. Under the grate the pipes are turned every which way.', chip: s => s.f.pipes ? ['ok', 'Flowing'] : ['', 'Dry'] },
    11: { k: 'loc', t: 'Reading chair', art: A.chair, d: s => s.f.chair ? 'A wingback chair with a sagging cushion. Nothing else hidden here.' : 'A wingback chair. The cushion sags around something hard.', chip: s => s.f.chair && ['ok', 'Searched'] },
    12: { k: 'loc', t: 'Orchid wall', art: A.orch, d: s => s.f.bud ? 'The last bud has opened, pale and enormous.' : 'Hundreds of orchids in flower, and one fat bud in a parched pot labelled “open me last”.', chip: s => s.f.bud && ['ok', 'In bloom'] },
    13: { k: 'loc', t: 'Seed vault', art: A.vault, d: s => s.f.vault ? 'The vault door hangs open.' : 'A round steel door with five letter wheels. Above them, a single engraved flower.', chip: s => s.f.vault ? ['ok', 'Open'] : ['', 'Locked'] },
    14: { k: 'item', t: 'Full watering can', art: () => A.can(1), d: 'Brimming with fountain water.' },
    15: { k: 'clue', t: 'Botanist’s journal', art: A.jour, d: 'Ottilie Vane’s journal. The endpaper is crowded with writing far too small to read.' },
    16: { k: 'clue', t: 'Specimen chart', art: A.chart, d: 'Under the lens, the endpaper is a labelled chart of the glasshouse plants.' },
    17: { k: 'clue', t: 'Bloom tag', art: A.bloom, d: 'Folded inside the open bud: a tag with five plants drawn in a row.' },
    18: { k: 'item', t: 'Brass key', art: A.key, d: 'Large, heavy, stamped with a crescent moon.' }
  },

  /* What a card offers when you open it. Return nothing when there is nothing to do. */
  panels: {
    2: s => !s.f.bench && { type: 'button', label: 'Search the bench', run: game => { game.f.bench = 1; game.deal([6, 7]); game.say('Under the bench: a dented watering can. Pinned beneath the drawer: a note.'); } },
    3: s => !s.f.cab && { type: 'code', chars: 'digits', answer: '5386', prompt: 'Set the four digits.', fail: 'The dial grinds and resets. A leaf wilts.', ok: game => { game.f.cab = 1; game.deal([8, 9]); game.say('Click. The lock falls away. Two drawers are not empty.'); } },
    4: s => s.f.door && s.sc !== 'B' && { type: 'goto', label: 'Go to the palm house', scene: 'B' },
    10: s => ({
      type: 'pipes', done: !!s.f.pipes, okSound: 'water',
      // 3x3 grid. Bits: 1 north, 2 east, 4 south, 8 west. start = quarter turns per tile.
      base: [10, 12, 5, 3, 5, 7, 6, 3, 12], start: [1, 2, 1, 3, 1, 2, 1, 2, 2],
      inlet: [0, 8], outlet: [8, 4],
      prompt: 'Turn the tiles so water flows from the inlet at the top left to the outlet at the bottom right.',
      donePrompt: 'The water runs clear through to the basin.',
      ok: game => { game.f.pipes = 1; game.say('Water hammers through the pipes and the fountain bursts into life.'); }
    }),
    11: s => !s.f.chair && { type: 'button', label: 'Search the chair', run: game => { game.f.chair = 1; game.deal([15]); game.say('Wedged under the cushion is a leather journal.'); } },
    13: s => !s.f.vault && { type: 'code', chars: 'letters', answer: 'BLOOM', prompt: 'Set the five letters.', fail: 'The wheels jam, then spin back. A leaf wilts.', ok: game => { game.f.vault = 1; game.deal([18]); game.say('The wheels align and the vault sighs open. Inside, on velvet: a brass key.'); } }
  },

  /* Dragging card A onto card B runs uses['A>B']. */
  uses: {
    '8>4': game => { game.sfx('door'); game.f.door = 1; game.drop(8); game.scene('B'); game.deal([10, 11, 12, 13], false); game.say('The lever drops into its socket with a clunk. You heave, and the iron door grinds open onto the palm house.'); },
    '7>10': game => { if (!game.f.pipes) { game.sfx('nope'); return game.say('The basin is bone dry. The pipes under the grate must be set right first.'); } game.sfx('pour'); game.drop(7); game.deal([14]); game.say('You hold the can under the spout until it brims.'); },
    '14>10': game => { game.sfx('nope'); game.say('The can is already full.'); },
    '7>12': game => { game.sfx('nope'); game.say('The can is empty. You need water first.'); },
    '14>12': game => { game.sfx('pour'); game.sfx('bloom'); game.f.bud = 1; game.drop(14); game.deal([17]); game.say('The pot drinks it all. Slowly the bud unfurls, and a folded tag drops from its heart.'); },
    '9>15': readJournal,
    '15>9': readJournal,
    '18>5': game => { game.sfx('door'); game.drop(18); game.win(); }
  },

  hints: {
    2: ['Search the bench. Things roll underneath.'],
    3: ['The pinned note from the workbench tells you how to read its four pots.', 'Put the pots in time order: 6 am, 9 am, noon, 3 pm. Count each flower’s petals.', 'The code is 5 3 8 6.'],
    4: ['There is an empty socket beside the door. Something from the seed cabinet would fit it.', 'Drag the brass lever from your hand onto the iron door.'],
    5: ['You need a key, and it is not in this room.', 'The key is in the seed vault in the palm house.'],
    10: ['Water comes in at the top left and must leave through the bottom of the bottom-right tile. Tap a tile to turn it.', 'Route: straight across the top-left tile, turn down in the top-middle, straight down the middle, turn right at the bottom-middle, then down out of the bottom-right.'],
    11: ['Search the chair.', 'The journal’s writing is too small to read. Something from the seed cabinet magnifies.', 'Drag the hand lens onto the journal in your hand.'],
    12: ['The bud in the parched pot needs water, but your can is empty.', 'Fix the fountain’s pipes, drag the can onto the fountain to fill it, then drag the full can onto this wall.'],
    13: ['The bloom tag shows five plants in order. The specimen chart names them.', 'Take the first letter of each plant’s name.', 'The word is BLOOM.']
  },
  /* Once a card is solved its hint button disappears. */
  solved: { 2: s => s.f.bench, 3: s => s.f.cab, 4: s => s.f.door, 5: s => s.done, 10: s => s.f.pipes, 11: s => s.f.lens, 12: s => s.f.bud, 13: s => s.f.vault },

  intro: {
    art: A.house,
    text: 'Ottilie Vane’s glasshouse has been shut for forty years. You slipped in to sketch the night orchids, and at the stroke of midnight the garden door locked behind you. Somewhere inside is the brass key. Find it before the caretaker’s dawn round.',
    how: [
      ['M3 5h9v14H3zM12 9l6-3 3 12-6 3z', 'Tap any card to look closer, search it, or work its lock.'],
      ['M4 12h12M12 6l6 6-6 6', 'Drag a card from your hand onto another card to use them together.'],
      ['M4 16C4 8 9 4 17 3c0 8-4 13-12 13z', 'A wrong code wilts a leaf. Each hint adds one to your count.']
    ]
  },
  end: {
    no: 19, title: 'Dawn', art: A.dawn,
    text: 'The brass key turns with a sound like a cracked walnut. The garden door swings out into cold, sweet air, and behind you the night orchids fold shut for the day.'
  }
});
