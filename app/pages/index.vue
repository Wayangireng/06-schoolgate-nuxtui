<!-- app/pages/index.vue -->
<script setup lang="ts">
definePageMeta({
  layout: 'default'
})

// Tipe Data untuk Skema Mata Pelajaran
interface Subject {
  id: string
  name: string
  level: string
  icon: string
  color: 'primary' | 'neutral' | 'secondary' | 'success' | 'info' | 'warning' | 'error'
  badge: string
  description: string
  topics: string[]
  link: string
}

interface Advantage {
  title: string
  description: string
  icon: string
  iconColor: string
}

// State Kategori Aktif untuk Filter
const activeCategory = ref<'all' | 'tik' | 'teknik'>('all')

// Daftar Mata Pelajaran (Multi-Mapel Scalable Structure)
const subjects: Subject[] = [
  {
    id: 'tik-10',
    name: 'TIK / Informatika Kelas 10',
    level: 'Fase E',
    icon: 'i-lucide-binary',
    color: 'primary',
    badge: 'Fase E - SMA',
    description: 'Fondasi berpikir komputasional, integrasi TIK, sistem komputer, jaringan dasar, dan pengenalan pemrograman Python.',
    topics: ['Berpikir Komputasional', 'Python Dasar', 'Sistem Komputer', 'Analisis Data'],
    link: '/materi/tik/kelas-10' // <-- FIX: Mengarah ke content/2.materi/1.tik/4.kelas-10/index.md
  },
  {
    id: 'tik-11',
    name: 'TIK / Informatika Kelas 11',
    level: 'Fase F',
    icon: 'i-lucide-code-2',
    color: 'success',
    badge: 'Fase F - SMA',
    description: 'Pemrograman terstruktur tingkat lanjut, struktur data (Graph/Tree), arsitektur jaringan, serta analisis data besar (Big Data).',
    topics: ['Algoritma Lanjut', 'Struktur Data', 'Jaringan & OSI Layer', 'Cybersecurity'],
    link: '/materi/tik/kelas-11' // <-- FIX: Mengarah ke content/2.materi/1.tik/5.kelas-11/index.md
  },
  {
    id: 'teknik-dasar',
    name: 'Dasar-Dasar Teknik & Logic',
    level: 'Peminatan',
    icon: 'i-lucide-cpu',
    color: 'warning',
    badge: 'Mendatang',
    description: 'Logika gerbang digital, mikrokontroler dasar, serta prinsip pemecahan masalah dengan pendekatan rekayasa teknik.',
    topics: ['Logika Digital', 'Sensor & Aktuator', 'Flowchart & Sistem', 'Diagram Blok'],
    link: '/materi/matematika' // <-- FIX: Mengarah ke content/2.materi/2.matematika/index.md
  }
]

// Filter berdasarkan kategori yang dipilih
const filteredSubjects = computed(() => {
  if (activeCategory.value === 'all') return subjects
  return subjects.filter(s => s.id.startsWith(activeCategory.value))
})

// Keunggulan Portal
const advantages: Advantage[] = [
  {
    title: 'Pendekatan Sistematis Teknik',
    description: 'Materi disusun dengan alur terstruktur dari dasar hingga penerapan logis, berbasis logika rekayasa (engineering logic).',
    icon: 'i-lucide-workflow',
    iconColor: 'text-primary-500'
  },
  {
    title: 'Interaktif & Praktek-First',
    description: 'Dilengkapi contoh kode, komponen kustom, dan kuis langsung di dokumen untuk memastikan pemahaman konsep.',
    icon: 'i-lucide-terminal',
    iconColor: 'text-emerald-500'
  },
  {
    title: 'Dokumentasi Terpusat',
    description: 'Satu portal dokumentasi web docs untuk semua mata pelajaran dan jenjang tanpa perlu terpisah-pisah.',
    icon: 'i-lucide-layers',
    iconColor: 'text-amber-500'
  }
]
</script>

<template>
  <!-- Decorative Background Shapes -->
  <div class="absolute inset-0 pointer-events-none z-0 overflow-hidden">
    <div class="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-primary-500/10 dark:bg-primary-500/5 blur-[120px]" />
    <div class="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-emerald-500/10 dark:bg-emerald-500/5 blur-[120px]" />
    <div class="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]" />
  </div>

  <!-- Main Content Wrapper -->
  <div class="relative z-10 flex-1 flex flex-col">
    
    <!-- Mini Header Banner -->
    <header class="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
      <div class="flex items-center gap-2.5 font-bold text-lg tracking-tight">
        <UIcon name="i-lucide-book-open-check" class="w-6 h-6 text-primary-500" />
        <span>School<span class="text-primary-500">Gate</span></span>
      </div>
      <UButton
        to="/materi"
        icon="i-lucide-arrow-right"
        trailing
        color="neutral"
        variant="subtle"
        size="sm"
      >
        Get Started
      </UButton>
    </header>

    <!-- Hero Section -->
    <section class="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12 pb-8 flex-1 flex flex-col justify-center">
      <UBadge
        label="Learning Modules and Materials"
        variant="subtle"
        color="primary"
        class="self-center mb-6 px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-wider"
      />
      
      <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-neutral-900 to-neutral-700 dark:from-white dark:to-neutral-400 bg-clip-text text-transparent leading-none">
        Structured <br>
        <span class="bg-gradient-to-r from-primary-500 to-emerald-500 bg-clip-text text-transparent">Modules and Materials</span> <br>
        for Learning
      </h1>
      
      <p class="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto mb-8 leading-relaxed">
        Modul dan materi rumpun mata pelajaran. Dirancang logis, terstruktur, dan berbasis pemecahan masalah (*problem solving*).
      </p>

      <!-- Category Filter Tabs -->
      <div class="flex flex-wrap justify-center items-center gap-2 mb-4">
        <UButton
          size="sm"
          :color="activeCategory === 'all' ? 'primary' : 'neutral'"
          :variant="activeCategory === 'all' ? 'solid' : 'ghost'"
          @click="activeCategory = 'all'"
        >
          Semua Mapel
        </UButton>
        <UButton
          size="sm"
          :color="activeCategory === 'tik' ? 'primary' : 'neutral'"
          :variant="activeCategory === 'tik' ? 'solid' : 'ghost'"
          icon="i-lucide-binary"
          @click="activeCategory = 'tik'"
        >
          Informatika / TIK
        </UButton>
        <UButton
          size="sm"
          :color="activeCategory === 'teknik' ? 'primary' : 'neutral'"
          :variant="activeCategory === 'teknik' ? 'solid' : 'ghost'"
          icon="i-lucide-cpu"
          @click="activeCategory = 'teknik'"
        >
          Kejuruan & Teknik
        </UButton>
      </div>
    </section>

    <!-- Subjects Grid Cards -->
    <section class="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="item in filteredSubjects" 
          :key="item.id"
          class="group p-6 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white/50 dark:bg-neutral-900/50 backdrop-blur-md hover:border-primary-500/50 dark:hover:border-primary-500/30 transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            <div class="flex justify-between items-start mb-6">
              <div class="p-3 rounded-2xl bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 group-hover:bg-primary-500/10 group-hover:text-primary-500 transition-colors">
                <UIcon :name="item.icon" class="w-7 h-7" />
              </div>
              <UBadge :label="item.badge" :color="item.color" variant="subtle" class="rounded-full text-xs" />
            </div>

            <h2 class="text-xl font-bold tracking-tight mb-2 text-neutral-900 dark:text-white">
              {{ item.name }}
            </h2>
            <p class="text-sm text-neutral-600 dark:text-neutral-400 mb-6 line-clamp-3">
              {{ item.description }}
            </p>

            <!-- Topic Tags -->
            <div class="flex flex-wrap gap-1.5 mb-6">
              <span 
                v-for="topic in item.topics" 
                :key="topic"
                class="text-[11px] bg-neutral-100 dark:bg-neutral-800/80 px-2.5 py-1 rounded-md font-medium text-neutral-600 dark:text-neutral-300"
              >
                {{ topic }}
              </span>
            </div>
          </div>

          <UButton
            :to="item.link"
            block
            :color="item.color"
            variant="outline"
            icon="i-lucide-arrow-right"
            trailing
            class="group-hover:bg-primary-500 group-hover:text-white group-hover:border-primary-500 dark:group-hover:bg-primary-600 dark:group-hover:border-primary-600 transition-all"
          >
            Buka Materi
          </UButton>
        </div>
      </div>
    </section>

    <!-- Structural Advantage Section -->
    <section class="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-neutral-200 dark:border-neutral-800">
      <div class="text-center max-w-3xl mx-auto mb-12">
        <h2 class="text-3xl font-bold tracking-tight mb-4">Metode Pembelajaran Terintegrasi</h2>
        <p class="text-neutral-600 dark:text-neutral-400 text-sm">
          Setiap modul ajar dibuat berlandaskan prinsip dokumentasi teknis modern—lengkap dengan struktur konsep, contoh sintaks, dan latihan interaktif.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          v-for="adv in advantages" 
          :key="adv.title"
          class="p-6 rounded-2xl border border-neutral-100 dark:border-neutral-900 bg-white/20 dark:bg-neutral-900/20"
        >
          <UIcon :name="adv.icon" class="w-8 h-8 mb-4" :class="adv.iconColor" />
          <h3 class="font-bold text-base mb-2 text-neutral-900 dark:text-white">{{ adv.title }}</h3>
          <p class="text-neutral-600 dark:text-neutral-400 text-xs leading-relaxed">{{ adv.description }}</p>
        </div>
      </div>
    </section>

    <!-- Simple Footer -->
    <footer class="mt-auto py-8 text-center text-xs text-neutral-500 border-t border-neutral-200 dark:border-neutral-800">
      <p>&copy; 2026 Portal Dokumentasi Modul Ajar. Multi-Subject Web Docs System.</p>
    </footer>

  </div>
</template>

<!--
<script setup lang="ts">
// Otomatis redirect ke materi pelajaran saat membuka homepage
await navigateTo('/materi')
</script>
-->