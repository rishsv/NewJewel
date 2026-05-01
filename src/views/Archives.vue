<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import gsap from 'gsap';

const router = useRouter();
const isBlueprint = ref(false);
const scrollContainer = ref<HTMLDivElement | null>(null);
const scrollProgress = ref(0);

const eras = [
  { year: '1924', name: "The Nizam's Choker", desc: 'Commissioned piece featuring uncut diamonds and emerald drops.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFCHBuLkWO60JOWTf4YXaLALmKVxFlJuBopNyXYvql3X7fpWZWMs-gmoACQem2inI6NXw-lrZI1VZrxKrjeIjPupirOSeN8-HMpmcAgvx_eAVcgaM0IuH0lcQg_Q-Fx_i4X5WbHEs44HlREy7VP_oG3jdY7KAnvgrvE4LcKChM7Oigc6TJgkh2jhDb0e9MEs-uXUGPbaZmZ1WnHUx8KKWYkwloLy2re4GReqbwnBcpg9JF7IozCGnIXz6EOJmgGkTSfK75qj2f5Dan' },
  { year: '1947', name: 'Independence Ring', desc: 'A commemorative design blending traditional motifs with modern geometry.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXJsUyBQJ1g-rxyUeBYHd7Agrd0TB98_6aRnDdRH4Aow0X5x9b1cXo-yBTiRb42YsuQ4dzk_CGGvkxAEwa582tUuU9mJqicOzwk4ibYWcy34832Qyp6gNHTdcTEXsMmxEimawHh6cERo_lAJXd2ctCG3zsrc5eYatWyI5vX-NODqxnN78IYnh7guCz93dZuxGWIKsqGacdKGPxJEpUQ5TefnO3-8po43wn1NHfRa1URPXjwJzPBJcHT5NNK7CBYi-NPCA04uyXjqx' },
  { year: '1962', name: 'The Royal Cuff', desc: 'An exploration of fluid metalwork and invisible settings.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_rW-U6jj1eZmC2DJNSLB8B6mjMG4em6CQZN5XNW-oTvktgsIg0gukeT9QCP-KUWb3Bor5f0TFjGSLwfS4uT4WU7elP2IHyNx_eADogryqxSWEPM4UBXz1KNjF6ykohmw5OXEKM_-bFLeUKGioz5Cqjx2FdpXSZ6PHSbcwUPpwUFxbG_iBfRFk0fhQW0rWdREXeMURhX-odHh3SksRcvQded8BrNh1HfiPyyr2qkOLqQH92fms45oBrcrmS6_Q64N9wQ7hrcLuu_bT' },
  { year: '1988', name: 'Solstice Tiara', desc: 'A celestial-inspired headpiece with over 400 micro-pave diamonds.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDBtIGRilnhohY_HAqlsVSgFal5pzJc1zgyFYoUrVyII_HJIdSoIqLJFrppy7qHZduyrjb08vTA959bTjRplfGgdxLNq99e30b_JgwwRyta4rTJ9Yp-9HXlAhVPXQ_uLS64582sHnx1s7xMybFfWFV4Ub-DOkswaE9TN359Br2DIs2n7zNuAHfm_ocrVTt0KI6hf7kRR00ZKXPwsDNgNeVniHC71nnRDaNB53u5EzIoX5VimfiRWqxzRytoHKS7Bb2SSFgsNYjH8Oy' },
  { year: '2010', name: 'Quantum Brooch', desc: 'Using 3D laser-sintered titanium for a weightless structural form.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_wYco53j6ChlqWcqnwNRP-VSu5Knb2OSJ4BYjprD58EYcPQObQJXPC7195GQbszgaUmv_OQejdZw-cTctCuvrYjukv1Ut7poufyxtvq5jW18PgKQavfLkX9Bi5HP_ifUa-PwDHpDFPV4btXUDlPyQhskUjHqb2hNHTljyKbbsOQlqt3DJo0opJtYzqG34fSo4GVXxm87Gg02PI-D0PLJVCj_HUi1K1C3ZfOQJlvFB7yJw8KMLrQz8jT4EXdZaYMEVxMvUK9hKgnga' },
  { year: '2024', name: 'Centennial Amulet', desc: 'A fusion of every era, celebrating 100 years of NewJewel.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDE4edLCYOQ25KMCj1wSIzKL_tUCuK2dTlZ2BGv9loy3Hh-N0RJuNrhWvxBtZpk77kp09ab7d7eIUfYrK_FMRMU1JeLeZsXAtDtQOjE9mUUPtmrhbG9QMLzOE30x8wGZb6BZR38tn_NIBfRfE1MTO-xaRuAu-RyyOpdvag_dpLBsoWwy8nZv4zMCVQnwM6cKxL46ZLbDz99P_UbIZ-Z0I_V6unxIx9rfOpiKZXdyCyGrbpocv97dj9N3_AqViAFpoZUJRtigIL4MnXk' }
];

const handleViewDetails = () => {
  router.push('/search');
};

const handleScroll = (e: Event) => {
  const target = e.target as HTMLDivElement;
  scrollProgress.value = (target.scrollLeft / (target.scrollWidth - target.clientWidth)) * 100;
};

const scrollToEra = (index: number) => {
  if (scrollContainer.value) {
    const totalEras = eras.length;
    const targetScroll = (scrollContainer.value.scrollWidth - scrollContainer.value.clientWidth) * (index / (totalEras - 1));
    scrollContainer.value.scrollTo({ left: targetScroll, behavior: 'smooth' });
  }
};

onMounted(() => {
  gsap.from('.stagger-panel', {
    y: 50,
    opacity: 0,
    duration: 1.5,
    stagger: 0.2,
    ease: 'power3.out'
  });
});
</script>

<template>
<main class="pt-20 pb-32 min-h-screen bg-marble-gradient relative z-10 overflow-hidden" :class="{ 'blueprint-mode': isBlueprint }">
  <!-- Background Overlay for Atmospheric Depth -->
  <div class="absolute inset-0 bg-background/80 pointer-events-none mix-blend-multiply"></div>
  <div class="relative z-10 px-margin-edge py-16">
    <!-- Page Header -->
    <header class="mb-24 max-w-4xl stagger-panel">
      <h1 class="font-display-hero text-display-hero text-primary mb-6">The Vault</h1>
      <p class="font-body-prose text-body-prose text-on-surface-variant max-w-2xl">
        A curated journey through the historical artifacts and original sketches that define our legacy. Explore the evolution of craftsmanship.
      </p>
      <!-- Blueprint Toggle -->
      <div class="mt-12 flex items-center space-x-4">
        <span class="font-ui-label-caps text-ui-label-caps tracking-widest uppercase transition-colors" :class="isBlueprint ? 'text-secondary' : 'text-primary'">Standard View</span>
        <button 
          @click="isBlueprint = !isBlueprint"
          class="relative inline-flex h-6 w-11 items-center rounded-full bg-surface-variant border border-outline-variant focus:outline-none transition-colors"
          :class="{ 'bg-primary/20': isBlueprint }"
        >
          <span 
            class="inline-block h-4 w-4 transform rounded-full bg-primary transition duration-300 ease-in-out"
            :class="isBlueprint ? 'translate-x-6' : 'translate-x-1'"
          ></span>
        </button>
        <span class="font-ui-label-caps text-ui-label-caps tracking-widest uppercase transition-colors" :class="isBlueprint ? 'text-primary' : 'text-secondary'">Blueprint View</span>
      </div>
    </header>

    <!-- Horizontal Timeline Scroller -->
    <div 
      ref="scrollContainer"
      @scroll="handleScroll"
      class="flex overflow-x-auto gap-gutter pb-16 snap-x snap-mandatory scrollbar-hide stagger-panel" 
      style="scrollbar-width: none;"
    >
      <div 
        v-for="(era, index) in eras" 
        :key="index"
        class="snap-start shrink-0 w-[80vw] md:w-[600px] flex flex-col"
      >
        <h2 class="font-h1-museum text-h1-museum text-surface-tint mb-8 border-b border-outline-variant pb-4">{{ era.year }}</h2>
        <div class="glass-vitrine inner-glow p-glass-padding rounded-xl relative group cursor-pointer h-[500px] flex flex-col justify-end overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
          <img :src="era.img" :alt="era.name" class="absolute inset-0 w-full h-full object-cover opacity-60 grayscale mix-blend-luminosity group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-700" />
          <div class="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
          <div class="relative z-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <h3 class="font-h2-collection text-h2-collection text-primary-fixed mb-2">{{ era.name }}</h3>
            <p class="font-caption-italic text-caption-italic text-secondary-fixed-dim mb-4">{{ era.desc }}</p>
            <button @click="handleViewDetails" class="font-ui-label-caps text-ui-label-caps text-primary border-b border-primary pb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 uppercase">View Details</button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Bottom Scrubber Navigation -->
  <div class="fixed bottom-0 left-0 w-full z-40 bg-neutral-950/80 backdrop-blur-[30px] border-t border-amber-500/20 shadow-[0_-10px_40px_rgba(0,0,0,0.8)] h-24 px-12 flex justify-between items-center">
    <div class="flex space-x-12 items-center w-full max-w-6xl mx-auto">
      <div class="flex-1 relative">
        <!-- Scrubber Line -->
        <div class="absolute top-1/2 left-0 w-full h-px bg-outline-variant -translate-y-1/2"></div>
        <!-- Active Progress -->
        <div 
          class="absolute top-1/2 left-0 h-px bg-primary -translate-y-1/2 transition-all duration-100"
          :style="{ width: `${scrollProgress}%` }"
        ></div>
        <!-- Decade Markers -->
        <div class="relative flex justify-between w-full">
          <div 
            v-for="(era, index) in eras" 
            :key="index"
            class="flex flex-col items-center cursor-pointer group"
            @click="scrollToEra(index)"
          >
            <div 
              class="w-2 h-2 rounded-full mb-2 transition-all duration-300"
              :class="Math.abs(scrollProgress - (index / (eras.length - 1) * 100)) < 5 ? 'bg-primary scale-150' : 'bg-surface-variant border border-outline group-hover:bg-primary/50'"
            ></div>
            <span 
              class="font-ui-label-caps text-[10px] tracking-[0.2em] uppercase transition-colors"
              :class="Math.abs(scrollProgress - (index / (eras.length - 1) * 100)) < 5 ? 'text-primary' : 'text-on-surface-variant'"
            >{{ era.year }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</main>
</template>
