<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import gsap from 'gsap';

const router = useRouter();
const mainImgRef = ref<HTMLImageElement | null>(null);
const zoomLensRef = ref<HTMLDivElement | null>(null);
const containerRef = ref<HTMLDivElement | null>(null);

const mainImgUrl = ref('https://lh3.googleusercontent.com/aida-public/AB6AXuCDBtIGRilnhohY_HAqlsVSgFal5pzJc1zgyFYoUrVyII_HJIdSoIqLJFrppy7qHZduyrjb08vTA959bTjRplfGgdxLNq99e30b_JgwwRyta4rTJ9Yp-9HXlAhVPXQ_uLS64582sHnx1s7xMybFfWFV4Ub-DOkswaE9TN359Br2DIs2n7zNuAHfm_ocrVTt0KI6hf7kRR00ZKXPwsDNgNeVniHC71nnRDaNB53u5EzIoX5VimfiRWqxzRytoHKS7Bb2SSFgsNYjH8Oy');
const macroClaspUrl = ref('https://lh3.googleusercontent.com/aida-public/AB6AXuC_wYco53j6ChlqWcqnwNRP-VSu5Knb2OSJ4BYjprD58EYcPQObQJXPC7195GQbszgaUmv_OQejdZw-cTctCuvrYjukv1Ut7poufyxtvq5jW18PgKQavfLkX9Bi5HP_ifUa-PwDHpDFPV4btXUDlPyQhskUjHqb2hNHTljyKbbsOQlqt3DJo0opJtYzqG34fSo4GVXxm87Gg02PI-D0PLJVCj_HUi1K1C3ZfOQJlvFB7yJw8KMLrQz8jT4EXdZaYMEVxMvUK9hKgnga');
const rawGoldUrl = ref('https://lh3.googleusercontent.com/aida-public/AB6AXuDE4edLCYOQ25KMCj1wSIzKL_tUCuK2dTlZ2BGv9loy3Hh-N0RJuNrhWvxBtZpk77kp09ab7d7eIUfYrK_FMRMU1JeLeZsXAtDtQOjE9mUUPtmrhbG9QMLzOE30x8wGZb6BZR38tn_NIBfRfE1MTO-xaRuAu-RyyOpdvag_dpLBsoWwy8nZv4zMCVQnwM6cKxL46ZLbDz99P_UbIZ-Z0I_V6unxIx9rfOpiKZXdyCyGrbpocv97dj9N3_AqViAFpoZUJRtigIL4MnXk');

const handleStockNow = () => {
  router.push('/cart');
};

onMounted(() => {
  // Entrance animations
  gsap.from('.stagger-panel', {
    y: 50,
    opacity: 0,
    duration: 1.5,
    stagger: 0.2,
    ease: 'power3.out'
  });

  gsap.from('.slow-growth', {
    scale: 0.95,
    opacity: 0,
    duration: 3,
    ease: 'power2.out'
  });

  // Macro Zoom Interactive Lens Logic
  const container = containerRef.value;
  const lens = zoomLensRef.value;
  const img = mainImgRef.value;

  if (container && lens && img) {
    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      lens.style.left = `${x - lens.offsetWidth / 2}px`;
      lens.style.top = `${y - lens.offsetHeight / 2}px`;

      const zoomLevel = 2.5;
      const backgroundX = (x / rect.width) * 100;
      const backgroundY = (y / rect.height) * 100;

      lens.style.backgroundImage = `url('${img.src}')`;
      lens.style.backgroundSize = `${rect.width * zoomLevel}px ${rect.height * zoomLevel}px`;
      lens.style.backgroundPosition = `${backgroundX}% ${backgroundY}%`;
    });
  }
});
</script>

<template>
<main class="relative z-10 pt-[100px] pb-[120px] min-h-screen flex flex-col items-center justify-center px-margin-edge">
  <!-- Gallery Header -->
  <div class="text-center mb-16 w-full max-w-4xl mx-auto stagger-panel">
    <h2 class="font-ui-label-caps text-ui-label-caps text-primary tracking-[0.3em] mb-4 uppercase">The Masterwork Collection</h2>
    <h1 class="font-display-hero text-display-hero text-on-surface mb-6">Series 01 // Collection</h1>
    <p class="font-body-prose text-body-prose text-on-surface-variant max-w-2xl mx-auto">An exploration of heritage techniques refined for the contemporary era. Each artifact represents hundreds of hours of artisanal dedication.</p>
  </div>
  <!-- Central Stage Grid Layout -->
  <div class="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-gutter relative">
    <!-- Flanking Macro Panel (Left) -->
    <div class="hidden lg:block lg:col-span-3 space-y-gutter relative top-12 stagger-panel">
      <div class="glass-vitrine inner-glow p-glass-padding rounded-lg transition-transform duration-700 hover:-translate-y-2">
        <div class="aspect-[3/4] mb-4 relative overflow-hidden rounded">
          <img alt="Macro view" class="object-cover w-full h-full mix-blend-luminosity opacity-80 hover:opacity-100 hover:mix-blend-normal transition-all duration-700" :src="macroClaspUrl"/>
        </div>
        <h3 class="font-ui-label-caps text-ui-label-caps text-primary mb-2">Macro Detail</h3>
        <p class="font-caption-italic text-caption-italic text-on-surface-variant">Hand-coiled connection links revealing the microscopic precision of the artisan's touch.</p>
      </div>
    </div>
    <!-- Central Stage Pedestal -->
    <div class="col-span-1 lg:col-span-6 relative flex flex-col items-center z-20 slow-growth">
      <!-- Main Artifact Presentation -->
      <div class="relative w-full aspect-[4/5] glass-vitrine rounded-t-full border-t-0 p-8 flex items-center justify-center inner-glow mb-8 shadow-2xl">
        <!-- Subtle radial gradient behind artifact -->
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary-container/10 via-transparent to-transparent rounded-t-full pointer-events-none"></div>
        
        <!-- Zoom Container -->
        <div ref="containerRef" class="relative w-full h-full flex items-center justify-center overflow-hidden group cursor-none">
          <img ref="mainImgRef" alt="Masterwork Necklace" class="w-4/5 h-auto object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] z-10" :src="mainImgUrl"/>
          
          <div ref="zoomLensRef" class="absolute w-40 h-40 border-2 border-primary/50 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-2xl glass-vitrine" style="background-repeat: no-repeat; z-index: 50;"></div>
        </div>

        <!-- Floating Interactive Callout -->
        <div class="absolute top-1/3 right-1/4 group cursor-pointer z-30">
          <div class="w-3 h-3 rounded-full bg-primary shadow-[0_0_15px_rgba(212,175,55,0.8)] animate-pulse"></div>
          <div class="absolute left-6 top-1/2 -translate-y-1/2 glass-overlay border border-primary/30 px-4 py-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-48 rounded pointer-events-none">
            <span class="font-ui-label-caps text-ui-label-caps text-primary block mb-1">Technical Finding</span>
            <span class="font-caption-italic text-caption-italic text-on-surface text-xs leading-tight">Concealed diamond setting technique developed in-house.</span>
          </div>
        </div>
      </div>
      <!-- Floating UI Card below central piece -->
      <div class="w-[90%] glass-vitrine rounded-lg p-6 flex justify-between items-center inner-glow -mt-16 z-30 relative shadow-[0_10px_40px_rgba(0,0,0,0.9)]">
        <div>
          <h2 class="font-h2-collection text-h2-collection text-on-surface mb-1">The Imperial Collar</h2>
          <p class="font-caption-italic text-caption-italic text-on-surface-variant flex items-center gap-2">
            <span class="material-symbols-outlined text-[16px] text-primary">verified</span>
            Certified Masterwork
          </p>
        </div>
        <button @click="handleStockNow" class="font-ui-label-caps text-ui-label-caps text-on-primary bg-primary px-6 py-3 rounded hover:bg-primary-fixed transition-colors duration-300 flex items-center gap-2 btn-gold-shimmer">
          Stock Now
          <span class="material-symbols-outlined text-[14px]">arrow_forward</span>
        </button>
      </div>
    </div>
    <!-- Flanking Macro Panel (Right) -->
    <div class="hidden lg:block lg:col-span-3 space-y-gutter relative top-32 stagger-panel">
      <div class="glass-vitrine inner-glow p-glass-padding rounded-lg transition-transform duration-700 hover:-translate-y-2">
        <div class="aspect-[3/4] mb-4 relative overflow-hidden rounded">
          <img alt="Material view" class="object-cover w-full h-full mix-blend-luminosity opacity-80 hover:opacity-100 hover:mix-blend-normal transition-all duration-700" :src="rawGoldUrl"/>
        </div>
        <h3 class="font-ui-label-caps text-ui-label-caps text-primary mb-2">Traceability</h3>
        <p class="font-caption-italic text-caption-italic text-on-surface-variant">Ethically sourced raw materials forming the foundation of our heritage pieces.</p>
      </div>
    </div>
  </div>
</main>
</template>
