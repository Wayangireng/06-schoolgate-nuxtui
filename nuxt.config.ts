// nuxt.config.ts
// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  modules: ['@nuxt/ui', '@nuxt/content', 'nuxt-studio'],

  css: ['~/assets/css/main.css'],

  vite: {
    optimizeDeps: {
      exclude: ['@nuxtjs/mdc']
    }
  },

  app: {
    head: {
      link: [
        {
          rel: 'stylesheet',
          href: 'https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.css'
        }
      ]
    }
  },

  content: {
    build: {
      markdown: {
        remarkPlugins: {
          'remark-math': {}
        },
        rehypePlugins: {
          'rehype-katex': {
            output: 'html'
          }
        }
      }
    }
  },

  compatibilityDate: '2025-07-15',
  devtools: { enabled: false }
})