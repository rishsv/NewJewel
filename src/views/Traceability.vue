<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import gsap from 'gsap';

const router = useRouter();

const handleViewCertificate = () => {
  router.push('/profile');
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
  <main class="relative z-10 pt-[100px] pb-[120px] min-h-screen px-margin-edge">
    <div class="max-w-7xl mx-auto">
      <!-- Section Header -->
      <div class="mb-12 stagger-panel">
        <h2 class="font-ui-label-caps text-ui-label-caps text-primary tracking-[0.3em] mb-2 uppercase">Provenance</h2>
        <h1 class="font-display-hero text-display-hero text-on-surface">The Traceable Journey</h1>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        <!-- Left Side: Interactive Map -->
        <div class="lg:col-span-8 glass-vitrine rounded-xl p-8 min-h-[600px] relative overflow-hidden stagger-panel bg-surface-container/40 flex items-center justify-center border border-primary/10">
          <!-- High Contrast World Map Background -->
          <div class="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          <div class="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,_#f2ca50_0%,_transparent_80%)]"></div>
          
          <!-- Styled World Outline (SVG fallback) -->
          <svg class="absolute w-4/5 h-auto opacity-10 pointer-events-none" viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg">
            <path fill="currentColor" class="text-primary" d="M150,150 Q200,50 300,100 T500,150 T700,200 T850,150 T950,250" />
            <circle cx="250" cy="200" r="2" fill="currentColor" />
            <circle cx="450" cy="300" r="2" fill="currentColor" />
            <circle cx="700" cy="150" r="2" fill="currentColor" />
          </svg>

          <!-- Map Hotspots -->
          <div class="relative w-full h-full">
            <!-- Hotspot 1 -->
            <div class="absolute top-[35%] left-[20%] group cursor-pointer">
              <div class="w-6 h-6 bg-primary rounded-full animate-ping opacity-75"></div>
              <div class="absolute inset-0 w-6 h-6 bg-primary rounded-full shadow-[0_0_20px_rgba(242,202,80,0.8)] border border-white/20"></div>
              <div class="absolute top-12 -left-4 glass-overlay p-4 rounded-lg w-56 border border-primary/20 backdrop-blur-2xl shadow-2xl transition-all duration-500 opacity-100 group-hover:scale-105">
                <h4 class="text-primary font-display-hero text-sm tracking-widest mb-1">Kolar Gold Fields</h4>
                <p class="text-[10px] text-on-surface leading-tight font-body-prose italic opacity-80">Ethically sourced 24K heritage gold deposits. Direct from source since 1924.</p>
              </div>
            </div>

            <!-- Hotspot 2 -->
            <div class="absolute top-[55%] left-[45%] group cursor-pointer">
              <div class="w-6 h-6 bg-primary rounded-full animate-ping opacity-75"></div>
              <div class="absolute inset-0 w-6 h-6 bg-primary rounded-full shadow-[0_0_20px_rgba(242,202,80,0.8)] border border-white/20"></div>
              <div class="absolute top-12 -left-4 glass-overlay p-4 rounded-lg w-56 border border-primary/20 backdrop-blur-2xl shadow-2xl transition-all duration-500 opacity-100 group-hover:scale-105">
                <h4 class="text-primary font-display-hero text-sm tracking-widest mb-1">Ratnapura Mines</h4>
                <p class="text-[10px] text-on-surface leading-tight font-body-prose italic opacity-80">Home of the rare Ceylon Blue Sapphires. Hand-selected for clarity.</p>
              </div>
            </div>

            <!-- Hotspot 3 -->
            <div class="absolute top-[25%] left-[75%] group cursor-pointer">
              <div class="w-6 h-6 bg-primary rounded-full animate-ping opacity-75"></div>
              <div class="absolute inset-0 w-6 h-6 bg-primary rounded-full shadow-[0_0_20px_rgba(242,202,80,0.8)] border border-white/20"></div>
              <div class="absolute top-10 -left-4 glass-overlay p-4 rounded-lg w-56 border border-primary/20 backdrop-blur-2xl shadow-2xl transition-all duration-500 opacity-100 group-hover:scale-105">
                <h4 class="text-primary font-display-hero text-sm tracking-widest mb-1">Muzo District</h4>
                <p class="text-[10px] text-on-surface leading-tight font-body-prose italic opacity-80">Pristine Colombian emerald sourcing. Blockchain verified extraction.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Side: Data Feed -->
        <div class="lg:col-span-4 space-y-gutter stagger-panel">
          <div class="glass-vitrine p-glass-padding rounded-lg inner-glow bg-surface-container-low/40">
            <h3 class="font-ui-label-caps text-primary mb-6 uppercase tracking-widest">Origin Lifecycle</h3>
            <div class="space-y-6">
              <div class="flex flex-col border-l-2 border-primary/30 pl-4 relative">
                <div class="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary shadow-sm"></div>
                <span class="text-[10px] uppercase tracking-widest text-primary mb-1">Mining Phase</span>
                <span class="text-sm font-display-hero text-on-surface">Extraction Complete</span>
              </div>
              <div class="flex flex-col border-l-2 border-primary/30 pl-4 relative">
                <div class="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-surface-variant border border-primary/30"></div>
                <span class="text-[10px] uppercase tracking-widest text-on-surface-variant mb-1">Refinery</span>
                <span class="text-sm font-display-hero text-on-surface opacity-60">Gopal Heritage Lab</span>
              </div>
              <div class="flex flex-col border-l-2 border-white/10 pl-4 relative">
                <div class="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-surface-variant border border-white/10"></div>
                <span class="text-[10px] uppercase tracking-widest text-on-surface-variant mb-1">Purity Certification</span>
                <span class="text-sm font-display-hero text-on-surface opacity-60">Pending BIS Hallmarking</span>
              </div>
            </div>
          </div>

          <!-- Digital Certificate Preview -->
          <div class="glass-vitrine p-glass-padding rounded-lg inner-glow border-l-4 border-primary bg-primary/5">
            <span class="material-symbols-outlined text-primary mb-4 text-3xl">workspace_premium</span>
            <h3 class="font-h2-collection text-xl mb-3">Blockchain Twin</h3>
            <p class="text-xs text-on-surface-variant mb-6 leading-relaxed">Every NewJewel artifact is assigned a unique digital certificate, verifying its journey from raw ore to masterwork.</p>
            <button @click="handleViewCertificate" class="w-full btn-gold-shimmer py-3 rounded font-ui-label-caps text-[10px] uppercase tracking-widest font-bold">Access Vault Certificate</button>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>
