import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './src/App.vue'
import { brand } from './src/brand.js'

export async function render(template, page) {
  const url = 'https://zivo.one' + page.path
  const schema = [
    { '@type': 'Organization', name: brand, url: 'https://zivo.one/' },
    {
      '@type': 'SoftwareApplication',
      name: brand,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: 'https://zivo.one/product',
    },
  ]
  if (page.path !== '/')
    schema.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: brand, item: 'https://zivo.one/' },
        { '@type': 'ListItem', position: 2, name: page.name || 'Product', item: url },
      ],
    })
  const metadata = `
    ${page.noindex ? '<meta name="robots" content="noindex,follow">' : ''}
    <title>${page.title}</title>
    <meta name="description" content="${page.description}">
    <link rel="canonical" href="${url}">
    <meta property="og:title" content="${page.title}">
    <meta property="og:description" content="${page.description}">
    <meta property="og:type" content="website">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="https://zivo.one/${page.image}.webp">
    <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema })}</script>`
  const content = await renderToString(createSSRApp(App, { page }))
  return template.replace('<!--metadata-->', metadata).replace('<!--content-->', content)
}
