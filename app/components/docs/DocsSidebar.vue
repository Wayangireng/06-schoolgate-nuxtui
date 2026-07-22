<!-- app/components/docs/DocsSidebar.vue -->
<script setup lang="ts">
defineEmits(['navigate'])

const route = useRoute()

// Tentukan collection yang aktif ('modul' atau 'materi')
const activeCollection = computed<'modul' | 'materi'>(() => {
  return route.path.startsWith('/modul') ? 'modul' : 'materi'
})

// Query navigasi sesuai koleksi aktif
const { data: rawNavigation } = await useAsyncData(
  () => `docs-navigation-${activeCollection.value}`,
  () => queryCollectionNavigation(activeCollection.value),
  { watch: [activeCollection] }
)

// Melewati Level F1 (1.modul / 2.materi) agar Tree langsung dimulai dari F2 (TIK, Matematika, dst)
const navigation = computed(() => {
  if (!rawNavigation.value || rawNavigation.value.length === 0) return []
  
  const rootItem = rawNavigation.value[0]
  if (rootItem && rootItem.children && rootItem.children.length > 0) {
    return rootItem.children
  }
  
  return rawNavigation.value
})

const openGroups = ref<Record<string, boolean>>({})

// Otomatis membuka/expand folder navigasi
const autoExpand = (items: any[]) => {
  if (!items) return
  items.forEach((item) => {
    openGroups.value[item.path] = true
    if (item.children) autoExpand(item.children)
  })
}

watch(navigation, (nav) => {
  if (nav) autoExpand(nav)
}, { immediate: true })

const toggleGroup = (path: string) => {
  openGroups.value[path] = !openGroups.value[path]
}
</script>

<template>
  <nav class="space-y-3 text-sm pr-2 select-none">
    <!-- Header Kategori Aktif -->
    <div class="px-2 py-1 font-semibold text-xs tracking-wider uppercase text-neutral-400 dark:text-neutral-500">
      {{ activeCollection === 'modul' ? 'Dokumen Modul' : 'Dokumen Materi' }}
    </div>

    <template v-for="item in navigation" :key="item.path">
      <DocsSidebarItem 
        :item="item" 
        :level="1" 
        :open-groups="openGroups" 
        @navigate="$emit('navigate')" 
        @toggle="toggleGroup"
      />
    </template>
  </nav>
</template>