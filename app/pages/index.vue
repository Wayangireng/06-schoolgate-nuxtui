<!-- app/pages/index.vue -->
<script setup lang="ts">
definePageMeta({
  layout: 'default'
})
</script>

<template>
  <div class="relative z-10 flex-1 flex flex-col justify-center items-center text-center px-4 py-20 min-h-[80vh]">
    <!-- Hero Section -->
    <UBadge
      label="School Gate"
      variant="subtle"
      color="primary"
      class="mb-6 px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-wider"
    />

    <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-neutral-900 to-neutral-700 dark:from-white dark:to-neutral-400 bg-clip-text text-transparent">
      Portal Dokumentasi<br />
      <span class="bg-gradient-to-r from-primary-500 to-emerald-500 bg-clip-text text-transparent">
        Modul & Materi
      </span>
    </h1>

    <p class="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-10 leading-relaxed">
      Akses modul ajar dan materi pembelajaran terstruktur secara mudah dan cepat.
    </p>

    <!-- Tombol Utama -->
    <div class="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
      <UButton
        to="/modul"
        size="lg"
        color="primary"
        variant="solid"
        icon="i-lucide-book-open"
        class="w-full sm:w-auto px-6 py-3"
      >
        Lihat Modul
      </UButton>

      <UButton
        to="/materi"
        size="lg"
        color="neutral"
        variant="outline"
        icon="i-lucide-file-text"
        class="w-full sm:w-auto px-6 py-3"
      >
        Buka Materi
      </UButton>
    </div>
  </div>
</template>

<!--
<script setup lang="ts">
// Otomatis redirect ke materi pelajaran saat membuka homepage
await navigateTo('/materi')
</script>
-->
