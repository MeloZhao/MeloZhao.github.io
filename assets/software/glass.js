(() => {
 document.querySelector('#search input')?.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();e.target.closest('dialog').close()}
 });
 const hero=document.querySelector('.hero'), canvas=hero.querySelector('canvas');
 const ctx=canvas.getContext('2d'), personal=!!document.querySelector('#search');
 // Paint a depth-sorted glass loop once. Pointer movement only transforms layers.
 if(ctx){
  const {sin,cos,PI}=Math;
  function point(t){
   if(personal)return [660+487*sin(t),550+230*sin(2*t)-154*sin(t),cos(t)];
   const u=t+.24, r=2+.82*cos(3*u);
   const a=2*u-.38;
   return [660+181*r*cos(a),550+148*r*sin(a),sin(3*u)];
  }
  const step=PI/480;
  const pieces=Array.from({length:960},(_,i)=>({t:i*step,p:point(i*step)}));
  pieces.sort((a,b)=>a.p[2]-b.p[2]);
  for(const {p:[x,y,z],t} of pieces){
   const [xx,yy]=point(t+step);
   const angle=Math.atan2(yy-y,xx-x), w=99+16*cos(4*t)+10*z;
   const k=(1+sin(t*2+.6))/2;
   const color=(a,b)=>'rgb('+a.map((v,i)=>Math.round((v*(1-k)+b[i]*k)*(.91+.09*z))).join(',')+')';
   const dark=color([0,12,135],[0,153,144]),deep=color([0,37,244],[41,235,176]);
   const light=color([104,164,255],[189,255,219]);
   ctx.setTransform(cos(angle),sin(angle),-sin(angle),cos(angle),x,y);
   const g=ctx.createLinearGradient(0,-w,0,w);
   const shine=.22+.11*cos(angle+.7);
   for(const [pos,c] of [[0,dark],[.01,'white'],[.03,light],[.07,deep],[shine,light],[shine+.035,'#edffff'],[shine+.07,light],[.55,deep],[.74,dark],[.87,deep],[.95,light],[.978,'white'],[1,dark]])g.addColorStop(pos,c);
   ctx.fillStyle=g;
   ctx.fillRect(-2,-w,Math.hypot(xx-x,yy-y)+4,2*w);
  }
 }
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const links=[...document.querySelectorAll('.switch a')];
 const sections=[...document.querySelectorAll('article,.work')];
 const header=document.querySelector('header');
 let pending=false;
 function refresh(){
  pending=false;
  const length=document.documentElement.scrollHeight-innerHeight;
  header.style.setProperty('--read',length>0?Math.min(1,scrollY/length):0);
  header.classList.toggle('compact',scrollY>40);
  const progress=Math.min(1,Math.max(0,scrollY/hero.offsetHeight));
  hero.style.setProperty('--slide',reduce.matches?0:progress);
  let best=Infinity,active;
  for(const node of sections){
   const rect=node.getBoundingClientRect();
   const d=rect.top+rect.height/2-innerHeight*.55;
   if(Math.abs(d)<best){best=Math.abs(d);active=node}
   node.style.setProperty('--entry',reduce.matches?0:Math.max(0,Math.min(1,d/innerHeight*1.65)));
  }
  for(const link of links){
   if(link.hash==='#'+active.id)link.setAttribute('aria-current','location');
   else link.removeAttribute('aria-current');
  }
 }
 function queue(){if(!pending){pending=true;requestAnimationFrame(refresh)}}
 addEventListener('scroll',queue,{passive:true});
 addEventListener('resize',queue);
 reduce.addEventListener('change',queue);
 new ResizeObserver(queue).observe(document.body);
 refresh();
 for(const el of [hero,...document.querySelectorAll('.work,.screen')]){
  const move=(x,y)=>{
   el.style.setProperty('--x',x);
   el.style.setProperty('--y',y);
  };
  el.addEventListener('pointermove',e=>{
   if(reduce.matches||e.pointerType!=='mouse')return;
   const r=el.getBoundingClientRect();
   move((e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5);
  });
  el.addEventListener('pointerleave',()=>move(0,0));
 }
})();
