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

  studio: {
    // 1. Ubah URL admin dari /_studio menjadi /admin agar familiar untuk guru
    route: '/admin',

    // 2. Set Bahasa UI Studio ke Bahasa Indonesia
    i18n: {
      defaultLocale: 'id'
    },

    // 3. Konfigurasi Git (Otomatis mendeteksi saat di-deploy ke Vercel)
    git: {
      commit: {
        messagePrefix: 'content(materi): ' // Pesan commit otomatis
      }
    }
  },

  compatibilityDate: '2025-07-15',
  devtools: { enabled: false }
})