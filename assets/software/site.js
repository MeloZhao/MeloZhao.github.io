const byId = id => document.getElementById(id);
const lang = byId("lang"), dialog = document.querySelector("dialog");
const labels = [...document.querySelectorAll("[data-en]")];
labels.forEach(el=>el.dataset.zh=el.textContent);
let english=!navigator.language.toLowerCase().startsWith("zh");
try { english=(localStorage.getItem("melo-site-lang") || (english?"en":"zh"))==="en"; } catch {}
function applyLanguage(){
 document.documentElement.lang=english?"en":"zh-CN";
 document.title=english?"ComplexScope & BreezeShell":"ComplexScope 和 BreezeShell";
 labels.forEach(el=>el.textContent=english?el.dataset.en:el.dataset.zh);
 lang.textContent=english?"中文":"EN";
 lang.setAttribute("aria-label",english?"切换至中文":"Switch to English");
 byId("close").setAttribute("aria-label",english?"Close":"关闭");
}
lang.onclick=()=>{
 english=!english;
 applyLanguage();
 try { localStorage.setItem("melo-site-lang",english?"en":"zh"); } catch {}
};
applyLanguage();
lang.hidden=false;
const shots={
 complex:[["zh_pocket","相互作用","Contacts"],["zh_hydro","亲疏水表面","Hydrophobicity"],["zh_md","轨迹分析","Trajectory"]],
 breeze:[["zh_sge","队列监控","Job monitor"],["zh_sftp","远程文件","Remote files"],["en_darkfiles","深色模式","Dark mode"]]
};
for(const link of document.querySelectorAll("[data-preview]")){
 link.onclick=e=>{
  if(!dialog.showModal||e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();
  const title=link.dataset.preview==="complex"?"ComplexScope":"BreezeShell";
  byId("product").textContent=title;
  const tabs=byId("tabs");
  tabs.replaceChildren();
  for(const [file,zh,en] of shots[link.dataset.preview]){
   const button=document.createElement("button");
   button.textContent=english?en:zh;
   button.onclick=()=>{
    for(const b of tabs.children)b.setAttribute("aria-pressed",String(b===button));
    byId("shot").src="assets/software/"+file+".png";
    byId("shot").alt=title+" · "+button.textContent;
   };
   tabs.append(button);
  }
  tabs.children[Number(link.dataset.tab||0)].click();
  dialog.showModal();
 };
}
byId("close").onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};

(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const links=[...document.querySelectorAll('.switch a')];
 const sections=[...document.querySelectorAll('article')];
 const header=document.querySelector('header');
 let pending=false;
 function refresh(){
  pending=false;
  const length=document.documentElement.scrollHeight-innerHeight;
  header.style.setProperty('--read',length>0?Math.min(1,scrollY/length):0);
  header.classList.toggle('compact',scrollY>36);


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
 for(const el of document.querySelectorAll('.screen')){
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
