<!-- app/layouts/docs.vue -->
<script setup lang="ts">
// Ukuran default (dalam pixel)
const leftWidth = ref(340)
const rightWidth = ref(320)

// Batas minimum & maksimum dragging
const MIN_LEFT = 180
const MAX_LEFT = 460

const MIN_RIGHT = 160
const MAX_RIGHT = 480

// State status dragging
const isResizingLeft = ref(false)
const isResizingRight = ref(false)

// --- DRAG LOGIC SIDEBAR KIRI ---
const startResizeLeft = (e: MouseEvent) => {
  isResizingLeft.value = true
  document.addEventListener('mousemove', handleResizeLeft)
  document.addEventListener('mouseup', stopResize)
  document.body.style.userSelect = 'none'
}

const handleResizeLeft = (e: MouseEvent) => {
  if (!isResizingLeft.value) return
  const newWidth = e.clientX
  if (newWidth >= MIN_LEFT && newWidth <= MAX_LEFT) {
    leftWidth.value = newWidth
  }
}

// --- DRAG LOGIC TOC KANAN ---
const startResizeRight = (e: MouseEvent) => {
  isResizingRight.value = true
  document.addEventListener('mousemove', handleResizeRight)
  document.addEventListener('mouseup', stopResize)
  document.body.style.userSelect = 'none'
}

const handleResizeRight = (e: MouseEvent) => {
  if (!isResizingRight.value) return
  const newWidth = window.innerWidth - e.clientX
  if (newWidth >= MIN_RIGHT && newWidth <= MAX_RIGHT) {
    rightWidth.value = newWidth
  }
}

// --- STOP RESIZING ---
const stopResize = () => {
  isResizingLeft.value = false
  isResizingRight.value = false
  document.removeEventListener('mousemove', handleResizeLeft)
  document.removeEventListener('mousemove', handleResizeRight)
  document.removeEventListener('mouseup', stopResize)
  document.body.style.userSelect = ''
}

onUnmounted(() => {
  if (import.meta.client) {
    stopResize()
  }
})
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <DocsHeader />

    <!-- FIX 1: Hapus py-6 ganti dengan pb-6 & tetapkan items-start agar grid tidak saling tarik secara vertical -->
    <div class="flex-1 w-full max-w-[1920px] mx-auto px-2 md:px-6 pb-6">
      <div 
        class="layout-grid grid grid-cols-1 items-start"
        :style="{
          '--left-width': `${leftWidth}px`,
          '--right-width': `${rightWidth}px`
        }"
      >
        <!-- FIX 2: Sesuaikan top-[65px] (presisi presisi header h-16 + 1px border) & h-[calc(100vh-5rem)] -->
        <aside class="hidden lg:block sticky top-[65px] h-[calc(100vh-5rem)] overflow-y-auto scrollbar-thin pr-2 pt-6">
          <DocsSidebar />
        </aside>

        <!-- RESIZER BAR KIRI -->
        <div 
          class="hidden lg:flex resizer resizer-left items-center justify-center cursor-col-resize hover:bg-primary-500/30 active:bg-primary-500/50 transition-colors group h-[calc(100vh-5rem)] sticky top-[65px]"
          :class="{ 'bg-primary-500/50': isResizingLeft }"
          @mousedown="startResizeLeft"
        >
          <div class="w-0.5 h-8 bg-neutral-300 dark:bg-neutral-700 group-hover:bg-primary-500 rounded-full transition-colors"></div>
        </div>

        <!-- Main Content Area -->
        <main class="min-w-0 px-4 lg:px-6 bg-default pt-6">
          <slot />
        </main>

        <!-- RESIZER BAR KANAN -->
        <div 
          class="hidden xl:flex resizer resizer-right items-center justify-center cursor-col-resize hover:bg-primary-500/30 active:bg-primary-500/50 transition-colors group h-[calc(100vh-5rem)] sticky top-[65px]"
          :class="{ 'bg-primary-500/50': isResizingRight }"
          @mousedown="startResizeRight"
        >
          <div class="w-0.5 h-8 bg-neutral-300 dark:bg-neutral-700 group-hover:bg-primary-500 rounded-full transition-colors"></div>
        </div>

        <!-- TOC Kanan -->
        <aside class="hidden xl:block sticky top-[65px] h-[calc(100vh-5rem)] overflow-y-auto pl-2 pt-6">
          <DocsToc />
        </aside>

      </div>
    </div>

    <DocsFooter />
  </div>
</template>

<style scoped>
@media (min-width: 1024px) {
  .layout-grid {
    grid-template-columns: var(--left-width) 8px 1fr;
  }
}

@media (min-width: 1280px) {
  .layout-grid {
    grid-template-columns: var(--left-width) 8px 1fr 8px var(--right-width);
  }
}

.resizer {
  user-select: none;
  touch-action: none;
}
</style>