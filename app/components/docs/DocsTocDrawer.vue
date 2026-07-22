<!-- app/components/docs/DocsTocDrawer.vue -->
<script setup lang="ts">
const rawLinks = useState<any[]>('docs-toc', () => [])
const isOpen = ref(false)
const route = useRoute()

// Flatten TOC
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

// Filter H2 dan H3
const links = computed(() => {
  if (!rawLinks.value || rawLinks.value.length === 0) return []
  const flattened = flattenToc(rawLinks.value)
  return flattened.filter((link) => link.depth >= 2 && link.depth <= 3)
})

const scrollToHeading = (id: string) => {
  isOpen.value = false
  nextTick(() => {
    setTimeout(() => {
      const el = document.getElementById(id)
      if (el) {
        const yOffset = -80
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset
        window.scrollTo({ top: y, behavior: 'smooth' })
      }
    }, 200)
  })
}

// Auto close saat route berubah
watch(() => route.path, () => {
  isOpen.value = false
})

const getDepthClass = (depth: number) => {
  return depth === 3 
    ? 'pl-6 text-xs text-neutral-500 dark:text-neutral-400' 
    : 'pl-3 font-medium text-neutral-700 dark:text-neutral-200'
}
</script>

<template>
  <!-- Hanya tampil jika ada link TOC dan berada di layar < xl -->
  <div v-if="links && links.length > 0" class="xl:hidden inline-flex items-center">
    <UButton
      icon="i-lucide-align-left"
      color="neutral"
      variant="ghost"
      size="sm"
      aria-label="Daftar Isi Halaman"
      @click="isOpen = true"
    />

    <!-- Drawer TOC -->
    <USlideover v-model:open="isOpen" side="right" title="Dalam Halaman Ini">
      <template #body>
        <div class="p-4">
          <nav aria-label="Table of contents mobile" class="space-y-3 text-sm select-none">
            <ul class="space-y-1 border-l border-neutral-200 dark:border-neutral-800">
              <li v-for="link in links" :key="link.id" class="relative">
                <a
                  :href="`#${link.id}`"
                  class="block hover:text-primary-500 dark:hover:text-primary-400 transition-all duration-150 py-2 leading-snug"
                  :class="getDepthClass(link.depth)"
                  @click.prevent="scrollToHeading(link.id)"
                >
                  {{ link.text }}
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </template>
    </USlideover>
  </div>
</template>