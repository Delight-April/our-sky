const ROOT="/our-sky/", LOCAL=false, META={"id":"92fd4da02d5f1d17bd0326425cab3c6a","salt":"JABRIvNFTXQIfhxxMTTzwA==","rounds":600000,"size":1048576,"header":6121,"bytes":41609869,"digests":["d5cb58d2e829570ee7eaf3d5203994911368de643dcca5b07cd95777d26a2af6","d77065d78147f2c55d4b4795480c8d3d0558a29f0e88780409ebf89ebffdb233","630712c74d753bcec0bcd0602163d404008ad16e5ed5317dbba1d5e9ae360741","5c783afe23f944fdb27a2b09892e694856e005e806c12c278d04f352fc81d2b4","2cf60f03b89e99d45773797c6a2de8f6cf35da9e8f9fc23393b6342bc180ea49","fd8dfd898c2224c6a5702c2dc3802ce013519b1ed0fe4a774f15c5ed83eb85e3","cabb8b772d1313af7c6cdab0328d776ce9608ac496553fcd9071b6e27b5f66b3","548bf620dd7e384abe16d91701dd0519dc8dc67e56d0e2c05c32ebfb5848b33f","463011629f636a5a43520bcc3722f5efc43aa81315f96ee02201838bd02d42e1","f2c1fc64c3deed1b7a56022385884b54ff978765a9a9ae3c9a9e2c564794af9c","ddaea6488001497f98e8900854c0d5cd951c0f6a74aa15d763e578c98244fd41","2b5aa647ed20c05116ac9d8c7330b9730f1ec091e8650d65a9c3d1f0b124b44d","33fff6af8ebf03d2e113632d325b6710995994f41b97a180e550ce0e3fa947df","43b707c1808f7d2dbe6d594f1c623fea2067dcedd7a2ff58c1f0ab786f5717f0","619d402b45beed5d404abd76877467eee419988b0ffe362f376af2f2375264db","715dfd07ca0cb7c108197a3445801cf599406ccb27e7c5d055eca043e20dfafb","7055df99ba15175513510d677fb4bb52229b793d54966bc77cb2d383ffb3565e","49c98f8adb846ae2843b05369c2327d43c00a005fe1d5b28f329fdfd15be70b7","599d79a7e0e3ad804eeab9e82d045fbf48020302e3b500fbe8eebd5965c39814","1dd38093a1da263b686e98175a0729e2508a3baa8de5c41772ad2f60c1ef7aff","af7537fc650b324bd662811c5e16c9e9b2fb5eb662db2c4343d08bf871ec1009","f071616fe90e29aba5533a691275d2aa25488fa0f9c17195774b6f0528a7a7c6","71fc64e7bc5328a4ca93f18b100f0cdeaf20fcd406287266529a55851e077e67","704c30acba627adae47adbfbb3963ad184b6a3b8cf918eb4391e25b4bb7b840a","2ce8d84e75997cf8fc65b08a834fe1c63516ff38a652d71b2216118efe4357a4","e4a2a8420197848809a7539ebd5b301a7cdd6e4ea1499a984a5e948a0bda6918","9548c85e3077d48f20bdedf6627ad5f8d27b585d871c141987395c599f09a06a","fb49c31a2152120dfed7e244e7c05cb35fc728547a89e5f68f35a99562a81645","3258c89013c708bcfbb7d6bf1e22d2a75de7696956168732805b8ffd2f7abff3","fc2106d10a3f1cf3b0b9219ab7f7089e73adc9e5ff511dfefe8f118aaa9c21a3","c8d5818da14c3a42d5035076e941d95fae2755f8a73572a04c77a36449cd4014","b5160f7f13f037fc72a2d87cff7a48e23c90dba3359fdd64af4a172ee889b832","a826725cc3f0fc9e8e981614957a132d7a54857eadebe5c4f8fb3959f6904067","717efd740f69eb2dd63c8634b93627f50e89fa6ad89b6ca124bcdd795f7e150d","f01ab19d00aa28f36479b42da257ee48939bdc69d527a898d80cbc10d624134f","35b076e9c0e04dd7fe50c99bb14ff66209ee517c98c2dce7c369b6087cffe5f2","2fe3a4c2592e9220255647ad75d919cf8d78e3f911b23ed3bbe70a2ecee810c0","3f1441ef7b5890e251f7c00c65356c5d8702e7d5e51a8ac180f9fb858324d66d","bd7d8d0ab4ecf180810342807935e4e9d4c9618e40e8b939398e775de02ff582","1e44512a8220f810db1b84532a5b4d0cf7bb1afac6d381ce9ea57a39e35836f4"]};
const encoder=new TextEncoder()
const decoder=new TextDecoder()
const bin=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
const hash=async a=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',a)),b=>b.toString(16).padStart(2,'0')).join('')
let database
function db(){
  if(!database)database=new Promise((ok,no)=>{
    const r=indexedDB.open('sky-private-'+META.id,1)
    r.onupgradeneeded=()=>r.result.createObjectStore('vault')
    r.onerror=()=>no(r.error)
    r.onsuccess=()=>{r.result.onversionchange=()=>{r.result.close();database=null};ok(r.result)}
  })
  return database
}
async function item(k,value){
  const store=await db()
  return new Promise((ok,no)=>{
    const tx=store.transaction('vault',value===undefined?'readonly':'readwrite')
    const os=tx.objectStore('vault')
    const r=value===undefined?os.get(k):value===null?os.delete(k):os.put(value,k)
    tx.oncomplete=()=>ok(r.result)
    tx.onabort=()=>no(tx.error||Error('storage'))
  })
}
async function readSpan(offset,n){
  const result=new Uint8Array(n)
  let i=0
  while(i<n){
    const where=offset+i,index=Math.floor(where/META.size),point=where%META.size
    const chunk=await item(index)
    if(!chunk || chunk.byteLength<=point) throw Error('missing')
    const count=Math.min(chunk.byteLength-point,n-i)
    result.set(new Uint8Array(chunk,point,count),i)
    i+=count
  }
  return result
}
async function decrypt(key,offset,n,id){
  const a=await readSpan(offset,n)
  return crypto.subtle.decrypt({name:'AES-GCM',iv:a.subarray(0,12),tagLength:128,
    additionalData:encoder.encode(META.id+':'+id)},key,a.subarray(12))
}
async function catalog(key){
  return JSON.parse(decoder.decode(await decrypt(key,0,META.header,'index')))
}

const el=id=>document.getElementById(id)
const log=text=>el('message').textContent=text
function show(id){for(const s of ['onboard','transfer','unlock','enter','retry'])el(s).hidden=s!==id}
function notify(message){
  return new Promise((ok,no)=>{
    const ch=new MessageChannel()
    const timeout=setTimeout(()=>no(Error('controller timeout')),20000)
    ch.port1.onmessage=e=>{clearTimeout(timeout);ch.port1.close();ok(e.data)}
    navigator.serviceWorker.controller.postMessage(message,[ch.port2])
  })
}
function next(){
  let finished=false
  try{finished=localStorage.getItem('our-little-universe.birthday-2026.finished')==='yes'}catch{}
  location.replace(ROOT+(finished?'universe/':'gift/'))
}
let localFile
function selectBundle(){
  if(!LOCAL)return Promise.resolve()
  return new Promise(resolve=>{
    const box=el('bundle')
    if(localFile){resolve();return}
    el('picker').hidden=false
    log('请选择单独收到的礼物文件')
    box.onchange=()=>{
      const f=box.files[0]
      if(!f||f.size!==META.bytes){log('文件不匹配，请重新选择。');return}
      localFile=f
      el('picker').hidden=true
      resolve()
    }
  })
}
async function obtain(i){
  const start=i*META.size, length=Math.min(META.size,META.bytes-start)
  const expected=META.digests[i]
  const previous=await item(i)
  if(previous&&previous.byteLength===length&&await hash(previous)===expected)return
  for(let attempt=0;attempt<5;attempt++){
    const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),55000)
    try{
      let data
      if(LOCAL)data=await localFile.slice(start,start+length).arrayBuffer()
      else {
        const url=ROOT+'data/'+String(i).padStart(2,'0')+'.bin'
        const res=await fetch(url,{cache:'no-store',credentials:'omit',redirect:'error',signal:abort.signal})
        if(res.status!==200)throw Error('HTTP')
        data=await res.arrayBuffer()
      }
      if(data.byteLength!==length || await hash(data)!==expected)throw Error('integrity')
      await item(i,data)
      if(await hash(await item(i))!==expected)throw Error('storage')
      return
    }catch(err){
      if(LOCAL){localFile=null;throw err}
      if(attempt===4||!navigator.onLine||err.name==='QuotaExceededError')throw err
      await new Promise(ok=>setTimeout(ok,1000*(attempt+1)))
    }finally{clearTimeout(timer)}
  }
}
async function download(){
  await selectBundle()
  let cursor=0,loaded=0,error
  const pool=async()=>{
    while(!error && cursor<META.digests.length){
      const i=cursor++
      try{
        await obtain(i)
        loaded+=Math.min(META.size,META.bytes-i*META.size)
        const pct=Math.floor(loaded*100/META.bytes)
        el('progress').value=pct
        el('bytes').textContent=(loaded/1048576).toFixed(1)+' / '+(META.bytes/1048576).toFixed(1)+' MiB'
        log('正在保存加密内容 · '+pct+'%')
      }catch(e){error=e}
    }
  }
  el('progress').value=0
  el('bytes').textContent='0 / '+(META.bytes/1048576).toFixed(1)+' MiB'
  await Promise.all([pool(),pool(),pool(),pool()])
  if(error)throw error
  await item('downloaded',true)
  show('unlock');log('下载完成 · 已校验全部密文')
}
const directLink=new URL(ROOT+'install/?open=1',location.origin)
el('direct').onclick=()=>location.replace(directLink.href)
async function setup(){
  if(!isSecureContext||!navigator.serviceWorker||!crypto.subtle){
    log('请复制网址到手机的 Chrome 或 Safari 浏览器打开，内置浏览器可能不支持离线功能。');return
  }
  const sw=navigator.serviceWorker
  const standalone=navigator.standalone||matchMedia('(display-mode: standalone)').matches
  const android=/Android|HarmonyOS|OpenHarmony/i.test(navigator.userAgent)
  const direct=new URLSearchParams(location.search).get('open')==='1'
  if(!standalone&&!android&&!direct){
    const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
    el('apple').hidden=!apple
    show('onboard');log(apple?'把星空放在主屏幕上':'一份等你打开的礼物')
    if(sw.controller&&navigator.onLine)sw.register(ROOT+'sw.js',{scope:ROOT,updateViaCache:'none'}).catch(()=>{})
    return
  }
  try{
    show('transfer');log('正在检查离线资源…')
    if(!sw.controller){
      const registration=await sw.register(ROOT+'sw.js',{scope:ROOT,updateViaCache:'none'})
      await new Promise((ok,no)=>{
        const timer=setTimeout(()=>no(Error('timeout')),120000)
        const worker=registration.installing||registration.waiting
        const check=()=>{
          if(sw.controller){clearTimeout(timer);ok()}
          else if(worker?.state==='redundant'){clearTimeout(timer);no(Error('setup'))}
        }
        sw.addEventListener('controllerchange',check,{once:true})
        worker?.addEventListener('statechange',check)
        check()
      })
    } else if(navigator.onLine) {
      sw.register(ROOT+'sw.js',{scope:ROOT,updateViaCache:'none'}).catch(()=>{})
    }
    const state=await notify({action:'state'})
    if(state==='open'){next();return}
    if(state==='ready'){show('unlock');log('离线资源已就绪');return}
    if(state!=='empty')throw Error('setup')
    await download()
  }catch(e){
    show('retry')
    log(e.name==='QuotaExceededError'?'空间不足，请释放存储后重试。':'暂时未完成。请检查网络，点下方按钮继续，已保存的内容会保留。')
  }
}

let unlocking=false
async function unlock(){
  if(unlocking)return
  const field=el('unlock-code')
  let input=field.value.toUpperCase().replace(/[\s-]/g,'').replace(/O/g,'0').replace(/[IL]/g,'1')
  if(!/^[0-9ABCDEFGHJKMNPQRSTVWXYZ]{26}$/.test(input)){
    log('请检查解锁码，共 26 位。');return
  }
  unlocking=true
  el('unlock-button').disabled=true
  field.value=''
  log('正在本机解锁…')
  try{
    const originKey=await crypto.subtle.importKey('raw',encoder.encode(input),'PBKDF2',false,['deriveKey'])
    input=''
    const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:bin(META.salt),hash:'SHA-256',iterations:META.rounds},
      originKey,{name:'AES-GCM',length:256},false,['decrypt'])
    try{await catalog(key)}catch{log('解锁码不正确，请重新输入。');return}
    const answer=await notify({action:'unlock',key,remember:el('remember').checked})
    if(answer!=='open'){
      if(answer==='save-failed')log('设备无法保存此密钥，请取消勾选后重试。')
      else {await item('downloaded',null);show('retry');log('文件校验未完成，请联网修复。')}
      return
    }
    show('enter')
    log('离线已就绪 ♡')
    if(navigator.storage?.persist)navigator.storage.persist().catch(()=>{})
  }catch{log('暂时无法解锁，请退出后重新打开。')}
  finally{unlocking=false;el('unlock-button').disabled=false}
}
el('retry').onclick=setup
el('enter').onclick=next
el('unlock-button').onclick=unlock
el('unlock-code').onkeydown=e=>{if(e.key==='Enter')unlock()}
setup()
