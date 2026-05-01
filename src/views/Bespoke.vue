<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import gsap from 'gsap';

const router = useRouter();
const currentStep = ref(0); // 0: Material, 1: Gemstone, 2: Details

const handleContinue = () => {
  if (currentStep.value < 2) {
    currentStep.value++;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    router.push('/cart');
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
<main class="max-w-[1440px] mx-auto px-margin-edge pt-12 pb-24 md:pb-0 z-10 relative">
  <!-- Header -->
  <header class="mb-16 text-center space-y-6 stagger-panel">
    <h1 class="font-h1-museum text-h1-museum text-primary">The Atelier</h1>
    <p class="font-caption-italic text-caption-italic text-on-surface-variant max-w-2xl mx-auto">
      Begin your journey of creation. Select the fundamental elements that will form your unique artifact.
    </p>
    <!-- Progress Indicator -->
    <div class="flex justify-center items-center space-x-4 mt-8">
      <div 
        class="flex flex-col items-center cursor-pointer transition-opacity" 
        :class="{ 'opacity-50': currentStep !== 0 }"
        @click="currentStep = 0"
      >
        <div class="w-3 h-3 rounded-full transition-all" :class="currentStep >= 0 ? 'bg-primary ring-2 ring-primary ring-offset-2 ring-offset-background' : 'bg-surface-variant'"></div>
        <span class="font-ui-label-caps text-[10px] mt-2 uppercase tracking-widest" :class="currentStep === 0 ? 'text-primary' : 'text-on-surface-variant'">Material</span>
      </div>
      <div class="w-16 h-px bg-outline-variant"></div>
      <div 
        class="flex flex-col items-center cursor-pointer transition-opacity" 
        :class="{ 'opacity-50': currentStep !== 1 }"
        @click="currentStep = 1"
      >
        <div class="w-3 h-3 rounded-full transition-all" :class="currentStep >= 1 ? 'bg-primary ring-2 ring-primary ring-offset-2 ring-offset-background' : 'bg-surface-variant'"></div>
        <span class="font-ui-label-caps text-[10px] mt-2 uppercase tracking-widest" :class="currentStep === 1 ? 'text-primary' : 'text-on-surface-variant'">Gemstone</span>
      </div>
      <div class="w-16 h-px bg-outline-variant"></div>
      <div 
        class="flex flex-col items-center cursor-pointer transition-opacity" 
        :class="{ 'opacity-50': currentStep !== 2 }"
        @click="currentStep = 2"
      >
        <div class="w-3 h-3 rounded-full transition-all" :class="currentStep >= 2 ? 'bg-primary ring-2 ring-primary ring-offset-2 ring-offset-background' : 'bg-surface-variant'"></div>
        <span class="font-ui-label-caps text-[10px] mt-2 uppercase tracking-widest" :class="currentStep === 2 ? 'text-primary' : 'text-on-surface-variant'">Details</span>
      </div>
    </div>
  </header>

  <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter stagger-panel">
    <!-- Left Column: Step 1 & 2 Inputs -->
    <div class="lg:col-span-7 space-y-gutter">
      <!-- Step 1: Base Metal Selection -->
      <section v-if="currentStep === 0" class="vitrine-level-1 inner-glow rounded-xl p-glass-padding bg-surface/50 relative overflow-hidden group">
        <div class="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
        <h2 class="font-h2-collection text-h2-collection text-on-surface mb-8">1. Foundation</h2>
        <div class="grid grid-cols-3 gap-6">
          <div class="flex flex-col items-center space-y-4 cursor-pointer group/item">
            <div class="w-32 h-32 rounded-full p-1 border border-outline-variant group-hover/item:border-primary transition-colors duration-500">
              <img alt="Yellow Gold" class="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKW6vQ7sbLSoIDxxoEdIG0yIjjP-ggdFU75IlaKws-tJvi1SiyrtLhps9Cxk1i3hLveVvllWRtMwRMjSDjwKfZ7W0mlYwWnXprc21hotMfzLgJPey587CvYqDSABOwMeON0NVOjs4HQjHAirY3lhqwc7k0vEpB5SPKTwsa2pnC0ErVcluk2feMVE1DF79YPxoYC8HPq8GOJZ36DqaSXlHp_6U09LBqZ21183MY2szLSTh4wOpUwO7MbAfRo-iW4rmbytPjuri-s1ez"/>
            </div>
            <span class="font-ui-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant">18k Yellow Gold</span>
          </div>
          <div class="flex flex-col items-center space-y-4 cursor-pointer group/item">
            <div class="w-32 h-32 rounded-full p-1 border border-primary relative">
              <img alt="Platinum" class="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB36cVLzRNFWyuRoAXTjCAkBW4F_jMBdkD2U_9jeSq3US2pTnoQ5GWiwiaHGhSVDduznHaN_dPsF_xOuGAEYD6fLwOksADGqJm_VzGGeJdhoUXuljFY23UCZD57WnWb3hguRQlrcVsDPZN9ILePrQHrfj08LQn9Ml9Hlg4zEVTM1QORwka2hifeeAQv1RJIKVeGQbx7pRJ7fX5gA2NZHS4RYlDgGtL4epxv6WLfRWrtD006uHzvxEku22B3McTdAGwkLXGbMCCF75Uf"/>
            </div>
            <span class="font-ui-label-caps text-[10px] uppercase tracking-widest text-primary">Platinum</span>
          </div>
          <div class="flex flex-col items-center space-y-4 cursor-pointer group/item">
            <div class="w-32 h-32 rounded-full p-1 border border-outline-variant group-hover/item:border-primary transition-colors duration-500">
              <img alt="Rose Gold" class="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgI9amOdhDj6VUjoro_tc5fkXVwAIghZm2o4xwDEb3ubQpm0pQ6E0ISW6C0qQ6uWQ5e0lrmsJ3maQiR8XZECs0iEiMHMj2PzZtb2V2ZJcRkWV7vBq9UIZ3O_rwEdKd4Dwu2IfKAY6Fwq2XK5ZtssS-tux2F_eqYzC5xt9ZrxSTRZqQhXjt25ulgxforFBhYL3uWKopJyfutawhcCcgU_Qd4H9sSlwjMjhx7b6Xxg3xmhi28eHmw_QWf8jmrlxhfMRoj_DEWI_ENl8T"/>
            </div>
            <span class="font-ui-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant">18k Rose Gold</span>
          </div>
        </div>
      </section>

      <!-- Step 2: Gemstone Gallery -->
      <section v-if="currentStep === 1" class="vitrine-level-1 inner-glow rounded-xl p-glass-padding bg-surface/50 relative overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
        <h2 class="font-h2-collection text-h2-collection text-on-surface mb-8">2. The Focal Point</h2>
        <div class="grid grid-cols-2 gap-4">
          <div class="relative h-64 rounded-lg overflow-hidden cursor-pointer group border border-outline-variant hover:border-primary/50">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6gF8Fz1WwE9YuGod2wVaBORpoPhmIQDuZ7OXGuUGpdggzOPsLDsfRwtQj5KSTBfCnEDhKUM_NfA1LR-yB45zUOKmssle0IDnm2spEg49sDyVQgPPJGjfHreuAxMSBd-IRg7JSu5VPBtBD_lU0Dw5TLB_0W55yA1WbaE4tNpFX0i2UJURvJEjf8Ixcao1LS0y_a-IoibY4dverO1tikK0tL0Qp8QLr0eS4VeJJGMU4W2p_C-xSq5jVQU8hJ1mmY3CDtk-9ImlF0E5j" class="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" />
            <div class="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
            <div class="absolute bottom-6 left-6">
              <span class="font-ui-label-caps text-[10px] text-primary uppercase tracking-widest">Ceylon Sapphire</span>
            </div>
          </div>
          <div class="relative h-64 rounded-lg overflow-hidden cursor-pointer group border border-outline-variant hover:border-primary/50">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLEf613czdxFn-fyAbraZfB6BxI4IwCvXPyAhW_BBiEfvyCKqPgb1kcPXwUUGN8QFPUY8n5MYo2m2KMhIBUDbpd0WHkcH4DxJ8VQcFlnrL16WuW51GDIk7ztTKoxaIJV7IwruzJkHg-EpnygYoBBf2w79l-pgblJz2egY2-DUSztHAkoMG9-J7m4le5ho1-UCRdZfCjaZBEIbYHRrmCTy8uZI2mKW8q-tqfgXsb7V4uiR8POo5KQUOskzV_7Uv_Ds21uW0lfUnDHgu" class="w-full h-full object-cover group-hover:scale-105 transition-all duration-700" />
            <div class="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
            <div class="absolute bottom-6 left-6">
              <span class="font-ui-label-caps text-[10px] text-primary uppercase tracking-widest">Colombian Emerald</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Step 3: Details -->
      <section v-if="currentStep === 2" class="vitrine-level-1 inner-glow rounded-xl p-glass-padding bg-surface/50 border-l-2 border-l-primary relative">
        <h2 class="font-h2-collection text-h2-collection text-on-surface mb-6">3. Artisan Directives</h2>
        <div class="space-y-6">
          <textarea class="w-full bg-surface-container/50 border border-outline-variant rounded-lg p-6 font-body-prose text-on-surface focus:border-primary outline-none" placeholder="Describe your vision..." rows="8"></textarea>
        </div>
      </section>
    </div>

    <!-- Right Column: Navigation -->
    <div class="lg:col-span-5">
      <div class="glass-vitrine p-8 rounded-xl sticky top-32">
        <h3 class="font-h2-collection text-primary mb-4">Summary</h3>
        <p class="font-body-prose text-sm text-on-surface-variant mb-8 leading-relaxed">
          Each choice you make is recorded in our heritage ledger. Our master jewelers will translate these selections into a physical artifact.
        </p>
        <button 
          @click="handleContinue" 
          class="w-full btn-gold-shimmer py-4 rounded font-ui-label-caps text-[12px] uppercase tracking-widest font-bold"
        >
          {{ currentStep === 2 ? 'Finalize Acquisition' : 'Continue to Next Phase' }}
        </button>
      </div>
    </div>
  </div>
</main>
</template>
