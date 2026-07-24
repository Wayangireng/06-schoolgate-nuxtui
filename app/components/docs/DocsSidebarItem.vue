<!-- app/components/docs/DocsSidebarItem.vue -->
<script setup lang="ts">
defineOptions({
  name: 'DocsSidebarItem'
})

const props = defineProps<{
  item: any
  openGroups: Record<string, boolean>
  level: number
}>()

const emit = defineEmits(['toggle', 'navigate'])

// Ambil icon dari frontmatter jika ada (e.g. navigation.icon atau icon)
const itemIcon = computed(() => {
  return props.item.navigation?.icon || props.item.icon || null
})

// Format fallback judul
const formatFallbackTitle = (title: string) => {
  if (!title) return ''
  return title.replace(/^\d+\./, '').replace(/-/g, ' ')
}

const displayTitle = computed(() => {
  if (props.item.navigation?.title) return props.item.navigation.title
  if (props.item.title) return props.item.title
  return formatFallbackTitle(props.item.stem?.split('/').pop() || '')
})

const normalizePath = (p: string) => (p || '').replace(/\/$/, '')

const filteredChildren = computed(() => {
  if (!props.item.children || !Array.isArray(props.item.children)) return []
  const currentPath = normalizePath(props.item.path)
  return props.item.children.filter((child: any) => {
    const childPath = normalizePath(child.path)
    const isSelfIndex = childPath === currentPath || child.path?.endsWith('/index')
    return !isSelfIndex
  })
})

const hasChildren = computed(() => filteredChildren.value.length > 0)

const handleHeaderClick = () => {
  emit('toggle', props.item.path)
}
</script>

<template>
  <div class="space-y-0 text-base">
    <!-- JIKA MEMILIKI SUB-MATERI / FOLDER (Accordion Dropdown) -->
    <div v-if="hasChildren">
      <button
        type="button"
        class="w-full flex items-center justify-between px-2.5 py-1.5 font-semibold capitalize text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800/60 transition-colors rounded-md group text-left"
        @click="handleHeaderClick"
      >
        <!-- Icon & Judul Folder -->
        <span class="flex items-center gap-2 truncate capitalize">
          <UIcon v-if="itemIcon" :name="itemIcon" class="w-4 h-4 shrink-0 text-primary-500" />
          <span class="truncate">{{ displayTitle }}</span>
        </span>
        <UIcon 
          :class="{ 'rotate-90': openGroups[item.path] }" 
          class="w-4 h-4 text-neutral-400 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-transform duration-200 shrink-0 ml-1" 
          name="i-lucide-chevron-right"
        />
      </button>

      <!-- SUB-ITEMS (REKURSIF) -->
      <div 
        v-show="openGroups[item.path]"
        class="space-y-0.5 border-l border-neutral-200 dark:border-neutral-800 ml-3 pl-2.5 my-1"
      >
        <DocsSidebarItem 
          v-for="child in filteredChildren"
          :key="child.path" 
          :item="child" 
          :level="level + 1" 
          :open-groups="openGroups" 
          @navigate="$emit('navigate')" 
          @toggle="$emit('toggle', $event)"
        />
      </div>
    </div>

    <!-- JIKA FILE MATERI/LEAF NODE -->
    <NuxtLink 
      v-else 
      :to="item.path" 
      @click="$emit('navigate')" 
      active-class="!font-semibold !text-primary-600 dark:!text-primary-400 bg-primary-50 dark:bg-primary-950/40" 
      class="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800/60 transition-all capitalize"
    >
      <!-- Icon dari Frontmatter -->
      <UIcon v-if="itemIcon" :name="itemIcon" class="w-4 h-4 shrink-0 text-neutral-400 group-hover:text-primary-500" />
      <span class="truncate">{{ displayTitle }}</span>
    </NuxtLink>
  </div>
</template>