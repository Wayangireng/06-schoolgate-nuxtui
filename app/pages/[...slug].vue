<!-- app/pages/[...slug].vue -->
<script setup lang="ts">
const route = useRoute()

// 1. PENCEGAHAN RUTE STUDIO:
// Jika user mengakses rute Studio, stop eksekusi file ini agar tidak mengembalikan 404
if (route.path.startsWith('/_studio') || route.path.startsWith('/__nuxt_studio')) {
  // Biarkan Nitro/Nuxt Studio menangani rute ini
  await reloadNuxtApp({ ttl: 1000 })
}

definePageMeta({
  layout: 'docs'
})

// Tentukan koleksi berdasarkan URL
const isModulRoute = computed(() => route.path.startsWith('/modul'))
const currentCollection = computed<'modul' | 'materi'>(() => isModulRoute.value ? 'modul' : 'materi')

// Ambil data halaman aktif
const { data: page } = await useAsyncData(
  `docs-${route.path}`,
  async () => {
    let doc = await queryCollection(currentCollection.value).path(route.path).first()
    if (!doc) {
      doc = await queryCollection(currentCollection.value).first()
    }
    return doc
  },
  { watch: [() => route.path] }
)

if (!page.value) {
  showError({
    statusCode: 404,
    statusMessage: `Dokumen tidak ditemukan untuk path: ${route.path}`,
    fatal: false
  })
}

// Ambil struktur navigasi untuk mencari first-child link
const { data: navigation } = await useAsyncData(
  `docs-nav-${currentCollection.value}`,
  () => queryCollectionNavigation(currentCollection.value)
)

// Sync TOC State
const tocState = useState<any[]>('docs-toc', () => [])
watchEffect(() => {
  tocState.value = page.value?.body?.toc?.links || []
})

// Root Collection Path Dinamis (/modul atau /materi)
const collectionRoot = computed(() => {
  return isModulRoute.value ? '/modul' : '/materi'
})

// Breadcrumbs Helper
const breadcrumbItems = computed(() => {
  if (!page.value?.path) return []
  
  const segments = page.value.path.split('/').filter(Boolean)
  const subSegments = segments.slice(1) // Abaikan 'modul' / 'materi'

  return subSegments.map((segment, index) => {
    const isLast = index === subSegments.length - 1

    const formattedLabel = segment
      .replace(/^\d+\./, '') // Bersihkan prefix angka
      .replace(/-/g, ' ')   // Ubah dash jadi spasi

    return {
      label: formattedLabel,
      isLast
    }
  })
})
</script>

<template>
  <div v-if="page" class="space-y-6">
    <!-- Breadcrumb Dinamis -->
    <nav aria-label="Breadcrumb" class="text-xs text-muted flex items-center gap-1 flex-wrap select-none">
      <NuxtLink 
        :to="collectionRoot" 
        class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors capitalize font-medium"
      >
        {{ currentCollection }}
      </NuxtLink>

      <template v-for="item in breadcrumbItems" :key="item.label">
        <UIcon name="i-lucide-chevron-right" class="w-3.5 h-3.5 text-neutral-400 shrink-0" />

        <span 
          v-if="item.isLast" 
          class="capitalize font-semibold text-neutral-900 dark:text-neutral-100"
        >
          {{ page.title || item.label }}
        </span>

        <span 
          v-else 
          class="capitalize text-neutral-500 dark:text-neutral-400 cursor-default"
        >
          {{ item.label }}
        </span>
      </template>
    </nav>

    <!-- Header Judul -->
    <div>
      <h1 class="text-2xl sm:text-4xl font-bold mb-2">
        {{ page.title }}
      </h1>
      <p v-if="page.description" class="text-neutral-500 dark:text-neutral-400 text-base">
        {{ page.description }}
      </p>
    </div>

    <hr class="border-neutral-200 dark:border-neutral-800" />

    <!-- Content Area -->
    <article class="prose dark:prose-invert max-w-none">
      <ContentRenderer :value="page" />
    </article>

    <!-- Prev & Next Navigation -->
    <DocsSurround />
  </div>
</template>