'use strict';
// Interface pictograms, sharing one stroke width and view box.
const glyphs={
 salon:'<circle cx="6" cy="17" r="3"/><circle cx="17.5" cy="17" r="3"/><path d="m8.3 15 11-12M15.3 15 5 3M18 7v5m-2.5-2.5h5"/><circle cx="12" cy="11" r=".7"/>',
 gear:'<path d="m9 4 1-2h4l1 2 2 1 2.5.2 2 3.6-1.2 2v2.4l1.2 2-2 3.6L17 19l-2 1-1 2h-4l-1-2-2-1-2.5-.2-2-3.6 1.2-2v-2.4l-1.2-2 2-3.6L7 5z"/><circle cx="12" cy="12" r="3.6"/>',
 expand:'<path d="M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5"/>',
 reset:'<path d="M3 10a9 9 0 1 1 1.6 7M3 4v6h6"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
 hand:'<path d="M8 12V6a1.6 1.6 0 0 1 3.2 0V4a1.6 1.6 0 0 1 3.2 0v2a1.6 1.6 0 0 1 3.2 0v2a1.6 1.6 0 0 1 3.2 0v7c0 8-10 9-13 4L3 13a1.8 1.8 0 0 1 2.5-2.4L8 13m3.2-7v5m3.2-5v5m3.2-3v4"/>',
 compare:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/>',
 list:'<path d="M9 6h12M9 12h12M9 18h12M2 6l1 1 2-2M2 12l1 1 2-2M2 18l1 1 2-2"/>',
 quote:'<path fill="currentColor" stroke="none" d="M2 15q0-9 9-11v3q-5 2-5 6c7-3 7 8 1 8q-5 0-5-6m11 0q0-9 9-11v3q-5 2-5 6c7-3 7 8 1 8q-5 0-5-6"/>',
 bulb:'<path d="M9 17c0-3-4-3-4-8A7 7 0 0 1 19 9c0 5-4 5-4 8zM10 21h4M12 17v-6"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 zoom:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5M7.5 10.5h6M10.5 7.5v6"/>',
 check:'<path d="m5 12 5 5L20 7"/>',
 touch:'<path d="M9 14V7a2 2 0 1 1 4 0v4l6 1.5q2 1 1 4l-1 5H9L4 15q-1-4 2-3zM5 8a6 6 0 1 1 12 0"/>'
};
const glyph=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+glyphs[k]+'</svg>';
document.querySelectorAll('[data-symbol]').forEach(el=>el.innerHTML=glyph(el.dataset.symbol));
const faceTool=k=>k==='facial'||k==='cotton';
const isShort=i=>i===3||i===4;
// Each stencil follows the cheeks and brow line. Eyes, brows, lips and nostrils are holes.
function faceStencil(a){
 if(a.face)return a.face;
 const short=isShort(a.i);
 const [x,eye,y,rx,ry,width]=[
 [269,192,212,80,122,45],[271,189,208,79,122,44],[268,196,219,77,115,44],
 [273,184,219,92,118,46],[270,187,219,91,118,47],[261,187,206,76,124,44]
 ][a.i];
 const sheet=newCanvas(),c=sheet.getContext('2d',{willReadFrequently:true});
 const oval=(X,Y,w,h,rot=0)=>{c.beginPath();c.ellipse(X,Y,w,h,rot,0,Math.PI*2);c.fill()};
 c.fillStyle='white';oval(x,y,rx,ry);
 c.globalCompositeOperation='destination-out';
 oval(x-width,eye-13,43,30,-.09);oval(x+width,eye-13,43,30,.09);
 oval(x,eye+50,26,11);oval(x,279,short?66:52,short?32:25);
 if(short){oval(x,345,93,34);c.fillRect(0,0,512,a.i===4?147:116)}
 c.drawImage(a.matteCanvas,0,0);
 const pixels=c.getImageData(0,0,512,512).data,targets=[];
 for(let yy=6;yy<355;yy+=9)for(let xx=110;xx<407;xx+=9){
   if(pixels[(yy*512+xx)*4+3]>210)targets.push({x:xx,y:yy,id:yy*512+xx})
 }
 const tex=c.createImageData(512,512),d=tex.data;
 for(let i=0;i<d.length;i+=4){
   if(!pixels[i+3])continue;
   const lum=a.pixels[i+1]*.72+a.pixels[i]*.28;
   const v=.61+lum/410+(rng(i)-.5)*.055;
   d[i]=172*v;d[i+1]=203*v;d[i+2]=172*v;d[i+3]=pixels[i+3]*.89;
 }
 c.putImageData(tex,0,0);
 return a.face={sheet,pixels,targets,bubbles:targets.filter(t=>t.x%18===2&&t.y%18===6)}
}
function drawFace(a,s){
 if(!s.faceMask.length)return;
 const {sheet,targets}=faceStencil(a),covered=new Set(s.faceMask);
 lx.clearRect(0,0,512,512);
 for(let t of targets)if(covered.has(t.id))stamp(lx,t,12);
 lx.globalCompositeOperation='source-in';lx.drawImage(sheet,0,0);
 lx.globalCompositeOperation='source-over';ctx.save();ctx.filter='blur(.65px)';ctx.drawImage(layer,0,0);ctx.restore();lx.clearRect(0,0,512,512)
}
function onFace(a,p){
 const x=Math.floor(p.x),y=Math.floor(p.y);
 return x>=0&&x<512&&y>=0&&y<512&&faceStencil(a).pixels[(512*y+x)*4+3]>120
}
function drawRoots(a,s){
 if(!s.roots.length)return;
 lx.clearRect(0,0,512,512);
 for(let id of s.roots){const t=a.map.get(id);if(t)stamp(lx,t,31)}
 lx.globalCompositeOperation='source-in';lx.drawImage(colorLayer(a,s.rootShade||people[a.i].hair,false),0,0);
 lx.globalCompositeOperation='source-over';ctx.globalAlpha=.37;ctx.drawImage(layer,0,0);ctx.globalAlpha=1;lx.clearRect(0,0,512,512)
}
// Cut data holds the actual depth of every snip. The camera and input use
// the same coordinates even while the browser or tablet changes orientation.
let zone=0,closeUp=true,historyCuts=[];
const strokeCuts=new Set();
function sections(i){return isShort(i)?['Tepe']:['Sol uç','Sağ uç','Tepe']}
function locksFor(a){
 if(a.locks)return a.locks;
 const short=isShort(a.i),bob=a.i===2,locks=[];
 
 const bounds=a.variant.includes('straight')?
 [[[75,218],[312,454]],[[49,211],[331,476]],[[117,203],[332,420]],[],[],[[66,211],[322,450]]][a.i]:
 [[[22,222],[305,480]],[[8,219],[310,504]],[[106,202],[336,435]],[],[],[[49,222],[310,466]]][a.i];
 const make=(side,L,R,count,top)=>{
   const w=(R-L)/count;
   for(let n=0;n<count;n++){
     const lo=L+n*w,x=lo+w/2;
     let edge=top?0:511;
     const step=top?1:-1;
     while(edge>=0&&edge<512&&a.matte[edge*512+Math.floor(x)]<135)edge+=step;
     if(top&&(edge>=100||edge<0))continue;
     const center=top?edge+(short?26:14):bob?Math.min(329,Math.max(307,edge-14)):459;
     locks.push({id:locks.length,x,y:center,edge,lo,w,side,top,bob,
       band:top?short?21:14:bob?17:34});
   }
 };
 if(!short)bounds.forEach(([l,r],i)=>make(i,l,r,bob?8:11,false));
 make(short?0:2,short?163:178,short?377:352,short?16:12,true);
 return a.locks=locks
}
function cutTargets(a){return locksFor(a).filter(t=>t.top===isShort(a.i))}
function cutAway(a,s,p){
 if(p.y<265||!Object.keys(s.snips).length||isShort(a.i))return false;
 const t=locksFor(a).find(t=>!t.top&&p.x>=t.lo&&p.x<t.lo+t.w);
 if(!t||s.snips[t.id]==null)return false;
 return p.y>(t.bob?t.edge-5-22*s.snips[t.id]:493-68*s.snips[t.id])
}
function cutCount(a,s){return cutTargets(a).filter(t=>s.snips[t.id]!=null).length}
function cutPreview(a,s){
 if(!Object.keys(s.snips).length)return;
 const locks=locksFor(a),short=isShort(a.i);
 const dst=a.ends;
 // Crop the crown and bob along a piecewise smooth contour. The lower layers
 // of long hair reveal the photographed cape and the newly exposed ends.
 const snapshot=a.clipBase??=newCanvas(),x=snapshot.getContext('2d');
 x.drawImage(canvas,0,0);
 for(const t of locks){
   const d=s.snips[t.id];if(d==null)continue;
   
   // Each outermost lock also controls the fine strands at the silhouette.
   const first=locks[t.id-1]?.side!==t.side,last=locks[t.id+1]?.side!==t.side;
   let L=Math.round(t.lo),R=Math.round(t.lo+t.w);
   if(!t.top&&!t.bob){
     if(first)L=t.side===0?0:256;
     if(last)R=t.side===0?256:512
   }
   if(t.bob&&!t.top){
     if(first)L=t.side===0?72:327;
     if(last)R=t.side===0?207:462;
   }
   const previous=locks[t.id-1],next=locks[t.id+1];
   const depth=(n)=>n&&n.side===t.side?s.snips[n.id]??d:d;
   const dl=depth(previous),dr=depth(next);
   for(let j=L;j<R;j++){
     const k=clamp((j-t.lo)/t.w,0,1),offset=d+(k<.5?dl-d:dr-d)*Math.abs(k-.5);
     if(t.top){
       const end=short?96:75,shift=Math.round(((short?5:2)+offset*(short?17:8))*Math.min(1,(j- L+1)/(first?14:1),(R-j)/(last?14:1)));
       const start=clamp(t.edge-18,4,end-shift-6);
       ctx.drawImage(snapshot,j,start,1,end-start,j,start+shift,1,end-start-shift);
       ctx.drawImage(snapshot,j,3,1,Math.max(1,start-3),j,3,1,start+shift-3);
     }else if(t.bob){
       const shift=Math.round((5+offset*22)*Math.min(1,Math.max(0,j-328)/22+Number(j<256),Math.max(0,207-j)/18+Number(j>256)));
       ctx.drawImage(snapshot,j,260,1,100,j,260,1,100-shift);
       ctx.drawImage(snapshot,j,360,1,5,j,360-shift,1,shift)
     }else{
       // Reveal the cape at its original coordinates. Taper the last fibres
       // around the line the player actually drew, preserving their chosen dye.
       const fibre=rng(j+36);
       const rough=4*(fibre-.5)+2.6*Math.sin(j*.19)+1.7*Math.sin(j*.66)+6*fibre**6;
       const y0=Math.round(493-offset*68+rough);
       if(!dst){
        // Use the centre of the cape until the full plate arrives.
        ctx.drawImage(snapshot,243+j%36, y0,1,512-y0,j,y0,1,512-y0);
        continue
       }
       ctx.drawImage(dst.im,j,y0,1,512-y0,j,y0,1,512-y0);
       ctx.globalAlpha=.25;ctx.drawImage(dst.im,j,y0-4,1,4,j,y0-4,1,4);
       ctx.globalAlpha=.55;ctx.drawImage(dst.im,j,y0-2,1,2,j,y0-2,1,2);
       ctx.globalAlpha=1;
       if(a.matte[Math.min(511,y0-6)*512+j]>110){
        ctx.fillStyle='#280c2436';ctx.fillRect(j,y0,1,3);
        ctx.fillStyle='#280c2418';ctx.fillRect(j,y0+3,1,5)
       }
     }
   }
 }
}
function setCamera(){
 const a=getAsset(),cut=tool==='scissors'&&!before,face=(faceTool(tool)||isMakeup(tool))&&!before;
 $('mirror').classList.toggle('crown',cut&&(isShort(data.current)||zone===2));
 let scale=1,x=256,y=256;
 if(cut&&a&&closeUp){
   const top=isShort(a.i)||zone===2;
   scale=top?1.84:a.i===2?2.45:2.02;
   x=top?268:zone===0?134:382;
   y=top?53:a.i===2?307:442;
 }else if(face&&closeUp){scale=isMakeup(tool)?2.12:1.55;x=266;y=isMakeup(tool)?227:212}
 const X=clamp(256-x*scale,512*(1-scale),0),Y=clamp(256-y*scale,512*(1-scale),0);
 $('portrait').style.transform='translate('+X/5.12+'%,'+Y/5.12+'%) scale('+scale+')';
 $('zoom').hidden=$('zoomLabel').hidden=!(cut||face);
 $('zoomLabel').textContent=(cut?sections(data.current)[zone]:isMakeup(tool)?'Makyaj':'Yüz bakımı')+' · '+Number(scale.toFixed(1)).toLocaleString('tr-TR')+'×';
 $('zoom').setAttribute('aria-pressed',String(closeUp))
}
function snip(a,s,p){
 const targets=locksFor(a).filter(t=>t.side===zone);
 const target=targets.find((t,i)=>p.x>=t.lo-(i===0?9:0)&&p.x<t.lo+t.w+(i===targets.length-1?9:0)&&Math.abs(p.y-t.y)<=t.band+(t.top?19:8));
 if(!target)return;
 const id=target.id;
 if(painting&&strokeCuts.has(id))return;
 if(painting)strokeCuts.add(id);
 const depth=clamp(.5+(p.y-target.y)*(target.top?1:-1)/(target.band*2),0,1);
 if(historyCuts!==s.snipOrder)historyCuts=s.snipOrder??=Object.keys(s.snips).map(Number);const previous=s.snips[id];
 if(previous!=null&&depth<=previous+.035)return;
 historyCuts.push({id,previous});s.snips[id]=depth;
 if(data.effects&&!reducedMotion.matches)dropLock(a,p);
 $('undo').disabled=false;
 store();requestDraw()
}
function undoSnip(){
 const s=state(),entry=historyCuts.pop();
 if(entry==null)return;
 const {id,previous}=typeof entry==='number'?{id:entry}:entry;
 if(previous==null)delete s.snips[id];else s.snips[id]=previous;
 const lock=locksFor(getAsset()).find(t=>t.id===id);
 if(lock&&zone!==lock.side){zone=lock.side;setCamera();renderOptions()}
 $('undo').disabled=!historyCuts.length;
 store();requestDraw()
}
function dropLock(a,p){
 const sample=clamp(Math.round(p.y),0,511)*512+clamp(Math.round(p.x),0,511),src=a.pixels;
 const ink='rgb('+src[sample*4]+','+src[sample*4+1]+','+src[sample*4+2]+')';
 const el=document.createElement('div');el.className='clipping';if(!el.animate)return;
 el.style.cssText='top:'+p.screenY+'px;left:'+p.screenX+'px;color:'+ink;
 $('particles').append(el);
 el.animate([{transform:'translate(-50%,0) rotate(0deg)'},{transform:'translate('+Math.round(Math.random()*56-28)+'px,125px) rotate(80deg)',opacity:0}],{duration:610,easing:'ease-in'}).onfinish=()=>el.remove()
}
function remainingSoap(a,s){
 const ids=new Set([...s.foam,...s.cream,...s.massage]);
 return [...a.tiles.filter(t=>ids.has(t.id)),...s.faceFoam.map(id=>({x:id%512,y:id>>9,id}))]
}
function guides(a,s){
 const c=$('guides').getContext('2d');c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,512,512);
 if(before)return;
 if(tool==='scissors'){
  for(const t of locksFor(a)){
   if(t.side!==zone)continue;
   const done=s.snips[t.id]!=null;
   c.fillStyle=done?'#125341d9':'#351c3299';c.strokeStyle=done?'#b3ffe2':'#ffefc7';
   const w=t.w-1;
   const y=done?t.y+(s.snips[t.id]-.5)*(t.top?1:-1)*2*t.band:t.y;
   if(!done){c.fillStyle='#ffd3970c';c.fillRect(t.lo,t.y-t.band,t.w,t.band*2)}
   c.beginPath();c.moveTo(t.lo+1,y);c.lineTo(t.lo+w-1,y);
   c.lineWidth=2.7;c.strokeStyle='#33152a99';c.stroke();
   c.lineWidth=1.4;c.strokeStyle=done?'#93f8c9':'#fff3d2';c.stroke();
   if(done){c.fillStyle='#205248c4';c.beginPath();c.arc(t.x,y-6,3.3,0,7);c.fill();c.beginPath();c.moveTo(t.x-1.7,y-6);c.lineTo(t.x-.3,y-4.7);c.lineTo(t.x+2,y-7.2);c.lineWidth=1;c.stroke()}
  }
 }else if(isMakeup(tool)){
  makeupGuides(c,a,s)
 }else if(tool==='rinse'&&s.rinseTotal&&residue(s)&&(focusedHint||residue(s)<=Math.max(8,s.rinseTotal*.2))){
  c.lineWidth=1.45;c.strokeStyle='#ecfdff';c.shadowColor='#12384f';c.shadowBlur=4;
  for(const t of remainingSoap(a,s)){c.beginPath();c.arc(t.x,t.y,5,0,7);c.stroke()}
 }else if(focusedHint||tool==='roots'||tool==='massage'){
  const g=currentGoal(),k=focusedHint&&g?g.tool:tool;
  if(!k||k==='scissors'||k==='lift')return;
  const targets=targetTiles(a,k),done=new Set(s.coverage);
  const remaining=targets.filter(t=>k==='cotton'?s.faceMask.includes(t.id):!done.has(t.id));
  c.lineWidth=1.4;c.strokeStyle='#fff4cb';c.shadowColor='#411732';c.shadowBlur=4;
  for(let i=0;i<remaining.length;i+=remaining.length>100?4:1){
    const t=remaining[i];c.beginPath();c.arc(t.x,t.y,3,0,Math.PI*2);c.stroke()
  }
 }
}
