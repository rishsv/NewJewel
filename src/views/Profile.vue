<script setup lang="ts">
import { onMounted } from 'vue';
import gsap from 'gsap';

onMounted(() => {
  gsap.from('.stagger-item', {
    scale: 0.9,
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
      <div class="stagger-item flex items-center gap-8 mb-16">
        <div class="w-32 h-32 rounded-full border-2 border-primary p-1 bg-surface-container">
          <div class="w-full h-full rounded-full bg-primary/20 flex items-center justify-center">
            <span class="material-symbols-outlined text-5xl text-primary">person</span>
          </div>
        </div>
        <div>
          <h1 class="font-display-hero text-h1-museum text-on-surface">VIP Member</h1>
          <p class="font-ui-label-caps text-primary uppercase tracking-[0.3em]">Acquisitions Tier 01</p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div class="stagger-item glass-vitrine inner-glow p-8 rounded-xl">
          <h2 class="font-h2-collection text-primary mb-6">Active Commissions</h2>
          <div class="p-4 border border-outline-variant rounded-lg bg-surface-container/30">
            <p class="font-body-prose text-on-surface mb-1">Bespoke Atelier Project #42</p>
            <p class="font-caption-italic text-on-surface-variant text-sm">Status: Material Sourcing</p>
          </div>
        </div>

        <div class="stagger-item glass-vitrine inner-glow p-8 rounded-xl">
          <h2 class="font-h2-collection text-primary mb-6">Vault History</h2>
          <p class="font-body-prose text-on-surface-variant italic">No previous acquisitions found in the digital archive.</p>
        </div>
      </div>
    </div>
  </main>
</template>
