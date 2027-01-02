const byId = id => document.getElementById(id);
const lang = byId("lang"), dialog = document.querySelector("dialog");
const labels = [...document.querySelectorAll("[data-en]")];
labels.forEach(el=>el.dataset.zh=el.textContent);
let english=!navigator.language.toLowerCase().startsWith("zh");
try { english=(localStorage.getItem("melo-site-lang") || (english?"en":"zh"))==="en"; } catch {}
function applyLanguage(){
 document.documentElement.lang=english?"en":"zh-CN";
 document.title=english?"ComplexScope & BreezeShell · Melo":"ComplexScope 和 BreezeShell · Melo";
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
  const title=link.closest("article").querySelector("h3").textContent;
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
  tabs.firstChild.click();
  dialog.showModal();
 };
}
byId("close").onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
