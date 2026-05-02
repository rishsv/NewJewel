<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import gsap from 'gsap';

const router = useRouter();

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  image: string;
  description: string;
  materials: string[];
  style?: any;
}

// THE ONLY 4 GUARANTEED WORKING URLS FROM THE PROJECT
const L_NECKLACE = "https://lh3.googleusercontent.com/aida-public/AB6AXuCDBtIGRilnhohY_HAqlsVSgFal5pzJc1zgyFYoUrVyII_HJIdSoIqLJFrppy7qHZduyrjb08vTA959bTjRplfGgdxLNq99e30b_JgwwRyta4rTJ9Yp-9HXlAhVPXQ_uLS64582sHnx1s7xMybFfWFV4Ub-DOkswaE9TN359Br2DIs2n7zNuAHfm_ocrVTt0KI6hf7kRR00ZKXPwsDNgNeVniHC71nnRDaNB53u5EzIoX5VimfiRWqxzRytoHKS7Bb2SSFgsNYjH8Oy";
const L_CHOKER = "https://lh3.googleusercontent.com/aida-public/AB6AXuCFCHBuLkWO60JOWTf4YXaLALmKVxFlJuBopNyXYvql3X7fpWZWMs-gmoACQem2inI6NXw-lrZI1VZrxKrjeIjPupirOSeN8-HMpmcAgvx_eAVcgaM0IuH0lcQg_Q-Fx_i4X5WbHEs44HlREy7VP_oG3jdY7KAnvgrvE4LcKChM7Oigc6TJgkh2jhDb0e9MEs-uXUGPbaZmZ1WnHUx8KKWYkwloLy2re4GReqbwnBcpg9JF7IozCGnIXz6EOJmgGkTSfK75qj2f5Dan";
const L_RING = "https://lh3.googleusercontent.com/aida-public/AB6AXuDLEf613czdxFn-fyAbraZfB6BxI4IwCvXPyAhW_BBiEfvyCKqPgb1kcPXwUUGN8QFPUY8n5MYo2m2KMhIBUDbpd0WHkcH4DxJ8VQcFlnrL16WuW51GDIk7ztTKoxaIJV7IwruzJkHg-EpnygYoBBf2w79l-pgblJz2egY2-DUSztHAkoMG9-J7m4le5ho1-UCRdZfCjaZBEIbYHRrmCTy8uZI2mKW8q-tqfgXsb7V4uiR8POo5KQUOskzV_7Uv_Ds21uW0lfUnDHgu";
const L_PENDANT = "https://lh3.googleusercontent.com/aida-public/AB6AXuD6gF8Fz1WwE9YuGod2wVaBORpoPhmIQDuZ7OXGuUGpdggzOPsLDsfRwtQj5KSTBfCnEDhKUM_NfA1LR-yB45zUOKmssle0IDnm2spEg49sDyVQgPPJGjfHreuAxMSBd-IRg7JSu5VPBtBD_lU0Dw5TLB_0W55yA1WbaE4tNpFX0i2UJURvJEjf8Ixcao1LS0y_a-IoibY4dverO1tikK0tL0Qp8QLr0eS4VeJJGMU4W2p_C-xSq5jVQU8hJ1mmY3CDtk-9ImlF0E5j";

const products = ref<Product[]>([
  { id: 1, name: "The Imperial Collar", category: "Masterwork", price: "$42,000", image: L_NECKLACE, description: "Flagship masterwork necklace with exceptional diamond clarity.", materials: ["18k White Gold", "Rare Diamonds"] },
  { id: 2, name: "Nizam's Choker", category: "Archives", price: "$18,500", image: L_CHOKER, description: "Historical piece featuring emerald drops and heritage craftsmanship.", materials: ["22k Yellow Gold", "Emeralds"] },
  { id: 3, name: "Celestial Sapphire", category: "Pendants", price: "$32,400", image: L_PENDANT, description: "A deep velvet-blue Ceylon sapphire suspended from a platinum chain.", materials: ["950 Platinum", "Ceylon Sapphire"] },
  { id: 4, name: "Verdant Emerald Ring", category: "Rings", price: "$15,200", image: L_RING, description: "A brilliant Colombian emerald set in polished 18k yellow gold.", materials: ["18k Yellow Gold", "Colombian Emerald"] },
  { id: 5, name: "The Ruby Sovereign", category: "Rings", price: "$28,000", image: L_RING, style: { filter: 'hue-rotate(280deg) brightness(1.1)' }, description: "Intense pigeon-blood ruby ring with unmatched fire.", materials: ["18k Rose Gold", "Burmese Ruby"] },
  { id: 6, name: "Amethyst Horizon", category: "Pendants", price: "$14,500", image: L_PENDANT, style: { filter: 'hue-rotate(70deg) brightness(1.2)' }, description: "Ethereal purple tones capture the essence of a twilight sky.", materials: ["White Gold", "Amethyst"] },
  { id: 7, name: "Azure Masterwork", category: "Necklaces", price: "$48,000", image: L_NECKLACE, style: { filter: 'hue-rotate(180deg) brightness(1.1)' }, description: "A unique blue-diamond variation of our iconic imperial collar.", materials: ["Platinum", "Blue Diamonds"] },
  { id: 8, name: "Sunset Gold Collar", category: "Necklaces", price: "$12,800", image: L_NECKLACE, style: { filter: 'hue-rotate(40deg) brightness(1.3)' }, description: "Warm golden reflections for a modern heritage statement.", materials: ["22k Yellow Gold", "Diamonds"] },
  { id: 9, name: "Teal Heritage Ring", category: "Rings", price: "$9,200", image: L_RING, style: { filter: 'hue-rotate(150deg) brightness(1.1)' }, description: "A rare teal-colored gemstone set in a vintage-inspired band.", materials: ["Platinum", "Teal Spinel"] },
  { id: 10, name: "Pink Dream Choker", category: "Archives", price: "$21,000", image: L_CHOKER, style: { filter: 'hue-rotate(300deg) brightness(1.2)' }, description: "Romantic pink gemstone variation of the Nizam heritage piece.", materials: ["Rose Gold", "Pink Tourmaline"] },
  { id: 11, name: "Golden Aura Pendant", category: "Pendants", price: "$7,400", image: L_PENDANT, style: { filter: 'hue-rotate(30deg) brightness(1.4)' }, description: "Brilliant champagne diamond pendant reflecting pure sunlight.", materials: ["22k Yellow Gold", "Champagne Diamond"] },
  { id: 12, name: "Oceanic Aqua Ring", category: "Rings", price: "$11,500", image: L_RING, style: { filter: 'hue-rotate(180deg) brightness(1.2)' }, description: "Clear aquamarine ring evoking the depth of the deep blue sea.", materials: ["White Gold", "Aquamarine"] }
]);

const selectedProduct = ref<Product | null>(null);
const isDetailOpen = ref(false);
const rotationY = ref(0);
const zoomLensRef = ref<HTMLDivElement | null>(null);
const containerRef = ref<HTMLDivElement | null>(null);
const mainImgRef = ref<HTMLImageElement | null>(null);
const isMagnifying = ref(false);

const openDetail = (product: Product) => {
  selectedProduct.value = product;
  isDetailOpen.value = true;
  rotationY.value = 0;
  isMagnifying.value = false;
  setTimeout(() => {
    gsap.from('.detail-content', { y: 30, opacity: 0, duration: 0.8 });
  }, 50);
};

const closeDetail = () => {
  isDetailOpen.value = false;
  selectedProduct.value = null;
};

const handleOrbit = (e: MouseEvent) => {
  if (!isDetailOpen.value || isMagnifying.value) return;
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
  const x = e.clientX - rect.left;
  const midX = rect.width / 2;
  rotationY.value = ((x - midX) / midX) * 180;
};

const handleMagnifier = (e: MouseEvent) => {
  if (!isMagnifying.value) return;
  const container = containerRef.value;
  const lens = zoomLensRef.value;
  const img = mainImgRef.value;
  if (container && lens && img) {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    lens.style.left = `${x - lens.offsetWidth / 2}px`;
    lens.style.top = `${y - lens.offsetHeight / 2}px`;
    lens.style.backgroundImage = `url('${img.src}')`;
    lens.style.backgroundSize = `${rect.width * 3}px ${rect.height * 3}px`;
    lens.style.backgroundPosition = `${(x / rect.width) * 100}% ${(y / rect.height) * 100}%`;
    if (selectedProduct.value?.style?.filter) lens.style.filter = selectedProduct.value.style.filter;
  }
};
</script>

<template>
<main class="relative z-10 pt-32 pb-32 min-h-screen px-margin-edge bg-[#0a0a0a]">
  <!-- Header -->
  <div class="max-w-7xl mx-auto mb-20">
    <h1 class="font-display-hero text-6xl md:text-8xl text-white mb-6">Masterwork Archive</h1>
    <p class="font-body-prose text-gray-400 text-xl max-w-2xl">A curated exhibition of guaranteed heritage artifacts.</p>
  </div>

  <!-- Grid -->
  <div class="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
    <div 
      v-for="product in products" 
      :key="product.id"
      @click="openDetail(product)"
      class="flex flex-col group cursor-pointer"
    >
      <!-- FIXED SIZE CARD - GUARANTEED VISIBILITY -->
      <div class="w-full h-[480px] relative rounded-2xl bg-[#1a1a1a] border border-white/10 flex flex-col items-center justify-between p-8 transition-all duration-500 hover:border-primary/60 hover:bg-[#222] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(242,202,80,0.3)_0%,_transparent_70%)] opacity-100"></div>
        
        <div class="w-full h-[320px] flex items-center justify-center relative z-10">
          <img 
            :src="product.image" 
            :alt="product.name" 
            :style="product.style"
            class="max-w-full max-h-full object-contain brightness-150 contrast-125 drop-shadow-[0_20px_40px_rgba(242,202,80,0.4)] transition-transform duration-700 group-hover:scale-110" 
          />
        </div>
        
        <div class="mt-4 w-full text-center z-10 py-4 border-t border-white/5">
          <h3 class="font-display-hero text-2xl text-white mb-1">{{ product.name }}</h3>
          <p class="font-body-prose text-primary font-bold text-xl">{{ product.price }}</p>
          <span class="text-[10px] uppercase tracking-widest text-gray-500">{{ product.category }}</span>
        </div>

        <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/70 backdrop-blur-md rounded-2xl">
          <span class="px-10 py-4 bg-primary text-black font-bold uppercase tracking-[0.2em] text-xs rounded-lg shadow-2xl">Examine Artifact</span>
        </div>
      </div>
    </div>
  </div>

  <!-- Detail Overlay -->
  <Transition name="fade">
    <div v-if="isDetailOpen && selectedProduct" class="fixed inset-0 z-[100] flex items-center justify-center px-6 py-12">
      <div class="absolute inset-0 bg-black/98 backdrop-blur-3xl" @click="closeDetail"></div>
      
      <button @click="closeDetail" class="absolute top-12 right-12 z-[110] text-primary hover:scale-110 transition-transform">
        <span class="material-symbols-outlined text-6xl">close</span>
      </button>
      
      <div class="relative z-[110] w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <!-- Stage -->
        <div class="lg:col-span-7 flex flex-col items-center">
          <div 
            ref="containerRef"
            class="relative w-full aspect-square rounded-full flex items-center justify-center bg-[#111] border border-white/10 overflow-hidden cursor-crosshair shadow-[0_0_100px_rgba(242,202,80,0.1)]"
            @mousemove="isMagnifying ? handleMagnifier($event) : handleOrbit($event)"
            @click="isMagnifying = !isMagnifying"
          >
            <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(242,202,80,0.4)_0%,_transparent_80%)]"></div>
            <div 
              class="relative z-10 w-4/5 h-4/5 transition-transform duration-300"
              :style="{ transform: `rotateY(${rotationY}deg)`, filter: isMagnifying ? `blur(4px)` : 'none' }"
            >
              <img 
                ref="mainImgRef"
                :src="selectedProduct.image" 
                :style="selectedProduct.style"
                class="w-full h-full object-contain brightness-150 contrast-125 drop-shadow-[0_40px_80px_rgba(242,202,80,0.5)]"
                :class="{ 'opacity-10': isMagnifying }"
              />
            </div>
            <div v-show="isMagnifying" ref="zoomLensRef" class="absolute w-72 h-72 border-2 border-primary rounded-full pointer-events-none z-50 bg-black/40 shadow-2xl" style="background-repeat: no-repeat; backdrop-filter: blur(10px);"></div>
          </div>
        </div>

        <!-- Info -->
        <div class="lg:col-span-5 text-white space-y-12 detail-content">
          <div class="space-y-4">
            <span class="text-primary font-bold uppercase tracking-[0.4em] text-xs">{{ selectedProduct.category }}</span>
            <h2 class="font-display-hero text-7xl leading-tight">{{ selectedProduct.name }}</h2>
            <p class="text-5xl text-primary font-bold">{{ selectedProduct.price }}</p>
          </div>
          <p class="text-2xl text-gray-400 leading-relaxed font-body-prose border-l-4 border-primary/20 pl-8">{{ selectedProduct.description }}</p>
          <div class="space-y-4">
            <h4 class="text-xs uppercase tracking-widest text-gray-500 font-bold">Materials Used</h4>
            <div class="flex flex-wrap gap-3">
              <span v-for="m in selectedProduct.materials" :key="m" class="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300">{{ m }}</span>
            </div>
          </div>
          <button class="w-full bg-primary text-black py-8 rounded-xl font-bold uppercase tracking-[0.3em] text-sm hover:bg-white transition-all shadow-[0_0_50px_rgba(242,202,80,0.3)]">Acquire This Artifact</button>
        </div>
      </div>
    </div>
  </Transition>
</main>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1); }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
