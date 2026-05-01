<script setup lang="ts">
import { ref, onMounted } from 'vue';
import gsap from 'gsap';

const searchQuery = ref('');
const results = ref([
  { id: 1, name: 'The Imperial Collar', category: 'Masterwork', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDBtIGRilnhohY_HAqlsVSgFal5pzJc1zgyFYoUrVyII_HJIdSoIqLJFrppy7qHZduyrjb08vTA959bTjRplfGgdxLNq99e30b_JgwwRyta4rTJ9Yp-9HXlAhVPXQ_uLS64582sHnx1s7xMybFfWFV4Ub-DOkswaE9TN359Br2DIs2n7zNuAHfm_ocrVTt0KI6hf7kRR00ZKXPwsDNgNeVniHC71nnRDaNB53u5EzIoX5VimfiRWqxzRytoHKS7Bb2SSFgsNYjH8Oy' },
  { id: 2, name: 'Nizam\'s Choker', category: 'Archives', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFCHBuLkWO60JOWTf4YXaLALmKVxFlJuBopNyXYvql3X7fpWZWMs-gmoACQem2inI6NXw-lrZI1VZrxKrjeIjPupirOSeN8-HMpmcAgvx_eAVcgaM0IuH0lcQg_Q-Fx_i4X5WbHEs44HlREy7VP_oG3jdY7KAnvgrvE4LcKChM7Oigc6TJgkh2jhDb0e9MEs-uXUGPbaZmZ1WnHUx8KKWYkwloLy2re4GReqbwnBcpg9JF7IozCGnIXz6EOJmgGkTSfK75qj2f5Dan' }
]);

onMounted(() => {
  gsap.from('.stagger-item', {
    y: 30,
    opacity: 0,
    duration: 1,
    stagger: 0.1,
    ease: 'power3.out'
  });
});
</script>

<template>
  <main class="pt-[120px] min-h-screen px-margin-edge z-10 relative">
    <div class="max-w-4xl mx-auto">
      <div class="stagger-item mb-12">
        <h1 class="font-display-hero text-h1-museum text-primary mb-8">Search the Archive</h1>
        <div class="relative group">
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Search by era, gemstone, or collection..."
            class="w-full bg-surface-container/50 border border-outline-variant rounded-full px-12 py-6 font-body-prose text-xl text-on-surface focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all outline-none backdrop-blur-xl"
          />
          <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-primary text-3xl">search</span>
          <div class="absolute inset-0 rounded-full bg-primary/5 opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none"></div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div 
          v-for="item in results" 
          :key="item.id"
          class="stagger-item glass-vitrine inner-glow p-6 rounded-xl group cursor-pointer hover:-translate-y-2 transition-all duration-500 bg-surface-container-low/60"
        >
          <div class="aspect-square rounded-lg overflow-hidden mb-6 bg-black/40 border border-white/5">
            <img :src="item.image" :alt="item.name" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100" />
          </div>
          <div class="space-y-2">
            <span class="font-ui-label-caps text-[10px] text-primary uppercase tracking-[0.2em] block">{{ item.category }}</span>
            <h3 class="font-h2-collection text-on-surface text-xl">{{ item.name }}</h3>
            <p class="font-caption-italic text-on-surface-variant text-sm">Signature Piece // Masterwork Archive</p>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
