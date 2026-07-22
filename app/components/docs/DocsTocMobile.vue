<!-- app/components/docs/DocsTocMobile.vue -->
<script setup lang="ts">
const rawLinks = useState<any[]>('docs-toc', () => [])
const isOpen = ref(false)
const activeId = ref<string>('')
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
  isOpen.value = false // Tutup slideover setelah memilih section
  
  nextTick(() => {
    setTimeout(() => {
      const el = document.getElementById(id)
      if (el) {
        activeId.value = id
        const yOffset = -80
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset
        window.scrollTo({ top: y, behavior: 'smooth' })
      }
    }, 200)
  })
}

// Reset state jika pindah route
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
  <!-- Hanya tampil jika ada link TOC dan layar dibawah breakpoint xl -->
  <div v-if="links && links.length > 0" class="xl:hidden">
    <!-- Tombol Floating Melayang di Pojok Kanan Bawah -->
    <div class="fixed bottom-6 right-6 z-30">
      <UButton
        icon="i-lucide-align-left"
        label="Daftar Isi"
        color="primary"
        variant="solid"
        size="md"
        class="shadow-lg rounded-full px-4 py-2.5 transition-transform hover:scale-105 active:scale-95"
        @click="isOpen = true"
      />
    </div>

    <!-- USlideover untuk Tampilan TOC Mobile -->
    <USlideover v-model:open="isOpen" side="right" title="Daftar Isi Halaman">
      <template #body>
        <div class="p-4">
          <nav aria-label="Table of contents mobile" class="space-y-3 text-sm select-none">
            <ul class="space-y-1 border-l border-neutral-200 dark:border-neutral-800">
              <li v-for="link in links" :key="link.id" class="relative">
                <a
                  :href="`#${link.id}`"
                  class="block hover:text-primary-500 dark:hover:text-primary-400 transition-all duration-150 py-2 leading-snug"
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
        </div>
      </template>
    </USlideover>
  </div>
</template>