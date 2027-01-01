'use strict';
const $=id=>document.getElementById(id);
const clamp=(n,a=0,b=100)=>Math.max(a,Math.min(b,n));
const people=[
 {name:'Deniz',brief:'Karamel dalgalar',skin:'#e8b292',shade:'#bb785a',hair:'#8d4934',eye:'#57402c',lip:'#b96f69',style:'wave',length:82,bg:'#f4d6bc',shirt:'#b68770',brows:'soft',face:'oval'},
 {name:'Lina',brief:'Belirgin kıvırcıklar',skin:'#a26749',shade:'#74412f',hair:'#33242b',eye:'#332322',lip:'#8c3f49',style:'curl',length:76,bg:'#e3d4ec',shirt:'#8c749b',brows:'soft',face:'round'},
 {name:'Mira',brief:'Işıltılı sarı bob',skin:'#f1c5af',shade:'#ce947c',hair:'#d5a653',eye:'#587d80',lip:'#ce8381',style:'bob',length:47,bg:'#dce8de',shirt:'#719786',brows:'soft',face:'oval'},
 {name:'Atlas',brief:'Modern kısa kesim',skin:'#c88c66',shade:'#9d5e43',hair:'#514037',eye:'#526747',lip:'#ab7063',style:'short',length:20,bg:'#d7e3ee',shirt:'#6b8294',brows:'bold',face:'square'},
 {name:'Mustafa',brief:'VIP · düzenli koyu saç',skin:'#e5aa8d',shade:'#b6765d',hair:'#302628',eye:'#422c25',lip:'#b97a6d',style:'tousle',length:27,bg:'#d9d4ea',shirt:'#f4eee8',brows:'bold',face:'square',beard:true,secret:true},
 {name:'İlayda',brief:'VIP · ela gözler, uzun kahverengi saç',skin:'#efbca3',shade:'#c58c75',hair:'#563a32',eye:'#8b8750',lip:'#c8726d',style:'wave',length:96,bg:'#f5d6dc',shirt:'#34313a',brows:'soft',face:'oval',beauty:true,secret:true}
];
const tools={
 shampoo:{name:'Şampuan',sub:'Temizle & köpürt',tab:'care',tip:'Köpürterek saçın tüm bölgelerini temizle.',icon:'bottle',c:'#d894b5',cap:'#935376',label:'Ş'},
 rinse:{name:'Duş başlığı',sub:'Durula & ıslat',tab:'care',tip:'Köpüğü ve ürünü suyla arındır.',icon:'shower',c:'#81a7d4'},
 conditioner:{name:'Saç kremi',sub:'Yumuşat & besle',tab:'care',tip:'Özellikle saç uçlarına uygula; ardından durula.',icon:'tube',c:'#b8a1d6',cap:'#7e6caa',label:'K'},
 mask:{name:'Bakım maskesi',sub:'Yoğun onarım',tab:'care',tip:'Maskeyi saç boyunca yay, ardından durula.',icon:'jar',c:'#e8aa8d',cap:'#bd775e',label:'M'},
 dryer:{name:'Kurutucu',sub:'Fön & ısı',tab:'care',tip:'Köpüğü duruladıktan sonra saçı tamamen kurut.',icon:'dryer',c:'#995777'},
 serum:{name:'Saç serumu',sub:'Parlaklık kat',tab:'care',tip:'Saçlara parlak bir son dokunuş yap.',icon:'dropper',c:'#e4be73',cap:'#b48a41',label:'S'},
 comb:{name:'Saç fırçası',sub:'Tara & düzene sok',tab:'style',tip:'Saçı tarayarak dolaşıklığını aç ve şekillendir.',icon:'brush',c:'#b9796a'},
 scissors:{name:'Makas',sub:'Saçı kısalt',tab:'style',tip:'Makasla saç uçlarını takip et.',icon:'scissors',c:'#9fa9bd'},
 grow:{name:'Uzatma iksiri',sub:'Kesilen saçı geri getir',tab:'style',tip:'Kesilen saç tutamlarını geri getir.',icon:'bottle',c:'#a2c5a2',cap:'#64977c',label:'U'},
 style:{name:'Düzleştirici',sub:'Telleri düzleştir',tab:'style',tip:'Kuru saçta yavaşça yukarıdan aşağıya çek.',icon:'iron',c:'#a46c9a'},curl:{name:'Saç maşası',sub:'Bukle oluştur',tab:'style',tip:'Kuru tutamları maşa ile şekillendir.',icon:'curler',c:'#b47b9f'},
 clip:{name:'Aksesuar',sub:'Son dokunuş',tab:'style',tip:'Favori aksesuarını seçip tak.',icon:'bow',c:'#dca0b9'},
 dye:{name:'Saç boyası',sub:'Tüm saça renk',tab:'color',tip:'Renk paletinden seç ve saçı boya.',icon:'bottle',c:'#d9a2a1',cap:'#834263',label:'B'},
 highlights:{name:'Işıltı boyası',sub:'Renkli saç tutamları',tab:'color',tip:'Saçına seçtiğin renkte ince ışıltılar ekle.',icon:'brush',c:'#e5b975'}
};
const palette=[['Doğal siyah','#302628'],['Koyu kahve','#563a32'],['Kestane','#8d4934'],['Bakır','#bf6741'],['Bal sarısı','#d5a653'],['Platin','#e7d7af'],['Gül pembesi','#cf739d'],['Pudra pembesi','#e7a9bd'],['Sakura','#f3c4d3'],['Şeker pembesi','#f2a7c6'],['Şeftali pembe','#eab5a8'],['Lavanta pembesi','#d6b4dc'],['Lavanta','#977ac7'],['Mavi','#668cb9'],['Yeşil','#559f8a']];
const styleChoices=[['wave','Dalgalı'],['straight','Düz'],['curl','Kıvırcık'],['bob','Bob'],['short','Kısa'],['tousle','Dağınık']];
const accessoryChoices=[['none','Yok'],['bow','Fiyonk'],['star','Yıldız'],['flower','Çiçek'],['clips','Toka']];

const imagePath=path=>window.salonImage?.(path)??path;
function icon(key){
 const src=imagePath('tools/'+key+(isMakeup(key)?'.svg':'.webp'));
 return '<img class="product-photo" src="'+src+'" alt="">'
}

Object.assign(tools,{
  lift:{name:'Saçı kaldır',tab:'style',tip:'Bir tutamı tut, yukarı çek ve bırak.'},
  massage:{name:'Masaj fırçası',tab:'care',tip:'İşaretli dipleri küçük dairelerle köpürt.'},
  towel:{name:'Havlu',tab:'care',tip:'Havluyu ıslak tutamların üzerinde gezdir.'},
  roots:{name:'Dip rötuşu',tab:'color',tip:'Fırçayla ayrımın iki yanındaki saç diplerini tazele.'},
  facial:{name:'Yüz maskesi',tab:'face',tip:'Alın, burun ve yanaklara ince bir kat kil maskesi sür.'},
  cotton:{name:'Temizleme pedi',tab:'face',tip:'Maskeyi küçük hareketlerle yüzden sil.'}
});
tools.rinse.tip='Suya tutarak saçtaki ve yüzdeki köpüğü durula.';
tools.shampoo.tip='Saçı köpürt. Alın ve yanaklara da köpük sürebilirsin.';
tools.mask.name='Saç maskesi';
tools.scissors.tip='Kesik çizgiyi takip et. Tutamı ne kadar kısaltacağını dokunduğun yükseklik belirler.';
tools.grow.tip='Kesilen tutamları tarayarak yeniden uzat.';
tools.style.name='Düzleştirici';tools.curl.name='Maşa';
Object.assign(tools,makeupTools);
const groups={
 care:['shampoo','rinse','conditioner','mask','massage','towel','dryer','serum','comb'],
 style:['scissors','comb','style','curl','clip','grow','lift'],
 color:['dye','highlights','roots'],face:['facial','cotton'],makeup:Object.keys(makeupTools)
};
const goal=(tool,text,label=tools[tool].name,extra={})=>({tool,text,label,...extra});
const wash=i=>[
 goal('rinse','Önce saçımı duş başlığıyla ıslatır mısın?','Islatma'),
 goal('shampoo','Şampuanı tüm saçıma yayalım.','Şampuanlama'),
 goal('massage','Masaj fırçasıyla saç diplerimi de köpürtelim mi?','Dip masajı'),
 goal('rinse','Şimdi köpüğü iyice durulayalım.','Durulama'),
 i===1||i===5?goal('mask','Uçlarım çok kuru. Saç maskesi uygulayalım mı?'):goal('conditioner','Biraz saç kremiyle tutamları yumuşatalım.'),
 goal('rinse','Saçımda ürün kalmasın, tekrar durular mısın?','Son durulama'),
 goal('towel','Havluyla fazla suyu alabilir misin?'),
 goal('dryer','Şimdi saçımı tamamen kurutalım.','Fön'),
 goal('facial','Biraz da cilt bakımı! Yüz maskesi isterim.'),
 goal('cotton','Maskeyi temizleme pediyle silelim.','Yüz temizliği'),
 goal('comb','Saçlarımı nazikçe fırçalar mısın?','Tarama')
];
const missions=people.map((p,i)=>[
 ...wash(i),
 ...(!isShort(i)?[goal('roots','Saç ayrımımın iki yanına dip rötuşu yapalım mı?')]:[]),
 ...(i===2?[goal('dye','Bakır tonunda bir saç boyası seçer misin?','Bakır boya',{color:'#bf6741'})]:
     i===5?[goal('highlights','Bal sarısı ışıltılar ekleyelim.','Bal sarısı ışıltı',{color:'#d5a653'})]:[]),
 ...(i===3?[]:[i===2?goal('curl','Saçıma maşayla dalga verir misin?','Dalgalı fön'):goal('style','Saçımı düzleştiriciyle şekillendirir misin?','Düzleştirme')]),
 goal('scissors',isShort(i)?'Tepedeki tutamları makasla tek tek kısaltalım.':'Makasla sol ve sağ uçları tek tek alır mısın?','Hassas kesim'),
 goal('serum','Son dokunuş için saç serumu sürelim.','Parlaklık serumu'),
 ...(i===5?[goal('clip','Sağ üst tarafa yıldız toka takar mısın?','Yıldız toka',{accessory:'star'})]:[])
]);
const SIZE=512,TILE=27,saveKey='ilaydanin-kuaforu-v7';
const fresh=()=>({step:0,variant:'base',lengthCut:false,styleWork:null,cleaned:[],repaired:[],cleanedAll:false,repairedAll:false,coverage:[],foam:[],cream:[],wet:[],shine:[],combed:[],colors:{},lights:{},trim:[],grown:[],accessory:'none',finished:false,faceMask:[],faceFoam:[],makeup:{},roots:[],snips:{},massage:[],blotted:[],ready:false,free:false});
const clean=()=>({...fresh(),free:true,cleanedAll:true,repairedAll:true});
let data={unlocked:false,effects:true,current:0,states:[],sandbox:[],freeMode:false};
try{
 const saved=JSON.parse(localStorage.getItem(saveKey)||'null');
 if(saved&&Array.isArray(saved.states))data={...data,...saved};
 else {
  const raw=JSON.parse(localStorage.getItem('ilaydanin-kuaforu-v3')||localStorage.getItem('sonsuz-salon-v2')||localStorage.getItem('sonsuz-salon-v1')||'null');
  if(raw){
   data.unlocked=!!raw.unlocked;data.current=raw.current||0;data.effects=raw.effects!==false;
   const order=[[1,3,4,5,7,10,11,12],[1,3,4,5,7,8,12],[1,3,4,5,7,8,10,13],[1,3,7,11,10],[1,3,7,11,13],[1,3,4,5,7,8,10,12,13]];
   data.states=people.map((p,i)=>{
    const v=raw.states?.[i];if(!v)return fresh();
    if(v.free)data.sandbox[i]={...clean(),...v,free:true};
    const n=v.step||0;
    const done=v.finished||n>=order[i].length;
    const step=done?missions[i].length:n===0&&!v.coverage?.length?0:order[i][n];
    const oldSteps=[['shampoo','rinse','conditioner','rinse','dryer','comb','serum','style'],['shampoo','rinse','mask','rinse','dryer','serum','style'],['shampoo','rinse','conditioner','rinse','dryer','dye','comb','curl'],['shampoo','rinse','dryer','scissors','comb'],['shampoo','rinse','dryer','style','serum'],['shampoo','rinse','conditioner','rinse','dryer','highlights','comb','clip','style']];
    const same=!done&&oldSteps[i][n]===missions[i][step]?.tool;
    const coverage=same&&Array.isArray(v.coverage)?v.coverage:[];
    const styleWork=same&&v.styleWork?.tool===oldSteps[i][n]&&oldSteps[i][n]!=='scissors'?v.styleWork:null;
    return {...fresh(),...v,step,free:false,coverage,styleWork,finished:done}
   });
   data.freeMode=!!raw.states?.[data.current]?.free;
  }
 }
}catch(e){}
data.states=people.map((_,i)=>({...fresh(),...data.states[i],free:false}));
data.sandbox=people.map((_,i)=>({...clean(),...data.sandbox?.[i],free:true}));
if(!people[data.current]||data.current>=4&&!data.unlocked)data.current=0;
const state=()=>(data.freeMode?data.sandbox:data.states)[data.current],person=()=>people[data.current],mission=()=>missions[data.current],currentGoal=()=>data.freeMode?null:mission()[state().step]||null;
let saveTimer;function store(){if(painting){if(!saveTimer)saveTimer=setTimeout(()=>{saveTimer=0;persist()},350);return}persist()}
window.addEventListener('pagehide',persist);function persist(){clearTimeout(saveTimer);saveTimer=0;try{localStorage.setItem(saveKey,JSON.stringify(data))}catch(_){}}

let tool=null,tab='care',chosenColor=null,chosenAccessory=null,before=false,secretCount=0,secretTime=0,toastTimer,painting=false,lastPoint=null,focusedHint=false,renderScheduled=false,lastFeedback=0,loading=false,activePointer=null,hintTimer,loadVersion=0;
const assets=new Map(),canvas=$('hairCanvas'),ctx=canvas.getContext('2d',{willReadFrequently:!window.WebGL2RenderingContext}),stage=$('stage'),layer=document.createElement('canvas');layer.width=layer.height=SIZE;const lx=layer.getContext('2d');
function newCanvas(){const c=document.createElement('canvas');c.width=c.height=SIZE;return c}
function loadImage(src){return new Promise((resolve,reject)=>{const im=new Image();im.fetchPriority='high';im.onload=()=>resolve(im);im.onerror=reject;im.src=imagePath(src)})}
function assetKey(i,v='base'){return v==='base'?String(i):v+'-'+i}
function loadAsset(i,variant='base'){
 const key=assetKey(i,variant);if(assets.has(key))return Promise.resolve(assets.get(key));
 const pending=Promise.all([loadImage('portraits/'+key+'.webp'),loadImage('portraits/'+key+'-mask.png'),loadImage('portraits/'+key+'-motion.png'),loadImage('portraits/'+key+'-envelope.png'),gpu?null:loadImage('portraits/'+key+'-back.webp'),variant==='base'?loadImage('portraits/before-'+i+'.webp'):null]).then(([im,maskImg,motionImg,envelopeImg,backImg,unwashed])=>{
  im=withStudio(im,i);if(backImg)backImg=withStudio(backImg,i);
  const mc=newCanvas(),mx=mc.getContext('2d',{willReadFrequently:true});mx.drawImage(maskImg,0,0,SIZE,SIZE);let mp=mx.getImageData(0,0,SIZE,SIZE),m=new Uint8Array(SIZE*SIZE);for(let p=0,j=0;p<mp.data.length;p+=4,j++){let a=mp.data[p];m[j]=a;mp.data[p]=255;mp.data[p+1]=255;mp.data[p+2]=255;mp.data[p+3]=a}mx.putImageData(mp,0,0);
  const bc=newCanvas(),bx=bc.getContext('2d',{willReadFrequently:true});bx.drawImage(im,0,0,SIZE,SIZE);const pixels=bx.getImageData(0,0,SIZE,SIZE).data,tiles=[],map=new Map();
  for(let y=0;y<SIZE;y+=TILE)for(let x=0;x<SIZE;x+=TILE){let count=0,sx=0,sy=0;for(let yy=y;yy<Math.min(y+TILE,SIZE);yy++)for(let xx=x;xx<Math.min(x+TILE,SIZE);xx++){if(m[yy*SIZE+xx]>170){count++;sx+=xx;sy+=yy}}if(count>=120){const id=Math.floor(y/TILE)*19+Math.floor(x/TILE),t={id,x:sx/count,y:sy/count,ox:x,oy:y};tiles.push(t);map.set(id,t)}}
  const bytes=im=>{const c=newCanvas(),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);return x.getImageData(0,0,SIZE,SIZE).data};
  const am=bytes(motionImg),em=bytes(envelopeImg),matte=new Uint8Array(SIZE*SIZE),envelope=new Uint8Array(SIZE*SIZE);const maskC=newCanvas(),maskX=maskC.getContext('2d'),maskD=maskX.createImageData(SIZE,SIZE),envC=newCanvas(),envX=envC.getContext('2d'),envD=envX.createImageData(SIZE,SIZE);
  for(let j=0;j<matte.length;j++){let k=j*4;matte[j]=am[k];envelope[j]=em[k];maskD.data[k]=maskD.data[k+1]=maskD.data[k+2]=255;maskD.data[k+3]=am[k];envD.data[k]=envD.data[k+1]=envD.data[k+2]=255;envD.data[k+3]=em[k]}
  maskX.putImageData(maskD,0,0);envX.putImageData(envD,0,0);
  let a={im,mask:mc,m,pixels,tiles,map,colors:new Map(),i,key,variant,matte,envelope,matteCanvas:maskC,envCanvas:envC,background:backImg?bytes(backImg):pixels};a.softMask=newCanvas();const soft=a.softMask.getContext('2d');soft.filter='blur(4px)';soft.drawImage(a.mask,0,0);soft.filter='none';soft.globalCompositeOperation='destination-in';soft.drawImage(a.matteCanvas,0,0);
  if(unwashed)prepareBefore(a,unwashed);if(data.current===i)assets.set(key,a);return a;
 }).catch(e=>{if(assets.get(key)===pending)assets.delete(key);throw e});assets.set(key,pending);return pending;
}
function cachedAsset(i,variant='base'){let a=assets.get(assetKey(i,variant));return a&&a.tiles?a:null}
function getAsset(){return cachedAsset(data.current,before?'base':state().variant||'base')}

function point(e){
 const r=canvas.getBoundingClientRect(),b=stage.getBoundingClientRect();
 return {x:(e.clientX-r.left)*512/r.width,y:(e.clientY-r.top)*512/r.height,screenX:e.clientX-b.left,screenY:e.clientY-b.top}
}
function hit(a,p){let x=Math.floor(p.x),y=Math.floor(p.y);return x>=0&&x<SIZE&&y>=0&&y<SIZE&&(a.m[y*SIZE+x]>150||a.matte[y*SIZE+x]>215)}
function add(arr,id){if(!arr.includes(id))arr.push(id)}
function remove(arr,id){let n=arr.indexOf(id);if(n>=0)arr.splice(n,1)}
function rng(seed){let x=Math.sin(seed*43758.5453+7)*10000;return x-Math.floor(x)}
function colorValue(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))}
function colorLayer(a,hex,highlight){
 const key=hex+(highlight?'h':'d');if(a.colors.has(key))return a.colors.get(key);const cc=newCanvas(),cx=cc.getContext('2d'),id=cx.createImageData(SIZE,SIZE),[r,g,b]=colorValue(hex);const d=id.data;
 let avg=0,n=0;for(let j=0;j<a.m.length;j++)if(a.m[j]>220){let k=j*4;avg+=.3*a.pixels[k]+.59*a.pixels[k+1]+.11*a.pixels[k+2];n++}avg/=Math.max(n,1);

 // Extend pigment through the wispy perimeter while protecting skin and the cape.
 const mask=newCanvas(),mx=mask.getContext('2d',{willReadFrequently:true});
 mx.filter='blur(3px)';mx.drawImage(a.matteCanvas,0,0);mx.filter='none';
 if(a.key==='curl-2'){
   mx.filter='blur(3px)';mx.fill(new Path2D('M126 180 L160 108 L203 60 L254 38 L305 50 L358 99 L402 188 L420 298 L392 347 L345 345 L340 318 L358 253 L358 225 L330 198 L317 154 L303 101 L265 82 L223 90 L190 130 L160 178 L163 239 L184 264 L205 311 L201 341 L146 343 L113 316 L113 240Z'));
 }
 const alpha=mx.getImageData(0,0,SIZE,SIZE).data;
 for(let j=0;j<a.m.length;j++){
   let k=j*4;if(!alpha[k+3])continue;
   let R=a.pixels[k],G=a.pixels[k+1],B=a.pixels[k+2];
   const L=.30*R+.59*G+.11*B,shade=(L-avg);
   const scale=highlight?clamp((L+45)/(avg+95),.12,1.12):clamp((L+20)/(avg+20),.12,1.54);
   const detail=shade*(highlight?.3:.19);
   const bg=clamp((B-144)/60,0,1)*clamp((G-142)/52,0,1);
   d[k]=r*scale+detail;d[k+1]=g*scale+detail;d[k+2]=b*scale+detail;
   d[k+3]=alpha[k+3]*(1-bg)
 }
 cx.putImageData(id,0,0);if(a.colors.size>=5)a.colors.delete(a.colors.keys().next().value);a.colors.set(key,cc);return cc;
}
function clipLayer(a){lx.globalCompositeOperation='destination-in';lx.drawImage(a.softMask||a.mask,0,0);lx.globalCompositeOperation='source-over';ctx.drawImage(layer,0,0);lx.clearRect(0,0,SIZE,SIZE)}
function brushShape(x,y,r){lx.beginPath();lx.arc(x,y,r,0,Math.PI*2);lx.fill()}

function drawFoam(a,ids,cream,face=false){
 if(!ids.length)return;lx.clearRect(0,0,SIZE,SIZE);const cache=cream?(a.creamCache??=new Map()):(a.foamCache??=new Map());
 for(let id of ids){let t=face?{x:id%512,y:id>>9}:a.map.get(id);if(!t)continue;let cached=cache.get(id);if(cached){lx.drawImage(cached,t.x-32,t.y-32);continue}let sprite=document.createElement('canvas');sprite.width=sprite.height=64;let c=sprite.getContext('2d');let x0=32,y0=32;const dot=(x,y,r)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()};
  if(cream){
   // Conditioner is a thin translucent emulsion along the fibers.
   // It smooths the damaged texture underneath instead of forming painted dots.
   let g=c.createRadialGradient(x0,y0,2,x0,y0,28);g.addColorStop(0,'rgba(253,239,220,.17)');g.addColorStop(.45,'rgba(255,244,233,.08)');g.addColorStop(1,'rgba(255,244,233,0)');c.fillStyle=g;dot(x0,y0,28);

  }else{
   // Lather has a translucent wet film and clusters of uneven tiny bubbles.
   let film=c.createRadialGradient(x0,y0,1,x0,y0,27);film.addColorStop(0,'rgba(247,246,235,.23)');film.addColorStop(.52,'rgba(246,245,237,.14)');film.addColorStop(1,'rgba(248,247,240,0)');c.fillStyle=film;dot(x0,y0,27);
   for(let k=0;k<49;k++){let seed=id*53+k*11,xx=x0+(rng(seed)-.5)*39,yy=y0+(rng(seed+1)-.5)*39,r=.4+Math.pow(rng(seed+2),2.6)*3.05;let g=c.createRadialGradient(xx-r*.42,yy-r*.45,0,xx,yy,r);g.addColorStop(0,'rgba(255,255,249,.94)');g.addColorStop(.28,'rgba(254,253,245,.73)');g.addColorStop(.74,'rgba(231,235,231,.42)');g.addColorStop(1,'rgba(207,222,220,.10)');c.fillStyle=g;dot(xx,yy,r);
    if(r>2.6){c.strokeStyle='rgba(255,255,255,.60)';c.lineWidth=.45;c.beginPath();c.arc(xx,yy,r*.78,3.65,5.25);c.stroke()}
   }
  }
  cache.set(id,sprite);lx.drawImage(sprite,t.x-32,t.y-32);
 }
 if(face){
  lx.globalCompositeOperation='destination-in';lx.drawImage(faceStencil(a).sheet,0,0);
  lx.globalCompositeOperation='source-over';ctx.drawImage(layer,0,0);lx.clearRect(0,0,512,512)
 }else clipLayer(a)
}
function drawAccessory(a,s){if(s.accessory==='none')return;const choices=a.tiles.filter(t=>t.y>55&&t.y<160&&t.x>280).sort((a,b)=>b.x-a.x);const t=choices[Math.min(3,choices.length-1)]||a.tiles[0];if(!t)return;lx.clearRect(0,0,SIZE,SIZE);lx.save();lx.translate(t.x,t.y);lx.rotate(.20);lx.shadowColor='#33242b90';lx.shadowBlur=4;lx.shadowOffsetY=2;
 if(s.accessory==='star'){lx.fillStyle='#e9bc69';lx.strokeStyle='#91652f';lx.lineWidth=1.2;lx.beginPath();for(let i=0;i<10;i++){const r=i%2?6:13,a=i*Math.PI/5-Math.PI/2;lx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}lx.closePath();lx.fill();lx.stroke()}
 else if(s.accessory==='bow'){lx.fillStyle='#dd8ba8';lx.beginPath();lx.moveTo(0,0);lx.bezierCurveTo(-24,-21,-27,18,0,6);lx.bezierCurveTo(28,19,25,-20,0,0);lx.fill();lx.fillStyle='#9b4e76';lx.fillRect(-3,-4,7,12)}
 else if(s.accessory==='flower'){for(let i=0;i<5;i++){lx.fillStyle='#f2bac8';lx.beginPath();lx.ellipse(9*Math.cos(i*1.256),9*Math.sin(i*1.256),6,9,i*1.256,0,6.283);lx.fill()}lx.fillStyle='#e0b56d';brushShape(0,0,5)}
 else{lx.fillStyle='#f1cb7e';lx.fillRect(-10,-6,22,4);lx.fillStyle='#db8cb3';lx.fillRect(-10,3,22,4)}lx.restore();clipLayer(a)}
function fallbackSetup(a){
if(!a.motionPixels){let values=[];for(let j=0;j<a.envelope.length;j++)if(a.envelope[j]>115)values.push(j);a.motionPixels=new Uint32Array(values);a.rowMin=new Int16Array(SIZE).fill(256);a.rowMax=new Int16Array(SIZE).fill(256);a.innerLeft=new Int16Array(SIZE).fill(256);a.innerRight=new Int16Array(SIZE).fill(256);
 for(let y=0;y<SIZE;y++){let lo=SIZE,hi=-1,il=-1,ir=SIZE;for(let x=0;x<SIZE;x++)if(a.matte[y*SIZE+x]>115){lo=Math.min(lo,x);hi=Math.max(hi,x);if(x<256)il=Math.max(il,x);else ir=Math.min(ir,x)}if(hi>=0){a.rowMin[y]=lo;a.rowMax[y]=hi;a.innerLeft[y]=il;a.innerRight[y]=ir}else if(y){a.rowMin[y]=a.rowMin[y-1];a.rowMax[y]=a.rowMax[y-1]}}
 }}
function warpHair(a){
 let base=motion.base.data,out=motion.out.data;out.set(base);let xx=motion.fx,yy=motion.fy,m=a.matte,under=a.background;

 for(let j of a.motionPixels){let x=j%SIZE,y=(j/SIZE)|0;
  let gx=clamp((x-TILE*.5)/TILE,0,GRID-1.001),gy=clamp((y-TILE*.5)/TILE,0,GRID-1.001),ix=gx|0,iy=gy|0,fx=gx-ix,fy=gy-iy,i=iy*GRID+ix;
  let wa=(1-fx)*(1-fy),wb=fx*(1-fy),wc=(1-fx)*fy,wd=fx*fy,edge=a.envelope[j]/255;
  let dx=(xx[i]*wa+xx[i+1]*wb+xx[i+GRID]*wc+xx[i+GRID+1]*wd)*edge,dy=(yy[i]*wa+yy[i+1]*wb+yy[i+GRID]*wc+yy[i+GRID+1]*wd)*edge;
  // The inner hairline is anchored to the face. Only the outside silhouette
  // may expose the backdrop, so skin-facing boundaries never develop gaps.
  let depth=x<256?x-a.rowMin[y]:a.rowMax[y]-x,outer=clamp((27-depth)/16,0,1);if(y>65){let innerDepth=x<256?a.innerLeft[y]-x:x-a.innerRight[y];outer*=clamp((innerDepth-8)/18,0,1)}
  if(y<38)outer=Math.max(outer,clamp((38-y)/22,0,1));
  let bottom=clamp((SIZE-1-y)/25,0,1);dx*=bottom;dy*=bottom;
  if(outer<.02){dx*=.60;dy*=.60}
  if(Math.abs(dx)+Math.abs(dy)<.21)continue;
  let sx=x-dx,sy=y-dy,oldA=m[j]/255,newA=0,k=0,rx=0,ry=0;
  if(sx>=0&&sx<SIZE-1&&sy>=0&&sy<SIZE-1){let x0=sx|0,y0=sy|0;rx=sx-x0;ry=sy-y0;k=y0*SIZE+x0;newA=(m[k]*(1-rx)*(1-ry)+m[k+1]*rx*(1-ry)+m[k+SIZE]*(1-rx)*ry+m[k+SIZE+1]*rx*ry)/255}
  if(oldA<.02&&newA<.02)continue;
  let l=j*4,a0=k*4,a1=a0+4,a2=a0+SIZE*4,a3=a2+4,u=(1-rx)*(1-ry),v=rx*(1-ry),w=(1-rx)*ry,z=rx*ry;
  // Reconstruct the exposed wall/cape only where the original hair moved away.
  // Face pixels or any disallowed envelope pixels remain byte-for-byte original.
  for(let c=0;c<3;c++){let original=base[l+c],bg=original*(1-oldA)+under[l+c]*oldA,src=base[a0+c]*u+base[a1+c]*v+base[a2+c]*w+base[a3+c]*z;let silhouette=src*newA+bg*(1-newA);let texture=(oldA>.82&&newA>.82)?src:original;let next=texture*(1-outer)+silhouette*outer;out[l+c]=next*edge+original*(1-edge)}
 }
 ctx.putImageData(motion.out,0,0)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)haltMotion(true);else requestDraw()});
const shapeTools=new Set(['style','curl','grow']);
function shapeTarget(s,k){return k==='grow'?'base':k==='style'?(s.lengthCut?'cutstraight':'straight'):(s.lengthCut?'cut':'curl')}
function targetTiles(a,k){
 if(faceTool(k))return faceStencil(a).targets;
 if(k==='scissors')return cutTargets(a);
 if(k==='clip')return a.tiles.filter(t=>t.y<190&&t.x>280);
 if(k==='roots'||k==='massage'){
   const root=a.tiles.filter(t=>t.y<=(k==='roots'?100:127)&&Math.abs(t.x-260)<(k==='roots'?97:148));
   return root.length?root:a.tiles
 }
 if(k!=='grow'&&Object.keys(state().snips).length)return a.tiles.filter(t=>!cutAway(a,state(),t));
 return a.tiles
}
function threshold(k){return k==='clip'?1:k==='cotton'?1:faceTool(k)?.92:k==='roots'||k==='massage'?.96:k==='rinse'||k==='dryer'?.94:k==='serum'||k==='towel'?.87:.91}
function residue(s){
 return new Set([...s.foam,...s.massage,...s.cream,...s.faceFoam]).size
}
function fraction(a,s,k){
 if(!k||!a)return 0;
 if(s.ready&&!s.free)return 1;
 if(isMakeup(k))return makeupFraction(s,k);
 if(k==='rinse'&&s.rinseTotal)return clamp(1-residue(s)/s.rinseTotal,0,1);
 if(k==='scissors')return cutCount(a,s)/Math.max(1,cutTargets(a).length);
 if(k==='clip')return s.coverage.length?1:0;
 const n=targetTiles(a,k).length;
 if(k==='cotton')return clamp(1-s.faceMask.length/Math.max(1,n),0,1);
 const count=shapeTools.has(k)?s.styleWork?.ids?.length||0:s.coverage.length;
 return clamp(count/Math.max(1,Math.ceil(n*threshold(k))),0,1)
}
function draw(){
 renderScheduled=false;
 const a=getAsset();if(!a||loading)return;
 const s=before?fresh():state();
 ctx.clearRect(0,0,SIZE,SIZE);ctx.drawImage(a.im,0,0,SIZE,SIZE);
 drawCondition(a,s);
 if(before){haltMotion();guides(a,s);return}
 drawStylePreview(a,s);coloredTileLayers(a,s.colors,false);coloredTileLayers(a,s.lights,true);
 drawRoots(a,s);
 drawWet(a,s);drawShine(a,s);
 if(s.blotted.length)treatment(a,s.blotted,'gloss',.63);
 drawFoam(a,s.cream,true);drawFoam(a,s.foam,false);
 if(s.massage.length){ctx.globalAlpha=.78;drawFoam(a,s.massage,false);ctx.globalAlpha=1}
 drawAccessory(a,s);cutPreview(a,s);drawMakeup(a,s);drawFace(a,s);drawFoam(a,s.faceFoam,false,true);guides(a,s);
 if(tool==='scissors'||faceTool(tool)||isMakeup(tool))haltMotion();else motionCapture(a);
 updateProgress(a,s)
}
function requestDraw(){if(!renderScheduled){renderScheduled=true;requestAnimationFrame(draw)}}
function notify(t){
 $('toast').textContent=t;$('toast').classList.add('show');clearTimeout(toastTimer);
 toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2200)
}
function feedback(t){if(Date.now()-lastFeedback>1000){lastFeedback=Date.now();notify(t)}}
function applyTile(s,t,k){
 const id=t.id;
 switch(k){
 case 'shampoo':add(s.foam,id);add(s.wet,id);add(s.cleaned,id);break;
 case 'massage':add(s.foam,id);add(s.massage,id);break;
 case 'rinse':remove(s.foam,id);remove(s.cream,id);remove(s.massage,id);remove(s.blotted,id);add(s.wet,id);break;
 case 'conditioner':case 'mask':add(s.cream,id);add(s.wet,id);add(s.repaired,id);break;
 case 'towel':add(s.blotted,id);remove(s.wet,id);break;
 case 'dryer':remove(s.wet,id);remove(s.blotted,id);add(s.combed,id);break;
 case 'comb':add(s.combed,id);add(s.repaired,id);break;
 case 'serum':add(s.shine,id);add(s.repaired,id);break;
 case 'dye':s.colors[id]=chosenColor;break;
 case 'highlights':s.lights[id]=chosenColor;break;
 case 'clip':s.accessory=chosenAccessory;break;
 case 'roots':add(s.roots,id);s.rootShade=people[data.current].hair;break;
 case 'facial':add(s.faceMask,id);break;
 case 'cotton':remove(s.faceMask,id);break;
 }
}
function topColor(o){let counts={};for(let c of Object.values(o))counts[c]=(counts[c]||0)+1;return Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0]||null}
function changeShape(a,s,dest){
 const dc=topColor(s.colors),hc=topColor(s.lights);
 s.variant=dest.variant;s.styleWork=null;s.repairedAll=true;
 s.colors={};s.lights={};
 for(const t of dest.tiles){if(dc)s.colors[t.id]=dc;if(hc)s.lights[t.id]=hc}
 if(tool==='grow'){s.snips={};s.snipOrder=[];s.lengthCut=false;historyCuts=[]}
 if(Object.keys(s.snips).length&&tool!=='grow')loadEnds();
 s.combed=dest.tiles.map(t=>t.id);haltMotion();motion.person=null
}
function applyShape(p,a,s){
 const target=shapeTarget(s,tool),dest=cachedAsset(a.i,target);
 if(!dest){loadAsset(a.i,target).catch(()=>notify('Model yüklenemedi.'));feedback('Model hazırlanıyor.');return}
 if(!s.styleWork||s.styleWork.tool!==tool)s.styleWork={tool,target,from:a.variant,ids:[]};
 let w=s.styleWork;
 for(const t of targetTiles(a,tool))if(Math.hypot(t.x-p.x,t.y-p.y)<23)add(w.ids,t.id);
 if(fraction(a,s,tool)>=1){
  changeShape(a,s,dest);
  if(s.free){s.coverage=[];clearSelection();notify('Şekillendirme tamamlandı.')}else markReady()
 }
 store();requestDraw()
}
function markReady(){
 const s=state();
 if(s.free||s.ready)return;
 s.ready=true;painting=false;focusedHint=false;haltMotion();
 if(tool!=='scissors')$('cursorTool').style.display='none';
 renderSpeech();renderStatus()
}
function nextStep(){
 const s=state(),g=currentGoal();
 if(before||!g||loading)return;
 if(g.tool==='scissors'){
   if(tool!=='scissors'||fraction(getAsset(),s,'scissors')<1)return;
 }else if(!s.ready)return;
 s.step++;s.ready=false;s.coverage=[];s.styleWork=null;
 clearSelection();store();renderSpeech();requestDraw()
}
function completeProduct(s,a){
 if(tool==='rinse'){s.faceFoam=[];s.rinseTotal=0;s.foam=[];s.massage=[];s.cream=[];if(!s.free||s.coverage.length>=a.tiles.length*.94){s.blotted=[];s.wet=a.tiles.map(t=>t.id)}}
 if(tool==='dryer'){s.wet=[];s.blotted=[]}
 if(tool==='shampoo')s.cleanedAll=true;
 if(tool==='conditioner'||tool==='mask')s.repairedAll=true;
 if(tool==='facial')s.faceMask=faceStencil(a).targets.map(t=>t.id);
 if(s.free){s.coverage=[];clearSelection();notify('İşlem tamamlandı.')}else markReady()
}
function canApply(s){
 if(!tool||before||loading||s.ready)return false;
 const g=currentGoal();
 if(isMakeup(tool))return canPaintMakeup(s);
 if(!s.free&&g?.tool!==tool){feedback('Bu işlem için başka bir araç gerekiyor. İpucuna bakabilirsin.');return false}
 if(['dye','highlights'].includes(tool)&&!chosenColor){feedback('Önce bir renk seç.');return false}
 if(g?.color&&g.color!==chosenColor){feedback('İstenen rengi paletten seç.');return false}
 if(tool==='clip'&&!chosenAccessory){feedback('Önce bir aksesuar seç.');return false}
 if(g?.accessory&&g.accessory!==chosenAccessory){feedback('Yıldız tokayı seç.');return false}
 if(s.free&&tool==='cotton'&&!s.faceMask.length){feedback('Önce yüz maskesi uygula.');return false}
 if(s.free&&s.faceMask.length&&!faceTool(tool)){feedback('Önce temizleme pediyle maskeyi sil.');return false}
 if((shapeTools.has(tool)||tool==='scissors'||tool==='dryer'||tool==='towel')&&residue(s)){feedback('Önce duş başlığıyla durula.');return false}
 if((shapeTools.has(tool)||tool==='scissors')&&(s.wet.length||s.blotted.length)){feedback('Önce kurutucuyla saçını kurut.');return false}
 return true
}
// Water covers a wider footprint than a fingertip. Touches just outside
// a curl still reach it, without crediting the bare face as shampooed hair.
function washAt(p,a,s){
 const water=tool==='rinse',short=isShort(a.i);
 if(water&&!s.rinseTotal)s.rinseTotal=residue(s);
 const radius=water?(short?37:46):(short?23:28);
 const tiles=targetTiles(a,tool);
 let changed=false,hitHair=false;
 const reaches=t=>(t.x-p.x)**2+(t.y-p.y)**2<=radius**2;
 if(water||hit(a,p)){
  for(const t of tiles){
   if(!reaches(t))continue;
   hitHair=true;
   if(s.coverage.includes(t.id)&&!s.free)continue;
   add(s.coverage,t.id);applyTile(s,t,tool);changed=true
  }
 }
 if(water&&s.faceFoam.length){
  const n=s.faceFoam.length;
  s.faceFoam=s.faceFoam.filter(id=>!reaches({x:id%512,y:id>>9}));
  changed ||= n!==s.faceFoam.length
 }else if(!water&&onFace(a,p)){
  const n=s.faceFoam.length;
  for(const t of faceStencil(a).bubbles)if((t.x-p.x)**2+(t.y-p.y)**2<22**2)add(s.faceFoam,t.id);
  changed ||= n!==s.faceFoam.length
 }
 if(hitHair&&changed)kickHair(a,p,tool);
 if(!changed)return;
 // Catch isolated flecks at the outer silhouette after a full pass.
 if(water&&s.rinseTotal&&residue(s)<=Math.floor(s.rinseTotal*.035)&&!s.faceFoam.length){
  s.foam=[];s.massage=[];s.cream=[]
 }
 if(fraction(a,s,tool)>=1)completeProduct(s,a);
 store();requestDraw()
}
function applyAt(p,a){
 const s=state();
 if(!canApply(s)||tool==='lift')return;
 if(tool==='scissors'){snip(a,s,p);return}
 if(isMakeup(tool)){paintMakeup(a,s,p);return}
 if(tool==='shampoo'||tool==='rinse'){washAt(p,a,s);return}
 if(faceTool(tool)){if(!onFace(a,p))return}
 else{
   if(!hit(a,p)||cutAway(a,s,p)&&tool!=='grow')return;
   kickHair(a,p,tool);
   if(shapeTools.has(tool)){applyShape(p,a,s);return}
 }
 const targets=targetTiles(a,tool);
 const r=faceTool(tool)?20:tool==='clip'?30:tool==='massage'||tool==='roots'?19:isShort(a.i)?20:24;
 let changed=false;
 for(const t of targets){
  if((t.x-p.x)**2+(t.y-p.y)**2>r*r)continue;
  if(!s.free&&s.coverage.includes(t.id))continue;
  add(s.coverage,t.id);applyTile(s,t,tool);changed=true
 }
 if(!changed)return;
 if(fraction(a,s,tool)>=1)completeProduct(s,a);
 store();requestDraw()
}
function renderSpeech(){
 const g=currentGoal(),s=state();
 $('speechText').textContent=before?'Bakım öncesi görünüm. Devam etmek için “Sonrası”na dokun.':
 isMakeup(tool)?'Renk seç ve işaretli bölgeye dokun.':s.free?'Bugün nasıl bir stil denemek istersin? Seçim senin.':
 !g?'İstersen makyaj da ekleyebiliriz. Sonucu görmek için bakımı bitir.':s.ready?'Teşekkürler, çok iyi geldi.':g.text;
 $('hint').hidden=before||s.ready||!g;
 $('compare').setAttribute('aria-pressed',String(before));
 $('compare').querySelector('span').textContent=before?'Sonrası':'Öncesi';
 $('guide').setAttribute('aria-pressed',String(!data.freeMode));
 $('play').setAttribute('aria-pressed',String(data.freeMode));
 $('progress').hidden=s.free;
 $('stepNumber').textContent=Math.min(s.step+1,mission().length)+' / '+mission().length;
 $('stepLabel').textContent=g?'Adım':'Tamamlandı'
}
function renderStatus(){
 const g=currentGoal(),s=state(),cut=tool==='scissors';
 const completed=!g&&!s.free;
 const marker=before?glyph('compare'):s.ready||completed?glyph('check'):tool?icon(tool):glyph('touch');
 $('activeIcon').innerHTML=marker;
 $('instructionTitle').textContent=before?'Öncesi':s.ready?'Adım tamamlandı':isMakeup(tool)?tools[tool].name:completed?'Randevu tamamlandı':tool?tools[tool].name:'Bir araç seç';
 $('instructionText').textContent=before?'Sonucu görmek için karşılaştırmayı kapat.':
  s.ready?'Hazır olduğunda onayla.':isMakeup(tool)?tools[tool].tip:completed?'Makyaj ekleyebilir veya sonucu görebilirsin.':
  cut?'Çizginin üzerinde kes. Yüksekliği sen belirle.':
  tool?tools[tool].tip:s.free?'İstediğin ürüne veya alete dokun.':'Misafirin isteğine uygun ürüne dokun.';
 $('next').hidden=before||!s.ready;
 $('next').textContent=s.step===mission().length-1?'Tamamla':'Devam et';
 $('finish').hidden=before||(!completed&&!s.free)||cut;
 $('workMeter').hidden=before||s.ready||!tool||tool==='lift'||completed||isMakeup(tool);
 if(!loading&&getAsset())updateProgress(getAsset(),s)
}

function updateProgress(a,s){
 const g=currentGoal(),cut=tool==='scissors';
 const ratio=fraction(a,s,tool);
 const full=100*(s.step+(s.ready?1:tool===g?.tool?ratio:0))/mission().length;
 $('amount').style.width=Math.min(100,full)+'%';$('amount').parentElement.setAttribute('aria-valuenow',Math.min(100,Math.round(full)));
 const meter=$('workMeter');
 meter.querySelector('i').style.width=ratio*100+'%';
 meter.querySelector('span').textContent=cut?cutCount(a,s)+' / '+cutTargets(a).length:'%'+Math.round(100*ratio);
 if(tool==='rinse'&&s.rinseTotal&&!s.ready&&!before){
  $('instructionText').textContent=s.faceFoam.length?'Yüzdeki köpüğü de durula.':'Kalan ürünü suyla temizle.'
 }
 if(cut){
  const snips=locksFor(a).filter(t=>t.side===zone),here=snips.filter(t=>s.snips[t.id]!=null).length;
  const ok=s.free?Object.keys(s.snips).length>0:ratio>=1&&g?.tool==='scissors';
  $('next').hidden=before||!ok;
  $('next').textContent='Kesimi bitir';
  $('instructionText').textContent=ok?'Kesimi kontrol et, istersen son tutamı geri al.':here===snips.length?'Diğer bölgeyi seçip kesime devam et.':'Çizgide kaydır. '+here+' / '+snips.length+' tutam tamam.';
  document.querySelectorAll('[data-zone]').forEach(b=>{
   const idx=+b.dataset.zone,tt=locksFor(a).filter(t=>t.side===idx);
   b.textContent=sections(a.i)[idx]+(tt.length&&tt.every(t=>s.snips[t.id]!=null)?' ✓':'')
  })
 }
}
function renderClients(){
 $('clientList').innerHTML=people.map((p,i)=>{
   const locked=p.secret&&!data.unlocked,active=i===data.current;
   return '<button class="client '+(active?'active ':'')+(locked?'locked':'')+'" data-person="'+i+'" aria-pressed="'+active+'"><span class="mini-avatar">'+
    (locked?glyph('lock'):'<img src="'+imagePath('portraits/'+i+'.webp')+'" alt="">')+'</span>'+(locked?'VIP '+(i-3):p.name)+'</button>'
 }).join('')
}
function renderOptions(){
 let h='';
 if(tool==='dye'||tool==='highlights')h='<h3>'+(palette.find(x=>x[1]===chosenColor)?.[0]||'Renk seç')+'</h3><div class="swatches">'+palette.map(([n,c])=>'<button class="swatch '+(c===chosenColor?'selected':'')+'" data-color="'+c+'" title="'+n+'" aria-label="'+n+'" aria-pressed="'+(chosenColor===c)+'"><i style="--c:'+c+'"></i></button>').join('')+'</div>';
 if(tool==='clip')h='<div class="choice-row">'+accessoryChoices.map(([v,n])=>'<button class="choice '+(v===chosenAccessory?'selected':'')+'" data-accessory="'+v+'" aria-pressed="'+(chosenAccessory===v)+'">'+n+'</button>').join('')+'</div>';
 if(tool==='scissors'){
  h='<div class="cut-controls">'+sections(data.current).map((n,i)=>'<button class="'+(i===zone?'selected':'')+'" data-zone="'+i+'" aria-pressed="'+(i===zone)+'">'+n+'</button>').join('')+'</div><button id="undo" '+(!historyCuts.length?'disabled':'')+'>'+glyph('reset')+'Geri al</button>'
 }
 if(isMakeup(tool))h=makeupOptions(tool,state());
 $('options').innerHTML=h
}
function renderTools(){
 document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===tab)));
 $('toolGrid').innerHTML=groups[tab].map(k=>'<button data-tool="'+k+'" class="tool '+(k===tool?'active':'')+'" aria-pressed="'+(k===tool)+'">'+icon(k)+'<b>'+tools[k].name+'</b></button>').join('');
 renderOptions();renderStatus();setCamera()
}
function clearSelection(){
 if(state().free){state().coverage=[];state().styleWork=null;state().rinseTotal=0}
 tool=null;chosenColor=null;chosenAccessory=null;focusedHint=false;before=false;
 painting=false;lastPoint=null;activePointer=null;grabRelease();closeUp=true;zone=0;
 $('cursorTool').style.display='none';$('toast').classList.remove('show');
 renderTools();renderSpeech();requestDraw()
}
function chooseTool(k){
 if(activePointer!=null)return;
 const s=state(),g=currentGoal();
 if(before){feedback('Önce Sonrası düğmesine dokun.');return}
 if(isMakeup(k)&&!s.free&&g){feedback('Makyajı randevu sonunda veya Serbest stil’de yapabilirsin.');return}
 if(s.ready||(!s.free&&!g&&!isMakeup(k))){feedback(s.ready?'Önce mevcut adımı onayla.':'Yeni işlemler için Serbest stil’i seç.');return}
 if(!s.free&&g?.tool!==k&&k!=='lift'&&!isMakeup(k)){feedback('Misafirin başka bir isteği var. Bu aracı Serbest stil’de deneyebilirsin.');return}
 if(tool===k){clearSelection();return}
 if(s.free){s.coverage=[];s.styleWork=null;s.rinseTotal=0}
 if(k==='rinse'&&!s.rinseTotal)s.rinseTotal=residue(s);
 focusedHint=false;haltMotion();zone=0;closeUp=true;chosenColor=null;chosenAccessory=null;
 tool=k;if(isMakeup(k))chooseMakeup(k,s);if(!groups[tab].includes(k))tab=tools[k].tab;historyCuts=s.snipOrder??=Object.keys(s.snips).map(Number);
 if(shapeTools.has(k))loadAsset(data.current,shapeTarget(s,k)).then(requestDraw).catch(()=>notify('Model yüklenemedi.'));
 if(k==='scissors')loadEnds();
 $('toast').classList.remove('show');renderTools();renderSpeech();requestDraw()
}
function loadEnds(){
 const a=getAsset();
 if(!a||isShort(a.i)||a.i===2||a.ends)return;
 const v=a.variant.includes('straight')?'cutstraight':'cut';
 return a.loadingEnds??=loadImage('portraits/'+v+'-'+a.i+'.webp').then(im=>{
  a.ends={im:withStudio(im,a.i)};
  if(a===getAsset()&&Object.keys(state().snips).length)requestDraw()
 }).catch(()=>{a.loadingEnds=null})
}
async function showPerson(){
 const version=++loadVersion;
 $('loadStatus').hidden=false;$('loadStatus').textContent='Portre hazırlanıyor…';$('loadStatus').disabled=true;
 haltMotion();motion.person=null;loading=true;tab='care';
 let i=data.current,variant=state().variant||'base';
 for(const key of assets.keys())if(key!==String(i)&&!key.endsWith('-'+i))assets.delete(key);
 ctx.clearRect(0,0,SIZE,SIZE);$('guides').getContext('2d').clearRect(0,0,1024,1024);
 document.body.classList.toggle('hearts',i===5);
 $('customerName').textContent=person().name;
 historyCuts=[];clearSelection();renderClients();
 try{
   await Promise.all([loadAsset(i,variant),loadAsset(i)]);
   if(version!==loadVersion)return;
   $('loadStatus').hidden=true;loading=false;loadEnds();setCamera();requestDraw()
 }catch(e){if(version===loadVersion){loading=false;$('loadStatus').disabled=false;$('loadStatus').textContent='Yüklenemedi · Tekrar dene'}console.error(e)}
}
function select(i){
 if(people[i].secret&&!data.unlocked){notify('Bu VIP misafir henüz kilitli.');return}
 data.current=i;store();showPerson()
}

$('loadStatus').onclick=showPerson;
$('clientList').onclick=e=>{const b=e.target.closest('[data-person]');if(b)select(+b.dataset.person)};
$('toolTabs').onclick=e=>{
 const b=e.target.closest('[data-tab]');if(!b||tab===b.dataset.tab)return;
 tab=b.dataset.tab;clearSelection()
};
$('toolGrid').onclick=e=>{const b=e.target.closest('[data-tool]');if(b)chooseTool(b.dataset.tool)};
$('options').addEventListener('input',updateStrength);
$('options').onclick=e=>{
 const b=e.target.closest('button');if(!b||before)return;
 if(isMakeup(tool)){adjustMakeup(b);return}
 if(b.id==='undo'){undoSnip();return}
 if(b.dataset.color)chosenColor=b.dataset.color;
 if(b.dataset.accessory)chosenAccessory=b.dataset.accessory;
 if(b.dataset.zone!=null){zone=Number(b.dataset.zone);closeUp=true;setCamera()}
 renderOptions();requestDraw()
};
$('next').onclick=()=>{
 if(state().free&&tool==='scissors'){clearSelection();store();return}
 nextStep()
};
$('zoom').onclick=()=>{closeUp=!closeUp;setCamera();requestDraw()};
$('liftQuick').onclick=()=>chooseTool('lift');
$('guide').onclick=()=>{if(data.freeMode){data.freeMode=false;store();showPerson()}};
$('play').onclick=()=>{if(!data.freeMode){data.freeMode=true;store();showPerson()}};
$('compare').onclick=()=>{before=!before;haltMotion();renderSpeech();renderStatus();setCamera();requestDraw()};
$('plan').onclick=()=>{
 $('list').innerHTML=mission().map((g,i)=>'<li class="'+(state().step===i?'active':'')+'">'+icon(g.tool)+(i+1)+'. '+g.label+'<small>'+(state().step>i?'✓':state().step===i?'Şimdi':'')+'</small></li>').join('');
 $('planModal').showModal();$('list').querySelector('.active')?.scrollIntoView({block:'nearest'})
};
$('hint').onclick=()=>{
 const g=currentGoal();if(!g||before)return;clearTimeout(hintTimer);
 focusedHint=true;notify(({care:'Bakım',style:'Stil',color:'Renk',face:'Yüz'})[tools[g.tool].tab]+' · '+tools[g.tool].name+(g.color?' · '+palette.find(x=>x[1]===g.color)[0]:g.accessory?' · Yıldız':''));
 requestDraw();hintTimer=setTimeout(()=>{focusedHint=false;requestDraw()},5500)
};
$('resetCustomer').onclick=()=>{
 $('resetInfo').textContent=person().name+' için '+(data.freeMode?'serbest stil denemen':'randevu ilerlemen')+' silinecek. Diğer kayıtların korunacak.';
 $('resetModal').showModal()
};
$('cancelReset').onclick=()=>$('resetModal').close();
$('doReset').onclick=()=>{
 if(data.freeMode)data.sandbox[data.current]=clean();else data.states[data.current]=fresh();
 store();$('resetModal').close();showPerson()
};
function cursor(p,e){
 const c=$('cursorTool');
 c.style.display=painting&&tool!=='lift'?'block':'none';
 c.classList.toggle('finger',e.pointerType==='touch');
 c.classList.toggle('water',tool==='rinse');
 c.classList.toggle('cut',tool==='scissors');
 if(tool==='scissors'&&!c.firstChild)c.innerHTML=icon(tool);else if(tool!=='scissors')c.replaceChildren();
 c.style.left=p.screenX+'px';c.style.top=p.screenY+'px'
}
stage.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||loading||activePointer!=null)return;
 if(before){feedback('Bakıma dönmek için Sonrası düğmesine dokun.');return}
 if(!tool){feedback(state().ready?'Devam et düğmesine dokun.':'Önce bir ürün veya alet seç.');return}
 if(state().ready||!getAsset())return;
 e.preventDefault();try{stage.setPointerCapture(e.pointerId)}catch(_){}
 strokeCuts.clear();activePointer=e.pointerId;painting=true;lastPoint=point(e);
 const p=lastPoint;
 if(tool==='lift')grabStart(getAsset(),p);else applyAt(p,getAsset());
 cursor(p,e)
});
function continueStroke(e){
 if(e.pointerId!==activePointer||!painting||!lastPoint||before||loading||!tool)return;
 const p=point(e),a=getAsset();if(!a)return;
 if(tool==='lift'){grabMove(p);return}
 cursor(p,e);
 const o=lastPoint,d=Math.hypot(p.x-o.x,p.y-o.y);if(d<3)return;
 const steps=Math.min(84,Math.ceil(d/(faceTool(tool)||tool==='scissors'?5:9)));
 for(let i=1;i<=steps&&painting&&tool;i++){
   const f=i/steps,q={x:o.x+(p.x-o.x)*f,y:o.y+(p.y-o.y)*f,screenX:o.screenX+(p.screenX-o.screenX)*f,screenY:o.screenY+(p.screenY-o.screenY)*f};
   applyAt(q,a);lastPoint=q
 }
}
stage.addEventListener('pointermove',continueStroke);
function endStroke(e){
 if(e.type==='pointerup')continueStroke(e);
 if(e.pointerId!==activePointer)return;
 grabRelease();painting=false;activePointer=null;lastPoint=null;$('cursorTool').style.display='none';store()
}
for(let evt of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(evt,endStroke);
function cancelGesture(){
 buttonTouch=null;
 if(activePointer!=null)endStroke({pointerId:activePointer})
}
window.addEventListener('blur',cancelGesture);
window.addEventListener('resize',cancelGesture);
document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelGesture()});
stage.addEventListener('keydown',e=>{
 if(!['Enter',' '].includes(e.key)||e.repeat)return;
 e.preventDefault();const a=getAsset(),s=state();
 if(!a||before||loading||!tool||tool==='lift'||s.ready)return;
 if(isMakeup(tool)){const t=makeupTargets(a,tool).find(t=>!s.makeup[tool]?.[t.id])||makeupTargets(a,tool)[0];applyAt(t,a);return}
 if(tool==='rinse'&&residue(s)){const t=remainingSoap(a,s)[0];if(t)applyAt(t,a);return}
 if(tool==='scissors'){
  strokeCuts.clear();const t=locksFor(a).find(t=>t.side===zone&&s.snips[t.id]==null);
  if(t){const r=canvas.getBoundingClientRect(),b=stage.getBoundingClientRect();snip(a,s,{...t,screenX:r.left-b.left+t.x*r.width/512,screenY:r.top-b.top+t.y*r.height/512})}
  return
 }
 const done=shapeTools.has(tool)?s.styleWork?.ids||[]:s.coverage;
 const t=targetTiles(a,tool).find(t=>tool==='cotton'?s.faceMask.includes(t.id):!done.includes(t.id));
 if(t)applyAt(t,a)
});
$('finish').onclick=()=>{
 if(loading||!getAsset()||currentGoal()||before)return;
 if(residue(state())){notify('Önce duş başlığıyla köpüğü durula.');return}
 if(state().faceMask.length){notify('Önce maskeyi temizleme pediyle sil.');return}
 state().finished=true;focusedHint=false;store();haltMotion();draw();
 $('resultTitle').textContent='Eline sağlık!';
 $('resultText').textContent=person().name+' yeni görünümüne bayıldı!';
 const pair=[state().free?cachedAsset(data.current).im:cachedAsset(data.current).before,canvas].map((src,i)=>{
  const f=document.createElement('figure'),label=document.createElement('figcaption'),c=newCanvas();
  c.getContext('2d').drawImage(src,0,0,512,512);label.textContent=i?'Sonrası':'Öncesi';f.append(c,label);return f
 });
 $('resultPortrait').replaceChildren(...pair);
 $('keepStyling').textContent=state().free?'Stile dön':'Serbest stil';
 $('resultModal').showModal()
};
$('keepStyling').onclick=()=>{$('resultModal').close();if(!data.freeMode)$('play').click()};
$('nextCustomer').onclick=()=>{$('resultModal').close();select((data.current+1)%(data.unlocked?6:4))};
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}));
$('settings').addEventListener('click',()=>{$('settingsModal').showModal();secretCount=0});$('effectsToggle').setAttribute('aria-checked',String(data.effects));$('effectsToggle').addEventListener('click',()=>{data.effects=!data.effects;if(!data.effects)haltMotion(true);store();$('effectsToggle').setAttribute('aria-checked',String(data.effects));requestDraw()});
function updateVault(){$('secretUnlocked').classList.toggle('hidden',!data.unlocked)}updateVault();
$('secret').addEventListener('click',()=>{if(data.unlocked)return;let now=Date.now();if(now-secretTime>2200)secretCount=0;secretTime=now;if(++secretCount>=5){data.unlocked=true;store();updateVault();renderClients();$('settingsModal').close();notify('∞ VIP misafirler açıldı!')}});
$('relock').addEventListener('click',()=>{data.unlocked=false;if(data.current>=4)data.current=0;store();updateVault();showPerson();$('settingsModal').close();notify('VIP misafirler yeniden kilitlendi.')});
async function toggleFull(){if(document.fullscreenElement){try{await document.exitFullscreen()}catch(_){};document.body.classList.remove('immersive');return}if(document.body.classList.contains('immersive')){document.body.classList.remove('immersive');$('fullscreen').setAttribute('aria-pressed','false');return}try{if(document.documentElement.requestFullscreen){await document.documentElement.requestFullscreen();return}}catch(_){};document.body.classList.add('immersive');$('fullscreen').setAttribute('aria-pressed','true');notify('Geniş ekran modu açıldı.')};$('fullscreen').addEventListener('click',toggleFull);$('fullFromSettings').addEventListener('click',()=>{$('settingsModal').close();toggleFull()});document.addEventListener('fullscreenchange',()=>{document.body.classList.toggle('immersive',!!document.fullscreenElement);$('fullscreen').setAttribute('aria-pressed',String(!!document.fullscreenElement))});
enableRenderer();showPerson();

// A drag on the canvas can suppress the browser's next compatibility click.
// Resolve a single, stationary touch on game buttons at release, without
// replaying swipes, scrolls, keyboard activation or multi-touch gestures.
let buttonTouch=null;
document.addEventListener('touchstart',e=>{
 const b=e.target.closest('button');
 buttonTouch=null;
 if(!b||b.disabled||e.touches.length!==1||b.closest('dialog')||activePointer!=null)return;
 const t=e.touches[0];buttonTouch={b,id:t.identifier,x:t.clientX,y:t.clientY}
},{passive:true});
document.addEventListener('touchcancel',()=>{buttonTouch=null},{passive:true});
document.addEventListener('touchmove',e=>{
 const t=e.touches[0],p=buttonTouch;
 if(p&&(!t||Math.hypot(t.clientX-p.x,t.clientY-p.y)>11))buttonTouch=null
},{passive:true});
document.addEventListener('touchend',e=>{
 const p=buttonTouch,t=e.changedTouches[0];buttonTouch=null;
 if(!p||!e.cancelable||e.touches.length||t.identifier!==p.id||!p.b.isConnected)return;
 if(!p.b.contains(document.elementFromPoint(t.clientX,t.clientY)))return;
 e.preventDefault();p.b.click()
},{passive:false});
