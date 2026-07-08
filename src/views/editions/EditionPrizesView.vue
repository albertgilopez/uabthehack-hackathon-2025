<script>
import { useRoute, RouterLink } from 'vue-router'
import { computed } from 'vue'
import { getEdition } from '@/config/editions'
import PageLayout from '@/layouts/PageLayout.vue'
import { m } from '@/paraglide/messages'

export default {
  components: {
    PageLayout,
    RouterLink,
  },
  data() {
    return {
      m,
      criteria: [
        {
          title: 'Aprenentatge i Creixement Personal',
          percentage: '35%',
          description: "L'equip es va esforcar? Van intentar aprendre alguna cosa nova i explorar fora de la seva zona de confort?",
          icon: '🎓',
          color: 'from-explorer to-explorer/70'
        },
        {
          title: 'Creatiu i Innovador',
          percentage: '25%',
          description: "Com de creativa es la idea? Esperem idees uniques i innovadores, mes que no pas un lloc web que ja existeix!",
          icon: '💡',
          color: 'from-volunteer to-volunteer/70'
        },
        {
          title: 'Tecnologia',
          percentage: '25%',
          description: "Van utilitzar una tecnica especialment intel·ligent o van fer servir molts components diferents? La tecnologia involucrada et va fer exclamar 'uau'?",
          icon: '⚙️',
          color: 'from-primary to-primary/70'
        },
        {
          title: 'Viabilitat i Realisme',
          percentage: '15%',
          description: 'Com pot la proposta contribuir a una solucio final? Quina utilitat pot tenir en el futur?',
          icon: '🎯',
          color: 'from-purple-500 to-purple-500/70'
        }
      ],
      specialPrizes: [
        {
          title: 'Premi Rookies',
          sponsor: 'Enginyeria UAB',
          description: 'Premis dedicats exclusivament a equips formats per membres de primer any.',
          value: '100',
          note: '25€ per persona',
          icon: '🌟'
        }
      ],
      extras: [
        {
          title: 'Swag per a tots',
          description: 'Samarreta, adhesius i regals dels sponsors',
          icon: '👕'
        },
        {
          title: 'Menjar i begudes',
          description: "Apats i snacks durant tot l'esdeveniment",
          icon: '🍕'
        },
        {
          title: 'Networking',
          description: 'Oportunitats de contacte amb empreses i mentors',
          icon: '🤝'
        },
        {
          title: 'Certificat',
          description: 'Certificat de participacio per a tots els assistents',
          icon: '📜'
        }
      ]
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
          <h1 class="font-Goldman text-5xl text-foreground mb-4">Premis i Valoracio {{ edition?.title }}</h1>
          <p class="text-xl text-foreground/70">Hacking is about learning!</p>
        </div>
      </section>

      <div class="w-full flex justify-center">
        <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
      </div>

      <!-- Content -->
      <section class="py-12 px-4 sm:px-6 lg:px-8">
        <div class="container mx-auto max-w-6xl text-foreground">

          <!-- Judging Criteria -->
          <div class="mb-12">
            <h2 class="font-Goldman text-3xl text-center mb-8">Criteris de Valoracio</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div
                v-for="criterion in criteria"
                :key="criterion.title"
                class="bg-secondary/30 rounded-2xl overflow-hidden border-[3px] border-dashed border-explorer hover:border-explorer/80 transition-colors"
              >
                <div :class="['h-2 bg-gradient-to-r', criterion.color]"></div>
                <div class="p-6">
                  <div class="flex items-center gap-4 mb-4">
                    <span class="text-4xl">{{ criterion.icon }}</span>
                    <div>
                      <p class="text-3xl font-bold text-explorer font-Monoton">{{ criterion.percentage }}</p>
                      <h3 class="font-bold text-lg">{{ criterion.title }}</h3>
                    </div>
                  </div>
                  <p class="text-foreground/70">{{ criterion.description }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="w-full flex justify-center mb-12">
            <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
          </div>

          <!-- Special Prizes -->
          <div class="mb-12">
            <h2 class="font-Goldman text-3xl text-center mb-8">Premis Especials</h2>
            <div class="max-w-lg mx-auto">
              <div
                v-for="prize in specialPrizes"
                :key="prize.title"
                class="bg-gradient-to-br from-volunteer/20 to-explorer/20 rounded-2xl p-8 border-[3px] border-dashed border-volunteer text-center"
              >
                <span class="text-6xl">{{ prize.icon }}</span>
                <h3 class="font-Goldman text-2xl mt-4">{{ prize.title }}</h3>
                <p class="text-sm text-explorer font-medium mt-1">Patrocinat per {{ prize.sponsor }}</p>
                <p class="text-4xl font-bold text-volunteer mt-4 font-Monoton">{{ prize.value }}€</p>
                <p class="text-sm text-foreground/60">{{ prize.note }}</p>
                <p class="text-foreground/70 mt-4">{{ prize.description }}</p>
              </div>
            </div>
          </div>

          <div class="w-full flex justify-center mb-12">
            <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
          </div>

          <!-- Extras for all participants -->
          <div class="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 text-white">
            <h2 class="font-Goldman text-3xl text-center mb-8">Per a tots els participants</h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div
                v-for="extra in extras"
                :key="extra.title"
                class="text-center"
              >
                <span class="text-4xl">{{ extra.icon }}</span>
                <h3 class="font-bold mt-2">{{ extra.title }}</h3>
                <p class="text-white/80 text-sm">{{ extra.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </PageLayout>
</template>
