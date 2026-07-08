<script>
import PageLayout from '@/layouts/PageLayout.vue';
import { m } from '@/paraglide/messages';
import { config } from '@/config/config';

export default {
  components: {
    PageLayout,
  },
  data() {
    return {
      m,
      config,
    }
  },
}
</script>

<template>
  <PageLayout>
    <div class="flex flex-col items-center pt-28 pb-20 px-5 justify-start max-w-6xl mx-auto">
      <!-- Title Section -->
      <div class="text-center mb-12">
        <h1 class="font-bold text-3xl sm:text-4xl md:text-5xl text-foreground font-Goldman mb-4">{{ m.history_title() }}</h1>
        <p class="text-lg sm:text-xl text-foreground/80 italic">{{ m.history_subtitle() }}</p>
      </div>

      <!-- Chapter 1: The Beginning -->
      <section class="w-full mb-16">
        <div class="bg-secondary/30 rounded-xl p-4 sm:p-6 md:p-8 border border-primary/30">
          <h2 class="text-2xl sm:text-3xl font-bold text-primary mb-4">{{ m.history_chapter1_title() }}</h2>
          <p class="text-base sm:text-lg mb-4 text-foreground">{{ m.history_chapter1_text1() }}</p>
          <p class="text-base sm:text-lg text-foreground">{{ m.history_chapter1_text2() }}</p>
        </div>
      </section>

      <!-- Chapter 2: The Magic World -->
      <section class="w-full mb-16">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
          <div>
            <h2 class="text-2xl sm:text-3xl font-bold text-primary mb-4">{{ m.history_chapter2_title() }}</h2>
            <p class="text-base sm:text-lg mb-4 text-foreground">{{ m.history_chapter2_text1() }}</p>
            <p class="text-base sm:text-lg text-foreground">{{ m.history_chapter2_text2() }}</p>
          </div>
          <div class="rounded-xl overflow-hidden shadow-lg">
            <img src="/images/history/history-gnome-world.jpg"
                 alt="UAB THE HACK Magic World"
                 class="w-full h-auto object-cover hover:scale-105 transition-transform duration-500">
          </div>
        </div>
      </section>

      <!-- Evolution Timeline -->
      <section class="w-full mb-16">
        <h2 class="text-2xl sm:text-3xl font-bold text-center text-primary mb-8">{{ m.history_evolution_title() }}</h2>
        <div class="relative">
          <!-- Timeline line - left on mobile, center on desktop -->
          <div class="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 w-1 h-full bg-primary/30"></div>

          <!-- May 2024 -->
          <div class="flex flex-col md:flex-row md:items-center mb-12 relative">
            <!-- Mobile: content after dot, Desktop: content on left -->
            <div class="hidden md:block md:w-1/2 md:pr-8 md:text-right">
              <h3 class="text-xl sm:text-2xl font-bold text-foreground">{{ m.history_may_2024_title() }}</h3>
              <p class="text-foreground/80">{{ m.history_may_2024_text() }}</p>
            </div>
            <!-- Timeline dot -->
            <div class="absolute left-2 md:relative md:left-auto w-4 h-4 bg-primary rounded-full z-10"></div>
            <!-- Mobile content -->
            <div class="pl-10 md:hidden">
              <h3 class="text-xl font-bold text-foreground">{{ m.history_may_2024_title() }}</h3>
              <p class="text-foreground/80">{{ m.history_may_2024_text() }}</p>
            </div>
            <div class="hidden md:block md:w-1/2 md:pl-8"></div>
          </div>

          <!-- October 2024 -->
          <div class="flex flex-col md:flex-row md:items-center mb-12 relative">
            <div class="hidden md:block md:w-1/2 md:pr-8"></div>
            <!-- Timeline dot -->
            <div class="absolute left-2 md:relative md:left-auto w-4 h-4 bg-primary rounded-full z-10"></div>
            <!-- Content - always visible, positioned differently -->
            <div class="pl-10 md:pl-0 md:w-1/2 md:pl-8">
              <h3 class="text-xl sm:text-2xl font-bold text-foreground">{{ m.history_october_2024_title() }}</h3>
              <p class="text-foreground/80">{{ m.history_october_2024_text() }}</p>
              <ul class="list-disc list-inside mt-2 text-foreground/80">
                <li>{{ m.history_october_feature1() }}</li>
                <li>{{ m.history_october_feature2() }}</li>
                <li>{{ m.history_october_feature3() }}</li>
              </ul>
            </div>
          </div>

          <!-- March 2025 -->
          <div class="flex flex-col md:flex-row md:items-center mb-12 relative">
            <!-- Mobile: content after dot, Desktop: content on left -->
            <div class="hidden md:block md:w-1/2 md:pr-8 md:text-right">
              <h3 class="text-xl sm:text-2xl font-bold text-foreground">{{ m.history_march_2025_title() }}</h3>
              <p class="text-foreground/80">{{ m.history_march_2025_text() }}</p>
              <p class="text-foreground/70 italic mt-2">{{ m.history_march_2025_boss() }}</p>
            </div>
            <!-- Timeline dot -->
            <div class="absolute left-2 md:relative md:left-auto w-4 h-4 bg-primary rounded-full z-10"></div>
            <!-- Mobile content -->
            <div class="pl-10 md:hidden">
              <h3 class="text-xl font-bold text-foreground">{{ m.history_march_2025_title() }}</h3>
              <p class="text-foreground/80">{{ m.history_march_2025_text() }}</p>
              <p class="text-foreground/70 italic mt-2">{{ m.history_march_2025_boss() }}</p>
            </div>
            <div class="hidden md:block md:w-1/2 md:pl-8"></div>
          </div>
        </div>
      </section>

      <!-- Chapter 3: The Pirates Era -->
      <section class="w-full mb-16">
        <div class="text-center mb-8">
          <h2 class="text-3xl sm:text-4xl font-bold text-primary mb-4">{{ m.history_chapter3_title() }}</h2>
          <p class="text-lg sm:text-xl text-foreground/80 italic">{{ m.history_chapter3_subtitle() }}</p>
        </div>

        <!-- Setting Sail -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center mb-12">
          <div class="rounded-xl overflow-hidden shadow-lg order-2 md:order-1">
            <img src="/images/history/history-ship-journey.jpg"
                 alt="Setting sail to new horizons"
                 class="w-full h-auto object-cover hover:scale-105 transition-transform duration-500">
          </div>
          <div class="order-1 md:order-2">
            <h3 class="text-xl sm:text-2xl font-bold text-foreground mb-4">{{ m.history_setting_sail_title() }}</h3>
            <p class="text-base sm:text-lg text-foreground">{{ m.history_setting_sail_text() }}</p>
          </div>
        </div>

        <!-- The Journey -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center mb-12">
          <div>
            <h3 class="text-xl sm:text-2xl font-bold text-foreground mb-4">{{ m.history_journey_title() }}</h3>
            <p class="text-base sm:text-lg text-foreground">{{ m.history_journey_text() }}</p>
          </div>
          <div class="rounded-xl overflow-hidden shadow-lg">
            <img src="/images/history/history-pirate-island.jpg"
                 alt="The pirate island awaits"
                 class="w-full h-auto object-cover hover:scale-105 transition-transform duration-500">
          </div>
        </div>

        <!-- The Treasure -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center mb-12">
          <div class="rounded-xl overflow-hidden shadow-lg order-2 md:order-1">
            <img src="/images/history/history-treasure-island.jpg"
                 alt="The ultimate treasure"
                 class="w-full h-auto object-cover hover:scale-105 transition-transform duration-500">
          </div>
          <div class="order-1 md:order-2">
            <h3 class="text-xl sm:text-2xl font-bold text-foreground mb-4">{{ m.history_treasure_title() }}</h3>
            <p class="text-base sm:text-lg text-foreground">{{ m.history_treasure_text() }}</p>
          </div>
        </div>
      </section>

      <!-- Call to Action -->
      <section class="w-full text-center bg-primary/10 rounded-xl p-4 sm:p-6 md:p-8 border-2 border-primary">
        <template v-if="config.registrationsOpen.explorer">
          <h2 class="text-2xl sm:text-3xl font-bold text-foreground mb-4">{{ m.history_cta_title() }}</h2>
          <p class="text-lg sm:text-xl text-foreground/80 mb-6">{{ m.history_cta_text() }}</p>
          <a href="https://forms.office.com/e/cHy7zpqEgF"
             target="_blank"
             class="inline-block bg-primary hover:opacity-90 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg transition-all hover:scale-105">
            {{ m.history_cta_button() }} 🏴‍☠️
          </a>
        </template>
        <template v-else>
          <h2 class="text-2xl sm:text-3xl font-bold text-foreground mb-4">🏴‍☠️ {{ m.crew_complete() }} 🏴‍☠️</h2>
          <p class="text-lg sm:text-xl text-foreground/80">{{ m.registrations_closed() }}</p>
        </template>
      </section>

      <!-- Media Coverage Section -->
      <section class="w-full mt-16 mb-8">
        <h2 class="text-2xl sm:text-3xl font-bold text-center text-primary mb-8">{{ m.history_media_title() }}</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
          <a href="https://www.3cat.cat/3cat/hackato-denginyeria-a-la-uab-per-resoldre-reptes-reals-de-les-empreses/video/6283117/"
             target="_blank"
             class="bg-secondary/30 rounded-xl p-4 sm:p-6 border border-primary/30 hover:border-primary transition-all hover:scale-105 block">
            <h3 class="text-lg sm:text-xl font-bold text-foreground mb-2">🔗 3Cat Telenotícies</h3>
            <p class="text-sm sm:text-base text-foreground/80">{{ m.history_media_3cat() }}</p>
            <p class="text-foreground/70 text-xs sm:text-sm mt-2">{{ m.history_media_3cat_desc() }}</p>
          </a>
          <a href="https://www.caixaenginyers.com/es/-/estudiants-uab-software-rutes-ceapropa"
             target="_blank"
             class="bg-secondary/30 rounded-xl p-4 sm:p-6 border border-primary/30 hover:border-primary transition-all hover:scale-105 block">
            <h3 class="text-lg sm:text-xl font-bold text-foreground mb-2">🔗 Caixa d'Enginyers</h3>
            <p class="text-sm sm:text-base text-foreground/80">{{ m.history_media_caixa() }}</p>
            <p class="text-foreground/70 text-xs sm:text-sm mt-2">{{ m.history_media_caixa_desc() }}</p>
          </a>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <a href="https://www.diaridesabadell.com/valles/2024/05/22/hackathon-uab-que-es-enginyers-solucions-empreses/"
             target="_blank"
             class="bg-secondary/30 rounded-xl p-4 sm:p-6 border border-primary/30 hover:border-primary transition-all hover:scale-105 block">
            <h3 class="text-lg sm:text-xl font-bold text-foreground mb-2">🔗 Diari de Sabadell</h3>
            <p class="text-sm sm:text-base text-foreground/80">{{ m.history_media_diari() }}</p>
            <p class="text-foreground/70 text-xs sm:text-sm mt-2">{{ m.history_media_diari_desc() }}</p>
          </a>
          <a href="https://www.lavanguardia.com/launi/20240514/9641741/32-horas-resolver-retos-ingenieria.html"
             target="_blank"
             class="bg-secondary/30 rounded-xl p-4 sm:p-6 border border-primary/30 hover:border-primary transition-all hover:scale-105 block">
            <h3 class="text-lg sm:text-xl font-bold text-foreground mb-2">🔗 La Vanguardia</h3>
            <p class="text-sm sm:text-base text-foreground/80">{{ m.history_media_vanguardia() }}</p>
            <p class="text-foreground/70 text-xs sm:text-sm mt-2">{{ m.history_media_vanguardia_desc() }}</p>
          </a>
        </div>
      </section>
    </div>
  </PageLayout>
</template>

<style scoped>
/* Add smooth scroll behavior for the timeline */
.transition-transform {
  transition: transform 0.5s ease-in-out;
}
</style>