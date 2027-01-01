'use strict';
// Elastic guides in portrait coordinates, with depth for lift and recovery.
// Solve at 120 Hz so drag, inertia and settling do not depend on display refresh.
const GRID=19,NODE_COUNT=GRID*GRID,reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const field=()=>new Float32Array(NODE_COUNT);
const motion={person:null,a:null,x:field(),y:field(),z:field(),vx:field(),vy:field(),vz:field(),
 fx:field(),fy:field(),fz:field(),wet:field(),base:null,out:null,raf:0,last:0,acc:0,grab:null};
const coords=['x','y','z'];
function haltMotion(restore=false){
 if(motion.raf)cancelAnimationFrame(motion.raf);
 motion.raf=motion.acc=motion.last=0;motion.grab=null;
 for(const k of coords){motion[k].fill(0);motion['v'+k].fill(0);motion['f'+k].fill(0)}
 if(restore&&motion.base&&motion.person===getAsset()?.key)ctx.putImageData(motion.base,0,0);
 if(surface)surface.hidden=true;
 stage.classList.remove('grabbing');stage.dataset.hairMotion='settled'
}
function initMotion(a){
 if(motion.person===a.key)return;
 haltMotion();motion.person=a.key;motion.a=a;motion.base=null;motion.out=null;
 if(a.nearest)return;
 const short=a.i===3||a.i===4;
 a.nearest=new Int16Array(NODE_COUNT).fill(-1);a.edges=[];
 for(let t of a.tiles){
   const id=t.id;
   a.nearest[id]=id;
   const f=short?clamp(1-t.y/175,0,1):clamp((t.y-42)/(a.i===2?300:425),0,1);
   t.flex=short?.09+.48*f:.055+.945*f**.8;
   t.depth=18*Math.sqrt(Math.max(0,1-((t.x-256)/205)**2))*(1-.5*f);
   // Adjacent guide segments resist stretching more along the locks than across them.
   for(let n of [id-1,id-GRID]){
     const other=a.map.get(n);if(!other||Math.abs(t.x-other.x)>48)continue;
     const dx=t.x-other.x,dy=t.y-other.y,dz=t.depth-other.depth;
     a.edges.push({i:id,j:n,dx,dy,dz,len:Math.hypot(dx,dy,dz),along:short?n===id-1:n===id-GRID})
   }
 }
 for(let n=0;n<NODE_COUNT;n++)if(a.nearest[n]<0){
   let best=15;for(let t of a.tiles){
     const d=(t.id%GRID-n%GRID)**2+(((t.id/GRID)|0)-((n/GRID)|0))**2;
     if(d<best){a.nearest[n]=t.id;best=d}
   }
 }
}
function startMotion(){if(!motion.raf)motion.raf=requestAnimationFrame(physicsFrame)}
function motionCapture(a){
 if(!data.effects||reducedMotion.matches||before||document.hidden){haltMotion();return}
 initMotion(a);motion.wet.fill(0);for(let id of state().wet)motion.wet[id]=1;
 if(!motion.raf)return;
 if(gpu)gpu.update(a);
 else{fallbackSetup(a);motion.base=ctx.getImageData(0,0,SIZE,SIZE);motion.out??=ctx.createImageData(SIZE,SIZE)}
}
function kickHair(a,p,k){
 if(before||!data.effects||reducedMotion.matches)return;
 initMotion(a);
 const prev=lastPoint||p;
 let dx=p.x-prev.x,dy=p.y-prev.y,len=Math.hypot(dx,dy),side=p.x<256?-1:1;
 if(len>14){dx*=14/len;dy*=14/len}
 const blow=k==='dryer',brush=k==='comb'||k==='style',rinse=k==='rinse';
 if(blow){dx=side*17+dx*.25;dy=-7+dy*.18}
 else if(rinse){dy=12;dx*=.2}
 else if(len<1){dx=side*3;dy=brush?9:4}
 const rad=blow?126:brush?88:68;
 for(let t of a.tiles){
   const id=t.id,d2=(t.x-p.x)**2+(t.y-p.y)**2;if(d2>=rad*rad)continue;
   const weight=(1-d2/(rad*rad))**2*t.flex*(motion.wet[id]?.53:1)*(blow?3.4:brush?3:1.55);
   motion.vx[id]=clamp(motion.vx[id]+dx*weight,-160,160);
   motion.vy[id]=clamp(motion.vy[id]+dy*weight,-135,135);
   motion.vz[id]=clamp(motion.vz[id]+(blow?11:rinse?-7:3)*weight,-86,86)
 }
 if(!motion.raf){startMotion();motionCapture(a)}
}
function grabStart(a,p){
 if(before)return;
 if(!data.effects||reducedMotion.matches){feedback('Saç hareketi için hareket ayarlarını kontrol et.');return}
 if(!hit(a,p))return;
 initMotion(a);motion.grab={x:p.x,y:p.y,dx:0,dy:0};
 stage.classList.add('grabbing');startMotion();motionCapture(a)
}
function grabMove(p){
 const g=motion.grab;if(!g)return;
 g.dx=clamp(p.x-g.x,-78,78);g.dy=clamp(p.y-g.y,-90,90);startMotion()
}
function grabRelease(){
 if(motion.grab){motion.grab=null;stage.dataset.hairMotion='falling';startMotion()}
 stage.classList.remove('grabbing')
}
function solve(a,h){
 const m=motion,g=m.grab;
 for(const t of a.tiles){
   const i=t.id,f=t.flex,wet=m.wet[i],mass=1+.68*wet;
   const stiff=(108+240*(1-f))/mass,damp=Math.exp(-h*(12+6*(1-f)+wet*7));
   let w=0;
   if(g){let u=((t.x-g.x)/88)**2+((t.y-g.y)/115)**2;w=490*f*Math.max(0,1-u)**2/mass}
   const restZ=g?Math.min(28,Math.hypot(g.dx,g.dy)*.5):0;
   m.vx[i]=(m.vx[i]+h*(-stiff*m.x[i]+w*((g?.dx||0)*f-m.x[i])))*damp;
   m.vy[i]=(m.vy[i]+h*(-stiff*m.y[i]+w*((g?.dy||0)*f-m.y[i])+Math.max(0,m.z[i])*33))*damp;
   m.vz[i]=(m.vz[i]+h*(-stiff*m.z[i]+w*(restZ-m.z[i])))*damp;
   const cap=3+36*f;
   for(const k of coords)m[k][i]=clamp(m[k][i]+m['v'+k][i]*h,-cap,cap)
 }
 // Distance projection with small transverse coupling. The roots have low mobility.
 for(let pass=0;pass<2;pass++)for(const e of a.edges){
   const {i,j}=e;
   const x=e.dx+m.x[i]-m.x[j],y=e.dy+m.y[i]-m.y[j],z=e.dz+m.z[i]-m.z[j];
   const err=(1-e.len/Math.max(.01,Math.sqrt(x*x+y*y+z*z)))*(e.along?.36:.095);
   const ai=a.map.get(i).flex,aj=a.map.get(j).flex,r=ai/(ai+aj);
   const bond=e.along?.033:.015;
   const dx=err*x+bond*(x-e.dx),dy=err*y+bond*(y-e.dy),dz=err*z+bond*(z-e.dz);
   m.x[i]-=r*dx;m.y[i]-=r*dy;m.z[i]-=r*dz;
   m.x[j]+=(1-r)*dx;m.y[j]+=(1-r)*dy;m.z[j]+=(1-r)*dz
 }
}
function physicsFrame(now){
 const m=motion,a=m.a;
 if(!data.effects||reducedMotion.matches||before||document.hidden||m.person!==getAsset()?.key||!a){haltMotion(true);return}
 m.acc+=m.last?clamp((now-m.last)/1000,0,.05):1/60;m.last=now;
 const h=1/120;
 while(m.acc>=h){solve(a,h);m.acc-=h}
 let energy=0;
 for(let n=0;n<NODE_COUNT;n++){
   const id=a.nearest[n];if(id<0)continue;
   const z=m.z[id];
   m.fx[n]=m.x[id]+z*((id%GRID)-9)*.036;m.fy[n]=m.y[id]-z*.21;m.fz[n]=z;
   energy=Math.max(energy,Math.abs(m.fx[n])+Math.abs(m.fy[n])+Math.abs(z)+.05*(Math.abs(m.vx[id])+Math.abs(m.vy[id])))
 }
 if(!m.grab&&energy<.09){haltMotion(true);return}
 stage.dataset.hairMotion=m.grab?'lifting':'falling';
 if(gpu)gpu.draw();else if(m.base)warpHair(a);
 m.raf=requestAnimationFrame(physicsFrame)
}
// Upload the shaded portrait only when a product changes. Each moving frame
// transfers just the 19 x 19 guide texture. The skin is outside the envelope.
let surface=null,gpu=null;
function buildRenderer(){
 const c=newCanvas(),gl=c.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});
 if(!gl)return null;
 const program=gl.createProgram();
 function shader(type,src){
   const s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\n'+src);gl.compileShader(s);
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
   gl.attachShader(program,s)
 }
 shader(gl.VERTEX_SHADER,`void main(){
   vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
   gl_Position=vec4(p*2.-1.,0.,1.);
 }`);
 shader(gl.FRAGMENT_SHADER,`precision highp float;
 uniform sampler2D photo,guide,zone;
 out vec4 color;
 void main(){
  vec2 uv=vec2(gl_FragCoord.x,512.-gl_FragCoord.y)/512.;
  vec3 rest=texture(photo,uv).rgb;
  float zoneWeight=texture(zone,uv).a;
  vec3 delta=(texture(guide,uv*(512./513.)).rgb*255.-128.)*.4;
  vec2 shift=delta.xy*zoneWeight;
  vec2 src=uv-shift/512.;
  float safe=texture(zone,src).a;
  vec3 moved=texture(photo,src).rgb;
  float light=1.+clamp(delta.z*.003,-.04,.08);
  color=vec4(mix(rest,moved*light,zoneWeight*safe),1.);
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 for(const [i,name] of ['photo','guide','zone'].entries()){
   gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
   gl.uniform1i(gl.getUniformLocation(program,name),i);
   for(let p of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,p,gl.LINEAR);
   for(let p of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,p,gl.CLAMP_TO_EDGE);
 }
 const bytes=new Uint8ClampedArray(NODE_COUNT*4);let key;
 c.id='motionCanvas';c.hidden=true;c.setAttribute('aria-hidden','true');$('portrait').append(c);surface=c;
 c.addEventListener('webglcontextlost',()=>{gpu=null;haltMotion();requestDraw()});
 return {
  update(a){
   if(key!==a.key){
    const mask=newCanvas(),x=mask.getContext('2d');
    x.filter='blur(7px)';x.drawImage(a.matteCanvas,0,0);x.filter='none';
    x.globalCompositeOperation='destination-in';x.drawImage(a.envCanvas,0,0);
    gl.activeTexture(gl.TEXTURE2);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,mask);key=a.key
   }
   gl.activeTexture(gl.TEXTURE0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,canvas)
  },
  draw(){
   for(let n=0;n<NODE_COUNT;n++){
    bytes[n*4]=128+motion.fx[n]*2.5;bytes[n*4+1]=128+motion.fy[n]*2.5;bytes[n*4+2]=128+motion.fz[n]*2.5;bytes[n*4+3]=255
   }
   gl.activeTexture(gl.TEXTURE1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,GRID,GRID,0,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
   c.hidden=false;gl.drawArrays(gl.TRIANGLES,0,3)
  }
 }
}
function enableRenderer(){try{gpu=buildRenderer()}catch(e){console.warn('Canvas 2D',e)}}

