'use strict';
// Studio backdrop in portrait space. Feather the wall key through fine flyaways.
let studio;
function heartStudio(){
 if(studio)return studio;
 studio=newCanvas(); const c=studio.getContext('2d');
 let g=c.createLinearGradient(0,0,165,512);
 g.addColorStop(0,'#ffdeeb');g.addColorStop(.56,'#f9bfd5');g.addColorStop(1,'#e89cba');
 c.fillStyle=g;c.fillRect(0,0,512,512);
 const heart=new Path2D('M0 9 C-3 6 -11 1 -10 -5 C-9 -11 -3 -11 0 -6 C4 -12 11 -10 10 -4 C10 1 5 5 0 9');
 for(let i=0;i<74;i++){
  const x=rng(441+i)*512,y=rng(791-i)*458,r=.4+2.6*rng(531+i)**2;
  c.save();c.translate(x,y);c.rotate((rng(i)-.5)*.82);c.scale(r,r);
  c.globalAlpha=.18+.35*rng(i+89);c.fillStyle=i%3?'#fff9ee':'#df568c';
  if(i%4)c.filter='blur('+Math.round(1+rng(i+211)*5)+'px)';
  if(i%7===0){c.lineWidth=.8;c.strokeStyle='#fff';c.stroke(heart)}else c.fill(heart);
  c.restore();
 }
 for(const [x,y,r,d] of [[56,75,2.5,-.28],[439,115,2.3,.22],[104,22,.93,.14],[29,258,1.4,-.21],[479,324,1.65,.25],[383,42,1.1,-.15]]){
  c.save();c.translate(x,y);c.rotate(d);c.scale(r,r);c.fillStyle='#fff9f4aa';c.fill(heart);c.restore();
 }
 return studio
}
function withStudio(img,i) {
 if(i!==5)return img;
 const c=newCanvas(),x=c.getContext('2d',{willReadFrequently:true});
 x.drawImage(img,0,0,512,512);const frame=x.getImageData(0,0,512,512),d=frame.data;
 for(let j=0;j<d.length;j+=4){
   const key=clamp((d[j+2]-145)/68,0,1)*clamp((d[j+1]-121)/70,0,1)*clamp((d[j+2]-d[j]+48)/34,0,1);
   d[j+3]=255*(1-key);
 }
 x.putImageData(frame,0,0);x.globalCompositeOperation='destination-over';x.drawImage(heartStudio(),0,0);
 return c
}
// Keep the original eyes, skin, expression and cape throughout the entire service.
function prepareBefore(a,photo){
 const plate=newCanvas(),x=plate.getContext('2d');
 x.drawImage(withStudio(photo,a.i),0,0,512,512);
 const guard=newCanvas(),g=guard.getContext('2d');
 const bounds=[
 'M206 137 Q214 77 261 81 Q322 82 330 139 L357 227 352 302 303 409 315 530 206 530 216 404 176 293 176 201Z',
 'M204 143 Q214 83 266 85 Q313 87 323 142 L357 207 347 303 309 399 318 530 216 530 225 396 190 295 189 201Z',
 'M185 141 Q212 54 289 100 L331 177 356 270 333 318 326 342 400 366 532 361 532 530 -20 530 -20 361 211 359 203 320 161 230Z',
 'M-20 173 L142 172 165 194 185 142 Q221 48 341 117 L375 186 397 179 530 180 530 530 -20 530Z',
 'M-20 196 L145 194 166 202 181 161 219 141 333 139 362 160 382 202 406 192 530 190 530 530 -20 530Z',
 'M200 142 Q208 65 260 72 Q313 74 326 138 L344 225 341 299 308 401 309 530 209 530 210 411 170 291 174 208Z'
 ];
 g.fill(new Path2D(bounds[a.i]));
 x.globalCompositeOperation='destination-out';x.filter='blur(5px)';x.drawImage(guard,0,0);
 x.filter='none';x.globalCompositeOperation='destination-over';x.drawImage(a.im,0,0,512,512);
 a.before=plate;
}
const stamps=new Map();
function stamp(x,t,r,amount=1){
 let c=stamps.get(r);
 if(!c){c=document.createElement('canvas');c.width=c.height=2*r;let b=c.getContext('2d'),g=b.createRadialGradient(r,r,0,r,r,r);
 g.addColorStop(0,'white');g.addColorStop(.39,'#fffffff5');g.addColorStop(.77,'#ffffff62');g.addColorStop(1,'#fff0');
 b.fillStyle=g;b.fillRect(0,0,r*2,r*2);stamps.set(r,c)}
 x.globalAlpha=amount;x.drawImage(c,t.x-r,t.y-r);x.globalAlpha=1
}
function drawCondition(a,s){
 if(!a.before||s.repairedAll)return;
 if(!s.cleaned.length&&!s.repaired.length&&!s.cleanedAll){ctx.drawImage(a.before,0,0);return}
 const short=a.i===3||a.i===4;
 // Remove grease mostly at the roots. Repair closes the remaining dry ends.
 lx.clearRect(0,0,SIZE,SIZE);lx.drawImage(a.before,0,0);
 lx.globalCompositeOperation='destination-out';
 if(s.cleanedAll){
  const g=lx.createLinearGradient(0,0,0,short?185:400);
  g.addColorStop(0,short?'#0009':'#000b');g.addColorStop(1,short?'#0007':'#0001');
  lx.fillStyle=g;lx.fillRect(0,0,SIZE,SIZE)
 }else for(const id of s.cleaned){let t=a.map.get(id);if(t)stamp(lx,t,39,short?.21:.07+.26*clamp(1-t.y/360,0,1))}
 for(const id of s.repaired){let t=a.map.get(id);if(t)stamp(lx,t,49)}
 lx.globalCompositeOperation='source-over';ctx.drawImage(layer,0,0);lx.clearRect(0,0,SIZE,SIZE);
}
// Optical treatments use brightness and fine detail in each real lock.
function film(a,kind){
 if(a[kind])return a[kind];
 const out=newCanvas(),x=out.getContext('2d'),frame=x.createImageData(SIZE,SIZE),d=frame.data,p=a.pixels;
 for(let j=0;j<a.m.length;j++){
   if(!a.m[j])continue;
   const k=j*4,L=p[k]*.3+p[k+1]*.6+p[k+2]*.1;
   let bright=clamp((L-24)/140,0,1),contrast=clamp((L-((p[k-7]||L)+(p[k+9]||L))*.5)/60,0,1);
   if(kind==='gloss'){
    d[k]=255;d[k+1]=231;d[k+2]=206;
    d[k+3]=a.m[j]*(.012+.18*bright*bright+.24*contrast)
   }else if(kind==='wetFilm'){
    d[k]=12;d[k+1]=10;d[k+2]=15;d[k+3]=a.m[j]*(.46-.23*bright-.20*contrast);
   }else{
    d[k]=d[k+1]=d[k+2]=255;d[k+3]=255*clamp(.07+bright*.38+contrast*.19,0,1);
   }
 }
 x.putImageData(frame,0,0);return a[kind]=out
}
function treatment(a,ids,kind,strength){
 if(!ids.length)return;
 lx.clearRect(0,0,SIZE,SIZE);
 for(const id of ids){let t=a.map.get(id);if(t)stamp(lx,t,36)}
 lx.globalCompositeOperation='source-in';lx.drawImage(film(a,kind),0,0);
 lx.globalCompositeOperation='source-over';ctx.globalAlpha=strength;ctx.drawImage(layer,0,0);ctx.globalAlpha=1;
 lx.clearRect(0,0,SIZE,SIZE)
}
function drawWet(a,s){
 treatment(a,s.wet,'wetFilm',1);
 if(!data.effects||!s.wet.length||s.cream.length||s.foam.length)return;
 lx.clearRect(0,0,SIZE,SIZE);
 for(const id of s.wet){
   const t=a.map.get(id);if(!t||rng(id+7)>.26)continue;
   const x=t.x+12*rng(id+17)-6,y=t.y+16*rng(id+15)-8,r=.85+1.45*rng(id+8);
   const g=lx.createRadialGradient(x-.4*r,y-.62*r,0,x,y,1.4*r);
   g.addColorStop(0,'#fffffff0');g.addColorStop(.26,'#e3eff54d');
   g.addColorStop(.64,'#210f1466');g.addColorStop(1,'#e7f9ff99');
   lx.fillStyle=g;lx.beginPath();lx.ellipse(x,y,r,r*1.42,0,0,2*Math.PI);lx.fill()
 }
 clipLayer(a)
}
function drawShine(a,s){treatment(a,s.combed,'gloss',.38);treatment(a,s.shine,'gloss',.95)}
function coloredTileLayers(a,obj,highlight){
 const groups={};for(const [id,c] of Object.entries(obj)){(groups[c]??=[]).push(Number(id))}
 for(const [c,ids] of Object.entries(groups)){
   lx.clearRect(0,0,SIZE,SIZE);
   if(ids.length>=a.tiles.length*.97){lx.fillStyle="white";lx.fillRect(0,0,512,512)}
   else for(const id of ids){let t=a.map.get(id);if(t)stamp(lx,t,41)}
   if(highlight){lx.globalCompositeOperation='destination-in';lx.drawImage(film(a,'ridges'),0,0)}
   lx.globalCompositeOperation='source-in';lx.drawImage(colorLayer(a,c,highlight),0,0);
   lx.globalCompositeOperation='source-over';ctx.globalAlpha=highlight?.45:.68;ctx.drawImage(layer,0,0);ctx.globalAlpha=1
 }
 lx.clearRect(0,0,SIZE,SIZE)
}
function drawStylePreview(a,s){
 const w=s.styleWork;if(!w||w.from!==a.variant)return;
 const b=cachedAsset(a.i,w.target);if(!b)return;
 lx.clearRect(0,0,SIZE,SIZE);
 for(let id of w.ids){const t=a.map.get(id);if(t)stamp(lx,t,54)}
 lx.globalCompositeOperation='source-in';lx.drawImage(b.im,0,0,SIZE,SIZE);
 lx.globalCompositeOperation='source-over';ctx.drawImage(layer,0,0);lx.clearRect(0,0,SIZE,SIZE)
}
