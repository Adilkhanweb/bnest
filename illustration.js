(()=>{
const rect=(x,y,w,h,r=5)=>`M${x+r} ${y}h${w-r*2}a${r} ${r} 0 0 1 ${r} ${r}v${h-r*2}a${r} ${r} 0 0 1 -${r} ${r}h-${w-r*2}a${r} ${r} 0 0 1 -${r} -${r}v-${h-r*2}a${r} ${r} 0 0 1 ${r} -${r}Z`
const disk=(x,y,r)=>`M${x-r},${y}a${r},${r} 0 1 0 ${2*r},0a${r},${r} 0 1 0 -${2*r},0Z`
const bolt=(x,y,r,h,n)=>Array.from({length:n},(_,i)=>disk(x+Math.cos(6.283185*i/n)*r,y+Math.sin(6.283185*i/n)*r,h)).join('')
const parts=[
['b','M12 12H209Q217 12 217 20V51Q217 59 209 59H89Q59 59 59 89V177Q59 184 52 184H18Q12 184 12 178Z'+rect(31,30,84,12,6)+disk(191,35,8)+disk(35,158,8),-18,-13],
['s',disk(145,144,78)+disk(145,144,43)+bolt(145,144,60,6.5,8),-38,34],
['o',disk(145,144,37)+disk(145,144,13),6,-66,27],
['b',rect(225,12,48,210,9)+rect(242,34,14,75,7)+rect(242,125,14,75,7),-65,4],
['s','M287 12H476Q485 12 485 21V66Q485 73 477 73H399Q372 73 372 100V124Q372 133 364 133H290Q280 133 280 123V20Q280 12 287 12Z'+rect(303,32,107,14,7)+disk(455,43,10)+disk(326,95,19),13,-12],
['o',rect(379,80,106,53,10)+disk(402,106,9)+rect(423,100,46,12,6),34,-26],
['b','M288 140H478Q485 140 485 147V267Q485 274 478 274H447Q439 274 439 266V216Q439 184 407 184H288Q280 184 280 176V148Q280 140 288 140Z'+disk(304,162,8)+rect(330,156,88,12,6)+disk(462,250,7),61,-59,37],
['o',rect(12,191,47,157,8)+rect(29,238,13,91,6.5)+disk(35.5,214,9),-33,30],
['b','M75 229H232Q241 229 241 238V266Q241 274 232 274H162Q146 274 146 290V339Q146 348 137 348H75Q66 348 66 339V238Q66 229 75 229Z'+disk(106,307,22)+rect(86,245,81,13,6.5)+disk(215,251,8),-10,63,16],
['s',rect(153,281,115,67,9)+disk(178,314,12)+disk(243,314,12),-5,34],
['s',disk(355,269,78)+disk(355,269,44)+bolt(355,269,60,6,8),35,57],
['b',disk(355,269,38)+disk(355,269,13),52,12,18],
['o',rect(440,281,45,67,8)+disk(462,315,11),56,23],
['b',rect(248,229,24,45,6)+disk(260,241,4),-5,55]
]
const palette={b:['#588cff','#124bfc','#0625ac','#315ef2','#081983'],s:['#ffffff','#d6e2fa','#93a5c8','#bbc9e5','#6b83b0'],o:['#ffae55','#ff6315','#c33b00','#ff7021','#ad3204'],p:['#fafcff','#e2ebfb','#b6c4df','#cedaf0','#899fc3']}
const plane='matrix(.91 -.46 .67 .595 18 274)'
let defs='',shapes='',base='',guide=''
for(const [key,c] of Object.entries(palette)){
  defs+=`<linearGradient id="top${key}" x2=".78" y2="1"><stop stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><linearGradient id="edge${key}"><stop stop-color="${c[2]}"/><stop offset=".26" stop-color="${c[3]}"/><stop offset=".49" stop-color="${c[2]}"/><stop offset=".55" stop-color="${c[4]}"/><stop offset=".87" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[4]}"/></linearGradient>`
}
const use=(i,y,fill,more='')=>`<use href="#part${i}" y="${y}" fill="${fill}" ${more}/>`
function solid(i,k,p,z,h){
  defs+=`<path id="part${i}" transform="${plane}" d="${p}" fill-rule="evenodd"/>`
  let layers=''
  for(let j=h;j>=1;j--)layers+=use(i,j-z,'url(#edge'+k+')')
  return layers+use(i,-z,'url(#top'+k+')','stroke="#fff" stroke-width="1" stroke-opacity=".54"')
}
base=solid(99,'p',rect(3,3,491,354,6),0,9)
parts.forEach(([key,d,x,y,h=0],i)=>{
 let body=solid(i,key,d,h+13,13)
 guide+=use(i,0,'#cad9f3','stroke="#8198c1" stroke-dasharray="4 4"')
 shapes+=`<g class="piece" style="--dx:${x}px;--dy:${y}px;--delay:${(i%6)*38}ms">${use(i,3,'#233e77',h?'filter="url(#fl)" opacity=".38"':'filter="url(#sh)" opacity=".62"')}${body}</g>`
})
document.querySelector('#model').innerHTML=`<svg class="assembly" xmlns="http://www.w3.org/2000/svg" viewBox="-40 -14 800 572" aria-hidden="true">
<defs>${defs}<filter id="fl" x="-75%" y="-75%" width="250%" height="250%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="sh" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="bg" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="20"/></filter></defs>
<g stroke="#a8bad5" fill="none" stroke-width="1"><path d="M-20 293 506 27M-20 240 299 557M423 2 751 293M195 521 741 245" stroke-dasharray="5 6"/>
<path d="m-5 253 453-229M-11 246l12 14M441 17l13 14M498 30l241 214M503 23l-10 14m240 214 12-14"/></g>
<g fill="#51698c" font-size="15" font-family="monospace" text-anchor="middle"><text transform="translate(208 134) rotate(-26.8)">1 200 мм</text><text transform="translate(627 128) rotate(41.6)">850 мм</text></g>
${use(99,30,'#38527f','opacity=".28" filter="url(#bg)"')}${use(99,16,'#274478','opacity=".18" filter="url(#fl)"')}${base}${guide}${shapes}</svg>`
const art=document.querySelector('.art')
function set(v){
 art.classList.toggle('apart',!v)
 for(let id of ['after','before'])document.getElementById(id).setAttribute('aria-pressed',String((id==='after')===v))
}
document.querySelector('#before').onclick=()=>set(false)
document.querySelector('#after').onclick=()=>set(true)
const little=(id,html)=>document.getElementById(id).innerHTML=`<svg viewBox="0 0 320 165" aria-hidden="true">${html}</svg>`
little('letters',`<g transform="rotate(-9 160 80)"><g font-size="125" font-weight="800" letter-spacing="-8" fill="#173cc0"><text x="54" y="133">АБВ</text></g><text x="54" y="125" font-size="125" font-weight="800" letter-spacing="-8" fill="#356aff">АБВ</text><path d="M62 144h203M62 138v12m203-12v12" fill="none" stroke="#8296bc"/><circle cx="95" cy="82" r="6" fill="#ff721f"/></g>`)
little('panel',`<g transform="translate(58 11) scale(.41)"><rect width="498" height="360" fill="#c9d8f6"/>${parts.map(([k,d])=>'<path fill-rule="evenodd" fill="'+({b:'#2858f7',s:'#fff',o:'#ff7829'})[k]+'" d="'+d+'"/>').join('')}</g>`)
little('plot',`<g stroke="#2858f7" stroke-width="2" fill="none"><path d="M29 118C65 33 91 34 145 79S225 145 292 35" stroke-width="4"/><path d="m91 34 114 95"/><g fill="white">${[[91,34],[205,129],[29,118],[292,35]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="5"/>').join('')}</g></g><rect x="136" y="70" width="18" height="18" rx="2" fill="#ff7626" stroke="#fff" stroke-width="2"/><path fill="#19355a" stroke="#fff" stroke-width="3" d="m150 86 8 53 10-16 18 17 8-8-18-17 18-7Z"/>`)
})()
