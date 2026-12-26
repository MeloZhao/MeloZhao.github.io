// Local MP3 narration and on-demand accessibility reading are separate audio sources.
const voicePlayer = new Audio()
const synth = window.speechSynthesis
let playback = 0, speaking, waiting, pageTimer
const soundIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-5v16l-5-5H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/></svg>'
function stopVoice() {
 playback++
 clearTimeout(waiting)
 clearTimeout(pageTimer)
 voicePlayer.onended=voicePlayer.onerror=null
 voicePlayer.pause()
 if(speaking){speaking=null;synth?.cancel()}
 document.querySelectorAll('.sounding').forEach(btn=>{
  btn.classList.remove('sounding')
  if(btn.dataset.old)btn.innerHTML=btn.dataset.old
 })
}
function soundControl(action,label){
 return '<button class="listen" data-a="'+action+'">'+soundIcon+label+'</button>'
}
function narration(b){
 if(b.l===2||b.l===3)return '<small>设备点读 · 点绿色单词听发音</small>'
 return '<div class="voicebar">'+soundControl('listen','听本页')+soundControl('chain','连续听')+'<small>'+(b.l===1?(state.legacyVoice?'逐词慢读':'英音故事'):'设备朗读')+'</small></div>'
}
function deviceRead(text,btn,after=()=>{}){
 if(!synth||!window.SpeechSynthesisUtterance){toast('请用支持英语朗读的浏览器打开');stopVoice();return}
 const version=playback
 const read=new SpeechSynthesisUtterance(text)
 const voices=synth.getVoices().filter(v=>/^en[-_]/i.test(v.lang))
 const british=voices.filter(v=>/^en[-_]GB/i.test(v.lang))
 const selected=british.find(v=>/premium|enhanced|natural|serena|kate/i.test(v.name))||british[0]||voices[0]
 if(selected)read.voice=selected
 read.lang=selected?.lang||'en-GB'
 read.rate=state.slow ? 0.64 : 0.84
 read.onstart=()=>{if(playback===version)clearTimeout(waiting)}
 read.onend=()=>{if(playback===version){clearTimeout(waiting);speaking=null;after()}}
 read.onerror=()=>{if(playback===version){stopVoice();toast('无法朗读，请在设备上启用英语语音')}}
 speaking=read
 waiting=setTimeout(()=>{if(playback===version){stopVoice();toast('这台设备暂时无法朗读英语')}},9000)
 synth.speak(read)
}
function triggerSound(btn,mode,content){
 const stopping=btn.classList.contains('sounding')
 stopVoice()
 if(stopping)return
 document.querySelector('#player audio')?.pause()
 const token=playback
 btn.classList.add('sounding')
 if(mode!=='word'){btn.dataset.old=btn.innerHTML;btn.textContent='停止'}
 if(mode!=='chain'&&mode!=='listen'){deviceRead(content,btn,stopVoice);return}
 function end(){
  if(token!==playback)return
  if(mode==='chain'&&page<3){
   pageTimer=setTimeout(()=>{
    if(token!==playback||!modal.open)return
    page++;reader()
    triggerSound(document.querySelector('[data-a=chain]'),'chain')
   },state.slow ? 1100 : 650)
  }else stopVoice()
 }
 if(active.l===1){
  const fail=()=>{if(playback===token){stopVoice();toast('音频加载失败，请检查网络')}}
  voicePlayer.src=(state.legacyVoice?'audio/':'audio/story/')+(Number(active.id.slice(1))*4+page)+'.mp3'
  voicePlayer.playbackRate=state.slow ? 0.82 : 1
  voicePlayer.onended=end
  voicePlayer.onerror=fail
  voicePlayer.play().catch(fail)
 }else if(active.l>=4)deviceRead(active.pages[page][0],btn,end)
}
synth?.getVoices()
window.addEventListener('pagehide',stopVoice)
document.addEventListener('play',e=>{if(e.target.closest?.('#player'))stopVoice()},true)
