const ROOT="/our-sky/", LOCAL=false, META={"id":"92fd4da02d5f1d17bd0326425cab3c6a","salt":"JABRIvNFTXQIfhxxMTTzwA==","rounds":600000,"size":1048576,"header":6121,"bytes":41609869,"digests":["d5cb58d2e829570ee7eaf3d5203994911368de643dcca5b07cd95777d26a2af6","d77065d78147f2c55d4b4795480c8d3d0558a29f0e88780409ebf89ebffdb233","630712c74d753bcec0bcd0602163d404008ad16e5ed5317dbba1d5e9ae360741","5c783afe23f944fdb27a2b09892e694856e005e806c12c278d04f352fc81d2b4","2cf60f03b89e99d45773797c6a2de8f6cf35da9e8f9fc23393b6342bc180ea49","fd8dfd898c2224c6a5702c2dc3802ce013519b1ed0fe4a774f15c5ed83eb85e3","cabb8b772d1313af7c6cdab0328d776ce9608ac496553fcd9071b6e27b5f66b3","548bf620dd7e384abe16d91701dd0519dc8dc67e56d0e2c05c32ebfb5848b33f","463011629f636a5a43520bcc3722f5efc43aa81315f96ee02201838bd02d42e1","f2c1fc64c3deed1b7a56022385884b54ff978765a9a9ae3c9a9e2c564794af9c","ddaea6488001497f98e8900854c0d5cd951c0f6a74aa15d763e578c98244fd41","2b5aa647ed20c05116ac9d8c7330b9730f1ec091e8650d65a9c3d1f0b124b44d","33fff6af8ebf03d2e113632d325b6710995994f41b97a180e550ce0e3fa947df","43b707c1808f7d2dbe6d594f1c623fea2067dcedd7a2ff58c1f0ab786f5717f0","619d402b45beed5d404abd76877467eee419988b0ffe362f376af2f2375264db","715dfd07ca0cb7c108197a3445801cf599406ccb27e7c5d055eca043e20dfafb","7055df99ba15175513510d677fb4bb52229b793d54966bc77cb2d383ffb3565e","49c98f8adb846ae2843b05369c2327d43c00a005fe1d5b28f329fdfd15be70b7","599d79a7e0e3ad804eeab9e82d045fbf48020302e3b500fbe8eebd5965c39814","1dd38093a1da263b686e98175a0729e2508a3baa8de5c41772ad2f60c1ef7aff","af7537fc650b324bd662811c5e16c9e9b2fb5eb662db2c4343d08bf871ec1009","f071616fe90e29aba5533a691275d2aa25488fa0f9c17195774b6f0528a7a7c6","71fc64e7bc5328a4ca93f18b100f0cdeaf20fcd406287266529a55851e077e67","704c30acba627adae47adbfbb3963ad184b6a3b8cf918eb4391e25b4bb7b840a","2ce8d84e75997cf8fc65b08a834fe1c63516ff38a652d71b2216118efe4357a4","e4a2a8420197848809a7539ebd5b301a7cdd6e4ea1499a984a5e948a0bda6918","9548c85e3077d48f20bdedf6627ad5f8d27b585d871c141987395c599f09a06a","fb49c31a2152120dfed7e244e7c05cb35fc728547a89e5f68f35a99562a81645","3258c89013c708bcfbb7d6bf1e22d2a75de7696956168732805b8ffd2f7abff3","fc2106d10a3f1cf3b0b9219ab7f7089e73adc9e5ff511dfefe8f118aaa9c21a3","c8d5818da14c3a42d5035076e941d95fae2755f8a73572a04c77a36449cd4014","b5160f7f13f037fc72a2d87cff7a48e23c90dba3359fdd64af4a172ee889b832","a826725cc3f0fc9e8e981614957a132d7a54857eadebe5c4f8fb3959f6904067","717efd740f69eb2dd63c8634b93627f50e89fa6ad89b6ca124bcdd795f7e150d","f01ab19d00aa28f36479b42da257ee48939bdc69d527a898d80cbc10d624134f","35b076e9c0e04dd7fe50c99bb14ff66209ee517c98c2dce7c369b6087cffe5f2","2fe3a4c2592e9220255647ad75d919cf8d78e3f911b23ed3bbe70a2ecee810c0","3f1441ef7b5890e251f7c00c65356c5d8702e7d5e51a8ac180f9fb858324d66d","bd7d8d0ab4ecf180810342807935e4e9d4c9618e40e8b939398e775de02ff582","1e44512a8220f810db1b84532a5b4d0cf7bb1afac6d381ce9ea57a39e35836f4"]};
const SHELL={"/our-sky/app-180.png":"21b365c58b0834f82da348313fdc68946f2a3822e61ef3c05e6bc796a1e717c7","/our-sky/app-192.png":"b3cf7cc55629f273de3601602cee3d0419bab4377fcc1ae9e2994c266b0c8d22","/our-sky/app-512.png":"a32db16f64a2a2d637fc98ffbde94d4512f3a95d20f8573a976f72e93eb7837f","/our-sky/install.css":"9c5c533af23d136a1ed3f1a0723a7de79a483066deede7f7f6846d5206b0c877","/our-sky/manifest.webmanifest":"f5fc64133b9c3d1bde7e3de0baae4e207a228f305a0f9ea26267fb788cceaba5","/our-sky/":"2185ce3ee15d9949e83e15a7b3fe3bb4d1efe62ff0f630045ff0b0b572cba59f","/our-sky/install.js":"56295b199cd83df41d7d604072e0d253c7d45cf5d37b9b376d44621cdaee6d87"}, BUILD="9503e5cc0e6c";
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

const shellName='sky-shell-'+ROOT+BUILD
let vault=null
async function install(){
  const cache=await caches.open(shellName)
  for(const [path,digest] of Object.entries(SHELL)){
    const r=await fetch(path+'?release='+BUILD,{redirect:'error',cache:'no-store',credentials:'omit'})
    if(r.status!==200 || await hash(await r.clone().arrayBuffer())!==digest)throw Error('Shell verification failed')
    // Remove CDN cache variation and query strings from offline responses.
    await cache.put(path,new Response(await r.arrayBuffer(),{headers:{
      'Content-Type':r.headers.get('content-type'),'Cache-Control':'no-store',
      'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'
    }}))
  }
  await self.skipWaiting()
}
self.addEventListener('install',e=>e.waitUntil(install()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const previous=await caches.keys()
  const old=previous.filter(k=>k.startsWith('sky-demo:'+ROOT+':'))
  const upgrade=previous.includes('sky-shell-'+ROOT+'803a9aee8149')
  await self.clients.claim()
  if(old.length||upgrade){
    const windows=await self.clients.matchAll({type:'window'})
    for(const c of windows)if(c.url.startsWith(self.registration.scope)){
      const u=new URL(c.url)
      // Leave already-open private chapters and their reading positions alone.
      if(!old.length && ![ROOT,ROOT+'index.html',ROOT+'install/',ROOT+'install/index.html'].includes(u.pathname))continue
      const link=old.length||u.searchParams.get('open')==='1'?'install/?open=1':''
      // A navigation can wait for activation, so never make activation wait on it.
      c.navigate(self.registration.scope+link).catch(()=>{})
    }
    await Promise.all(old.map(k=>caches.delete(k)))
  }
})()))
function routeContent(path,body,type){
  const prefix=ROOT.slice(0,-1)
  if(type.startsWith('text/html')){
    return encoder.encode(decoder.decode(body).replace(/(src|href)="\//g,'$1="'+ROOT)).buffer
  }
  if(path==='/launch.js'||(path.includes('/assets/')&&path.endsWith('.js'))){
    // Only root-anchored links change. Keep ../universe/photos/, text, assets and hash routes intact.
    const str=decoder.decode(body)
    return encoder.encode(str.replace(/(["'])\/(gift|universe)\//g,'$1'+prefix+'/$2/')).buffer
  }
  return body
}
self.addEventListener('fetch',event=>{
  const r=event.request,u=new URL(r.url)
  if(u.origin!==self.location.origin||!u.pathname.startsWith(ROOT)||!['GET','HEAD'].includes(r.method)){
    event.respondWith(new Response(null,{status:403,headers:privacy}));return
  }
  const routed=u.pathname.replace(/\/index\.html$/,'/')
  const key=routed===ROOT+'install/'?ROOT:routed
  if(/^data\/[0-9]{2}\.bin$/.test(key.slice(ROOT.length)))return
  if(Object.hasOwn(SHELL,key)){
    event.respondWith(caches.open(shellName).then(async cache=>(await cache.match(key))||fetch(r)))
    return
  }
  const path=key.slice(ROOT.length-1)
  if(path==='/gift'||path==='/universe'){
    event.respondWith(Response.redirect(u.origin+key+'/',302));return
  }
  event.respondWith(local(r,path).catch(()=>refuse(r)))
})

async function restore(){
  if(!vault){
    const key=await item('key')
    if(key){
      try{vault={key,files:await catalog(key)}}catch{await item('key',null)}
    }
  }
  return vault
}
async function session(data){
  if(data.action==='state'){
    if(!await item('downloaded'))return 'empty'
    const store=await db()
    const present=await new Promise((ok,no)=>{
      const req=store.transaction('vault').objectStore('vault').getAllKeys()
      req.onsuccess=()=>ok(new Set(req.result));req.onerror=()=>no(req.error)
    })
    if(!META.digests.every((_,i)=>present.has(i)))return 'empty'
    return await restore()?'open':'ready'
  }
  if(data.action==='unlock'){
    const key=data.key
    if(!key || key.extractable || key.algorithm.name!=='AES-GCM')return 'denied'
    const files=await catalog(key)
    if(!files['/gift/'] || !files['/universe/'])return 'denied'
    try{
      if(data.remember){
        await item('key',key)
        await catalog(await item('key'))
      }else await item('key',null)
    }catch{await item('key',null);return 'save-failed'}
    vault={key,files}
    return 'open'
  }
  return 'denied'
}
self.addEventListener('message',e=>{
  if(!e.ports[0] || !e.source?.url || !e.source.url.startsWith(self.registration.scope))return
  e.waitUntil(session(e.data).catch(()=>'incomplete').then(r=>e.ports[0].postMessage(r)))
})
const privacy={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
 'Cross-Origin-Resource-Policy':'same-origin','X-Robots-Tag':'noindex, nofollow, noarchive'}
function refuse(request){
  if(request.mode==='navigate')return Response.redirect(self.registration.scope,302)
  return new Response(null,{status:403,headers:privacy})
}
async function local(request,path){
  const obj=await restore()
  if(!obj)return refuse(request)
  const file=obj.files[path]
  if(!file)return new Response(null,{status:404,headers:privacy})
  // The ciphertext and shell are already offline. Disable the older plaintext precache routine.
  if(path==='/offline.js')return new Response('/* Installed offline. */',{headers:{...privacy,'Content-Type':'text/javascript'}})
  let body
  try{body=await decrypt(obj.key,META.header+file.start,file.length,file.id)}
  catch{await item('downloaded',null);return refuse(request)}
  body=routeContent(path,body,file.type)
  const headers=new Headers({...privacy,'Content-Type':file.type,'Content-Length':String(body.byteLength)})
  if(file.type.startsWith('text/html'))headers.set('Content-Security-Policy',
    "default-src 'self'; img-src 'self' data: blob:; media-src 'self' blob:; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'")
  if(file.type.startsWith('audio/')){
    headers.set('Accept-Ranges','bytes')
    const match=/^bytes=(\d*)-(\d*)$/i.exec(request.headers.get('range')||'')
    if(request.method==='GET'&&match&&(match[1]||match[2])){
      const n=body.byteLength
      const start=match[1]?Number(match[1]):Math.max(0,n-Number(match[2]))
      const end=match[1]&&match[2]?Math.min(n-1,Number(match[2])):n-1
      if(start>=n||end<start)return new Response(null,{status:416,headers:{...privacy,'Content-Range':'bytes */'+n}})
      headers.set('Content-Range','bytes '+start+'-'+end+'/'+n)
      headers.set('Content-Length',String(end-start+1))
      return new Response(body.slice(start,end+1),{status:206,headers})
    }
  }
  return new Response(request.method==='HEAD'?null:body,{headers})
}
