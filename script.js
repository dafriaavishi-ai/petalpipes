document.documentElement.classList.add("js");
const toggle=document.querySelector('.nav-toggle'),nav=document.getElementById('nav');
toggle.addEventListener('click',()=>{const o=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',o)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduce){
 const box=document.querySelector('.petals');
 for(let i=0;i<14;i++){const p=document.createElement('span');p.className='petal';
  p.style.left=Math.random()*100+'vw';p.style.setProperty('--dx',(Math.random()*160-80)+'px');
  p.style.animationDuration=(10+Math.random()*10)+'s';p.style.animationDelay=(-Math.random()*15)+'s';
  p.style.background=['#f06a8f','#ffd98a','#f9a8c0','#7fa88b'][i%4];box.appendChild(p)}
 document.querySelectorAll('.tilt').forEach(c=>{
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   c.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`});
  c.addEventListener('mouseleave',()=>c.style.transform='')});
}
if(!reduce){
 const bar=document.querySelector('.progress'),fls=[...document.querySelectorAll('.fl')],img=document.querySelector('.hero-photo'),im2=document.querySelector('.hero-photo img');
 let tick=false;
 const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  bar.style.width=(h>0?y/h*100:0)+'%';
  
  if(img){img.style.setProperty('--z',Math.min(1.12,1+y/5000));im2.style.setProperty('--iz',Math.min(1.4,1.05+y/1500))}tick=false};
 addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
 document.querySelectorAll('.hero h1').forEach(h=>{const walker=[];h.childNodes.forEach(n=>walker.push(n));let i=0;
  const wrap=(n)=>{if(n.nodeType===3){const f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t)}else{const sp=document.createElement('span');sp.className='w';sp.textContent=t;sp.style.animationDelay=(i++*0.12)+'s';f.append(sp)}});n.replaceWith(f)}else{const sp=n;sp.classList.add('w');sp.style.animationDelay=(i++*0.12)+'s'}};
  walker.forEach(wrap)});
}
/* v4 floral engine */
(function(){
 const PAL=[['#e9a3b5','#f9d6df','#f3e2b3'],['#b9a4d6','#e3d9f2','#f3e2b3'],['#8fb3da','#cfe0f2','#f3e2b3'],['#f2c1cd','#fff0f3','#8a4a64'],['#c97b93','#f0b9c7','#f3e2b3']];
 function flower(p,n){let g='';const rot=360/n;
  for(let i=0;i<n;i++){g+=`<g transform="rotate(${i*rot})"><ellipse cx="0" cy="-27" rx="13" ry="26" fill="${p[0]}"/><ellipse cx="0" cy="-27" rx="8" ry="20" fill="none" stroke="${p[1]}" stroke-width="3" stroke-dasharray="2 3" opacity=".9"/></g>`}
  return `<svg viewBox="-60 -60 120 120" aria-hidden="true"><g filter="url(#fuzz)">${g}<circle r="11" fill="${p[2]}"/><circle r="5" fill="#fff" opacity=".5"/></g></svg>`}
 function leaf(c){return `<svg viewBox="0 0 60 60"><g filter="url(#fuzz)"><path d="M5 55 C5 15 30 5 55 5 C55 40 30 55 5 55Z" fill="${c}"/><path d="M5 55 L50 10" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/></g></svg>`}
 const rnd=(a,b)=>a+Math.random()*(b-a);
 const box=document.querySelector('.layers');
 const place=()=>{
  box.innerHTML='';box.style.height=document.documentElement.scrollHeight+'px';
  const H=document.documentElement.scrollHeight,W=innerWidth,mob=W<700;
  const cfg=[{speed:.05,count:mob?6:10,size:[70,110],op:.5},{speed:.12,count:mob?5:8,size:[40,70],op:.75},{speed:.22,count:mob?4:6,size:[28,44],op:.9}];
  box.layers=[];
  cfg.forEach((c,li)=>{const L=document.createElement('div');L.className='layer';L.dataset.speed=c.speed;
   for(let i=0;i<c.count;i++){const d=document.createElement('div');d.className='fx';const sz=rnd(c.size[0],c.size[1]);
    d.style.width=d.style.height=sz+'px';
    const edge=Math.random()<.5,mg=Math.max(10,(W-1100)/2);d.style[edge?'left':'right']=(-sz*.45+rnd(0,mob?6:mg*.6))+'px';
    d.style.top=rnd(0,H-200)+'px';d.style.opacity=c.op;d.style.zIndex=li;
    d.innerHTML=Math.random()<.2?leaf(['#7fa88b','#5f8f6e'][i%2]):flower(PAL[(i+li)%PAL.length],[5,6,8][i%3]);
    d.firstChild.style.animationDelay=(-Math.random()*7)+'s';L.appendChild(d)}
   box.appendChild(L)});
 };
 place();addEventListener('load',place);
 let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(place,300)});
  document.querySelectorAll('.garland').forEach(g=>{const n=Math.ceil(innerWidth/60)+2;let h='';for(let i=0;i<n;i++){h+=i%2?leaf('#7fa88b'):flower(PAL[(i>>1)%PAL.length],6)}g.innerHTML=h});
 // royal corners
 document.querySelectorAll('.framed').forEach((s,k)=>{['tl','tr','bl','br'].forEach((pos,i)=>{const c=document.createElement('div');c.className='corner '+pos;c.innerHTML=`<svg viewBox="0 0 80 80" fill="none" stroke="#7d8f6c" stroke-width="1.3" stroke-linecap="round"><path d="M6 74 C20 50 34 34 66 10"/><path d="M18 58 C8 54 6 46 8 40 C16 42 20 48 18 58Z"/><path d="M30 45 C34 35 42 31 50 31 C48 39 40 45 30 45Z"/><path d="M42 33 C36 25 38 17 44 11 C48 17 48 25 42 33Z"/><path d="M52 25 C60 25 66 29 68 35 C60 37 54 33 52 25Z"/><circle cx="68" cy="10" r="4" stroke="#c97b93"/><circle cx="68" cy="10" r="1.3" stroke="#c2a15a"/></svg>`;s.appendChild(c)})});
 // parallax + zoom
 const zoom=document.querySelector('.zoom'),zi=zoom&&zoom.querySelector('img'),cap=zoom&&zoom.querySelector('.zoom-cap');
 let t=false;
 const upd=()=>{const y=scrollY;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   box.querySelectorAll('.layer').forEach(L=>L.style.transform=`translateY(${-y*L.dataset.speed}px)`)}
  if(zoom){const r=zoom.getBoundingClientRect(),tot=zoom.offsetHeight-innerHeight,p=Math.min(1,Math.max(0,-r.top/tot));
   zi.style.setProperty('--zs',1+p*0.7);cap.style.setProperty('--zo',1-Math.max(0,(p-.6)/.4)*0.6)}
  t=false};
 addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(upd)}},{passive:true});upd();
})();
