// nuxt.config.ts
// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  modules: [
    '@nuxt/ui', 
    '@nuxt/content', 
    'nuxt-studio'
  ],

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

  routeRules: {
    '/_studio/**': { ssr: false },
    '/__nuxt_studio/**': { ssr: false }
  },
  studio: {
    repository: {
      provider: 'github',
      owner: 'Wayangireng',
      repo: '06-schoolgate-nuxtui',
      branch: 'main' // Optional, defaults to 'main'
    },
    // route: '/admin', // Ubah URL admin dari /_studio menjadi /admin agar familiar untuk guru
    i18n: {
      defaultLocale: 'id' // Set Bahasa UI Studio ke Bahasa Indonesia
    },
    git: {  // Konfigurasi Git (Otomatis mendeteksi saat di-deploy ke Vercel)
      commit: {
        messagePrefix: 'content: ' // Pesan commit otomatis
      }
    }
  },

  compatibilityDate: '2025-07-15',
  devtools: { enabled: false }
})