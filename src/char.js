/* Characters v2: drawn from mehdi's photos, stylised cartoon */
const PP={
 mehdi:{skin:"#d6a07a",shade:"#b98261",hair:"#1d1714",side:"#4a3d36",style:"slick",beard:"#2b201b",bOp:.95,brow:"#1d1714",shirt:"#ff6a13",shirtD:"#d9520a",sleeve:"#ff6a13",short:false,collar:"#ff6a13",pockets:false,glasses:false,harness:false,strap:true,glove:"#2d2f33",gloveB:"#d7332b",tc:"#d7332b",smile:"big"},
 romain:{skin:"#cf9670",shade:"#ad7552",hair:"#120d0b",side:"#120d0b",style:"curly",beard:"#1e1512",bOp:.95,brow:"#120d0b",shirt:"#ece21f",shirtD:"#c9bf10",sleeve:"#ece21f",short:true,cuff:"#1f2a4d",collar:"#1f2a4d",pockets:true,glasses:false,harness:false,strap:false,glove:"#55595e",gloveB:"#1a9bb0",tc:"#1a9bb0",smile:"big"},
 yano:{skin:"#f0c6a6",shade:"#d6a281",hair:"#7a5233",side:"#6a462b",style:"short",beard:"#8a5a38",bOp:.85,brow:"#6a462b",shirt:"#ece21f",shirtD:"#c9bf10",sleeve:"#24305a",short:false,collar:"#1f2a4d",pockets:true,glasses:true,harness:true,strap:false,glove:"#8a8f96",gloveB:"#ff6a13",tc:"#f2c500",smile:"small"}};
function hair(p){
 if(p.style==="curly"){let s=`<path d="M-19,-74 Q-22,-98 0,-102 Q22,-98 19,-74 Q16,-86 0,-88 Q-16,-86 -19,-74Z" fill="${p.hair}"/>`;
  [[-17,-80,6],[-18,-88,6],[-13,-95,6.5],[-6,-99,6.5],[2,-100,6.5],[9,-98,6.5],[15,-93,6],[18,-86,6],[18,-79,5.5],[-10,-90,6],[0,-93,6],[9,-90,6]].forEach(([x,y,r])=>s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${p.hair}"/><path d="M${x-3},${y-1} q3,-3 6,0" stroke="#3a2e28" stroke-width="1.2" fill="none"/>`);return s}
 if(p.style==="slick")return `<path d="M-17,-72 L-17,-84 Q-16,-90 -12,-92 L12,-92 Q16,-90 17,-84 L17,-72 L15,-80 Q0,-86 -15,-80Z" fill="${p.side}"/>
  <path d="M-15,-84 Q-17,-101 2,-102 Q19,-101 17,-86 Q13,-92 2,-93 Q-8,-93 -15,-84Z" fill="${p.hair}"/>
  <path d="M-10,-93 Q2,-99 14,-92 M-6,-96 Q4,-101 12,-97" stroke="#3d322c" stroke-width="1.3" fill="none"/>`;
 return `<path d="M-16,-78 Q-18,-98 0,-99 Q18,-98 16,-78 L14,-85 L11,-82 L8,-88 L4,-84 L0,-89 L-4,-84 L-8,-88 L-11,-83 L-14,-86Z" fill="${p.hair}"/>
  <path d="M-8,-94 l2,-3 M0,-96 l1,-3 M7,-94 l2,-3" stroke="#a07050" stroke-width="1.4"/>`}
function face(p){
 const big=p.smile==="big";
 return `<rect x="-6" y="-60" width="12" height="12" fill="${p.shade}"/>
 <ellipse cx="-17" cy="-74" rx="4" ry="6" fill="${p.skin}"/><ellipse cx="17" cy="-74" rx="4" ry="6" fill="${p.skin}"/>
 <ellipse cx="-17" cy="-74" rx="2" ry="3.5" fill="${p.shade}"/><ellipse cx="17" cy="-74" rx="2" ry="3.5" fill="${p.shade}"/>
 <path d="M-16,-80 Q-17,-58 0,-54 Q17,-58 16,-80 Q16,-96 0,-96 Q-16,-96 -16,-80Z" fill="${p.skin}"/>
 <path d="M8,-92 Q16,-88 16,-78 Q16,-62 6,-56 Q13,-68 8,-92Z" fill="${p.shade}" opacity=".35"/>
 <path d="M-16,-74 Q-17,-58 0,-53 Q17,-58 16,-74 L14,-70 Q13,-63 7,-61 Q0,-64 -7,-61 Q-13,-63 -14,-70Z" fill="${p.beard}" opacity="${p.bOp}"/>
 <path d="M-8,-65 Q0,-69 8,-65 L6,-63 Q0,-65 -6,-63Z" fill="${p.beard}"/>
 ${big?`<path d="M-7,-62 Q0,-55 7,-62Z" fill="#fff" stroke="#5a2b22" stroke-width="1.2" stroke-linejoin="round"/>`:`<path d="M-5,-61.5 Q0,-58.5 5,-61.5" stroke="#5a2b22" stroke-width="1.8" fill="none" stroke-linecap="round"/>`}
 <path d="M0,-77 Q3,-70 1,-68 Q-1,-67 -2,-68" stroke="${p.shade}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
 <ellipse cx="-6.5" cy="-77" rx="3.2" ry="${big?2.4:2.8}" fill="#fff"/><ellipse cx="6.5" cy="-77" rx="3.2" ry="${big?2.4:2.8}" fill="#fff"/>
 <circle class="eye el" cx="-6.5" cy="-77" r="1.8" fill="#2a1d17"/><circle class="eye er" cx="6.5" cy="-77" r="1.8" fill="#2a1d17"/>
 <path d="M-11,-82 Q-7,-85 -3,-82.5" stroke="${p.brow}" stroke-width="${p.style==="curly"?2.8:2.2}" fill="none" stroke-linecap="round"/><path d="M3,-82.5 Q7,-85 11,-82" stroke="${p.brow}" stroke-width="${p.style==="curly"?2.8:2.2}" fill="none" stroke-linecap="round"/>
 ${big?`<circle cx="-11" cy="-69" r="2.5" fill="#e98a7a" opacity=".35"/><circle cx="11" cy="-69" r="2.5" fill="#e98a7a" opacity=".35"/>`:""}
 ${p.glasses?`<path d="M-14,-81 h11 q1,0 1,1 v4 q0,4 -5,4 h-3 q-5,0 -5,-4 v-4 q0,-1 1,-1Z M3,-81 h11 q1,0 1,1 v4 q0,4 -5,4 h-3 q-5,0 -5,-4 v-4 q0,-1 1,-1Z" fill="#e8f4fa" fill-opacity=".35" stroke="#b9c3c9" stroke-width="1.3"/><path d="M-3,-80 h6 M-14,-80 l-3,2 M14,-80 l3,2" stroke="#b9c3c9" stroke-width="1.3"/><path d="M-12,-80 l3,0" stroke="#fff" stroke-width="1" opacity=".8"/>`:""}`}
function tool(kind,c="#f2c500"){
 if(kind==="drill")return `<g transform="translate(-6,-2)"><path d="M-1,0 h9 l1,15 h-11Z" fill="#1c1e22"/><rect x="-3" y="13" width="14" height="6" rx="1.5" fill="${c}"/><rect x="-7" y="-7" width="25" height="10" rx="4" fill="${c}"/><rect x="-7" y="-3" width="8" height="5" fill="#1c1e22"/><rect x="17" y="-5" width="5" height="6" rx="1" fill="#1c1e22"/><rect x="22" y="-3.5" width="11" height="3" fill="#c9ced3"/></g>`;
 if(kind==="grinder")return `<g transform="translate(-4,-2)"><rect x="-4" y="-4" width="26" height="9" rx="4" fill="${c}"/><rect x="-4" y="-4" width="9" height="9" rx="3" fill="#1c1e22"/><path d="M14,-12 a12,12 0 0 1 22,6 h-22Z" fill="#55595e"/><circle cx="24" cy="2" r="10" fill="#aab0b6" stroke="#55595e" stroke-width="2"/><circle cx="24" cy="2" r="2" fill="#55595e"/></g>`;
 if(kind==="hammer")return `<g><rect x="0" y="-2" width="22" height="4" rx="1" fill="#8a5a2b"/><rect x="0" y="-2.5" width="8" height="5" rx="1" fill="#1c1e22"/><path d="M18,-8 h7 v16 h-7Z M25,-6 q5,2 4,6" fill="#6c7177"/></g>`;
 return ""}
function ch(who,o){const p=typeof who==="string"?PP[who]:who;if(typeof who==="string"){o.k=who;if(who==="romain")o.phones=true}
 const {x=0,y=0,s=1,pose="idle",flip=false,tl="",kneel=false}=o;
 const pant="#262d42",pantD="#1c2133",boot="#3b2a1e";
 const legs=kneel?`<rect x="-14" y="-4" width="12" height="22" rx="4" fill="${pant}"/><rect x="2" y="-4" width="26" height="11" rx="4" fill="${pant}"/><rect x="-16" y="13" width="16" height="7" rx="2.5" fill="${boot}"/><rect x="20" y="-3" width="6" height="8" rx="1" fill="${pantD}"/>`
 :`<path d="M-14,-3 h12 l-.5,32 h-11Z" fill="${pant}"/><path d="M2,-3 h12 l.5,32 h-11.5Z" fill="${pant}"/><rect x="-13" y="12" width="9" height="8" rx="1.5" fill="${pantD}"/><rect x="4" y="12" width="9" height="8" rx="1.5" fill="${pantD}"/>
  <path d="M-17,35 v-5 q0,-3 3,-3 h11 v8Z" fill="${boot}"/><path d="M17,35 v-5 q0,-3 -3,-3 h-11 v8Z" fill="${boot}"/><rect x="-17" y="33" width="14" height="2.5" fill="#1c1e22"/><rect x="3" y="33" width="14" height="2.5" fill="#1c1e22"/>`;
 const torso=`<path d="M-21,-44 Q-21,-50 -13,-51 L13,-51 Q21,-50 21,-44 L19,0 L-19,0Z" fill="${p.shirt}"/><path d="M8,-51 L13,-51 Q21,-50 21,-44 L19,0 L10,0Z" fill="${p.shirtD}" opacity=".55"/>
  <rect x="-19" y="-4" width="38" height="5" fill="#2a2a2a"/><rect x="-3" y="-4.5" width="6" height="6" rx="1" fill="#8a8f96"/>
  ${p.pockets?`<rect x="-15" y="-38" width="10" height="11" rx="1.5" fill="${p.shirtD}" opacity=".7"/><rect x="5" y="-38" width="10" height="11" rx="1.5" fill="${p.shirtD}" opacity=".7"/><rect x="-15" y="-38" width="10" height="3" fill="${p.collar}"/><rect x="5" y="-38" width="10" height="3" fill="${p.collar}"/><rect x="6" y="-33" width="8" height="3" fill="#1f2a4d"/>`:""}
  ${p.pockets?`<path d="M0,-44 V-6" stroke="${p.shirtD}" stroke-width="1.2"/><circle cx="0" cy="-30" r="1" fill="#1f2a4d"/><circle cx="0" cy="-20" r="1" fill="#1f2a4d"/><circle cx="0" cy="-10" r="1" fill="#1f2a4d"/>`:`<path d="M-6,-50 Q0,-44 6,-50" stroke="${p.shirtD}" stroke-width="2" fill="none"/>`}
  ${p.pockets?`<path d="M-11,-51 L0,-43 L-3,-38 L-12,-46Z M11,-51 L0,-43 L3,-38 L12,-46Z" fill="${p.collar}"/>`:""}`;
 const har=p.harness?`<path d="M-12,-50 L-9,-4 M12,-50 L9,-4 M-17,-22 L17,-22" stroke="#ff6a13" stroke-width="5" fill="none"/><path d="M-12,-50 L-9,-4 M12,-50 L9,-4" stroke="#1c1e22" stroke-width="1" stroke-dasharray="2 3" fill="none"/><rect x="-5" y="-26" width="10" height="8" rx="1.5" fill="#8a8f96" stroke="#55595e"/><rect x="-11" y="-36" width="5" height="4" fill="#8a8f96"/><rect x="6" y="-36" width="5" height="4" fill="#8a8f96"/>`:"";
 const strap=p.strap?`<path d="M-13,-51 L-15,-14" stroke="#1c1e22" stroke-width="5"/><rect x="-18" y="-34" width="6" height="5" rx="1" fill="#55595e"/>`:"";
 const arm=(c,side)=>`<g class="arm ${c}" transform="rotate(${side*12})"><rect x="-5.5" y="0" width="11" height="${p.short?16:30}" rx="5" fill="${p.sleeve}"/>${p.short?`<rect x="-5.5" y="12" width="11" height="4" fill="${p.cuff}"/><rect x="-4.5" y="15" width="9" height="16" rx="4" fill="${p.skin}"/>`:`<rect x="-5.5" y="0" width="${side>0?11:4}" height="30" rx="4" fill="#000" opacity=".08"/>`}
  <rect x="-5" y="28" width="10" height="5" rx="2" fill="${p.gloveB}"/><circle cx="0" cy="36" r="6" fill="${p.glove}"/><path d="M-4,38 q4,3 8,0" stroke="${p.gloveB}" stroke-width="1.5" fill="none"/>${c==="armR"&&tl?`<g transform="translate(0,34) rotate(90)">${tool(tl,p.tc)}</g>`:""}</g>`;
 const kdy=kneel?16:0;
 const phones=o.phones?`<path d="M-20,-78 Q-21,-106 0,-106 Q21,-106 20,-78" stroke="#1c1e22" stroke-width="4" fill="none"/><rect x="-24" y="-84" width="9" height="15" rx="4" fill="#d7332b"/><rect x="15" y="-84" width="9" height="15" rx="4" fill="#d7332b"/><rect x="-22" y="-82" width="3" height="11" rx="1.5" fill="#fff" opacity=".3"/>`:"";
 return `<g transform="translate(${x},${y}) scale(${flip?-s:s},${s})"><ellipse cx="0" cy="${kneel?20:35}" rx="20" ry="3.5" fill="#000" opacity=".15"/><g class="c c-${o.k||""} ${pose}"><g class="body" transform="translate(0,${-34+kdy})">${legs}
 ${torso}${har}${strap}
 <g transform="translate(-22,-46)">${arm("armL",1)}</g><g transform="translate(22,-46)">${arm("armR",-1)}</g>
 <g class="head">${face(p)}${hair(p)}${phones}</g></g></g></g>`}
function avatar(i,name){const p=look(name,i);return `<svg viewBox="-30 -146 60 60">${ch(p,{x:0,y:0})}</svg>`}
