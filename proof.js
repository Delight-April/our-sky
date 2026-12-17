'use strict'
const el=id=>document.getElementById(id)
const base=new URL('./',document.currentScript.src)
const KEY='sky-install-test-v1:'+base.pathname
const standalone=navigator.standalone===true || matchMedia('(display-mode: standalone)').matches
el('mode').textContent=standalone?'主屏幕模式':'浏览器模式'
el('install').hidden=standalone || !(/iPhone|iPad|iPod/.test(navigator.userAgent))
const pages=['神秘礼物','遇见你','我们的日常','偷偷准备惊喜','生日快乐','偷偷告诉你','未完待续']
const path='/'+location.pathname.slice(base.pathname.length).replace(/index\.html$/,'')
let complete=false
try { complete=localStorage.getItem(KEY)==='yes' }
catch { el('storage').textContent='无法保存进度，请允许此站点使用本机存储。' }
const home=path==='/universe/'
const replay=path==='/gift/' && complete
let stage=0
function draw(){
  el('kind').textContent=home?'纪念主页':(replay?'回看绘本':'生日绘本')+' · 第 '+(stage+1)+' / 7 幕'
  el('title').textContent=home?'礼物收藏馆':pages[stage]
  el('progress').replaceChildren(...(home?[]:pages.map((_,i)=>{
    const dot=document.createElement('i')
    if(i<=stage) dot.className='on'
    return dot
  })))
  el('next').hidden=false
  el('next').textContent=home?'回看生日绘本':stage===6?'进入我们的小世界 ♡':'下一幕'
  el('back').hidden=!replay
}
if(complete && path==='/') location.replace(new URL('universe/',base))
else draw()
el('next').onclick=()=>{
  if(home) return location.assign(new URL('gift/',base))
  if(stage<6){stage++;draw();return}
  try {
    localStorage.setItem(KEY,'yes')
    if(localStorage.getItem(KEY)!=='yes') throw Error()
  } catch {
    el('storage').textContent='本机未能保存完成状态。请检查存储权限后重试。'
    return
  }
  location.replace(new URL('universe/',base))
}
el('back').onclick=()=>location.replace(new URL('universe/',base))
const audio=new Audio()
audio.preload='none'
audio.src=new URL('probe.wav',base).href
el('tone').onclick=async()=>{
  if(!audio.paused){audio.pause();return}
  try{await audio.play()}catch{el('tone').textContent='无法播放，点此重试'}
}
audio.onplaying=()=>el('tone').textContent='暂停合成音'
audio.onpause=()=>el('tone').textContent='试听合成音'
async function checkOffline(){
  const status=el('status')
  if(!window.isSecureContext || !navigator.serviceWorker || location.protocol==='file:'){
    status.textContent='离线未启用，请从受信任的 HTTPS 地址打开。'
    return
  }
  try{
    if(!navigator.serviceWorker.controller)
      await navigator.serviceWorker.register(new URL('sw.js',base),{scope:base.href,updateViaCache:'none'})
    else if(navigator.onLine)
      navigator.serviceWorker.register(new URL('sw.js',base),{scope:base.href,updateViaCache:'none'}).catch(()=>{})
    const timeout=new Promise((_,reject)=>setTimeout(reject,100000))
    const result=await Promise.race([timeout,(async()=>{
      const reg=await navigator.serviceWorker.ready
      if(reg.scope!==base.href) throw Error("Scope mismatch")
      if(!navigator.serviceWorker.controller) await new Promise(ok=>navigator.serviceWorker.addEventListener('controllerchange',ok,{once:true}))
      const channel=new MessageChannel()
      return new Promise(resolve=>{
        channel.port1.onmessage=e=>resolve(e.data)
        reg.active.postMessage('check',[channel.port2])
      })
    })()])
    if(!result) throw Error()
    status.textContent='离线已就绪 · '+(standalone?'可打开飞行模式验证':'仅当前浏览器')
    status.dataset.ready='yes'
  }catch(err){console.error('Offline setup failed',err?.name,err?.message);status.textContent='离线准备未完成，请检查网络后重新打开。'}
}
checkOffline()
