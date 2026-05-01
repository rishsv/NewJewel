<script setup lang="ts">
import { ref, onMounted } from 'vue';
import gsap from 'gsap';

const cartItems = ref([
  { id: 1, name: 'The Imperial Collar', price: 'Price on Request', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDBtIGRilnhohY_HAqlsVSgFal5pzJc1zgyFYoUrVyII_HJIdSoIqLJFrppy7qHZduyrjb08vTA959bTjRplfGgdxLNq99e30b_JgwwRyta4rTJ9Yp-9HXlAhVPXQ_uLS64582sHnx1s7xMybFfWFV4Ub-DOkswaE9TN359Br2DIs2n7zNuAHfm_ocrVTt0KI6hf7kRR00ZKXPwsDNgNeVniHC71nnRDaNB53u5EzIoX5VimfiRWqxzRytoHKS7Bb2SSFgsNYjH8Oy' }
]);

onMounted(() => {
  gsap.from('.stagger-item', {
    x: -30,
    opacity: 0,
    duration: 1,
    stagger: 0.1,
    ease: 'power3.out'
  });
});
</script>

<template>
  <main class="pt-[120px] min-h-screen px-margin-edge z-10 relative">
    <div class="max-w-6xl mx-auto">
      <h1 class="font-display-hero text-h1-museum text-primary mb-12 stagger-item">Your Collection</h1>
      
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        <div class="lg:col-span-8 space-y-6">
          <div 
            v-for="item in cartItems" 
            :key="item.id"
            class="stagger-item glass-vitrine inner-glow p-6 rounded-xl flex gap-8 items-center"
          >
            <div class="w-32 h-32 rounded-lg overflow-hidden shrink-0">
              <img :src="item.image" class="w-full h-full object-cover" />
            </div>
            <div class="flex-1">
              <h3 class="font-h2-collection text-on-surface mb-2">{{ item.name }}</h3>
              <p class="font-ui-label-caps text-primary text-xs uppercase tracking-widest">Masterwork Series</p>
            </div>
            <div class="text-right">
              <p class="font-body-prose text-on-surface mb-4">{{ item.price }}</p>
              <button class="text-error hover:text-error/80 transition-colors">
                <span class="material-symbols-outlined">delete</span>
              </button>
            </div>
          </div>
        </div>

        <div class="lg:col-span-4 stagger-item">
          <div class="glass-vitrine inner-glow p-8 rounded-xl sticky top-32">
            <h2 class="font-h2-collection text-on-surface mb-6">Inquiry Summary</h2>
            <div class="space-y-4 mb-8">
              <div class="flex justify-between font-body-prose text-on-surface-variant">
                <span>Items</span>
                <span>1</span>
              </div>
              <div class="border-t border-outline-variant pt-4 flex justify-between font-h2-collection text-on-surface">
                <span>Total</span>
                <span class="text-primary italic">Request Quote</span>
              </div>
            </div>
            <button class="w-full btn-gold-shimmer py-4 rounded font-ui-label-caps text-on-primary font-bold">
              Begin Acquisition
            </button>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
