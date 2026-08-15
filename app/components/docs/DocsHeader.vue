<!-- app/components/docs/DocsHeader.vue -->
<script setup lang="ts">
const colorMode = useColorMode()
const router = useRouter()
const route = useRoute()

const isMobileOpen = ref(false)
const isSearchOpen = ref(false)
const searchQuery = ref('')

// Deteksi mode aktif berdasarkan URL path
const currentType = computed<'modul' | 'materi'>(() => {
  return route.path.startsWith('/modul') ? 'modul' : 'materi'
})

const webName = {
  namadp: 'Modul', 
  namablk: 'Materi'
}

// Item dokumen untuk Popover
const docItems = [
  {
    label: 'Materi Pembelajaran',
    icon: 'i-lucide-book-open',
    to: '/materi',
    type: 'materi',
    description: 'Panduan dan materi pembelajaran siswa'
  },
  {
    label: 'Modul Ajar',
    icon: 'i-lucide-file-text',
    to: '/modul',
    type: 'modul',
    description: 'Perencanaan dan modul perangkat ajar guru'
  }
]

// Fetch pencarian dari KEDUA collection
const { data: searchModul } = await useAsyncData('search-modul', () => queryCollection('modul').select('title', 'description', 'path').all())
const { data: searchMateri } = await useAsyncData('search-materi', () => queryCollection('materi').select('title', 'description', 'path').all())

const allDocs = computed(() => [
  ...(searchModul.value || []).map(item => ({ ...item, type: 'Modul' })),
  ...(searchMateri.value || []).map(item => ({ ...item, type: 'Materi' }))
])

const filteredResults = computed(() => {
  if (!searchQuery.value.trim()) return allDocs.value
  
  const query = searchQuery.value.toLowerCase()
  return allDocs.value.filter((doc) => {
    return (
      doc.title?.toLowerCase().includes(query) ||
      doc.description?.toLowerCase().includes(query) ||
      doc.path?.toLowerCase().includes(query)
    )
  })
})

const toggleDark = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}

const handleKeyDown = (event: KeyboardEvent) => {
  if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
    event.preventDefault()
    isSearchOpen.value = !isSearchOpen.value
  }
}

onMounted(() => window.addEventListener('keydown', handleKeyDown))
onUnmounted(() => window.removeEventListener('keydown', handleKeyDown))

const selectDoc = (path: string) => {
  isSearchOpen.value = false
  searchQuery.value = ''
  router.push(path)
}

const cleanTitle = (title: string) => {
  if (!title) return ''
  return title.replace(/^\d+\.\s*/, '').replace(/-/g, ' ')
}

// Opsi untuk USelect di mobile sidebar
const collectionOptions = [
  { label: 'Materi Pembelajaran', value: 'materi', icon: 'i-lucide-book-open' },
  { label: 'Modul Ajar', value: 'modul', icon: 'i-lucide-file-text' }
]

const selectedCollection = computed({
  get: () => currentType.value,
  set: (val: 'modul' | 'materi') => {
    router.push(`/${val}`)
  }
})

// State dengan delay handler agar mulus saat kursor berpindah
const isPopoverOpen = ref(false)
let hoverTimeout: ReturnType<typeof setTimeout> | null = null

const handleMouseEnter = () => {
  if (hoverTimeout) clearTimeout(hoverTimeout)
  isPopoverOpen.value = true
}

const handleMouseLeave = () => {
  // Memberikan buffer waktu (150ms) agar tidak langsung menutup saat kursor melewati celah
  hoverTimeout = setTimeout(() => {
    isPopoverOpen.value = false
  }, 150)
}
</script>

<template>
  <header class="sticky top-0 z-40 w-full border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 backdrop-blur">
    
    <!-- ========================================================================= -->
    <!-- TAMPILAN MOBILE (< sm): 2-TIER HEADER LAYOUT                              -->
    <!-- ========================================================================= -->
    <div class="md:hidden flex flex-col">
      <!-- TIER 1 MOBILE -->
      <div class="h-12 px-4 flex items-center justify-between border-b border-neutral-100 dark:border-neutral-900">
        <NuxtLink to="/" class="flex items-center gap-2 font-semibold text-lg shrink-0">
          <UIcon name="i-lucide-book-open" class="w-5 h-5 text-primary-500" />
          <span>{{ webName.namadp }}<span class="text-primary-500">{{ webName.namablk }}</span></span>
        </NuxtLink>

        <div class="flex items-center gap-4">
          <UButton
            icon="i-lucide-search"
            color="neutral"
            variant="ghost"
            size="md"
            aria-label="Cari Dokumen"
            @click="isSearchOpen = true"
          />
          <UButton
            :icon="colorMode.value === 'dark' ? 'i-lucide-moon' : 'i-lucide-sun'"
            color="neutral"
            variant="ghost"
            size="md"
            aria-label="Toggle Mode Gelap/Terang"
            @click="toggleDark"
          />
        </div>
      </div>

      <!-- TIER 2 MOBILE -->
      <div class="h-11 px-4 flex items-center justify-between bg-neutral-50/50 dark:bg-neutral-900/30">
        <!-- POPOVER MOBILE -->
        <UPopover>
          <UButton
            label="Daftar Dokumen"
            icon="i-lucide-library"
            trailing-icon="i-lucide-chevron-down"
            color="neutral"
            variant="ghost"
            size="lg"
          />

          <template #content="{ close }">
            <div class="p-2 w-[calc(100vw-2rem)] max-w-lg space-y-1">
              <NuxtLink
                v-for="item in docItems"
                :key="item.to"
                :to="item.to"
                class="flex items-start gap-3 p-2.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors group"
                :class="{ 'bg-neutral-100 dark:bg-neutral-800/80': currentType === item.type }"
                @click="close"
              >
                <UIcon :name="item.icon" class="w-5 h-5 text-neutral-500 group-hover:text-primary-500 shrink-0 mt-0.5" />
                <div class="flex flex-col min-w-0">
                  <span class="text-base font-medium text-neutral-900 dark:text-neutral-100 group-hover:text-primary-500">
                    {{ item.label }}
                  </span>
                  <span class="text-xs text-neutral-500 dark:text-neutral-400 leading-snug">
                    {{ item.description }}
                  </span>
                </div>
              </NuxtLink>
            </div>
          </template>
        </UPopover>

        <div class="flex items-center gap-2">
          <DocsTocDrawer />
          <div class="h-4 w-px bg-accented mx-1" />
          <UButton
            icon="i-lucide-menu"
            color="neutral"
            variant="ghost"
            size="md"
            aria-label="Open Navigation Sidebar"
            @click="isMobileOpen = true"
          />
        </div>
      </div>
    </div>

    <!-- ========================================================================= -->
    <!-- TAMPILAN DESKTOP (≥ sm): STANDARD 1-TIER HEADER LAYOUT                   -->
    <!-- ========================================================================= -->
    <div class="hidden md:flex mx-auto max-w-[1920px] px-4 sm:px-6 lg:px-8 h-16 items-center justify-between gap-4">
      <div class="flex items-center gap-6">
        <NuxtLink to="/" class="flex items-center gap-2.5 font-semibold text-lg tracking-tight shrink-0">
          <UIcon name="i-lucide-book-open" class="w-6 h-6 text-primary-500" />
          <span>{{ webName.namadp }}<span class="text-primary-500">{{ webName.namablk }}</span></span>
        </NuxtLink>
      </div>

      <!-- Quick Actions / Tools (Kanan) -->
      <div class="flex items-center gap-2">
        <!-- POPOVER DESKTOP (NO-FLICKER HOVER) -->
        <div 
          class="relative inline-block"
          @mouseenter="handleMouseEnter"
          @mouseleave="handleMouseLeave"
        >
          <UPopover 
            v-model:open="isPopoverOpen"
            :popper="{ placement: 'bottom-start', offsetDistance: 4 }"
          >
            <UButton
              label="Daftar Dokumen"
              icon="i-lucide-library"
              trailing-icon="i-lucide-chevron-down"
              color="neutral"
              variant="ghost"
            />

            <template #content="{ close }">
              <!-- 
                pt-2 di sini berfungsi sebagai invisible bridge (jembatan transparan)
                menghubungkan tombol dengan isi popover agar hover tidak terputus 
              -->
              <div 
                class="p-2 w-80 space-y-1"
                @mouseenter="handleMouseEnter"
                @mouseleave="handleMouseLeave"
              >
                <NuxtLink
                  v-for="item in docItems"
                  :key="item.to"
                  :to="item.to"
                  class="flex items-start gap-3 p-2.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors group"
                  :class="{ 'bg-neutral-100 dark:bg-neutral-800/80': currentType === item.type }"
                  @click="close"
                >
                  <UIcon :name="item.icon" class="w-5 h-5 text-neutral-500 group-hover:text-primary-500 shrink-0 mt-0.5" />
                  <div class="flex flex-col min-w-0">
                    <span class="text-sm font-medium text-neutral-900 dark:text-neutral-100 group-hover:text-primary-500">
                      {{ item.label }}
                    </span>
                    <span class="text-xs text-neutral-500 dark:text-neutral-400 leading-snug">
                      {{ item.description }}
                    </span>
                  </div>
                </NuxtLink>
              </div>
            </template>
          </UPopover>
        </div>

        <UButton
          icon="i-lucide-search"
          color="neutral"
          variant="subtle"
          size="md"
          class="flex items-center gap-4 text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
          @click="isSearchOpen = true"
        >
          <UKbd>Ctrl K</UKbd>
        </UButton>

        <UButton
          :icon="colorMode.value === 'dark' ? 'i-lucide-moon' : 'i-lucide-sun'"
          color="neutral"
          variant="ghost"
          size="md"
          @click="toggleDark"
        />

        <DocsTocDrawer />

        <UButton
          icon="i-lucide-menu"
          color="neutral"
          variant="ghost"
          class="lg:hidden"
          aria-label="Open Navigation"
          @click="isMobileOpen = true"
        />
      </div>
    </div>

    <!-- USlideover & UModal Tetap Sama -->
    <USlideover v-model:open="isMobileOpen" side="right" title="School Gate">
      <template #body>
        <div class="p-4 space-y-4">
          <div class="pb-3 border-b border-neutral-200 dark:border-neutral-800">
            <label class="block font-medium text-neutral-500 dark:text-neutral-400 mb-1.5">
              Tipe Dokumen
            </label>
            <USelect
              v-model="selectedCollection"
              :items="collectionOptions"
              icon="i-lucide-layers"
              color="neutral"
              variant="outline"
              class="w-full"
              size="xl"
            />
          </div>

          <DocsSidebar @navigate="isMobileOpen = false" />
        </div>
      </template>
    </USlideover>

    <UModal v-model:open="isSearchOpen" class="sm:max-w-xl">
      <template #content>
        <div class="p-4 space-y-4">
          <div class="relative flex items-center">
            <UIcon name="i-lucide-search" class="absolute left-3 w-5 h-5 text-neutral-400" />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Ketik judul modul atau materi..."
              class="w-full pl-10 pr-4 py-2.5 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg text-sm text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              autofocus
            />
          </div>

          <div class="max-h-80 overflow-y-auto scrollbar-thin space-y-1 pr-1">
            <template v-if="filteredResults.length > 0">
              <button
                v-for="doc in filteredResults"
                :key="doc.path"
                type="button"
                class="w-full text-left p-3 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800/70 transition-colors flex items-start gap-3 group"
                @click="selectDoc(doc.path)"
              >
                <UIcon name="i-lucide-file-text" class="w-5 h-5 text-neutral-400 group-hover:text-primary-500 shrink-0 mt-0.5" />
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-2">
                    <span class="font-medium text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-primary-500">
                      {{ cleanTitle(doc.title) }}
                    </span>
                    <span class="text-[10px] px-1.5 py-0.5 rounded border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-500">
                      {{ doc.type }}
                    </span>
                  </div>
                  <p v-if="doc.description" class="text-xs text-neutral-500 line-clamp-1 mt-0.5">
                    {{ doc.description }}
                  </p>
                </div>
              </button>
            </template>
            <div v-else class="py-8 text-center text-neutral-500 text-sm">
              <p>Tidak ditemukan hasil untuk "{{ searchQuery }}"</p>
            </div>
          </div>
        </div>
      </template>
    </UModal>
  </header>
</template>