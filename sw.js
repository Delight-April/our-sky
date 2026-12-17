const DIGESTS={"":"d9ce1f9341cb323a0b4afb971f4a8e5cd14bf36eb81fe8ab4ed8853fc990f553","manifest.webmanifest":"669f3d96b0a8c2a66f5355ca1cb873cfae2fe93a82854adf7d8d965e2cf8525b","probe.wav":"ed42acfac844c1f003d7b807ade449e2602ec47153ac4655aa79ddca5a5ff69a","proof.css":"632f30de842b6d809cba7fbee9b24f06d105c94ba2a9fb77f547009563c9411f","proof.js":"c28352696e784a1b2e35f392115bdc830e0462d0650c94832b33bbc92d40edfc","star-180.png":"44e8503a8d99ccb97d617edb7320c8f623b23d45238f742d6e43f103aa404e3a","star-192.png":"420cb4b47382e71add8d75e3c404e3b2674d8f7c64ad83637496f2d53cd12c90","star-512.png":"331e1742f6c8cb49f724a16b5704167e03f6302759ad12525e6ef8b15721b813","gift/":"28cedda38a25f26f03a63cdd9d2f27c770e4985bc6e8fc4d0090f5e6ce8279e4","universe/":"28cedda38a25f26f03a63cdd9d2f27c770e4985bc6e8fc4d0090f5e6ce8279e4"}, BUILD="4ba7b3b37130da9c";
const base=self.registration.scope
const prefix='sky-demo:'+new URL(base).pathname+':'
const name=prefix+BUILD
const url=path=>new URL(path,base).href
const keys=Object.keys(DIGESTS)
async function sha(data){
  const bytes=await crypto.subtle.digest('SHA-256',data)
  return Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('')
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(name)
  // Only install the published test URLs inside this project's own scope.
  for(const path of keys){
    const r=await fetch(url(path),{redirect:'error',cache:'no-store',credentials:'omit'})
    if(r.status!==200||r.redirected||await sha(await r.clone().arrayBuffer())!==DIGESTS[path])
      throw Error('Unexpected test resource')
    await cache.put(url(path),r)
  }
  await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==name)await caches.delete(k)
  await self.clients.claim()
})()))
self.addEventListener('message',e=>{
  if(e.data!=='check'||!e.ports[0])return
  e.waitUntil((async()=>{
    const cache=await caches.open(name)
    e.ports[0].postMessage((await Promise.all(keys.map(k=>cache.match(url(k))))).every(Boolean))
  })())
})
self.addEventListener('fetch',e=>{
  const req=e.request,u=new URL(req.url)
  if(req.method!=='GET'||!u.href.startsWith(base))return
  const path=u.pathname.slice(new URL(base).pathname.length).replace(/index\.html$/,'')
  if(!keys.includes(path))return
  e.respondWith((async()=>{
    const hit=await (await caches.open(name)).match(url(path))
    if(!hit)return fetch(req)
    if(path!=='probe.wav')return hit
    const m=/^bytes=(\d*)-(\d*)$/i.exec(req.headers.get('range')||'')
    if(!m||(!m[1]&&!m[2]))return hit
    const b=await hit.arrayBuffer(),n=b.byteLength
    const start=m[1]?Number(m[1]):Math.max(n-Number(m[2]),0)
    const end=m[1]&&m[2]?Math.min(n-1,Number(m[2])):n-1
    if(start>=n||start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+n}})
    return new Response(b.slice(start,end+1),{status:206,headers:{
      'Accept-Ranges':'bytes','Content-Type':'audio/wav','Content-Length':String(end-start+1),
      'Content-Range':'bytes '+start+'-'+end+'/'+n
    }})
  })())
})
