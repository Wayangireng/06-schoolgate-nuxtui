// content.config.ts
import { defineContentConfig, defineCollection } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    modul: defineCollection({
      type: 'page',
      // Mengarahkan langsung ke dalam isi folder 1.modul
      source: '1.modul/**'
    }),
    materi: defineCollection({
      type: 'page',
      // Mengarahkan langsung ke dalam isi folder 2.materi
      source: '2.materi/**'
    })
  }
})