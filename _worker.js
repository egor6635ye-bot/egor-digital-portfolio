// Public map data only. Authoring and moderation remain on the original authenticated service.
const service = 'https://biysk3d.fastpath128.chatgpt.site'
const fail = (status) => Response.json({error:'Раздел недоступен'}, {status, headers:{'Cache-Control':'no-store'}})
export default {
  async fetch(request, env) {
    const {pathname, origin} = new URL(request.url)
    if (!pathname.startsWith('/api/')) return env.ASSETS.fetch(request)
    const data = pathname === '/api/data'
    const media = /^\/api\/file\/[a-z0-9-]{1,60}$/.test(pathname)
    const visit = pathname === '/api/visit'
    if (visit) {
      if (request.method !== 'POST' || request.headers.get('Origin') !== origin || request.headers.get('X-Biysk') !== '1') return fail(403)
    } else if (request.method !== 'GET' || !(data || media)) return fail(403)
    try {
      // No identity headers, cookies, user body or query string go to the server.
      const res = await fetch(service+pathname, {
        method: visit ? 'POST' : 'GET',
        headers: visit ? {Origin: service, 'X-Biysk':'1'} : {},
        redirect:'manual'
      })
      if (!res.ok) return fail(503)
      if (visit) return Response.json({ok:true})
      if (data) {
        const {main,stories,admin} = await res.json()
        if (admin || !Array.isArray(main) || !Array.isArray(stories)) return fail(502)
        return Response.json({main,stories:stories.filter(s=>s.published===true),admin:false},{headers:{'Cache-Control':'no-store'}})
      }
      const type = (res.headers.get('content-type')||'').split(';')[0]
      if (!['image/jpeg','image/webp','image/png','model/gltf-binary'].includes(type)) return fail(404)
      return new Response(res.body,{headers:{'Content-Type':type, 'X-Content-Type-Options':'nosniff', 'Cache-Control':'public,max-age=120', 'Content-Security-Policy':"default-src 'none'"}})
    } catch { return fail(503) }
  }
}
