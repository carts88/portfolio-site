import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    tailwindcss(),
    tanstackStart({
      // Pre-render every page to static HTML so the site can be served from static
      // hosting (Cloudflare Pages). '/' is a terminal that navigates to /home in JS, so
      // /home is listed too; crawling it finds every /projects/* and /research/* page.
      prerender: { enabled: true, crawlLinks: true },
      pages: [{ path: '/' }, { path: '/home' }],
    }),
    viteReact(),
  ],
})

export default config
