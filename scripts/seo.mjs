// Runs after "vite build": writes a page with its own SEO tags for every address,
// plus sitemap.xml and robots.txt.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { PAGES, SITE_URL, SHARE_IMAGE } from '../src/data/seo.js'

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const business = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Nova Enterprises',
  url: SITE_URL,
  image: SITE_URL + SHARE_IMAGE,
  logo: SITE_URL + '/img/logo.png',
  telephone: '+923101790888',
  email: 'novapublicity112@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Office No GS 21, Tajver Palace, Chughal Pura, Ring Road',
    addressLocality: 'Peshawar',
    addressRegion: 'Khyber Pakhtunkhwa',
    addressCountry: 'PK',
  },
  sameAs: ['https://www.facebook.com/nova112'],
})

// take out old tags so nothing appears twice
const base = readFileSync('dist/index.html', 'utf8')
  .replace(/<title>[\s\S]*?<\/title>/i, '')
  .replace(/<meta\s+(name|property)=["'](description|keywords|robots|og:[^"']*|twitter:[^"']*)["'][^>]*>/gi, '')
  .replace(/<link\s+rel=["']canonical["'][^>]*>/gi, '')
  .replace(/<html[^>]*>/i, '<html lang="en">')

const render = (path, [title, description, keywords], index) => base.replace('</head>', () => `<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="keywords" content="${esc(keywords)}">
<meta name="robots" content="${index ? 'index,follow' : 'noindex'}">
<link rel="canonical" href="${SITE_URL + path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nova Enterprises">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE_URL + path}">
<meta property="og:image" content="${SITE_URL + SHARE_IMAGE}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${business}</script>
</head>`)

const save = (path, html) => {
  mkdirSync('dist' + path, { recursive: true })
  writeFileSync(`dist${path === '/' ? '' : path}/index.html`, html)
}

Object.entries(PAGES).forEach(([path, page]) => save(path, render(path, page, true)))
save('/admin', render('/admin', ['Admin | Nova Enterprises', '', ''], false))

writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.keys(PAGES).map(p => `  <url><loc>${SITE_URL + p}</loc></url>`).join('\n')}
</urlset>
`)
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)
console.log(`SEO: ${Object.keys(PAGES).length} pages, sitemap.xml and robots.txt created`)