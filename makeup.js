'use strict';
// Landmarks are measured on the six 512 px portraits. Eye anchors sit on the
// upper lashes. Lip anchors follow the corners, seam and Cupid's bow.
const features=[
 [[223,186],[313,187],[271,281,40,12,18,-5]],
 [[228,185],[318,185],[275,277,40,13,20,-4]],
 [[225,190],[314,192],[270,286,39,11,17,-4]],
 [[229,179],[317,179],[274,282,41,11,17,-2]],
 [[227,183],[317,182],[270,279,42,10,14,-2]],
 [[215,178],[306,184],[263,276,43,12,19,-3]]
];
const makeupTools={
 lipstick:{name:'Ruj',tab:'makeup',tip:'Bir renk seçip dudakların üzerinde kaydır.',
 colors:['Gül kurusu:ad455b','Nar çiçeği:dc344c','Kiraz:a60b33','Mürdüm:692342','Tarçın:b65739','Mercan:f27968']},
 shadow:{name:'Far',tab:'makeup',tip:'Renk seçip her iki göz kapağına ayrı ayrı dokun.',
 colors:['Lavanta:8856ba','Gül:bb4671','Bronz:a15b35','Altın:e49d36','Zümrüt:137566','Gece mavisi:344e9f']},
 blush:{name:'Allık',tab:'makeup',tip:'Bir renk seçip elmacık kemiklerinde gezdir.',
 colors:['Şeftali:ef815d','Pembe:f2548e','Gül kurusu:bd425d','Kayısı:e69455','Frambuaz:b72359','Bronz:ac522d']},
 liner:{name:'Eyeliner',tab:'makeup',tip:'Renk seçip kirpik çizgilerine dokun.',
 colors:['Siyah:170e16','Kahve:462323','Mor:55225a','Lacivert:162c65','Petrol:115353','Bordo:751432']}
};
const isMakeup=k=>Object.hasOwn(makeupTools,k);
let strength=70;
function chooseMakeup(k,s){
 const last=Object.values(s.makeup[k]||{}).at(-1);
 strength=last?.strength??70;
 chosenColor=last?.color||null
}
function makeupFraction(s,k){return Object.keys(s.makeup[k]||{}).length/(k==='lipstick'?1:2)}
function makeupOptions(k,s){
 const swatches=makeupTools[k].colors.map(pair=>{
  const [name,hex]=pair.split(':'),color='#'+hex,on=color===chosenColor;
  return '<button class="swatch '+(on?'selected':'')+'" data-shade="'+color+'" title="'+name+'" aria-label="'+name+'" aria-pressed="'+on+'"><i style="--c:'+color+'"></i></button>'
 }).join('');
 return '<div class="cosmetics"><div class="tones">'+swatches+'</div>'+
 '<div class="density"><label for="strength">Yoğunluk <output id="level">%'+strength+'</output></label>'+
 '<input type="range" id="strength" min="10" max="100" step="5" value="'+strength+'">'+
 '<button id="erase" '+(makeupFraction(s,k)?'':'disabled')+'>'+glyph('reset')+' Sil</button></div></div>'
}
function updateStrength(e){
 if(e.target.id!=='strength'||!isMakeup(tool))return;
 strength=Number(e.target.value);$('level').textContent='%'+strength;
 for(const part of Object.values(state().makeup[tool]||{}))part.strength=strength;
 requestDraw();store()
}
function adjustMakeup(b){
 if(b.dataset.shade){
  chosenColor=b.dataset.shade;
  for(const sw of $('options').querySelectorAll('[data-shade]')){
   const on=sw===b;sw.classList.toggle('selected',on);sw.setAttribute('aria-pressed',on)
  }
 }else if(b.id==='erase'){
  delete state().makeup[tool];store();renderOptions()
 }
 requestDraw()
}
function canPaintMakeup(s){
 if(s.faceMask.length||s.faceFoam.length){feedback('Önce yüzü temizle.');return false}
 if(!chosenColor){feedback('Önce bir renk seç.');return false}
 return true
}
function makeupTargets(a,k){
 const f=features[a.i];
 if(k==='lipstick')return [{id:0,x:f[2][0],y:f[2][1],w:48,h:23}];
 return f.slice(0,2).map(([x,y],id)=>k==='blush'?
 {id,x:x+(id?10:-10),y:y+43,w:35,h:27}:
 {id,x,y:y-(k==='shadow'?5:0),w:36,h:19})
}
function paintMakeup(a,s,p){
 for(const t of makeupTargets(a,tool)){
  if(((p.x-t.x)/t.w)**2+((p.y-t.y)/t.h)**2>1)continue;
  const parts=s.makeup[tool]??={};
  if(parts[t.id]?.color===chosenColor&&parts[t.id]?.strength===strength)return;
  parts[t.id]={color:chosenColor,strength};
  $('erase').disabled=false;store();requestDraw();return
 }
}
function makeupGuides(c,a,s){
 if(!chosenColor)return;
 c.save();c.strokeStyle='#fff5d9';c.lineWidth=1;c.shadowColor='#541e3f';c.shadowBlur=3;c.setLineDash([3,4]);
 for(const t of makeupTargets(a,tool)){
  if(s.makeup[tool]?.[t.id])continue;
  c.beginPath();c.ellipse(t.x,t.y,t.w-3,t.h-4,0,0,Math.PI*2);c.stroke()
 }
 c.restore()
}
// Cache small transparent pigment layers. Multiply preserves texture and
// highlights. A colour pass supplies saturation without flattening the face.
function pigment(a,k,t,color){
 const cache=a.cosmeticCache??=new Map(),key=k+t.id+color;
 if(cache.has(key))return cache.get(key);
 const tile=document.createElement('canvas');tile.width=120;tile.height=80;
 const c=tile.getContext('2d');c.translate(60,40);
 c.fillStyle=color;
 if(k==='lipstick'){
  const [,,w,h,b,r]=features[a.i][2];
  c.filter='blur(.95px)';
  c.beginPath();c.moveTo(-w,r);
  c.bezierCurveTo(-w*.52,r-4,-13,-h-2,0,-h+1);
  c.bezierCurveTo(12,-h-2,w*.6,r-4,w,r);
  c.bezierCurveTo(w*.64,b*.57,17,b+1,0,b);
  c.bezierCurveTo(-15,b,-.58*w,b*.71,-w,r);c.fill()
 }else if(k==='blush'){
  c.rotate(t.id?-.28:.28);c.scale(1,.73);
  const g=c.createRadialGradient(0,0,1,0,0,35);
  g.addColorStop(0,color);g.addColorStop(.45,color+'aa');g.addColorStop(1,color+'00');
  c.fillStyle=g;c.fillRect(-36,-36,72,72)
 }else{
  if(t.id===0)c.scale(-1,1);
  if(k==='liner'){
   c.fill(new Path2D('M-22 8 Q-4 -10 19 3 Q24 6 33 -2 Q28 7 21 7 Q-1 -6 -22 8'))
  }else{
   c.translate(0,5);
   const g=c.createLinearGradient(0,-18,0,5);
   g.addColorStop(0,color+'00');g.addColorStop(.56,color+'ce');g.addColorStop(1,color);
   c.filter='blur(2px)';c.fillStyle=g;
   c.fill(new Path2D('M-22 5 Q-12 -23 30 -13 L22 5 Q-2 -9 -22 5'))
  }
 }
 if(cache.size>20)cache.clear();cache.set(key,tile);return tile
}
function drawMakeup(a,s){
 for(const k of ['blush','shadow','lipstick','liner']){
  const parts=s.makeup[k];if(!parts)continue;
  for(const t of makeupTargets(a,k)){
   const entry=parts[t.id];if(!entry)continue;
   const tile=pigment(a,k,t,entry.color);
   const x=t.x-60,y=t.y-40;
   lx.clearRect(0,0,512,512);lx.drawImage(tile,x,y);
   lx.globalCompositeOperation='destination-out';lx.drawImage(a.matteCanvas,0,0);
   if(a.i===2&&t.id===1&&k!=='blush'){
    lx.fillStyle='black';lx.fill(new Path2D('M314 154 Q323 199 340 223 H400 V154Z'))
   }
   lx.globalCompositeOperation='source-over';
   const v=entry.strength/100;
   ctx.save();
   for(const [mode,weight] of (k==='liner'?[['source-over',.96]]:k==='blush'?[['multiply',.34],['color',.48]]:[['multiply',.57],['color',.76],['source-over',.13]])){
    ctx.globalCompositeOperation=mode;ctx.globalAlpha=v*weight;ctx.drawImage(layer,x,y,120,80,x,y,120,80)
   }
   ctx.restore();lx.clearRect(0,0,512,512)
  }
 }
}
