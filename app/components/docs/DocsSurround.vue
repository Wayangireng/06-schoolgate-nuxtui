<!-- app/components/docs/DocsSurround.vue -->
<script setup lang="ts">
const route = useRoute()

// Deteksi koleksi aktif ('modul' atau 'materi') dari URL
const activeCollection = computed<'modul' | 'materi'>(() => {
  return route.path.startsWith('/modul') ? 'modul' : 'materi'
})

// Label dinamis berdasarkan koleksi aktif
const collectionLabel = computed(() => {
  return activeCollection.value === 'modul' ? 'Modul' : 'Materi'
})

// Query surroundings berdasarkan koleksi aktif
const { data: surround } = await useAsyncData(
  `docs-surround-${route.path}`,
  () => queryCollectionItemSurroundings(activeCollection.value, route.path),
  { watch: [() => route.path, activeCollection] }
)

// Casting tipe atau pembacaan aman menggunakan Record/any untuk menghindari TS error
const prev = computed(() => surround.value?.[0] as Record<string, any> | null)
const next = computed(() => surround.value?.[1] as Record<string, any> | null)

// Helper pembersih judul
const cleanTitle = (title?: string) => {
  if (!title) return ''
  return title.replace(/^\d+\.\s*/, '').replace(/-/g, ' ')
}
</script>

<template>
  <div 
    v-if="prev || next" 
    class="mt-12 pt-6 border-t border-neutral-200 dark:border-neutral-800 grid grid-cols-1 sm:grid-cols-2 gap-4"
  >
    <!-- Halaman Sebelumnya -->
    <NuxtLink
      v-if="prev && prev.path"
      :to="prev.path"
      class="group p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-primary-500 dark:hover:border-primary-500 transition-colors flex flex-col gap-1"
    >
      <span class="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
        <UIcon name="i-lucide-arrow-left" class="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
        {{ collectionLabel }} Sebelumnya
      </span>
      <span class="font-medium text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-primary-500 capitalize">
        {{ prev.navigation?.title || cleanTitle(prev.title) }}
      </span>
    </NuxtLink>
    <div v-else />

    <!-- Halaman Selanjutnya -->
    <NuxtLink
      v-if="next && next.path"
      :to="next.path"
      class="group p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-primary-500 dark:hover:border-primary-500 transition-colors flex flex-col gap-1 text-right items-end"
    >
      <span class="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1">
        {{ collectionLabel }} Selanjutnya
        <UIcon name="i-lucide-arrow-right" class="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </span>
      <span class="font-medium text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-primary-500 capitalize">
        {{ next.navigation?.title || cleanTitle(next.title) }}
      </span>
    </NuxtLink>
  </div>
</template>