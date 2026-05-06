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
const L_CHOKER  = "https://lh3.googleusercontent.com/aida-public/AB6AXuCFCHBuLkWO60JOWTf4YXaLALmKVxFlJuBopNyXYvql3X7fpWZWMs-gmoACQem2inI6NXw-lrZI1VZrxKrjeIjPupirOSeN8-HMpmcAgvx_eAVcgaM0IuH0lcQg_Q-Fx_i4X5WbHEs44HlREy7VP_oG3jdY7KAnvgrvE4LcKChM7Oigc6TJgkh2jhDb0e9MEs-uXUGPbaZmZ1WnHUx8KKWYkwloLy2re4GReqbwnBcpg9JF7IozCGnIXz6EOJmgGkTSfK75qj2f5Dan";
const L_RING    = "https://lh3.googleusercontent.com/aida-public/AB6AXuDLEf613czdxFn-fyAbraZfB6BxI4IwCvXPyAhW_BBiEfvyCKqPgb1kcPXwUUGN8QFPUY8n5MYo2m2KMhIBUDbpd0WHkcH4DxJ8VQcFlnrL16WuW51GDIk7ztTKoxaIJV7IwruzJkHg-EpnygYoBBf2w79l-pgblJz2egY2-DUSztHAkoMG9-J7m4le5ho1-UCRdZfCjaZBEIbYHRrmCTy8uZI2mKW8q-tqfgXsb7V4uiR8POo5KQUOskzV_7Uv_Ds21uW0lfUnDHgu";
const L_PENDANT = "https://lh3.googleusercontent.com/aida-public/AB6AXuD6gF8Fz1WwE9YuGod2wVaBORpoPhmIQDuZ7OXGuUGpdggzOPsLDsfRwtQj5KSTBfCnEDhKUM_NfA1LR-yB45zUOKmssle0IDnm2spEg49sDyVQgPPJGjfHreuAxMSBd-IRg7JSu5VPBtBD_lU0Dw5TLB_0W55yA1WbaE4tNpFX0i2UJURvJEjf8Ixcao1LS0y_a-IoibY4dverO1tikK0tL0Qp8QLr0eS4VeJJGMU4W2p_C-xSq5jVQU8hJ1mmY3CDtk-9ImlF0E5j";

const products = ref<Product[]>([
  { id: 1, name: "The Imperial Collar",  category: "Masterwork", price: "$42,000", image: L_NECKLACE, description: "Flagship masterwork necklace with exceptional diamond clarity.",           materials: ["18k White Gold", "Rare Diamonds"] },
  { id: 2, name: "Nizam's Choker",       category: "Archives",   price: "$18,500", image: L_CHOKER,   description: "Historical piece featuring emerald drops and heritage craftsmanship.", materials: ["22k Yellow Gold", "Emeralds"] },
  { id: 3, name: "Celestial Sapphire",   category: "Pendants",   price: "$32,400", image: L_PENDANT,  description: "A deep velvet-blue Ceylon sapphire suspended from a platinum chain.", materials: ["950 Platinum", "Ceylon Sapphire"] },
  { id: 4, name: "Verdant Emerald Ring", category: "Rings",      price: "$15,200", image: L_RING,     description: "A brilliant Colombian emerald set in polished 18k yellow gold.",      materials: ["18k Yellow Gold", "Colombian Emerald"] },
  { id: 5, name: "The Ruby Sovereign",   category: "Rings",      price: "$28,000", image: L_RING,     description: "Intense pigeon-blood ruby ring with unmatched fire.",                 materials: ["18k Rose Gold", "Burmese Ruby"],      style: { filter: 'hue-rotate(280deg) brightness(1.1)' } },
  { id: 6, name: "Amethyst Horizon",     category: "Pendants",   price: "$14,500", image: L_PENDANT,  description: "Ethereal purple tones capture the essence of a twilight sky.",       materials: ["White Gold", "Amethyst"],             style: { filter: 'hue-rotate(70deg) brightness(1.2)' } },
  { id: 7, name: "Azure Masterwork",     category: "Necklaces",  price: "$48,000", image: L_NECKLACE, description: "A unique blue-diamond variation of our iconic imperial collar.",     materials: ["Platinum", "Blue Diamonds"],          style: { filter: 'hue-rotate(180deg) brightness(1.1)' } },
  { id: 8, name: "Sunset Gold Collar",   category: "Necklaces",  price: "$12,800", image: L_NECKLACE, description: "Warm golden reflections for a modern heritage statement.",           materials: ["22k Yellow Gold", "Diamonds"],        style: { filter: 'hue-rotate(40deg) brightness(1.3)' } },
  { id: 9, name: "Teal Heritage Ring",   category: "Rings",      price: "$9,200",  image: L_RING,     description: "A rare teal-colored gemstone set in a vintage-inspired band.",       materials: ["Platinum", "Teal Spinel"],            style: { filter: 'hue-rotate(150deg) brightness(1.1)' } },
  { id: 10, name: "Pink Dream Choker",   category: "Archives",   price: "$21,000", image: L_CHOKER,   description: "Romantic pink gemstone variation of the Nizam heritage piece.",      materials: ["Rose Gold", "Pink Tourmaline"],       style: { filter: 'hue-rotate(300deg) brightness(1.2)' } },
  { id: 11, name: "Golden Aura Pendant", category: "Pendants",   price: "$7,400",  image: L_PENDANT,  description: "Brilliant champagne diamond pendant reflecting pure sunlight.",      materials: ["22k Yellow Gold", "Champagne Diamond"], style: { filter: 'hue-rotate(30deg) brightness(1.4)' } },
  { id: 12, name: "Oceanic Aqua Ring",   category: "Rings",      price: "$11,500", image: L_RING,     description: "Clear aquamarine ring evoking the depth of the deep blue sea.",      materials: ["White Gold", "Aquamarine"],           style: { filter: 'hue-rotate(180deg) brightness(1.2)' } }
]);

const selectedProduct = ref<Product | null>(null);
const isDetailOpen    = ref(false);
const rotationY       = ref(0);
const rotationX       = ref(0);
const zoomLensRef     = ref<HTMLDivElement | null>(null);
const containerRef    = ref<HTMLDivElement | null>(null);
const mainImgRef      = ref<HTMLImageElement | null>(null);
const isMagnifying    = ref(false);

// Auto-rotate state
let autoRotateId: number | null = null;
let autoAngle = 0;
let isUserInteracting = false;
let interactTimeout: ReturnType<typeof setTimeout> | null = null;

const openDetail = (product: Product) => {
  selectedProduct.value = product;
  isDetailOpen.value    = true;
  rotationY.value       = 0;
  rotationX.value       = 0;
  isMagnifying.value    = false;
  autoAngle             = 0;
  isUserInteracting     = false;
  setTimeout(() => {
    gsap.from('.detail-content', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' });
    gsap.from('.stage-ring',     { scale: 0.88, opacity: 0, duration: 1.2, ease: 'power3.out' });
    startAutoRotate();
  }, 60);
};

const closeDetail = () => {
  stopAutoRotate();
  isDetailOpen.value    = false;
  selectedProduct.value = null;
};

// Smooth auto-rotate when user is not interacting
function startAutoRotate() {
  stopAutoRotate();
  let last = performance.now();
  function step(now: number) {
    if (!isDetailOpen.value) return;
    const dt = now - last; last = now;
    if (!isUserInteracting && !isMagnifying.value) {
      autoAngle = (autoAngle + dt * 0.06) % 360; // ~0.06 deg/ms → ~60 deg/s slow
      rotationY.value = autoAngle;
    }
    autoRotateId = requestAnimationFrame(step);
  }
  autoRotateId = requestAnimationFrame(step);
}

function stopAutoRotate() {
  if (autoRotateId !== null) { cancelAnimationFrame(autoRotateId); autoRotateId = null; }
}

// On mouse move: pause auto-rotate, take direct control
const handleOrbit = (e: MouseEvent) => {
  if (!isDetailOpen.value || isMagnifying.value) return;
  isUserInteracting = true;
  if (interactTimeout) clearTimeout(interactTimeout);

  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const midX = rect.width  / 2;
  const midY = rect.height / 2;

  rotationY.value = ((x - midX) / midX) * 55;   // ±55 deg horizontal
  rotationX.value = ((y - midY) / midY) * -20;   // ±20 deg vertical tilt

  // Resume auto-rotate after 2 s of inactivity
  interactTimeout = setTimeout(() => {
    isUserInteracting = false;
    autoAngle = rotationY.value;
  }, 2000);
};

const handleMouseLeave = () => {
  if (isMagnifying.value) return;
  isUserInteracting = false;
};

// Magnifier lens
const handleMagnifier = (e: MouseEvent) => {
  if (!isMagnifying.value) return;
  const container = containerRef.value;
  const lens      = zoomLensRef.value;
  const img       = mainImgRef.value;
  if (container && lens && img) {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    lens.style.left = `${x - lens.offsetWidth  / 2}px`;
    lens.style.top  = `${y - lens.offsetHeight / 2}px`;
    lens.style.backgroundImage    = `url('${img.src}')`;
    lens.style.backgroundSize     = `${rect.width * 3}px ${rect.height * 3}px`;
    lens.style.backgroundPosition = `${(x / rect.width) * 100}% ${(y / rect.height) * 100}%`;
    if (selectedProduct.value?.style?.filter) lens.style.filter = selectedProduct.value.style.filter;
  }
};

const toggleMagnify = () => {
  isMagnifying.value = !isMagnifying.value;
  if (isMagnifying.value) { isUserInteracting = true; }
  else                    { isUserInteracting = false; autoAngle = rotationY.value; }
};
</script>

<template>
<main class="relative z-10 pt-32 pb-32 min-h-screen px-margin-edge bg-[#0a0a0a]">

  <!-- ── Header ── -->
  <div class="max-w-7xl mx-auto mb-20">
    <h1 class="font-display-hero text-6xl md:text-8xl text-white mb-6">Masterwork Archive</h1>
    <p class="font-body-prose text-gray-400 text-xl max-w-2xl">
      A curated exhibition of guaranteed heritage artifacts. Click any piece to experience the full 360° view.
    </p>
  </div>

  <!-- ── Product Grid ── -->
  <div class="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
    <div
      v-for="product in products"
      :key="product.id"
      @click="openDetail(product)"
      class="flex flex-col group cursor-pointer"
    >
      <div class="w-full h-[480px] relative rounded-2xl bg-[#1a1a1a] border border-white/10 flex flex-col items-center justify-between p-8 transition-all duration-500 hover:border-primary/60 hover:bg-[#222] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(242,202,80,0.3)_0%,_transparent_70%)] opacity-100 rounded-2xl"></div>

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

        <div class="absolute inset-0 flex flex-col items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/70 backdrop-blur-md rounded-2xl">
          <span class="material-symbols-outlined text-5xl text-primary">360</span>
          <span class="px-10 py-4 bg-primary text-black font-bold uppercase tracking-[0.2em] text-xs rounded-lg shadow-2xl">Examine Artifact</span>
        </div>
      </div>
    </div>
  </div>

  <!-- ── Detail Overlay ── -->
  <Transition name="fade">
    <div v-if="isDetailOpen && selectedProduct" class="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6 overflow-y-auto">

      <!-- Backdrop -->
      <div class="absolute inset-0 bg-black/98 backdrop-blur-3xl" @click="closeDetail"></div>

      <!-- Close -->
      <button @click="closeDetail" class="absolute top-12 right-12 z-[110] text-primary hover:scale-110 transition-transform">
        <span class="material-symbols-outlined text-6xl">close</span>
      </button>

      <div class="relative z-[110] w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">

        <!-- ── 360° Stage ── -->
        <div class="lg:col-span-7 flex flex-col items-center stage-ring">

          <!-- Outer decorative rings -->
          <div class="relative flex items-center justify-center">
            <div class="absolute w-[105%] h-[105%] rounded-full border border-primary/10 animate-spin-slow pointer-events-none"></div>
            <div class="absolute w-[112%] h-[112%] rounded-full border border-white/5 animate-spin-reverse pointer-events-none"></div>

            <!-- Main stage -->
            <div
              ref="containerRef"
              class="relative w-[min(55vw,460px)] h-[min(55vw,460px)] rounded-full flex items-center justify-center bg-[#0d0d0f] border border-white/8 overflow-hidden shadow-[0_0_100px_rgba(242,202,80,0.08)] cursor-crosshair"
              @mousemove="isMagnifying ? handleMagnifier($event) : handleOrbit($event)"
              @mouseleave="handleMouseLeave"
              @click="toggleMagnify"
            >
              <!-- Radial glow -->
              <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(242,202,80,0.35)_0%,_transparent_72%)]"></div>

              <!-- Spotlight sweep -->
              <div class="absolute inset-0 bg-[conic-gradient(from_0deg,_transparent_60%,_rgba(255,248,200,0.06)_75%,_transparent_90%)] animate-spin-slow pointer-events-none"></div>

              <!-- Product image — 3D perspective transform -->
              <div
                class="relative z-10 w-4/5 h-4/5 transition-transform duration-100"
                :style="{
                  transform: `perspective(900px) rotateY(${rotationY}deg) rotateX(${rotationX}deg)`,
                  filter: isMagnifying ? 'blur(5px)' : 'none',
                  opacity: isMagnifying ? 0.15 : 1,
                }"
              >
                <img
                  ref="mainImgRef"
                  :src="selectedProduct.image"
                  :alt="selectedProduct.name"
                  :style="selectedProduct.style"
                  class="w-full h-full object-contain brightness-150 contrast-125 drop-shadow-[0_40px_80px_rgba(242,202,80,0.6)]"
                />
              </div>

              <!-- Magnifier lens -->
              <div
                v-show="isMagnifying"
                ref="zoomLensRef"
                class="absolute w-72 h-72 border-2 border-primary rounded-full pointer-events-none z-50 shadow-2xl"
                style="background-repeat: no-repeat; backdrop-filter: blur(0px);"
              ></div>

              <!-- Reflection under image -->
              <div
                class="absolute bottom-6 left-1/2 -translate-x-1/2 w-3/5 h-8 rounded-full pointer-events-none"
                style="background: radial-gradient(ellipse, rgba(242,202,80,0.2) 0%, transparent 70%); filter: blur(8px);"
              ></div>
            </div>
          </div>

          <!-- Mode pill -->
          <div class="mt-8 flex items-center gap-6">
            <button
              @click="isMagnifying = false; isUserInteracting = false; autoAngle = rotationY;"
              class="flex items-center gap-2 px-5 py-2 rounded-full text-xs uppercase tracking-widest transition-all"
              :class="!isMagnifying ? 'bg-primary text-black font-bold' : 'bg-white/5 text-gray-400 border border-white/10'"
            >
              <span class="material-symbols-outlined text-base">360</span>
              360° Orbit
            </button>
            <button
              @click="isMagnifying = true; isUserInteracting = true;"
              class="flex items-center gap-2 px-5 py-2 rounded-full text-xs uppercase tracking-widest transition-all"
              :class="isMagnifying ? 'bg-primary text-black font-bold' : 'bg-white/5 text-gray-400 border border-white/10'"
            >
              <span class="material-symbols-outlined text-base">search</span>
              Macro Inspect
            </button>
          </div>

          <p class="mt-3 text-[10px] text-gray-600 uppercase tracking-widest">
            {{ isMagnifying ? 'Move cursor to inspect details' : 'Move cursor to orbit · Click for macro view' }}
          </p>
        </div>

        <!-- ── Info panel ── -->
        <div class="lg:col-span-5 text-white space-y-6 detail-content">
          <div class="space-y-3">
            <span class="text-primary font-bold uppercase tracking-[0.4em] text-xs">{{ selectedProduct.category }}</span>
            <h2 class="font-display-hero text-4xl lg:text-5xl leading-tight">{{ selectedProduct.name }}</h2>
            <p class="text-3xl text-primary font-bold">{{ selectedProduct.price }}</p>
          </div>

          <p class="text-base text-gray-400 leading-relaxed font-body-prose border-l-4 border-primary/20 pl-6">
            {{ selectedProduct.description }}
          </p>

          <div class="space-y-3">
            <h4 class="text-xs uppercase tracking-widest text-gray-500 font-bold">Materials Used</h4>
            <div class="flex flex-wrap gap-3">
              <span
                v-for="m in selectedProduct.materials"
                :key="m"
                class="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300"
              >{{ m }}</span>
            </div>
          </div>

          <button class="w-full bg-primary text-black py-5 rounded-xl font-bold uppercase tracking-[0.3em] text-sm hover:bg-white transition-all shadow-[0_0_50px_rgba(242,202,80,0.3)]">
            Acquire This Artifact
          </button>
        </div>

      </div>
    </div>
  </Transition>
</main>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1); }
.fade-enter-from, .fade-leave-to { opacity: 0; }

@keyframes spin-slow    { from { transform: rotate(0deg); }   to { transform: rotate(360deg); } }
@keyframes spin-reverse { from { transform: rotate(0deg); }   to { transform: rotate(-360deg); } }
.animate-spin-slow    { animation: spin-slow    18s linear infinite; }
.animate-spin-reverse { animation: spin-reverse 26s linear infinite; }
</style>
