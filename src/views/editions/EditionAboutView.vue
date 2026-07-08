<script>
import { useRoute, RouterLink } from 'vue-router'
import { computed } from 'vue'
import { getEdition } from '@/config/editions'
import PageLayout from '@/layouts/PageLayout.vue'
import { Icon } from '@iconify/vue'
import UabTheHackLogo from '@/assets/images/uabthehack_logo.png'
import { m } from '@/paraglide/messages'

export default {
  components: {
    PageLayout,
    RouterLink,
    Icon,
  },
  data() {
    return {
      UabTheHackLogo,
      m,
    }
  },
  computed: {
    year() {
      return this.$route.params.year
    },
    edition() {
      return getEdition(this.year)
    },
    navLinks() {
      return [
        { path: '', label: 'Inici' },
        { path: '/about', label: 'About' },
        { path: '/schedule', label: 'Horari' },
        { path: '/prizes', label: 'Premis' },
        { path: '/challenges', label: 'Reptes' },
      ]
    },
  },
}
</script>

<template>
  <PageLayout>
    <main class="min-h-screen pt-[100px] sm:pt-[96px]">
      <!-- Sub Navigation -->
      <nav class="bg-white border-b border-gray-200 sticky top-[100px] sm:top-[96px] z-40">
        <div class="container mx-auto px-2 sm:px-4">
          <div class="flex items-center justify-between h-12 sm:h-14">
            <RouterLink to="/ediciones" class="flex items-center gap-1 sm:gap-2 text-primary hover:text-primary/80">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd" />
              </svg>
              <span class="font-medium text-sm sm:text-base hidden sm:inline">Edicions</span>
            </RouterLink>
            <div class="flex items-center gap-1 overflow-x-auto">
              <RouterLink
                v-for="link in navLinks"
                :key="link.path"
                :to="`/ediciones/${year}${link.path}`"
                class="px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
                :class="$route.path === `/ediciones/${year}${link.path}` ? 'bg-primary text-white' : 'text-gray-600 hover:bg-gray-100'"
              >
                {{ link.label }}
              </RouterLink>
            </div>
          </div>
        </div>
      </nav>

      <!-- Header -->
      <section class="py-12 bg-secondary/70">
        <div class="container mx-auto px-4 text-center">
          <h1 class="font-Goldman text-5xl text-foreground mb-4">Sobre {{ edition?.title }}</h1>
          <p class="text-xl text-foreground/70">Benvinguts a la quarta edicio del UAB THE HACK!</p>
        </div>
      </section>

      <div class="w-full flex justify-center">
        <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
      </div>

      <!-- Content -->
      <section class="py-12 px-4 sm:px-6 lg:px-8">
        <div class="container mx-auto max-w-4xl text-foreground">

          <!-- What is THE HACK -->
          <div class="mb-12">
            <div class="flex flex-col md:flex-row gap-8 items-center">
              <div class="flex-shrink-0">
                <img :src="UabTheHackLogo" alt="UAB The Hack Logo" width="150" class="mx-auto" />
              </div>
              <div>
                <h2 class="font-Goldman text-3xl mb-4">Que es UAB THE HACK!?</h2>
                <p class="text-lg leading-relaxed">
                  <strong>UAB THE HACK!</strong> es el hackathon de la UAB organitzat pel Consell d'Estudiants de l'Escola
                  d'Enginyeria amb el suport de Direccio. Mes que una competicio, es una plataforma on els estudiants
                  col·laboren en equips per resoldre reptes tecnologics reals proposats per empreses capdavanteres,
                  fomentant una cultura d'innovacio i connectant el talent de la UAB amb el mon professional.
                </p>
              </div>
            </div>
          </div>

          <div class="w-full flex justify-center mb-12">
            <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
          </div>

          <!-- The Pirates Edition -->
          <div class="mb-12">
            <div class="flex flex-col md:flex-row-reverse gap-8 items-center">
              <div class="flex-shrink-0 text-center">
                <Icon icon="game-icons:pirate-skull" width="150" height="150" class="text-explorer mx-auto" />
              </div>
              <div>
                <h2 class="font-Goldman text-3xl mb-4">Quarta Edicio: Pirates!</h2>
                <p class="text-lg leading-relaxed">
                  L'edicio 2025, amb tematica pirata, va transformar el campus en un port d'aventures
                  tecnologiques. Els participants van embarcar en una travessia plena d'innovacio,
                  creativitat i treball en equip. Els reptes van ser proposats per les empreses
                  sponsors, i els equips van competir per trobar els tresors tecnologics.
                </p>
              </div>
            </div>
          </div>

          <div class="w-full flex justify-center mb-12">
            <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
          </div>

          <!-- Info util -->
          <div class="mb-12">
            <h2 class="font-Goldman text-3xl mb-8 text-center">Informacio Util</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="p-6 bg-secondary/30 rounded-xl border-[3px] border-dashed border-explorer">
                <Icon icon="mdi:map-marker" width="40" height="40" class="text-explorer mb-3" />
                <h3 class="font-bold text-xl mb-2">Ubicacio</h3>
                <p class="text-foreground/70">
                  La UAB THE HACK! va tenir lloc els dies 8 i 9 de Novembre a l'Escola d'Enginyeria UAB (Barcelona).
                  La recepcio es va fer a l'Auditori de la UAB.
                </p>
              </div>
              <div class="p-6 bg-secondary/30 rounded-xl border-[3px] border-dashed border-volunteer">
                <Icon icon="mdi:bed" width="40" height="40" class="text-volunteer mb-3" />
                <h3 class="font-bold text-xl mb-2">Allotjament</h3>
                <p class="text-foreground/70">
                  Es va proporcionar espai per dormir al Seminari A. Els participants de fora podien allotjar-se
                  a l'Hotel EXE Campus, dins del mateix Campus de la UAB.
                </p>
              </div>
              <div class="p-6 bg-secondary/30 rounded-xl border-[3px] border-dashed border-primary">
                <Icon icon="mdi:food" width="40" height="40" class="text-primary mb-3" />
                <h3 class="font-bold text-xl mb-2">Apats</h3>
                <p class="text-foreground/70">
                  Els organitzadors van proporcionar els apats i l'aigua, tenint en compte les restriccions alimentaries dels participants.
                </p>
              </div>
              <div class="p-6 bg-secondary/30 rounded-xl border-[3px] border-dashed border-purple-500">
                <Icon icon="mdi:shield-alert" width="40" height="40" class="text-purple-500 mb-3" />
                <h3 class="font-bold text-xl mb-2">Seguretat</h3>
                <p class="text-foreground/70">
                  Emergencia de seguretat al campus de la UAB: (+34) 93 581 25 25. El numero d'emergencia a Espanya es el 112.
                </p>
              </div>
            </div>
          </div>

          <div class="w-full flex justify-center mb-12">
            <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
          </div>

          <!-- Thanks -->
          <div class="bg-secondary/70 rounded-xl p-8 lg:p-12 border-2 border-primary text-center">
            <h2 class="font-Goldman text-3xl mb-4">Gracies!</h2>
            <p class="text-lg leading-relaxed">
              Volem agrair a tots els participants, mentors, voluntaris, sponsors i col·laboradors
              que van fer possible aquesta edicio. Sense vosaltres, aquesta aventura no hauria
              estat possible. Ens veiem a la propera edicio!
            </p>
          </div>

        </div>
      </section>
    </main>
  </PageLayout>
</template>
