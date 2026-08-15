<!-- app/components/docs/DocsFooter.vue -->
<template>
  <footer class="mt-auto border-t border-default bg-elevated/70 dark:bg-neutral-950/80 backdrop-blur py-6">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
      
      <!-- Hak Cipta & GitHub -->
      <div class="flex flex-wrap items-center justify-center gap-4 text-center sm:text-left">
        <span>© {{ new Date().getFullYear() }}</span>
        <span class="font-medium text-neutral-700 dark:text-neutral-300">Modul Materi</span>
      </div>

      <!-- Link / Kredit Tambahan -->
      <div class="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 text-center">
        <div class="flex flex-wrap items-center justify-center gap-3">
          <span class="text-neutral-400 dark:text-neutral-500">Contribute:</span>
          <a 
            href="https://github.com/Wayangireng/06-schoolgate-nuxtui" 
            target="_blank" 
            class="hover:text-primary-500 transition-colors font-medium inline-flex items-center gap-1.5"
          >
            <UIcon name="i-simple-icons-github" class="w-3.5 h-3.5" />
            GitHub
          </a>
          <a 
            href="/__nuxt_studio/auth/github" 
            target="_blank" 
            class="hover:text-primary-500 transition-colors font-medium inline-flex items-center gap-1"
          >
            <UIcon name="i-lucide-pencil-sparkles" class="w-3.5 h-3.5" />
            Editor
          </a>
        </div>

        <span class="hidden sm:inline-block text-neutral-300 dark:text-neutral-700">•</span>
        
        <!-- Built With Section -->
        <div class="flex flex-wrap items-center justify-center gap-3">
          <span class="text-neutral-400 dark:text-neutral-500">Built with:</span>
          <a 
            href="https://ui.nuxt.com" 
            target="_blank" 
            class="hover:text-primary-500 transition-colors font-medium inline-flex items-center gap-1"
          >
            <UIcon name="i-simple-icons-nuxtdotjs" class="w-3.5 h-3.5" />
            Nuxt UI
          </a>
          <a 
            href="https://content.nuxt.com" 
            target="_blank" 
            class="hover:text-primary-500 transition-colors font-medium inline-flex items-center gap-1"
          >
            <UIcon name="i-simple-icons-nuxtdotjs" class="w-3.5 h-3.5" />
            Nuxt Content
          </a>
        </div>

        <!-- Pemisah titik di tablet/desktop -->
        <span class="hidden sm:inline-block text-neutral-300 dark:text-neutral-700">•</span>

        <!-- Code By Section -->
        <div class="flex flex-wrap items-center justify-center gap-3">
          <span class="text-neutral-400 dark:text-neutral-500">Code writer:</span>
          <a 
            href="https://gemini.google.com/" 
            target="_blank" 
            class="hover:text-primary-500 transition-colors font-medium inline-flex items-center gap-1"
          >
            <UIcon name="i-simple-icons-googlegemini" class="w-3.5 h-3.5" />
            Gemini
          </a>
          <a 
            href="https://chatgpt.com/" 
            target="_blank" 
            class="hover:text-primary-500 transition-colors font-medium inline-flex items-center gap-1"
          >
            <UIcon name="i-simple-icons-openai" class="w-3.5 h-3.5" />
            ChatGPT
          </a>
        </div>

        <!-- Pemisah titik di tablet/desktop -->
        <span class="hidden sm:inline-block text-neutral-300 dark:text-neutral-700">•</span>

        <!-- Kelola Konten -->
        <div class="flex flex-wrap items-center justify-center gap-3">
          <span class="text-neutral-400 dark:text-neutral-500">Deploy:</span>
          <a 
            href="https://vercel.com/" 
            target="_blank" 
            class="hover:text-primary-500 transition-colors font-medium inline-flex items-center gap-1"
          >
            <UIcon name="i-simple-icons-vercel" class="w-3.5 h-3.5" />
            Vercel
          </a>
        </div>

      </div>

    </div>
  </footer>
</template>