import { defineConfig, createServer } from 'vite'
import vue from '@vitejs/plugin-vue'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname } from 'node:path'
import { pages } from './src/pages.js'

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter((page) => !page.noindex)
  .map((page) => '<url><loc>https://zivo.one' + page.path + '</loc></url>')
  .join('\n')}
</urlset>`

export default defineConfig({
  appType: 'mpa',
  plugins: [
    vue(),
    {
      name: 'marketing-pages',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          const path = req.url.split('?')[0]
          if (path === '/sitemap.xml') {
            res.setHeader('Content-Type', 'application/xml')
            return res.end(sitemap)
          }
          const page = pages.find((item) => item.path === path)
          if (!page) return next()
          try {
            const { render } = await server.ssrLoadModule('/render.js')
            const html = await render(await readFile('index.html', 'utf8'), page)
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            res.end(await server.transformIndexHtml(path, html))
          } catch (error) {
            next(error)
          }
        })
      },
      async writeBundle() {
        const server = await createServer({
          configFile: false,
          plugins: [vue()],
          server: { middlewareMode: true, ws: false, watch: null },
          optimizeDeps: { noDiscovery: true },
        })
        try {
          const { render } = await server.ssrLoadModule('/render.js')
          const template = await readFile('dist/index.html', 'utf8')
          for (const page of pages) {
            const file = page.path === '/' ? 'dist/index.html' : 'dist' + page.path + '.html'
            await mkdir(dirname(file), { recursive: true })
            await writeFile(file, await render(template, page))
          }
          await writeFile('dist/sitemap.xml', sitemap)
        } finally {
          await server.close()
        }
      },
    },
  ],
})
