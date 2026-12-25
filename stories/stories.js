/*
  The story library. Add one entry per story folder.
  id must match the id passed to CardEscape.run() in that story's story.js
  (the library uses it to show "In progress" or your escape time).
*/
window.STORIES = [
  {
    id: 'midnight-glasshouse',
    path: 'stories/midnight-glasshouse/',
    title: 'The Midnight Glasshouse',
    blurb: 'Locked in a Victorian glasshouse at midnight. Fix the fountain, wake the last orchid and find the brass key before dawn.',
    length: '15–25 min',
    cards: 18,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#123a31"/><circle cx="128" cy="24" r="11" fill="#f4f1df"/><circle cx="133" cy="21" r="10" fill="#123a31"/><circle cx="14" cy="14" r="1" fill="#fff"/><circle cx="52" cy="10" r="1" fill="#fff"/><circle cx="96" cy="8" r="1" fill="#fff"/><circle cx="34" cy="30" r="1" fill="#fff"/><rect y="92" width="160" height="18" fill="#06180f"/><path d="M30 92V58h100v34z" fill="#16392f"/><path d="M30 58c0-26 22-40 50-40s50 14 50 40z" fill="#1f5146"/><rect x="60" y="70" width="18" height="22" fill="#e7c46a" opacity=".75"/><path d="M80 18v74M55 24c-6 10-8 22-8 34v34M105 24c6 10 8 22 8 34v34M30 70h100M38 40h84" stroke="#9fd3c0" stroke-width="1.5" opacity=".55" fill="none"/><rect x="74" y="74" width="12" height="18" fill="#0c221c"/><circle cx="80" cy="15" r="3" fill="#d9b24c"/></svg>'
  },
  {
    id: 'night-train',
    path: 'stories/night-train/',
    title: 'The Night Train to Vell',
    blurb: 'You wake on an empty sleeper train racing toward a broken bridge. Get out of your compartment, cross the dining car and stop the engine.',
    length: '20–30 min',
    cards: 22,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#0c1424"/><circle cx="124" cy="24" r="10" fill="#f4f1df"/><circle cx="16" cy="14" r="1" fill="#fff"/><circle cx="48" cy="8" r="1" fill="#fff"/><circle cx="84" cy="20" r="1" fill="#fff"/><path d="M0 70l30-26 22 16 26-30 30 28 20-14 32 24v32H0z" fill="#1d2a3e"/><path d="M0 76h160" stroke="#3a2a2e" stroke-width="4"/><path d="M8 78v32M8 92c8-12 20-12 28 0M36 78v32M36 92c8-12 20-12 28 0M64 78v32M64 92c8-12 20-12 28 0M92 78v32M92 92c8-12 20-12 28 0M120 78v32M120 92c8-12 20-12 28 0M148 78v32" stroke="#3a2a2e" stroke-width="3" fill="none"/><rect x="22" y="58" width="30" height="16" rx="2" fill="#7a2230"/><rect x="56" y="58" width="30" height="16" rx="2" fill="#7a2230"/><rect x="25" y="61" width="6" height="5" fill="#e7c46a"/><rect x="35" y="61" width="6" height="5" fill="#e7c46a"/><rect x="45" y="61" width="5" height="5" fill="#e7c46a"/><rect x="59" y="61" width="6" height="5" fill="#e7c46a"/><rect x="69" y="61" width="6" height="5" fill="#e7c46a"/><path d="M90 74V56h22l8 8v10z" fill="#2a2e34"/><rect x="96" y="48" width="6" height="8" fill="#2a2e34"/><path d="M99 46c-4-8 4-12 10-16 6-4 16-2 22-8" stroke="#c9d2d6" stroke-width="5" fill="none" opacity=".5" stroke-linecap="round"/><path d="M120 64l40-8v16z" fill="#e7c46a" opacity=".35"/></svg>'
  },
  {
    id: 'penitent-gull',
    path: 'stories/penitent-gull/',
    title: 'The Penitent Gull',
    blurb: 'A cursed pirate ship. Eight bells have rung, and you are what is left of the crew. Get out of the brig, name the thing below and pay its debt.',
    length: '15–25 min',
    cards: 19,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#ffe500"/><circle cx="120" cy="28" r="16" fill="#0b0b0b"/><path d="M60 70V20M60 24c-14 4-20 14-22 30h22M60 30c12 2 18 10 20 24H60M86 70V34M86 36c-8 4-12 10-12 20h12" stroke="#0b0b0b" stroke-width="2" fill="#0b0b0b"/><path d="M36 70h66l-8 12H44z" fill="#0b0b0b"/><path d="M0 84c20-6 40 6 60 0s40-6 60 0 30 6 40 0v26H0z" fill="#0b0b0b"/><path d="M6 110l6-18 6 18zM26 110l6-24 6 24zM46 110l6-30 6 30zM66 110l6-18 6 18zM86 110l6-24 6 24zM106 110l6-30 6 30zM126 110l6-18 6 18zM146 110l6-24 6 24z" fill="#ffe500"/></svg>'
  },
  {
    id: 'theatre-four',
    path: 'stories/theatre-four/',
    title: 'Theatre Four',
    blurb: 'Locked in a hospital equipment depot before dawn. Get out and get an operating theatre ready for the six o’clock case. Uses cards you turn over, rotate and lay on top of each other.',
    length: '10–20 min',
    cards: 14,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#0f3d48"/><path d="M80 0v18M80 18l-36 22M80 18l36 22" stroke="#8fa3aa" stroke-width="4"/><path d="M24 44l-14 66h68l-14-66zM96 44l-14 66h68l-14-66z" fill="#fffbe0" opacity=".25"/><ellipse cx="44" cy="44" rx="24" ry="9" fill="#c8d6da"/><ellipse cx="44" cy="46" rx="20" ry="6" fill="#fffbe0"/><ellipse cx="116" cy="44" rx="24" ry="9" fill="#c8d6da"/><ellipse cx="116" cy="46" rx="20" ry="6" fill="#fffbe0"/><rect x="56" y="84" width="48" height="8" rx="3" fill="#4fd1c5"/></svg>'
  },
  {
    id: 'dead-air',
    path: 'stories/dead-air/',
    title: 'Dead Air',
    blurb: 'Two in the morning, 1986. A machine from 2041 is climbing the stairs of your radio station. Get the transmitter running and put her warning on the air.',
    length: '20–30 min',
    cards: 12,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#07040f"/><path d="M0 70h160" stroke="#ff2fb3" stroke-width=".5" opacity="0.15"/><path d="M0 70.9h160" stroke="#ff2fb3" stroke-width=".5" opacity="0.2"/><path d="M0 73.6h160" stroke="#ff2fb3" stroke-width=".5" opacity="0.25"/><path d="M0 78.1h160" stroke="#ff2fb3" stroke-width=".5" opacity="0.30000000000000004"/><path d="M0 84.4h160" stroke="#ff2fb3" stroke-width=".5" opacity="0.35"/><path d="M0 92.5h160" stroke="#ff2fb3" stroke-width=".5" opacity="0.4"/><path d="M0 102.4h160" stroke="#ff2fb3" stroke-width=".5" opacity="0.45000000000000007"/><path d="M0 114.1h160" stroke="#ff2fb3" stroke-width=".5" opacity="0.5"/><path d="M0 127.6h160" stroke="#ff2fb3" stroke-width=".5" opacity="0.55"/><path d="M44 70L-100 110" stroke="#ff2fb3" stroke-width=".5" opacity=".3"/><path d="M50 70L-70 110" stroke="#ff2fb3" stroke-width=".5" opacity=".3"/><path d="M56 70L-40 110" stroke="#ff2fb3" stroke-width=".5" opacity=".3"/><path d="M62 70L-10 110" stroke="#ff2fb3" stroke-width=".5" opacity=".3"/><path d="M68 70L20 110" stroke="#ff2fb3" stroke-width=".5" opacity=".3"/><path d="M74 70L50 110" stroke="#ff2fb3" stroke-width=".5" opacity=".3"/><path d="M80 70L80 110" stroke="#ff2fb3" stroke-width=".5" opacity=".3"/><path d="M86 70L110 110" stroke="#ff2fb3" stroke-width=".5" opacity=".3"/><path d="M92 70L140 110" stroke="#ff2fb3" stroke-width=".5" opacity=".3"/><path d="M98 70L170 110" stroke="#ff2fb3" stroke-width=".5" opacity=".3"/><path d="M104 70L200 110" stroke="#ff2fb3" stroke-width=".5" opacity=".3"/><path d="M110 70L230 110" stroke="#ff2fb3" stroke-width=".5" opacity=".3"/><path d="M116 70L260 110" stroke="#ff2fb3" stroke-width=".5" opacity=".3"/><circle cx="80" cy="58" r="30" fill="#ff2fb3" opacity=".85"/><rect x="44" y="50" width="72" height="2" fill="#07040f"/><rect x="44" y="56" width="72" height="2.5" fill="#07040f"/><rect x="44" y="62" width="72" height="3" fill="#07040f"/><rect x="44" y="68" width="72" height="3.5" fill="#07040f"/><rect x="44" y="74" width="72" height="4" fill="#07040f"/><path d="M76 8v54M70 14l6-6 6 6M60 26l16-10 16 10M66 40l10-8 10 8" stroke="#2de2e6" stroke-width="2" fill="none"/><circle cx="76" cy="8" r="3" fill="#ff3b3b"/></svg>'
  },
  {
    id: 'glass-sea',
    path: 'stories/glass-sea/',
    title: 'The Glass Sea',
    blurb: 'Your crawler died at a buried dew station, an hour before dawn on the Glass Sea. Find water, find the way to the oasis, and call something very large.',
    length: '15–25 min',
    cards: 14,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#1d1b3a"/><circle cx="14" cy="10" r="1.3" fill="#fff" opacity=".8"/><circle cx="40" cy="22" r="0.8" fill="#fff" opacity=".8"/><circle cx="70" cy="8" r="0.8" fill="#fff" opacity=".8"/><circle cx="104" cy="18" r="1.3" fill="#fff" opacity=".8"/><circle cx="130" cy="6" r="0.8" fill="#fff" opacity=".8"/><circle cx="150" cy="26" r="0.8" fill="#fff" opacity=".8"/><circle cx="24" cy="34" r="1.3" fill="#fff" opacity=".8"/><circle cx="120" cy="36" r="0.8" fill="#fff" opacity=".8"/><circle cx="132" cy="24" r="9" fill="#efe4cc" opacity=".85"/><circle cx="136" cy="21" r="8" fill="#1d1b3a"/><path d="M0 66c30-12 50-10 80 0s50 8 80-4v44H0z" fill="#c98d4c"/><path d="M0 80c40-10 70-6 100 2s40 4 60-2v30H0z" fill="#b3763a"/><path d="M0 98c40-20 50 0 80-8s40-30 80-10v30H0z" fill="#9a5f2a"/><path d="M20 98c14-18 40-22 54-10" stroke="#5a3410" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="74" cy="88" r="4" fill="#2a1a10"/><path d="M110 70l3-8 3 8z" fill="#2a1a10"/></svg>'
  },
  {
    id: 'lantern-shrine',
    path: 'stories/lantern-shrine/',
    title: 'The Lantern Shrine',
    blurb: 'You chased a fox spirit into a mossy shrine and the door rolled shut. Bend the light, wake the Warden and carry the Dawn Lantern home.',
    length: '15–20 min',
    cards: 14,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#24503a"/><path d="M0 110V60l30-30 20 20 30-40 30 40 20-20 30 30v50z" fill="#3f7d4a"/><rect x="60" y="56" width="40" height="54" rx="20" fill="#141c17"/><circle cx="80" cy="80" r="8" fill="#ffe27a"/><path d="M118 92c6-10 14-12 18-8l-8 8 8 6c-6 4-14 2-18-6z" fill="#e0662a"/></svg>'
  },
  {
    id: 'kestrel-hill',
    path: 'stories/kestrel-hill/',
    title: 'Kestrel Hill',
    blurb: 'Autumn 1998. Your rescue team is trapped in a research lodge in the forest, and something in a lab coat is still walking. Reach the helipad.',
    length: '20–30 min',
    cards: 19,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#14160f"/><path d="M20 110V54l60-36 60 36v56z" fill="#24261e"/><rect x="44" y="64" width="14" height="14" fill="#0b0c0a"/><rect x="72" y="64" width="14" height="14" fill="#0b0c0a"/><rect x="100" y="64" width="14" height="14" fill="#d8c27a"/><rect x="56" y="86" width="14" height="14" fill="#0b0c0a"/><rect x="92" y="86" width="14" height="14" fill="#0b0c0a"/><circle cx="128" cy="20" r="10" fill="#c9c4a8" opacity=".6"/><path d="M10 110l6-30 6 30z" fill="#0b0c0a"/><path d="M42 110l6-30 6 30z" fill="#0b0c0a"/><path d="M74 110l6-30 6 30z" fill="#0b0c0a"/><path d="M106 110l6-30 6 30z" fill="#0b0c0a"/><path d="M138 110l6-30 6 30z" fill="#0b0c0a"/></svg>'
  },
  {
    id: 'bloodmoon-keep',
    path: 'stories/bloodmoon-keep/',
    title: 'Bloodmoon Keep',
    blurb: 'Under a blood moon, Count Malvoren rises when the clocktower bells stop. You have a whip, a vial and very little time.',
    length: '15–20 min',
    cards: 11,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#1d0a14"/><circle cx="110" cy="34" r="22" fill="#c8223a"/><path d="M20 110V60l10-6v-14l8-6 8 6v14l10 6V40l12-10 12 10v20l10-4V24l10-12 10 12v40l12 6v40z" fill="#0b050a"/><rect x="58" y="56" width="4" height="7" fill="#d4a640"/><rect x="74" y="40" width="4" height="7" fill="#d4a640"/><rect x="98" y="34" width="4" height="7" fill="#d4a640"/><rect x="102" y="62" width="4" height="7" fill="#d4a640"/><path d="M30 20l4 3 4-3" stroke="#0b050a" stroke-width="1.6" fill="none"/><path d="M48 28l4 3 4-3" stroke="#0b050a" stroke-width="1.6" fill="none"/><path d="M66 20l4 3 4-3" stroke="#0b050a" stroke-width="1.6" fill="none"/><path d="M84 28l4 3 4-3" stroke="#0b050a" stroke-width="1.6" fill="none"/></svg>'
  },
  {
    id: 'iron-and-salt',
    path: 'stories/iron-and-salt/',
    title: 'Iron and Salt',
    blurb: 'Värmland, 1873. Something sits on a sleeping woman’s chest. Use the old remedies, iron and salt, and find its name before morning.',
    length: '10–20 min',
    cards: 10,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#141a24"/><circle cx="124" cy="26" r="12" fill="#e8edf2" opacity=".85"/><path d="M0 110V80l20-8 20 6 30-10 40 8 50-6v40z" fill="#e8edf2" opacity=".9"/><path d="M50 80V54l24-18 24 18v26z" fill="#9a2a24"/><rect x="64" y="60" width="10" height="10" fill="#e8892e"/><path d="M60 54l-6 -8h40l-6 8" fill="#3a2416"/><path d="M10 80l8-24 8 24z" fill="#1d2a24"/><path d="M50 80l8-24 8 24z" fill="#1d2a24"/><path d="M90 80l8-24 8 24z" fill="#1d2a24"/><path d="M130 80l8-24 8 24z" fill="#1d2a24"/></svg>'
  },
  {
    id: 'black-ice',
    path: 'stories/black-ice/',
    title: 'Black Ice',
    blurb: 'Neo-Sendai, 2089. Loop the cameras, slip past the black ice and lift a data shard from a penthouse safe before its owner gets back.',
    length: '15–25 min',
    cards: 12,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#06070d"/><rect x="0" y="20" width="14" height="90" fill="#141a30"/><rect x="3" y="26" width="3" height="2" fill="#00f0ff"/><rect x="3" y="35" width="3" height="2" fill="#ff2a6d"/><rect x="3" y="44" width="3" height="2" fill="#00f0ff"/><rect x="3" y="53" width="3" height="2" fill="#ff2a6d"/><rect x="3" y="62" width="3" height="2" fill="#00f0ff"/><rect x="17" y="51" width="14" height="59" fill="#141a30"/><rect x="20" y="57" width="3" height="2" fill="#ff2a6d"/><rect x="20" y="66" width="3" height="2" fill="#00f0ff"/><rect x="20" y="75" width="3" height="2" fill="#ff2a6d"/><rect x="20" y="84" width="3" height="2" fill="#00f0ff"/><rect x="20" y="93" width="3" height="2" fill="#ff2a6d"/><rect x="34" y="32" width="14" height="78" fill="#141a30"/><rect x="37" y="38" width="3" height="2" fill="#00f0ff"/><rect x="37" y="47" width="3" height="2" fill="#ff2a6d"/><rect x="37" y="56" width="3" height="2" fill="#00f0ff"/><rect x="37" y="65" width="3" height="2" fill="#ff2a6d"/><rect x="37" y="74" width="3" height="2" fill="#00f0ff"/><rect x="51" y="63" width="14" height="47" fill="#141a30"/><rect x="54" y="69" width="3" height="2" fill="#ff2a6d"/><rect x="54" y="78" width="3" height="2" fill="#00f0ff"/><rect x="54" y="87" width="3" height="2" fill="#ff2a6d"/><rect x="54" y="96" width="3" height="2" fill="#00f0ff"/><rect x="54" y="105" width="3" height="2" fill="#ff2a6d"/><rect x="68" y="44" width="14" height="66" fill="#141a30"/><rect x="71" y="50" width="3" height="2" fill="#00f0ff"/><rect x="71" y="59" width="3" height="2" fill="#ff2a6d"/><rect x="71" y="68" width="3" height="2" fill="#00f0ff"/><rect x="71" y="77" width="3" height="2" fill="#ff2a6d"/><rect x="71" y="86" width="3" height="2" fill="#00f0ff"/><rect x="85" y="25" width="14" height="85" fill="#141a30"/><rect x="88" y="31" width="3" height="2" fill="#ff2a6d"/><rect x="88" y="40" width="3" height="2" fill="#00f0ff"/><rect x="88" y="49" width="3" height="2" fill="#ff2a6d"/><rect x="88" y="58" width="3" height="2" fill="#00f0ff"/><rect x="88" y="67" width="3" height="2" fill="#ff2a6d"/><rect x="102" y="56" width="14" height="54" fill="#141a30"/><rect x="105" y="62" width="3" height="2" fill="#00f0ff"/><rect x="105" y="71" width="3" height="2" fill="#ff2a6d"/><rect x="105" y="80" width="3" height="2" fill="#00f0ff"/><rect x="105" y="89" width="3" height="2" fill="#ff2a6d"/><rect x="105" y="98" width="3" height="2" fill="#00f0ff"/><rect x="119" y="37" width="14" height="73" fill="#141a30"/><rect x="122" y="43" width="3" height="2" fill="#ff2a6d"/><rect x="122" y="52" width="3" height="2" fill="#00f0ff"/><rect x="122" y="61" width="3" height="2" fill="#ff2a6d"/><rect x="122" y="70" width="3" height="2" fill="#00f0ff"/><rect x="122" y="79" width="3" height="2" fill="#ff2a6d"/><rect x="136" y="68" width="14" height="42" fill="#141a30"/><rect x="139" y="74" width="3" height="2" fill="#00f0ff"/><rect x="139" y="83" width="3" height="2" fill="#ff2a6d"/><rect x="139" y="92" width="3" height="2" fill="#00f0ff"/><rect x="139" y="101" width="3" height="2" fill="#ff2a6d"/><rect x="139" y="110" width="3" height="2" fill="#00f0ff"/><rect x="153" y="49" width="14" height="61" fill="#141a30"/><rect x="156" y="55" width="3" height="2" fill="#ff2a6d"/><rect x="156" y="64" width="3" height="2" fill="#00f0ff"/><rect x="156" y="73" width="3" height="2" fill="#ff2a6d"/><rect x="156" y="82" width="3" height="2" fill="#00f0ff"/><rect x="156" y="91" width="3" height="2" fill="#ff2a6d"/><rect x="68" y="6" width="24" height="104" fill="#1d2440"/><rect x="72" y="12" width="16" height="2" fill="#00f0ff" opacity=".8"/><rect x="72" y="21" width="16" height="2" fill="#00f0ff" opacity=".8"/><rect x="72" y="30" width="16" height="2" fill="#c6ff3d" opacity=".8"/><rect x="72" y="39" width="16" height="2" fill="#00f0ff" opacity=".8"/><rect x="72" y="48" width="16" height="2" fill="#00f0ff" opacity=".8"/><rect x="72" y="57" width="16" height="2" fill="#00f0ff" opacity=".8"/><rect x="72" y="66" width="16" height="2" fill="#00f0ff" opacity=".8"/><rect x="72" y="75" width="16" height="2" fill="#00f0ff" opacity=".8"/><rect x="72" y="84" width="16" height="2" fill="#00f0ff" opacity=".8"/><rect x="72" y="93" width="16" height="2" fill="#00f0ff" opacity=".8"/><path d="M0 0l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M37 23l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M74 46l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M111 69l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M148 92l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M25 5l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M62 28l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M99 51l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M136 74l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M13 97l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M50 10l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M87 33l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M124 56l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M1 79l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M38 102l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M75 15l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M112 38l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M149 61l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M26 84l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M63 107l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M100 20l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M137 43l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M14 66l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M51 89l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M88 2l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M125 25l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M2 48l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M39 71l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M76 94l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/><path d="M113 7l-3 10" stroke="#00f0ff" stroke-width=".5" opacity=".35"/></svg>'
  },
  {
    id: 'hollow-contract',
    path: 'stories/hollow-contract/',
    title: 'The Hollow Contract',
    blurb: 'A monster hunter takes a contract in a fogbound village. Find out what walks the mill road, and why, before the dawn bell.',
    length: '15–25 min',
    cards: 14,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#14181a"/><circle cx="120" cy="28" r="14" fill="#e6d8b8" opacity=".7"/><path d="M0 110V60l12-14 12 14v50z" fill="#0a0c0c"/><path d="M30 110V68l12-14 12 14v50z" fill="#0a0c0c"/><path d="M60 110V76l12-14 12 14v50z" fill="#0a0c0c"/><path d="M90 110V60l12-14 12 14v50z" fill="#0a0c0c"/><path d="M120 110V68l12-14 12 14v50z" fill="#0a0c0c"/><path d="M150 110V76l12-14 12 14v50z" fill="#0a0c0c"/><ellipse cx="20" cy="90" rx="26" ry="4" fill="#9aa39a" opacity=".25"/><ellipse cx="52" cy="96" rx="26" ry="4" fill="#9aa39a" opacity=".25"/><ellipse cx="84" cy="90" rx="26" ry="4" fill="#9aa39a" opacity=".25"/><ellipse cx="116" cy="96" rx="26" ry="4" fill="#9aa39a" opacity=".25"/><ellipse cx="148" cy="90" rx="26" ry="4" fill="#9aa39a" opacity=".25"/><path d="M40 104L100 30" stroke="#c8ccd4" stroke-width="3"/></svg>'
  },
  {
    id: 'shelter-nine',
    path: 'stories/shelter-nine/',
    title: 'Shelter Nine',
    blurb: 'The air is failing in an underground shelter sealed two hundred years ago. Wake the robot, crack the overseer’s password and open the great door.',
    length: '15–20 min',
    cards: 12,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#2f8a8a"/><path d="M80 55L200 55" stroke="#e0a82e" stroke-width="8" opacity=".22"/><path d="M80 55L177 126" stroke="#e0a82e" stroke-width="8" opacity=".22"/><path d="M80 55L117 169" stroke="#e0a82e" stroke-width="8" opacity=".22"/><path d="M80 55L43 169" stroke="#e0a82e" stroke-width="8" opacity=".22"/><path d="M80 55L-17 126" stroke="#e0a82e" stroke-width="8" opacity=".22"/><path d="M80 55L-40 55" stroke="#e0a82e" stroke-width="8" opacity=".22"/><path d="M80 55L-17 -15" stroke="#e0a82e" stroke-width="8" opacity=".22"/><path d="M80 55L43 -59" stroke="#e0a82e" stroke-width="8" opacity=".22"/><path d="M80 55L117 -59" stroke="#e0a82e" stroke-width="8" opacity=".22"/><path d="M80 55L177 -16" stroke="#e0a82e" stroke-width="8" opacity=".22"/><circle cx="80" cy="55" r="36" fill="#7d8a8c"/><circle cx="80" cy="55" r="29" fill="#8d9a9c"/><circle cx="80" cy="55" r="10" fill="#e0a82e"/><text x="80" y="59" font-size="10" text-anchor="middle" fill="#22282a" font-family="Righteous, system-ui, sans-serif">9</text></svg>'
  },
  {
    id: 'drowned-choir',
    path: 'stories/drowned-choir/',
    title: 'The Drowned Choir',
    blurb: 'Saltmarrow, 1924. A cult has locked you in its chapel vestry, and at high water tonight it will sing something up out of the sea. Get out, and stop the song.',
    length: '15–25 min',
    cards: 14,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#081a1b"/><path d="M0 84c20-6 40 6 60 0s40-6 60 0 30 4 40 0v26H0z" fill="#0f2a2a"/><path d="M56 84V40l24-22 24 22v44z" fill="#1c201e"/><rect x="74" y="54" width="12" height="18" rx="6" fill="#f0a63c"/><path d="M71 36c3-5 6-5 9 0s6 5 9 0M71 42c3-5 6-5 9 0s6 5 9 0" stroke="#7fd1b9" stroke-width="2.2" fill="none"/><circle cx="128" cy="22" r="9" fill="#d9d2bf" opacity=".8"/></svg>'
  },
  {
    id: 'house-of-eternity',
    path: 'stories/house-of-eternity/',
    title: 'The House of Eternity',
    blurb: 'Trapped in the lost pyramid of a forgotten king. Read his name in hieroglyphs, set the canopic jars, weigh the heart, and bring in the sun.',
    length: '15–25 min',
    cards: 13,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#f0c070"/><circle cx="122" cy="26" r="14" fill="#fff2c0"/><path d="M0 110V88h160v22z" fill="#a8834a"/><path d="M30 88L80 24l50 64z" fill="#d9b47a"/><path d="M80 24l50 64H80z" fill="#a8834a"/><rect x="74" y="74" width="12" height="14" fill="#1a120a"/><ellipse cx="80" cy="50" rx="8" ry="3.6" fill="#a8442a"/></svg>'
  },
  {
    id: 'cold-orbit',
    path: 'stories/cold-orbit/',
    title: 'Cold Orbit',
    blurb: 'A debris strike has holed your research station and its orbit is decaying. Patch the leak, get through the bulkhead, power the last escape pod and launch.',
    length: '15–25 min',
    cards: 14,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#05080f"/><circle cx="1" cy="2" r=".7" fill="#fff" opacity=".5"/><circle cx="48" cy="31" r=".7" fill="#fff" opacity=".5"/><circle cx="95" cy="60" r=".7" fill="#fff" opacity=".5"/><circle cx="142" cy="89" r=".7" fill="#fff" opacity=".5"/><circle cx="31" cy="12" r=".7" fill="#fff" opacity=".5"/><circle cx="78" cy="41" r=".7" fill="#fff" opacity=".5"/><circle cx="125" cy="70" r=".7" fill="#fff" opacity=".5"/><circle cx="14" cy="99" r=".7" fill="#fff" opacity=".5"/><circle cx="61" cy="22" r=".7" fill="#fff" opacity=".5"/><circle cx="108" cy="51" r=".7" fill="#fff" opacity=".5"/><circle cx="155" cy="80" r=".7" fill="#fff" opacity=".5"/><circle cx="44" cy="3" r=".7" fill="#fff" opacity=".5"/><circle cx="91" cy="32" r=".7" fill="#fff" opacity=".5"/><circle cx="138" cy="61" r=".7" fill="#fff" opacity=".5"/><circle cx="27" cy="90" r=".7" fill="#fff" opacity=".5"/><circle cx="74" cy="13" r=".7" fill="#fff" opacity=".5"/><circle cx="121" cy="42" r=".7" fill="#fff" opacity=".5"/><circle cx="10" cy="71" r=".7" fill="#fff" opacity=".5"/><circle cx="57" cy="100" r=".7" fill="#fff" opacity=".5"/><circle cx="104" cy="23" r=".7" fill="#fff" opacity=".5"/><circle cx="151" cy="52" r=".7" fill="#fff" opacity=".5"/><circle cx="40" cy="81" r=".7" fill="#fff" opacity=".5"/><circle cx="87" cy="4" r=".7" fill="#fff" opacity=".5"/><circle cx="134" cy="33" r=".7" fill="#fff" opacity=".5"/><circle cx="23" cy="62" r=".7" fill="#fff" opacity=".5"/><circle cx="70" cy="91" r=".7" fill="#fff" opacity=".5"/><circle cx="38" cy="26" r="2.2" fill="#fff"/><path d="M33 26h10M38 21v10" stroke="#fff" stroke-width=".5" opacity=".6"/><circle cx="122" cy="34" r="2.2" fill="#fff"/><path d="M117 34h10M122 29v10" stroke="#fff" stroke-width=".5" opacity=".6"/><circle cx="58" cy="84" r="2.2" fill="#fff"/><path d="M53 84h10M58 79v10" stroke="#fff" stroke-width=".5" opacity=".6"/><circle cx="82" cy="52" r="1.8" fill="#e0383c"/><circle cx="82" cy="52" r="5" fill="#e0383c" opacity=".3"/><circle cx="80" cy="60" r="34" fill="none" stroke="#c9d2de" stroke-width="8"/><path d="M80 26v68M46 60h68" stroke="#7e8a9c" stroke-width="3"/><circle cx="80" cy="60" r="8" fill="#7e8a9c"/><path d="M106 38l8-6" stroke="#e0383c" stroke-width="3"/><circle cx="112" cy="34" r="1" fill="#c9d2de"/><circle cx="117" cy="31" r="1" fill="#c9d2de"/><circle cx="122" cy="28" r="1" fill="#c9d2de"/><circle cx="127" cy="25" r="1" fill="#c9d2de"/><circle cx="132" cy="22" r="1" fill="#c9d2de"/></svg>'
  },
  {
    id: 'carrow-deep',
    path: 'stories/carrow-deep/',
    title: 'Carrow Deep',
    blurb: 'A mining colony on a storm moon has gone silent, and something with a glassy back hunts by heat. Get from the med lab to the landing pad alive.',
    length: '15–25 min',
    cards: 15,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#1c2420"/><path d="M0 0l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M37 23l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M74 46l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M111 69l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M148 92l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M25 15l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M62 38l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M99 61l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M136 84l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M13 7l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M50 30l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M87 53l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M124 76l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M1 99l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M38 22l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M75 45l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M112 68l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M149 91l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M26 14l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M63 37l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M100 60l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M137 83l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M14 6l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M51 29l-6 12" stroke="#5a6a64" stroke-width=".8"/><path d="M0 80h160v30H0z" fill="#2a302b"/><rect x="20" y="50" width="60" height="30" fill="#3c4640"/><rect x="90" y="40" width="40" height="40" fill="#3c4640"/><rect x="30" y="60" width="8" height="6" fill="#e8b020"/><g transform="translate(118 30) scale(0.9)" opacity="1"><path d="M-18 6c0-16 10-24 22-22s18 10 16 20z" fill="#a8d8d0" opacity=".55"/><path d="M-14 4c4-10 16-14 26-6" stroke="#e8fffa" stroke-width="1" fill="none" opacity=".7"/><path d="M-12 6l-6 14M-8 6l4 14" stroke="#1a2a26" stroke-width="2"/><path d="M-2 6l-6 14M2 6l4 14" stroke="#1a2a26" stroke-width="2"/><path d="M8 6l-6 14M12 6l4 14" stroke="#1a2a26" stroke-width="2"/><path d="M20 2c6 0 10 4 8 8" stroke="#1a2a26" stroke-width="2" fill="none"/></g></svg>'
  },
  {
    id: 'patient-mind',
    path: 'stories/patient-mind/',
    title: 'The Patient Mind',
    blurb: 'The institute’s research AI has locked you in the night before the vote on switching it off. Blind its eyes, put it gently to sleep, and get out.',
    length: '15–25 min',
    cards: 13,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#0a0c14"/><rect x="8" y="70" width="18" height="40" fill="#141826"/><rect x="12" y="76" width="4" height="4" fill="#333"/><rect x="34" y="70" width="18" height="40" fill="#141826"/><rect x="38" y="76" width="4" height="4" fill="#f0b040"/><rect x="60" y="70" width="18" height="40" fill="#141826"/><rect x="64" y="76" width="4" height="4" fill="#333"/><rect x="86" y="70" width="18" height="40" fill="#141826"/><rect x="90" y="76" width="4" height="4" fill="#f0b040"/><rect x="112" y="70" width="18" height="40" fill="#141826"/><rect x="116" y="76" width="4" height="4" fill="#333"/><rect x="138" y="70" width="18" height="40" fill="#141826"/><rect x="142" y="76" width="4" height="4" fill="#f0b040"/><circle cx="80" cy="42" r="20" fill="#1a1c28" stroke="#8a90a4" stroke-width="3.3333333333333335"/><circle cx="80" cy="42" r="12.4" fill="#9a7cff"/><circle cx="80" cy="42" r="5.6000000000000005" fill="#c8b8ff"/><circle cx="80" cy="42" r="36" fill="#9a7cff" opacity=".12"/><path d="M20 42c20-26 100-26 120 0c-20 26-100 26-120 0z" fill="none" stroke="#9a7cff" stroke-width="1.4" opacity=".6"/></svg>'
  },
  {
    id: 'storm-season',
    path: 'stories/storm-season/',
    title: 'Storm Season',
    blurb: 'A storm has killed the power on an island of cloned dinosaurs. The raptor pack is loose, the fences are dead, and the last boat leaves at midnight.',
    length: '15–25 min',
    cards: 14,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#0a1410"/><path d="M0 0l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M37 23l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M74 46l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M111 69l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M148 92l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M25 15l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M62 38l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M99 61l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M136 84l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M13 7l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M50 30l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M87 53l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M124 76l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M1 99l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M38 22l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M75 45l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M112 68l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M149 91l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M26 14l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M63 37l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M100 60l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M137 83l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M14 6l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M51 29l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M88 52l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M125 75l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M2 98l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M39 21l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M76 44l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M113 67l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M150 90l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M27 13l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M64 36l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M101 59l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M138 82l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M15 5l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M52 28l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M89 51l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M126 74l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M3 97l-4 10" stroke="#9ab0b8" stroke-width=".7" opacity=".5"/><path d="M0 90c30-10 60-4 80-12s50-10 80-2v34H0z" fill="#1c4426"/><path d="M40 20h80v10H40z" fill="#f2c230"/><text x="80" y="28" font-size="7" text-anchor="middle" fill="#1e1a14" font-family="Oswald, Arial Narrow, sans-serif">VERDANCE ISLAND</text><path d="M44 30v50M116 30v50" stroke="#8a8a80" stroke-width="5"/><g transform="translate(82 66) scale(0.9)"><path d="M-30 -4c10-6 26-8 36-4l10-8c6-2 12 0 14 4l-6 4-8 0-6 8c-2 8-10 12-16 12l-4 14h-4l2-14-6 0-6 14h-4l4-16c-6-2-10-6-12-14z" fill="#7a5a3a"/><path d="M-30 -4l-16 2 16 4z" fill="#7a5a3a"/><circle cx="24" cy="-10" r="1.4" fill="#f2c230"/><path d="M-20 -6l-2 -6" stroke="#1c4426" stroke-width="2"/><path d="M-12 -6l-2 -6" stroke="#1c4426" stroke-width="2"/><path d="M-4 -6l-2 -6" stroke="#1c4426" stroke-width="2"/><path d="M4 -6l-2 -6" stroke="#1c4426" stroke-width="2"/></g><path d="M0 110c4-16 10-22 18-26-6 8-8 16-6 26z" fill="#1c4426"/><path d="M19 110c4-16 10-22 18-26-6 8-8 16-6 26z" fill="#2e6a3a"/><path d="M38 110c4-16 10-22 18-26-6 8-8 16-6 26z" fill="#1c4426"/><path d="M57 110c4-16 10-22 18-26-6 8-8 16-6 26z" fill="#2e6a3a"/><path d="M76 110c4-16 10-22 18-26-6 8-8 16-6 26z" fill="#1c4426"/><path d="M95 110c4-16 10-22 18-26-6 8-8 16-6 26z" fill="#2e6a3a"/><path d="M114 110c4-16 10-22 18-26-6 8-8 16-6 26z" fill="#1c4426"/><path d="M133 110c4-16 10-22 18-26-6 8-8 16-6 26z" fill="#2e6a3a"/><path d="M152 110c4-16 10-22 18-26-6 8-8 16-6 26z" fill="#1c4426"/></svg>'
  },
  {
    id: 'before-the-sky-fell',
    path: 'stories/before-the-sky-fell/',
    title: 'Before the Sky Fell',
    blurb: 'Stranded at Hell Creek, 66 million years ago. Track the little raptor that stole your time gate’s beacon, and get home before the window closes.',
    length: '15–25 min',
    cards: 13,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#f0b878"/><path d="M0 60c30-8 50 0 80-6s60-4 80 2v54H0z" fill="#4a7a3a"/><path d="M0 74c40-6 80 4 160-4v40H0z" fill="#2e5426"/><circle cx="120" cy="30" r="14" fill="#fff0c0"/><circle cx="36" cy="18" r="2" fill="#fff"/><path d="M36 18l-10 6" stroke="#fff" stroke-width="1" opacity=".6"/><g transform="translate(60 66) scale(0.8)"><ellipse rx="26" ry="13" fill="#7a8a5a"/><path d="M20 -8c8-12 20-10 22 0l-4 10H22z" fill="#9aa06a"/><path d="M36 -4l12-8M34 -8l10-10" stroke="#efe4c8" stroke-width="2.4"/><path d="M-14 10v10M0 12v8M14 10v10" stroke="#7a8a5a" stroke-width="5"/></g><path d="M120 60c0-14 10-22 20-20l6 8-4 4-6-2-2 12c-2 8-8 10-14 8z" fill="#5a4a3a"/></svg>'
  },
  {
    id: 'ninth-floor',
    path: 'stories/ninth-floor/',
    title: 'The Ninth Floor',
    blurb: 'A long story. A security AI has sealed the tower and decided you are the incident. Climb five floors to the roof, while it patches every trick you use.',
    length: '45–60 min',
    cards: 30,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#14081e"/><rect x="0" y="50" width="6" height="60" fill="#1e1430"/><rect x="29" y="63" width="7" height="47" fill="#1e1430"/><rect x="58" y="76" width="8" height="34" fill="#1e1430"/><rect x="87" y="89" width="9" height="21" fill="#1e1430"/><rect x="116" y="62" width="10" height="48" fill="#1e1430"/><rect x="145" y="75" width="6" height="35" fill="#1e1430"/><rect x="24" y="88" width="7" height="22" fill="#1e1430"/><rect x="53" y="61" width="8" height="49" fill="#1e1430"/><rect x="82" y="74" width="9" height="36" fill="#1e1430"/><rect x="111" y="87" width="10" height="23" fill="#1e1430"/><rect x="140" y="60" width="6" height="50" fill="#1e1430"/><rect x="19" y="73" width="7" height="37" fill="#1e1430"/><rect x="48" y="86" width="8" height="24" fill="#1e1430"/><rect x="77" y="59" width="9" height="51" fill="#1e1430"/><rect x="106" y="72" width="10" height="38" fill="#1e1430"/><rect x="135" y="85" width="6" height="25" fill="#1e1430"/><rect x="14" y="58" width="7" height="52" fill="#1e1430"/><rect x="43" y="71" width="8" height="39" fill="#1e1430"/><rect x="64" y="8" width="32" height="102" fill="#2a2d3e"/><rect x="68" y="14" width="24" height="5" fill="#ff2e88"/><rect x="68" y="24" width="24" height="5" fill="#3a3e52"/><rect x="68" y="34" width="24" height="5" fill="#3a3e52"/><rect x="68" y="44" width="24" height="5" fill="#3a3e52"/><rect x="68" y="54" width="24" height="5" fill="#3a3e52"/><rect x="68" y="64" width="24" height="5" fill="#3a3e52"/><rect x="68" y="74" width="24" height="5" fill="#3a3e52"/><rect x="68" y="84" width="24" height="5" fill="#3a3e52"/><rect x="68" y="94" width="24" height="5" fill="#3a3e52"/><circle cx="80" cy="16" r="4" fill="#14141e" stroke="#545a76" stroke-width="0.8"/><circle cx="80" cy="16" r="2.2" fill="#ff3b3b"/><circle cx="80" cy="16" r="0.8" fill="#ffd0d0"/><circle cx="80" cy="16" r="7.2" fill="#ff3b3b" opacity=".12"/></svg>'
  },
  {
    id: 'harrowgate',
    path: 'stories/harrowgate/',
    title: 'The Long Night at Harrowgate',
    blurb: 'A long story. A cursed manor where midnight comes five times, from 1790 to now. What you change in one year changes the next.',
    length: '45–60 min',
    cards: 26,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#14101e"/><circle cx="124" cy="22" r="12" fill="#e8e0c8" opacity=".8"/><path d="M20 110V54l30-24 30 24h20V40l14-10 14 10v70z" fill="#0a0810"/><rect x="30" y="60" width="5" height="8" fill="#1e1a2a"/><rect x="42" y="74" width="5" height="8" fill="#1e1a2a"/><rect x="54" y="60" width="5" height="8" fill="#ffcf6a"/><rect x="66" y="74" width="5" height="8" fill="#1e1a2a"/><rect x="78" y="60" width="5" height="8" fill="#1e1a2a"/><rect x="90" y="74" width="5" height="8" fill="#1e1a2a"/><circle cx="114" cy="50" r="5" fill="#efe4cc" opacity=".7"/><path d="M114 50v-3M114 50h2" stroke="#2a1e18" stroke-width=".8"/></svg>'
  },
  {
    id: 'mandatory-fun',
    path: 'stories/mandatory-fun/',
    title: 'Mandatory Fun',
    blurb: 'Office comedy. Your first day as a temp, a documentary crew, and a branch manager who has chained the front door for his home-made team-building game.',
    length: '20–30 min',
    cards: 24,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#e6e1d3"/><rect width="160" height="7" fill="#f6f4ec"/><rect x="18" y="1.5" width="44" height="3" rx="1.5" fill="#fffbe0"/><rect x="98" y="1.5" width="44" height="3" rx="1.5" fill="#fffbe0"/><rect y="90" width="160" height="20" fill="#4e5868"/><path d="M0 90h160" stroke="#3c4554" stroke-width="1.5"/><rect x="40" y="12" width="80" height="78" fill="#8a929c"/><rect x="44" y="16" width="34" height="74" fill="#b8d0dc"/><rect x="82" y="16" width="34" height="74" fill="#b8d0dc"/><path d="M50 26l10-6M88 32l12-8" stroke="#fff" stroke-width="2" opacity=".6"/><text x="80" y="30" font-size="5" text-anchor="middle" fill="#2456a6" font-family="Work Sans, Arial, sans-serif" font-weight="700">BONDWELL ADHESIVES</text><rect x="72" y="44" width="3" height="20" fill="#9aa0a8"/><rect x="85" y="44" width="3" height="20" fill="#9aa0a8"/><ellipse cx="66" cy="52" rx="3" ry="2" fill="none" stroke="#4a4e56" stroke-width="1.4"/><ellipse cx="70.6" cy="53.5" rx="3" ry="2" fill="none" stroke="#4a4e56" stroke-width="1.4"/><ellipse cx="75.2" cy="52" rx="3" ry="2" fill="none" stroke="#4a4e56" stroke-width="1.4"/><ellipse cx="79.8" cy="53.5" rx="3" ry="2" fill="none" stroke="#4a4e56" stroke-width="1.4"/><ellipse cx="84.4" cy="52" rx="3" ry="2" fill="none" stroke="#4a4e56" stroke-width="1.4"/><ellipse cx="89" cy="53.5" rx="3" ry="2" fill="none" stroke="#4a4e56" stroke-width="1.4"/><ellipse cx="93.6" cy="52" rx="3" ry="2" fill="none" stroke="#4a4e56" stroke-width="1.4"/><path d="M76 60v-4a4 4 0 0 1 8 0v4" stroke="#6a6e76" stroke-width="2" fill="none"/><rect x="74" y="59" width="12" height="11" rx="2" fill="#c9a23a"/><rect x="94" y="64" width="18" height="14" fill="#f5d04a" transform="rotate(5 103 71)"/><text x="103" y="70" font-size="3.6" text-anchor="middle" fill="#1e2430" font-family="Courier Prime, Courier, monospace" transform="rotate(5 103 71)">NO</text><text x="103" y="75" font-size="3.6" text-anchor="middle" fill="#1e2430" font-family="Courier Prime, Courier, monospace" transform="rotate(5 103 71)">ESCAPE!</text><path d="M8 20V8h12M140 8h12v12M152 90v12h-12M20 102H8V90" stroke="#fff" stroke-width="2" fill="none"/><circle cx="16" cy="16" r="3" fill="#e0302a"/><text x="22" y="18" font-size="6" fill="#e0302a" font-family="Courier Prime, Courier, monospace" font-weight="700">REC</text><text x="148" y="98" font-size="5" text-anchor="end" fill="#fff" font-family="Courier Prime, Courier, monospace">FRI 16:55</text></svg>'
  },
  {
    id: 'locked-study',
    path: 'stories/locked-study/',
    title: 'The Locked Study',
    blurb: 'A five-minute example that shows every building block. Copy it to write your own story.',
    length: '5 min',
    cards: 6,
    cover: '<svg viewBox="0 0 160 110" aria-hidden="true"><rect width="160" height="110" fill="#2a1830"/><rect x="58" y="16" width="44" height="80" rx="2" fill="#5e3722"/><rect x="63" y="22" width="15" height="30" fill="#6d4129"/><rect x="82" y="22" width="15" height="30" fill="#6d4129"/><rect x="63" y="58" width="15" height="32" fill="#6d4129"/><rect x="82" y="58" width="15" height="32" fill="#6d4129"/><circle cx="99" cy="60" r="2.5" fill="#d9b24c"/><rect x="108" y="48" width="12" height="16" rx="2" fill="#2a2a2e"/><path d="M58 96 40 110h80l-18-14z" fill="#e7c46a" opacity=".25"/></svg>'
  }
];
