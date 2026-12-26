const $=s=>document.querySelector(s)
const paths={
 book:'M12 6C9 4 5 3 2 4v15c3-1 7 0 10 2 3-2 7-3 10-2V4c-3-1-7 0-10 2v15',
 headphones:'M3 15v-3a9 9 0 0 1 18 0v3M3 14q0-2 2-2h2v9H5q-2 0-2-2zM21 14q0-2-2-2h-2v9h2q2 0 2-2z',
 heart:'M20.8 5.8C18 2.1 13.8 3.5 12 6.4 10.2 3.5 6 2.1 3.2 5.8c-3.9 5 1.4 10.3 8.8 15.1 7.4-4.8 12.7-10.1 8.8-15.1Z',
 clock:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM12 6.6V12l3.7 2.1',
 star:'M10.4 3.2Q12 .6 13.6 3.2L16 7.7l5 .9q2.8.5.8 2.8l-3.5 3.8.5 5q.3 2.8-2.4 1.6L12 19.6l-4.4 2.2q-2.7 1.2-2.4-1.6l.5-5-3.5-3.8q-2-2.3.8-2.8l5-.9Z',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
 down:'M6 9l6 6 6-6', close:'M6 6l12 12M6 18 18 6',check:'M4 13l5 5L20 6',
 play:'M6 4q0-2 2-1l13 8q1.5 1 0 2L8 21q-2 1-2-1z',
 upload:'M3 15v4q0 2 2 2h14q2 0 2-2v-4M12 16V3m-5 5 5-5 5 5',
 filter:'M3 6h18M3 12h12M3 18h7',
}
function icon(name,size=22,fill='none'){return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}" stroke="currentColor" stroke-width="2" fill="${fill}" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
const star=icon('star',24,'#ffcf37')
const stack='<svg width="36" height="34" viewBox="0 0 36 34" aria-hidden="true"><rect x="2" y="7" width="9" height="25" rx="2.7" fill="#43bb8c"/><rect x="12" y="2" width="9" height="30" rx="2.5" fill="#ffad38"/><g transform="rotate(-16 31 31)"><rect x="26" y="8" width="9" height="24" rx="2.6" fill="#63b5f9"/><path stroke="white" stroke-width="2" d="M28 13h5m-5 14h5"/></g><path stroke="white" stroke-width="2" d="M4 12h5M4 27h5m5-19h5m-5 18h5"/></svg>'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const all=[...library,...originals],find=id=>all.find(b=>b.id===id)
let state={level:1,liked:[],done:[],recent:[],page:{},cn:false}
try{Object.assign(state,JSON.parse(localStorage.getItem('forest-v1')))}catch{}
let view='home',q='',filter='全部状态',timer,active,page,answer,files=[],url,round=0
const nav={home:['book','绘本书架'],audio:['headphones','听读书房'],liked:['heart','我的收藏'],history:['clock','阅读足迹']}
const modal=$('#modal'),main=$('main')
function save(){try{localStorage.setItem('forest-v1',JSON.stringify(state))}catch{toast('浏览器未能保存进度')}}
function toast(msg){(modal.open?modal:document.body).append($('#toast'));$('#toast').textContent=msg;$('#toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('show'),2800)}
const heart=b=>`<button class="heart ${state.liked.includes(b.id)?'on':''}" data-a="like" data-id="${b.id}" aria-label="${state.liked.includes(b.id)?'取消收藏':'收藏'} ${esc(b.title)}" aria-pressed="${state.liked.includes(b.id)}">${icon('heart',21,state.liked.includes(b.id)?'currentColor':'none')}</button>`
function header(){
 $('nav').innerHTML=Object.entries(nav).map(([k,[i,t]])=>`<button data-a="${k}" class="${view===k?'selected':''}">${icon(i)}${t}</button>`).join('')
 $('.stars').innerHTML=star+state.done.length
}
function levelsBar(){return '<div class="levels">'+levels.map((name,i)=>`<button class="level ${state.level===i+1?'current':''}" data-a="level" data-id="${i+1}" aria-label="L${i+1} ${name}" aria-pressed="${state.level===i+1}">L${i+1}</button>`).join('')+'</div>'}
function toolbar(){return `<div class="toolbar"><label class="search">${icon('search',20)}<input type="search" id="query" placeholder="搜索绘本" aria-label="搜索所有级别绘本" value="${esc(q)}"></label><label class="filter"><select aria-label="筛选阅读状态">${['全部状态','还没读','阅读中','已读完','免费书库','本机音频'].map(t=>`<option ${filter===t?'selected':''}>${t}</option>`).join('')}</select>${icon('down',15)}</label></div>`}
function nextBook(){const list=library.filter(b=>b.l===state.level);return list.find(b=>b.id===state.recent.find(id=>list.some(x=>x.id===id)&&!state.done.includes(id)))||list.find(b=>!state.done.includes(b.id))||list[0]}
function render(){
 header()
 const b=nextBook(),resume=state.recent.includes(b.id)&&!state.done.includes(b.id)
 main.innerHTML=(view==='home'?`<section class="hero"><div><h1>一起读<span>绘本</span>吧！<svg viewBox="0 0 46 46"><path d="M6 19L12 4M16 26l19-13M22 36l17-1" stroke="#ffad22" stroke-width="6" stroke-linecap="round"/></svg></h1><p>${resume?'读到《'+b.zh+'》第 '+(state.page[b.id]+1)+' 页啦':'和小狐狸一起，开启今天的阅读冒险！'}</p><button class="cta" data-a="open" data-id="${b.id}">${icon('play',19,'white')}${resume?'继续阅读':'开始阅读'}</button></div></section>`:'')+
 `<section class="shelf"><div class="sectionhead"><h2>${view==='home'?stack:icon(nav[view][0],30)}${view==='home'?'分级书架':nav[view][1]}</h2>${toolbar()}</div>
 ${view==='home'||view==='audio'?levelsBar():''}
 ${view==='history'?`<div class="hint">${star} 已获得 ${state.done.length} 颗星星 · 读完 ${state.done.length} 本 · 打开过 ${state.recent.length} 本</div>`:''}
 <div id="results"></div></section>
 <footer>牛津树乐园 · 家庭伴读<br>分级参考 <a href="https://home.oxfordowl.co.uk/reading/reading-schemes-oxford-levels/oxford-reading-tree-levels/" target="_blank" rel="noopener">Oxford Owl</a>　原创练习和原版书目分开收录</footer>`
 $('#query').oninput=e=>{q=e.target.value;results()}
 $('select').onchange=e=>{filter=e.target.value;results()}
 results()
}
function status(b){return state.done.includes(b.id)?'已读完':state.recent.includes(b.id)?'阅读中':'还没读'}
function card(b){return `<article class="card"><button class="cover" data-a="open" data-id="${b.id}"><img src="art/${b.art}0.jpg" alt=""><span class="desc"><strong lang="en">${b.title}</strong><small>${b.zh}</small><span class="readIcon">${icon(b.l===1||view==='audio'?'headphones':'book',21)}</span></span></button>${heart(b)}${status(b)==='还没读'?'':`<span class="ribbon">${status(b)}</span>`}</article>`}
function row(b){return `<article class="row"><button data-a="open" data-id="${b.id}"><span class="tag">L${b.tag}</span><span><strong lang="en">${b.title}</strong><small>${b.zh} · ${b.pack}</small></span><small class="state">${status(b)!=='还没读'?status(b):files.includes(b.id)?'本机音频':b.free?'免费电子书':'伴读卡'}</small></button>${heart(b)}</article>`}
const club='https://www.oxfordreadingclub.com/'
const owlPage='https://www.oxfordowl.co.uk/for-home/library-page?series=Oxford+Reading+Tree&type=book&view=details'
const ext=(url,name)=>`<a class="link" href="${url}" target="_blank" rel="noopener noreferrer">${name}</a>`
function results(){
 let term=q.toLowerCase().trim(),section=view==='liked'?state.liked.map(find):view==='history'?state.recent.map(find):all
 const matches=section.filter(b=>b&&(term?(b.title+' '+b.zh+' '+(b.word||'')+' '+(b.pack||'')).toLowerCase().includes(term):view==='history'||view==='liked'||b.l===state.level)&&(filter==='全部状态'||filter===status(b)||filter==='免费书库'&&b.free||filter==='本机音频'&&files.includes(b.id)))
 const stories=matches.filter(b=>b.art),o=matches.filter(b=>!b.art)
 $('#results').innerHTML=(view==='audio'?`<div class="source"><div><h3>一起听故事</h3><p>${term?'搜书名，听故事或练习单词。':state.level===1?'打开原创绘本，点「连续听」播放自制英音。':state.level<=3?'点绘本里的绿色单词，听听怎么读。':'打开原创绘本，点「连续听」使用设备朗读。'}伴读卡可点读书名、重点词和例句。原版听读可能需要订阅。</p></div><div class="actions">${ext(club,'官方听读')}<button class="soft" data-a="import">${icon('upload',18)} 导入录音</button></div></div>`:'')+
 (term?`<p class="hint">全部级别 · 找到 ${stories.length+o.length} 本</p>`:'')+
 (stories.length?'<div class="grid">'+stories.map(card).join('')+'</div>':'')+
 (o.length?`<div class="subhead"><h3>原版伴读书目 <small>${o.length} 本</small></h3>${view==='home'?'<button data-a="audio">'+icon('headphones',19)+' 听读书房</button>':''}</div><p class="note">Biff, Chip and Kipper Stories · 点书名学单词，搭配原书阅读</p><div class="list">${o.map(row).join('')}</div>`:'')+
 (!stories.length&&!o.length?`<div class="empty">${icon(view==='liked'?'heart':'book',44)}<h3>${term||filter!=='全部状态'?'没有找到符合条件的书':view==='liked'?'点一下爱心，把喜欢的书放在这里吧':'打开第一本故事，就会留下足迹啦'}</h3><button class="soft" data-a="${term||filter!=='全部状态'?'clear':'home'}">${term||filter!=='全部状态'?'清除筛选':'去书架选书'}</button></div>`:'')
}
function remember(b){state.recent=[b.id,...state.recent.filter(x=>x!==b.id)];save()}
function show(body,cls=''){
 document.body.append($('#toast'))
 release()
 modal.className=cls
 modal.innerHTML=`<button data-a="close" class="close" aria-label="关闭">${icon('close')}</button>`+body
 if(!modal.open) modal.showModal()
 modal.scrollTop=0
}
function openBook(b){
 active=b;round=0
 remember(b)
 page=state.done.includes(b.id)?0:state.page[b.id]||0
 if(b.art)reader();else companion(b)
}
function reader(){
 const b=active
 state.page[b.id]=page;save()
 const [en,cn]=b.pages[page]
 const sentence=en.replace(/[A-Za-z]+(?:'[A-Za-z]+)?/g,w=>b.words[w.toLowerCase()]?`<button class="word" data-a="word" data-id="${w.toLowerCase()}">${w}</button>`:w)
 show(`<div class="titlebar"><span class="tag">L${b.l}</span><div><strong>${b.title}</strong><small>原创绘本 · ${levels[b.l-1]}</small></div>${heart(b)}</div>
 <div class="spread"><img alt="${b.zh} 第 ${page+1} 页" src="art/${b.art}${page}.jpg"><div><div class="sentence ${b.l>4?'long':''}" lang="en">${sentence}</div><p class="cn" ${state.cn?'':'hidden'}>${cn}</p><p id="meaning" aria-live="polite">${sentence.includes('button')?'点绿色单词听发音、看意思':''}</p>${narration(b)}</div></div>
 <div class="readerbar"><button data-a="cn" class="soft">${state.cn?'收起中文':'看中文'}</button><div class="actions"><button data-a="prev" ${page===0?'disabled':''}>上一页</button><b>${page+1} / 4</b><button class="primary" data-a="next">${page===3?'小挑战':'下一页'}</button></div></div>`,'reader')
}
const tasks=[
 ['先不看字，找找图里都有谁。','用手指一指，谁的位置变了？','选一张图，用自己的话讲给家人听。'],
 ['用封面猜猜故事发生在哪里。','找一句重复的话，下一次出现时试着接读。','换一个词，把这句话变成自己的。'],
 ['从书名猜猜谁会开口说话。','留意问号和感叹号，换个语气读一遍。','和家人各选一个角色，演一小段。'],
 ['看看封面，猜猜最先会发生什么。','在转折处停一停，想想下一页。','用 First、Then、Finally 讲三件事。'],
 ['想一想，主角可能遇到什么难题？','找出一个决定，看看它带来了什么结果。','用 because 说说你最喜欢哪一页。'],
 ['看看书名，列出两个想弄清的问题。','找一处能回答问题的细节，回读前后两句。','哪条线索最有帮助？读给家人听。'],
 ['你对这个话题已经知道些什么？','找到描述地点和时间的原句。','给这段故事拟一个新标题，并说说理由。'],
 ['预测一下故事里谁的心情会有变化。','找一处动作描写，猜猜角色没说出口的话。','换成另一个角色的视角讲述结尾。'],
 ['只看书名，提出两种可能的故事走向。','把找到的证据和自己的推测分开说。','哪条证据改变了你的想法？用英文总结。']
]
function companion(b){
 const key=b.l===1&&b.tag==='1+'?2:b.l
 show(`<div class="titlebar"><span class="tag">L${b.tag}</span>${b.pack}${heart(b)}</div><h2>${b.title}</h2><p>${b.zh} · 原版伴读卡</p>
 <div class="links">${ext(club,'官方听读')}${b.free?ext(owlPage+'&query='+encodeURIComponent(b.title),'Oxford Owl 电子书'):''}<button class="soft" data-a="oneImport">${icon('upload',17)} 导入录音</button></div>
 <div id="player"></div><p class="note">用书名在官方平台查找对应版本，可能需要登录或订阅。本站未内置原书和出版社录音。</p>
 <div class="saybar">${soundControl("sayTitle","听书名")}${soundControl("saySample","听例句")}<small>设备点读</small></div><div class="vocab"><strong>${soundControl("sayWord",b.word)}</strong><button class="soft" data-a="reveal">看看词义</button></div>
 <div class="practice"><small>原创例句</small><strong>${practice[originals.indexOf(b)]}</strong></div><div class="tasks">${tasks[key-1].map((s,i)=>'<p><b>'+['读前','读中','读后'][i]+'</b>'+s+'</p>').join('')}</div>
 <div class="actions"><button data-a="quiz" class="primary">单词挑战</button>${state.done.includes(b.id)?'<button data-a="undo">撤销读完</button>':''}</div>`,'companion')
 playLocal(b)
}
function quiz(stage=0){
 round=stage
 const b=active
 let question,choices,sub=b.title
 if(b.art){[question,...choices]=b.quiz}else if(stage===1){
 const sentence=practice[originals.indexOf(b)]
 question=sentence.replace(new RegExp('\\b'+b.word+'\\b','i'),' _____ ')
 sub='填一填 · '+b.meaning
 const pool=[...new Set(originals.filter(x=>x.l===b.l&&x.word!==b.word&&x.meaning!==b.meaning).map(x=>x.word))]
 choices=[b.word,...pool.sort(()=>Math.random()-.5).slice(0,2)]
 }else{
 question='“'+b.word+'” 在书名中是什么意思？'
 let pool=[...new Set(originals.filter(x=>x.l===b.l&&x.meaning!==b.meaning).map(x=>x.meaning))]
 choices=[b.meaning,...pool.sort(()=>Math.random()-.5).slice(0,2)]
 }
 answer=choices[0];choices.sort(()=>Math.random()-.5)
 show(`<h3>${sub}</h3><h2>${question}</h2><div class="choices">${choices.map((v,i)=>`<button data-a="answer"><i>${'ABC'[i]}</i><span>${v}</span></button>`).join('')}</div><p id="feedback" role="status">选一个答案吧</p><button data-a="review">再看一遍</button>`,'quiz')
}
function finish(){
 const b=active
 const done=state.done.includes(b.id)
 if(!done)state.done.push(b.id)
 save()
 show(`<div class="award">${icon('star',88,'#ffcf37')}</div><h2>太棒了！</h2><p>${b.zh} · ${done?'又读完了一次':'获得了 1 颗星星'}</p><div class="actions"><button data-a="close">回到书架</button><button class="primary" data-a="another">读下一本</button></div>`,'quiz')
}

// 录音按原版书目编号存入本机。只保存原始 Blob，播放时直接创建本地 URL。
const db=new Promise((resolve,reject)=>{
 const r=indexedDB.open('forest-recordings',1)
 r.onupgradeneeded=()=>r.result.createObjectStore('audio')
 r.onerror=()=>reject(r.error)
 r.onsuccess=()=>resolve(r.result)
})
async function audioDB(method,...args){
 const database=await db
 return new Promise((resolve,reject)=>{
  const tx=database.transaction('audio',method.startsWith('get')?'readonly':'readwrite')
  const req=tx.objectStore('audio')[method](...args)
  tx.oncomplete=()=>resolve(req.result)
  tx.onabort=tx.onerror=()=>reject(tx.error)
 })
}
audioDB('getAllKeys').then(ids=>{files=ids;results()}).catch(()=>{})
function release(){stopVoice();if(url){$('audio')?.pause();URL.revokeObjectURL(url);url=null}}
async function playLocal(b){
 const place=$('#player')
 try{
 const file=await audioDB('get',b.id)
 if(!file||!modal.open||place!==$('#player'))return
 url=URL.createObjectURL(file)
 place.innerHTML='<small>本机录音 · '+esc(file.name)+'</small><audio controls preload="metadata" src="'+url+'"></audio><button data-a="remove">移除录音</button>'
 $('audio').onerror=()=>toast('浏览器无法播放，请检查音频格式')
 }catch{place.textContent='浏览器限制了本地音频存储'}
}
function importUI(book){
 show(`<h2>导入本机录音</h2><p>${book?book.title:'按英文书名匹配 L1–L9，导入前可以调整。'}</p><p class="note">请选择你有权使用的原版录音，每本一个完整文件。文件只保存在当前浏览器，清除网站数据会移除录音。请自行核对版本。</p>
 <label class="upload">选择音频文件<input type="file" id="pick" accept="audio/*,.mp3,.m4a,.wav,.ogg" ${book?'':'multiple'}></label>
 <div id="mapping"></div>`,'companion')
 $('#pick').onchange=async e=>{
 const selected=[...e.target.files]
 if(!selected.length)return
 const normalize=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'')
 const target=$('#mapping')
 target.innerHTML=selected.map(f=>{
 const k=normalize(f.name.replace(/\.[^.]*$/,'').replace(/^(?:level|stage|l)?[\s\d_+.\-]*/i,''))
 const found=originals.filter(b=>normalize(b.title)===k)
 const match=book||found.length===1&&found[0]
 return '<label>'+esc(f.name)+'<select aria-label="对应书名"><option value="">跳过此文件</option>'+originals.map(b=>`<option value="${b.id}" ${match?.id===b.id?'selected':''}>L${b.tag} · ${b.title} ${files.includes(b.id)?'（已导入）':''}</option>`).join('')+'</select></label>'
 }).join('')+'<button class="primary" id="store">确认导入</button>'
 $('#store').onclick=async e=>{
 const ids=[...target.querySelectorAll('select')].map(s=>s.value),valid=ids.filter(Boolean)
 if(!valid.length)return toast('请选择匹配的书名')
 if(valid.length!==new Set(valid).size)return toast('每本书只能选一份录音')
 if(valid.some(id=>files.includes(id))&&!confirm('要替换已导入的同名录音吗？'))return
 e.target.disabled=true
 try{
 for(const [i,id] of ids.entries())if(id)await audioDB('put',selected[i],id)
 files=await audioDB('getAllKeys')
 toast('已导入 '+valid.length+' 份本机录音')
 if(modal.open&&$('#mapping')===target)openBook(find(valid[0]))
 }catch{toast('导入未完成，请检查浏览器的储存空间');e.target.disabled=false}
 }
 }
}
modal.onclose=()=>{document.body.append($('#toast'));release();render()}
document.addEventListener('click',async e=>{
 const btn=e.target.closest('[data-a]')
 if(!btn)return
 const {a,id}=btn.dataset
 if(Object.hasOwn(nav,a)){view=a;q='';filter='全部状态';render();scrollTo(0,0);return}
 switch(a){
 case 'level':state.level=+id;save();q='';filter='全部状态';render();break
 case 'clear':q='';filter='全部状态';render();break
 case 'like':{
 const yes=state.liked.includes(id);state.liked=yes?state.liked.filter(v=>v!==id):[id,...state.liked];save()
 btn.outerHTML=heart(find(id));results();break}
 case 'open':openBook(find(id));break
 case 'close':modal.close();break
 case 'cn':state.cn=!state.cn;save();$('.cn').hidden=!state.cn;btn.textContent=state.cn?'收起中文':'看中文';break
 case 'listen':case 'chain':triggerSound(btn,a);break
 case 'sayTitle':triggerSound(btn,a,active.title);break
 case 'sayWord':triggerSound(btn,a,active.word);break
 case 'saySample':triggerSound(btn,a,practice[originals.indexOf(active)]);break
 case 'word':triggerSound(btn,a,btn.textContent);$('#meaning').textContent=btn.textContent+' · '+active.words[id];break
 case 'prev':if(page>0){page--;reader()}break
 case 'next':if(page<3){page++;reader()}else quiz();break
 case 'quiz':quiz();break
 case 'review':active.art?reader():companion(active);break
 case 'reveal':btn.outerHTML='<b>'+active.meaning+'</b>';break
 case 'answer':
 if(btn.querySelector('span').textContent!==answer){btn.disabled=true;$('#feedback').textContent='再想想，你可以再试一次！';return}
 if(active.art)finish()
 else if(!round){quiz(1)}
 else{$('.choices').innerHTML='<h3>答对啦！ '+active.word+' · '+active.meaning+'</h3><p>'+practice[originals.indexOf(active)]+'</p>';$('#feedback').innerHTML=state.done.includes(active.id)?'这本书已经读完啦！':'读完原书了吗？ <button class="primary" data-a="finish">读完打卡</button>'}
 break
 case 'finish':finish();break
 case 'undo':state.done=state.done.filter(id=>id!==active.id);save();companion(active);break
 case 'another':{const list=active.art?library:originals;const b=list[(list.indexOf(active)+1)%list.length];state.level=b.l;openBook(b);break}
 case 'oneImport':importUI(active);break
 case 'import':importUI();break
 case 'remove':if(confirm('确定从本机移除这本书的录音？')){await audioDB('delete',active.id);files=files.filter(id=>id!==active.id);companion(active)}break
 case 'profile':show(`<h2>小读者设置</h2><p class="hint">已收藏 ${state.liked.length} 本 · 已获得 ${state.done.length} 颗星星</p><label><input type="checkbox" id="showcn" ${state.cn?'checked':''}> 阅读时显示中文翻译</label><label class="speed"><input type="checkbox" id="slow" ${state.slow?"checked":""}> 放慢朗读速度</label><label class="speed">L1 配音　<select class="soft" id="narrator"><option value="story">英音故事</option><option value="slow" ${state.legacyVoice?"selected":""}>逐词慢读</option></select></label><p>L1 故事版由 VoiceStudio 合成，逐词版为早期自制录音。两版均为原创绘本配音。其他点读使用设备语音，优先使用英音。L2 和 L3 可点读重点词。进度、收藏与导入的录音仅保存在本机浏览器。</p><h3>家长指南</h3><p>每级有 4 本原创短篇。原版书目参考 Oxford Owl 2021 年阅读记录表，L1 包含 L1+。中文标题为自译。本站为独立伴读工具，未收录原版内页和出版社录音。</p><div class="links">${ext('https://cdn.oxfordowl.co.uk/2021/02/09/12/22/37/63e0635a-4e71-4fb5-87ce-8c8dcf65bc7e/pupil_reading_record.pdf','分级书目来源')}${ext(owlPage,'Oxford Owl 书库')}</div>`,'companion')
 $('#narrator').onchange=e=>{state.legacyVoice=e.target.value==='slow';save()}
 $('#slow').onchange=e=>{state.slow=e.target.checked;save()}
 $('#showcn').onchange=e=>{state.cn=e.target.checked;save()}
 }
})
document.addEventListener('keydown',e=>{if(modal.open&&modal.matches('.reader')){if(e.key==='ArrowRight')$('[data-a=next]').click();if(e.key==='ArrowLeft')$('[data-a=prev]').click()}})
render()
