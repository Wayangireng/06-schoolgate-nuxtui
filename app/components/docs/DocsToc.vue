<!-- app/components/docs/DocsToc.vue -->
<script setup lang="ts">
const rawLinks = useState<any[]>('docs-toc', () => [])
const activeId = ref<string>('')
const route = useRoute()

// Helper untuk meratakan struktur anak (H3 di dalam H2) menjadi 1 level array
const flattenToc = (items: any[]): any[] => {
  const result: any[] = []
  const traverse = (list: any[]) => {
    for (const item of list) {
      result.push(item)
      if (item.children && item.children.length > 0) {
        traverse(item.children)
      }
    }
  }
  traverse(items)
  return result
}

// Filter standar Nuxt: Hanya H2 dan H3
const links = computed(() => {
  if (!rawLinks.value || rawLinks.value.length === 0) return []
  const flattened = flattenToc(rawLinks.value)
  return flattened.filter((link) => link.depth >= 2 && link.depth <= 3)
})

let observer: IntersectionObserver | null = null

const setupObserver = () => {
  if (!import.meta.client) return

  if (observer) observer.disconnect()

  observer = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries.find((entry) => entry.isIntersecting)
      if (visibleEntry) {
        activeId.value = visibleEntry.target.id
      }
    },
    { 
      rootMargin: '-80px 0px -60% 0px',
      threshold: 0.1 
    }
  )

  nextTick(() => {
    setTimeout(() => {
      // Pantau H2 dan H3 di dalam artikel
      const headings = document.querySelectorAll('article h2, article h3')
      headings.forEach((heading) => observer?.observe(heading))
    }, 150)
  })
}

const scrollToHeading = (id: string) => {
  const el = document.getElementById(id)
  if (el) {
    activeId.value = id
    const yOffset = -80
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}

// Reset activeId & jalankan observer ulang setiap rute/link berubah
watch([links, () => route.path], () => {
  activeId.value = ''
  if (import.meta.client) setupObserver()
}, { deep: true })

onMounted(() => setupObserver())
onUnmounted(() => { if (observer) observer.disconnect() })

// Helper styling indentasi (H2 vs H3)
const getDepthClass = (depth: number) => {
  return depth === 3 
    ? 'pl-6 text-muted' 
    : 'pl-3 text-muted'
}
</script>

<template>
  <nav v-if="links && links.length > 0" aria-label="Table of contents" class="space-y-3 text-base select-none">
    <div class="flex items-center gap-2 font-semibold text-dimmed">
      <UIcon name="i-lucide-align-left" class="w-5 h-5 text-primary-500" />
      <span>Dalam Halaman Ini</span>
    </div>

    <ul class="space-y-0.5 border-l border-neutral-200 dark:border-neutral-800">
      <li v-for="link in links" :key="link.id" class="relative">
        <a
          :href="`#${link.id}`"
          class="block hover:text-highlighted transition-all duration-150 py-1.5 leading-snug"
          :class="[
            getDepthClass(link.depth),
            activeId === link.id
              ? '!text-primary-600 dark:!text-primary-400 font-bold border-l-2 border-primary-500 -ml-[1px]'
              : ''
          ]"
          @click.prevent="scrollToHeading(link.id)"
        >
          {{ link.text }}
        </a>
      </li>
    </ul>
  </nav>
</template>