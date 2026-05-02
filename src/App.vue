<script setup lang="ts">
import { RouterView } from 'vue-router'
import { ref } from 'vue';

// Using a placeholder image or generated image for showroom background
const bgUrl = ref('https://lh3.googleusercontent.com/aida-public/AB6AXuCjORYu5CRQ5zjVnWK00zzFEmNOF6LhbJF_-O_s-kLH_8c-r4NzObMDknqgdcnDOIJe5yX2E-KayGIQVyvlDcnV5oru5WmrIgcOoDMF0oIk5XqNGuT8kEfSOf69ug6sqRy9N_OcF11Aokrg_ngOQ3b3Yx11w5wWJmp_CxDFpKyE6LaOiZF83QEnv0vRYDxVjk_1lcNXivF-81ySyo8q0l8M7KNqDdAPklMNk-rDVhQ7G-eFa5KprSQfEFSawigS_DIvhh6cvVLaDxCK');
</script>

<template>
  <div class="dark min-h-screen relative overflow-x-hidden antialiased selection:bg-primary-container selection:text-on-primary-container">
    <!-- Background Layer: Blurred Luxury Showroom -->
    <div class="fixed inset-0 z-0 bg-exhibition opacity-30" :style="{ backgroundImage: `url('${bgUrl}')` }"></div>
    <div class="fixed inset-0 z-0 bg-gradient-to-b from-background via-transparent to-background"></div>

    <!-- Global Navigation -->
    <header class="fixed top-0 w-full z-50 flex justify-between items-center px-16 h-20 bg-neutral-950/60 backdrop-blur-3xl shadow-2xl border-b border-amber-500/20">
      <div class="text-2xl font-display-hero italic text-primary tracking-tighter">
        NewJewel
      </div>
      <nav class="hidden md:flex space-x-8 font-ui-label-caps tracking-widest uppercase text-xs">
        <router-link to="/" class="text-on-surface-variant hover:text-amber-200 transition-colors duration-500 cursor-pointer" active-class="text-primary border-b border-primary pb-1">Masterwork</router-link>
        <router-link to="/products" class="text-on-surface-variant hover:text-amber-200 transition-colors duration-500 cursor-pointer" active-class="text-primary border-b border-primary pb-1">Products</router-link>
        <router-link to="/traceability" class="text-on-surface-variant hover:text-amber-200 transition-colors duration-500 cursor-pointer" active-class="text-primary border-b border-primary pb-1">Traceability</router-link>
        <router-link to="/archives" class="text-on-surface-variant hover:text-amber-200 transition-colors duration-500 cursor-pointer" active-class="text-primary border-b border-primary pb-1">Archives</router-link>
        <router-link to="/bespoke" class="text-on-surface-variant hover:text-amber-200 transition-colors duration-500 cursor-pointer" active-class="text-primary border-b border-primary pb-1">Bespoke</router-link>
      </nav>
      <div class="flex items-center space-x-6 text-primary">
        <router-link to="/search" aria-label="Search" class="bg-transparent border-none p-0 flex items-center justify-center hover:text-amber-200 transition-colors duration-500 cursor-pointer active:opacity-70">
          <span class="material-symbols-outlined text-2xl">search</span>
        </router-link>
        <router-link to="/cart" aria-label="shopping_bag" class="bg-transparent border-none p-0 flex items-center justify-center hover:text-amber-200 transition-colors duration-500 cursor-pointer active:opacity-70">
          <span class="material-symbols-outlined text-2xl">shopping_bag</span>
        </router-link>
        <router-link to="/profile" aria-label="person" class="bg-transparent border-none p-0 flex items-center justify-center hover:text-amber-200 transition-colors duration-500 cursor-pointer active:opacity-70">
          <span class="material-symbols-outlined text-2xl">person</span>
        </router-link>
      </div>
    </header>

    <!-- Page Content -->
    <main class="flex-1">
      <RouterView />
    </main>

    <!-- Premium Footer -->
    <footer class="relative z-10 bg-surface-container-low border-t border-primary/10 py-20 px-margin-edge mt-24">
      <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div class="col-span-2">
          <div class="text-3xl font-display-hero italic text-primary mb-6">NewJewel</div>
          <p class="font-body-prose text-on-surface-variant max-w-md">
            Preserving the legacy of artisanal excellence since 1924. Our digital museum is a testament to a century of master craftsmanship and ethical provenance.
          </p>
        </div>
        <div>
          <h4 class="font-ui-label-caps text-primary mb-6 uppercase tracking-widest">Heritage</h4>
          <ul class="space-y-4 font-body-prose text-sm text-on-surface-variant">
            <li><router-link to="/products" class="hover:text-primary transition-colors">Collection</router-link></li>
            <li><router-link to="/archives" class="hover:text-primary transition-colors">The Vault</router-link></li>
            <li><router-link to="/traceability" class="hover:text-primary transition-colors">Our Mines</router-link></li>
            <li><router-link to="/bespoke" class="hover:text-primary transition-colors">The Atelier</router-link></li>
          </ul>
        </div>
        <div>
          <h4 class="font-ui-label-caps text-primary mb-6 uppercase tracking-widest">Connect</h4>
          <ul class="space-y-4 font-body-prose text-sm text-on-surface-variant">
            <li class="hover:text-primary cursor-pointer transition-colors">Institutional Inquiries</li>
            <li class="hover:text-primary cursor-pointer transition-colors">Private Viewing</li>
            <li class="hover:text-primary cursor-pointer transition-colors">Global Boutiques</li>
          </ul>
        </div>
      </div>
      <div class="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="font-ui-label-caps text-[10px] text-on-surface-variant uppercase tracking-[0.2em]">
          © 2026 NewJewel Heritage Division. All Rights Reserved.
        </p>
        <div class="flex space-x-8">
          <span class="font-ui-label-caps text-[10px] text-primary uppercase tracking-widest cursor-pointer hover:opacity-70">Privacy Policy</span>
          <span class="font-ui-label-caps text-[10px] text-primary uppercase tracking-widest cursor-pointer hover:opacity-70">Terms of Service</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* Scoped styles if needed */
</style>
