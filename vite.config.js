import process from 'node:process'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// The pages search engines should know about. The shop pages, the checkout and the brand deck stay out.
const SITEMAP_PAGES = ['/', '/services', '/book', '/enquiry']

// Writes robots.txt and sitemap.xml at build time, so they carry the live web address from VITE_SITE_URL
function seoFiles(siteUrl) {
  return {
    name: 'smoky-bros-seo-files',
    apply: 'build',
    generateBundle() {
      const base = siteUrl.replace(/\/$/, '')
      const day = new Date().toISOString().slice(0, 10)
      const urls = SITEMAP_PAGES.map((path) => `  <url><loc>${base}${path}</loc><lastmod>${day}</lastmod></url>`).join('\n')
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n` })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nDisallow: /checkout\n\nSitemap: ${base}/sitemap.xml\n` })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  return { plugins: [react(), seoFiles(env.VITE_SITE_URL || 'http://localhost:4173')] }
})
