<!-- app/components/docs/DocsSidebar.vue -->
<script setup lang="ts">
const emit = defineEmits(['navigate'])

const router = useRouter()
const route = useRoute()

// 1. Opsi Koleksi Dokumen
const collectionOptions = [
  { label: 'Materi Pembelajaran', value: 'materi', icon: 'i-lucide-book-open' },
  { label: 'Modul Ajar', value: 'modul', icon: 'i-lucide-file-text' }
]

// 2. Computed v-model untuk USelect
const activeCollection = computed<'modul' | 'materi'>({
  get: () => {
    return route.path.startsWith('/modul') ? 'modul' : 'materi'
  },
  set: (val: 'modul' | 'materi') => {
    router.push(`/${val}`)
    emit('navigate') // Menutup drawer/slideover jika dalam mode mobile
  }
})

// 3. Query Navigasi sesuai Koleksi Aktif
const { data: rawNavigation } = await useAsyncData(
  () => `docs-navigation-${activeCollection.value}`,
  () => queryCollectionNavigation(activeCollection.value),
  { watch: [activeCollection] }
)

// 4. Melewati Level Root (1.modul / 2.materi)
const navigation = computed(() => {
  if (!rawNavigation.value || rawNavigation.value.length === 0) return []
  
  const rootItem = rawNavigation.value[0]
  if (rootItem && rootItem.children && rootItem.children.length > 0) {
    return rootItem.children
  }
  
  return rawNavigation.value
})

const openGroups = ref<Record<string, boolean>>({})

// 5. Expand Folder Aktif
const expandActivePath = (items: any[]): boolean => {
  let found = false

  for (const item of items) {
    const isCurrent =
      route.path === item.path ||
      route.path.startsWith(item.path + '/')

    let hasActiveChild = false

    if (item.children?.length) {
      hasActiveChild = expandActivePath(item.children)
    }

    openGroups.value[item.path] = isCurrent || hasActiveChild

    if (isCurrent || hasActiveChild) {
      found = true
    }
  }

  return found
}

watch(
  [navigation, () => route.path],
  ([nav]) => {
    if (!nav) return

    openGroups.value = {}
    expandActivePath(nav)
  },
  { immediate: true }
)

const toggleGroup = (path: string) => {
  openGroups.value[path] = !openGroups.value[path]
}
</script>

<template>
  <nav class="space-y-4 text-base pr-2 select-none">
    
    <!-- DROPDOWN SELEKSI KOLEKSI -->
    <div class="px-1 space-y-1.5 hidden lg:block">
      <label class="block text-sm font-semibold tracking-wider uppercase text-dimmed px-1">
        Kategori Dokumen
      </label>
      <USelect
        v-model="activeCollection"
        :items="collectionOptions"
        icon="i-lucide-layers"
        color="neutral"
        variant="outline"
        class="w-full"
        size="lg"
      />
    </div>

    <div class="h-px bg-neutral-200 dark:bg-neutral-800 mx-1" />

    <!-- DAFTAR NAVIGASI SIDEBAR -->
    <div class="space-y-1">
      <template v-for="item in navigation" :key="item.path">
        <DocsSidebarItem 
          :item="item" 
          :level="1" 
          :open-groups="openGroups" 
          @navigate="$emit('navigate')" 
          @toggle="toggleGroup"
        />
      </template>
    </div>

  </nav>
</template>