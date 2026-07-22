<!-- app/components/docs/DocsFooter.vue -->
<template>
  <footer class="mt-auto border-t border-default bg-elevated/70 dark:bg-neutral-950/80 backdrop-blur py-6">
    <div class="mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
      
      <!-- Hak Cipta -->
      <div class="flex items-center gap-2">
        <span>© {{ new Date().getFullYear() }}</span>
        <span class="font-medium text-neutral-700 dark:text-neutral-300">School Gate</span>
        
        <div class="h-4 w-px bg-neutral-200 dark:bg-neutral-800 mx-1" />

        <span>Join on:</span>
        <a 
          href="https://github.com/wayangireng" 
          target="_blank" 
          class="hover:text-primary-500 transition-colors font-medium inline-flex items-center gap-1"
        >
          <UIcon name="i-simple-icons:github" class="w-3.5 h-3.5" />
          Github
        </a>
      </div>

      <!-- Link / Kredit Tambahan -->
      <div class="flex items-center gap-4">
        <span>Build wiht: </span>
        <a 
          href="https://nuxt.com" 
          target="_blank" 
          class="hover:text-primary-500 transition-colors font-medium inline-flex items-center gap-1"
        >
          <UIcon name="i-simple-icons-nuxtdotjs" class="w-3.5 h-3.5" />
          Nuxt 4
        </a>
        <a 
          href="https://tailwindcss.com" 
          target="_blank" 
          class="hover:text-primary-500 transition-colors font-medium inline-flex items-center gap-1"
        >
          <UIcon name="i-simple-icons-tailwindcss" class="w-3.5 h-3.5" />
          taildwindcss 4
        </a>
      </div>

    </div>
  </footer>
</template>