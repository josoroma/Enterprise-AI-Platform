// Serves out/ the way GitHub Pages does: under the repository's base path,
// index.html for folders and 404.html for everything else.
// Usage: npm start -- [--port 3230] [--base /Enterprise-AI-Platform]
import { createReadStream, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, resolve, sep } from 'node:path'
import { parseArgs } from 'node:util'

const { values } = parseArgs({
  options: {
    port: { type: 'string', default: process.env.PORT ?? '3230' },
    base: { type: 'string', default: process.env.PAGES_BASE_PATH ?? '' },
  },
})

const ROOT = resolve(import.meta.dirname, '../out')
const BASE = values.base.replace(/\/+$/, '')
const TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
}

const kind = (path) => {
  const stats = statSync(path, { throwIfNoEntry: false })
  if (stats?.isDirectory()) return 'folder'
  return stats?.isFile() ? 'file' : 'missing'
}

if (kind(ROOT) !== 'folder') {
  console.error('There is no out/ folder. Run `npm run build` first.')
  process.exit(1)
}

// A build for another base path loads without its styles and scripts.
if (
  !readFileSync(join(ROOT, 'index.html'), 'utf8').includes(`"${BASE}/_next/`)
) {
  console.error(
    `out/ was not built for the base path "${BASE || '/'}". Run \`npm run build\` again, or pass the matching --base.`,
  )
  process.exit(1)
}

/** The file to send for a URL path, or the path to redirect to. */
const locate = (pathname) => {
  if (BASE && pathname === BASE) return { redirect: `${BASE}/` }
  if (BASE && !pathname.startsWith(`${BASE}/`)) return {}
  const path = decodeURIComponent(pathname.slice(BASE.length))
  const target = resolve(ROOT, `.${path}`)
  if (target !== ROOT && !target.startsWith(ROOT + sep)) return {}
  if (kind(target) === 'file') return { file: target }
  if (kind(target) === 'folder') {
    if (!pathname.endsWith('/')) return { redirect: `${pathname}/` }
    const index = join(target, 'index.html')
    return kind(index) === 'file' ? { file: index } : {}
  }
  return kind(`${target}.html`) === 'file' ? { file: `${target}.html` } : {}
}

createServer((request, response) => {
  try {
    const { pathname } = new URL(request.url ?? '/', 'http://localhost')
    const { file, redirect } = locate(pathname)
    if (redirect) {
      response.writeHead(301, { location: redirect }).end()
      return
    }
    const path = file ?? join(ROOT, '404.html')
    const type = TYPES[extname(path)] ?? 'application/octet-stream'
    response.writeHead(file ? 200 : 404, { 'content-type': type })
    createReadStream(path).pipe(response)
  } catch {
    response.writeHead(400).end()
  }
}).listen(Number(values.port), () => {
  console.log(`Serving out/ at http://localhost:${values.port}${BASE}/`)
})
