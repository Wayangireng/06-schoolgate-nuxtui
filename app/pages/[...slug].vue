<!-- app/pages/[...slug].vue -->
<script setup lang="ts">
definePageMeta({
  layout: 'docs'
})

const route = useRoute()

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

// 1. Root Collection Path Dinamis (/modul atau /materi)
const collectionRoot = computed(() => {
  return isModulRoute.value ? '/modul' : '/materi'
})

// Helper: Cari link halaman pertama dari sebuah folder path agar tidak 404
const findFirstLeafPath = (navItems: any[], targetPrefix: string): string => {
  if (!navItems || navItems.length === 0) return targetPrefix

  for (const item of navItems) {
    if (item.path === targetPrefix || item.path?.startsWith(targetPrefix + '/')) {
      // Jika punya anak, telusuri terus sampai ketemu file paling bawah
      if (item.children && item.children.length > 0) {
        return findFirstLeafPath(item.children, targetPrefix)
      }
      return item.path
    }
    if (item.children) {
      const found = findFirstLeafPath(item.children, targetPrefix)
      if (found !== targetPrefix) return found
    }
  }
  return targetPrefix
}

// 2. Breadcrumbs Helper Dinamis dengan Target Link Pintar
const breadcrumbItems = computed(() => {
  if (!page.value?.path) return []
  
  const segments = page.value.path.split('/').filter(Boolean)
  const subSegments = segments.slice(1) // abaikan 'modul' / 'materi'
  let accumulatedPath = collectionRoot.value

  return subSegments.map((segment, index) => {
    accumulatedPath += `/${segment}`
    const isLast = index === subSegments.length - 1

    const formattedLabel = segment
      .replace(/^\d+\./, '') // Bersihkan prefix angka
      .replace(/-/g, ' ')   // Ubah dash jadi spasi

    // CARA KERJA CLICKABLE SAFE:
    // Jika ini folder parent, cari path materi terdepan di dalamnya
    const safeTargetTo = isLast 
      ? accumulatedPath 
      : findFirstLeafPath(navigation.value || [], accumulatedPath)

    return {
      label: formattedLabel,
      to: safeTargetTo,
      isLast
    }
  })
})
</script>

<template>
  <div v-if="page" class="space-y-6">
    <!-- Breadcrumb Dinamis (100% Clickable!) -->
    <nav aria-label="Breadcrumb" class="text-sm text-neutral-500 dark:text-neutral-400 flex items-center gap-2 flex-wrap select-none">
      <!-- Root koleksi aktif -->
      <NuxtLink 
        :to="collectionRoot" 
        class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors capitalize font-medium"
      >
        {{ currentCollection }}
      </NuxtLink>

      <!-- Anak/Sub-halaman -->
      <template v-for="item in breadcrumbItems" :key="item.label">
        <UIcon name="i-lucide-chevron-right" class="w-3.5 h-3.5 text-neutral-400 shrink-0" />

        <!-- Teks Halaman Saat Ini (Aktif) -->
        <span 
          v-if="item.isLast" 
          class="capitalize font-semibold text-neutral-900 dark:text-neutral-100"
        >
          {{ page.title || item.label }}
        </span>

        <!-- Parent Segmen (Tetap Clickable & Aman dari 404!) -->
        <NuxtLink 
          v-else 
          :to="item.to" 
          class="hover:text-primary-600 dark:hover:text-primary-400 transition-colors capitalize"
        >
          {{ item.label }}
        </NuxtLink>
      </template>
    </nav>

    <!-- Header Judul -->
    <div>
      <h1 class="text-2xl sm:text-4xl font-bold mb-2">
        {{ page.title }}
      </h1>
      <p v-if="page.description" class="text-neutral-500 dark:text-neutral-400 text-lg">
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