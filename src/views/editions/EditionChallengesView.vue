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
      challenges: [
        {
          sponsor: 'Fundacio Caixa Enginyers',
          title: 'CEApropa 2.0: Expansio i Inclusio Financera',
          description: "Desenvolupa un model analitic i predictiu per identificar zones amb major potencial per ampliar la presencia territorial de l'entitat, equilibrant sostenibilitat economica i impacte social en l'acces financer.",
          technologies: ['Data Analysis', 'ML', 'Visualitzacio', 'LLMs'],
          resources: 'Dades obertes + bases de dades de Caixa Enginyers + Models Salamandra/ALIA',
          prizes: { basic: '250€', advanced: '500€' },
          icon: '🏦'
        },
        {
          sponsor: 'DTIC - Serveis Informatics UAB',
          title: 'Analisi de la Xarxa WiFi del Campus',
          description: "Analitza 25GB de dades reals anonimitzades de la xarxa WiFi del campus (mes de 1.000 Access Points, milers de dispositius). Descobreix patrons, identifica problemes i proposa millores basades en dades.",
          technologies: ['Python', 'Pandas', 'ML', 'Visualitzacio', 'LLMs'],
          resources: 'Dataset de 3 mesos (abril-juliol 2025) + Mentors DTIC',
          prizes: { rookie: 'Certificat', intermediate: 'Reconeixement', advanced: 'Implementacio real' },
          icon: '📶'
        },
        {
          sponsor: 'Quether',
          title: 'Agent Conversacional per a Migracio de Dades ERP',
          description: "Crea un Agent Conversacional (CUA) intel·ligent per assistir en la migracio de dades des de sistemes ERP obsolets. L'agent guiara usuaris no tecnics a traves del proces de migracio: planificacio, extraccio, transformacio, carrega i validacio de dades.",
          technologies: ['LLMs', 'NLP', 'Python', 'ETL', 'Chatbot'],
          resources: 'Mentoria de Quether + Documentacio ERP + Models Salamandra/ALIA',
          prizes: { general: 'Premi Quether' },
          icon: '🔄'
        },
        {
          sponsor: 'Projecte AINA (BSC)',
          title: 'IA en Catala amb Models Oberts',
          description: "Utilitza els models d'intel·ligencia artificial del Barcelona Supercomputing Center (Salamandra-7B i ALIA-40B) per crear aplicacions innovadores en catala. Models publics, oberts i alineats amb l'AI Act europeu.",
          technologies: ['NLP', 'Salamandra-7B', 'ALIA-40B', 'PublicAI', 'LangChain'],
          resources: 'API Key gratuita + Documentacio + Mentors BSC',
          prizes: { general: 'Integrat als altres reptes' },
          icon: '🤖'
        }
      ],
      ainaResources: {
        title: 'Recursos AINA per a UAB THE HACK!',
        models: [
          {
            name: 'Salamandra-7B',
            id: 'BSC-LT/salamandra-7b-instruct-tools-16k',
            description: 'Rapid i eficient (~1s). Ideal per a chatbots, prototips, generacio de codi.',
            icon: '⚡'
          },
          {
            name: 'ALIA-40B',
            id: 'BSC-LT/ALIA-40b-instruct_Q8_0',
            description: 'Raonament complex (~3-6s). Ideal per a analisi profunda i explicacions detallades.',
            icon: '🧠'
          }
        ],
        links: [
          { text: 'PublicAI Docs', url: 'https://platform.publicai.co/docs' },
          { text: 'Salamandra-7B a HuggingFace', url: 'https://huggingface.co/BSC-LT/salamandra-7b-instruct' }
        ]
      }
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
          <h1 class="font-Goldman text-5xl text-foreground mb-4">Reptes {{ edition?.title }}</h1>
          <p class="text-xl text-foreground/70">Descobreix els reptes proposats pels nostres sponsors</p>
        </div>
      </section>

      <div class="w-full flex justify-center">
        <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
      </div>

      <!-- Content -->
      <section class="py-12 px-4 sm:px-6 lg:px-8">
        <div class="container mx-auto max-w-6xl text-foreground">

          <!-- Challenges Grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div
              v-for="challenge in challenges"
              :key="challenge.title"
              class="bg-secondary/30 rounded-2xl overflow-hidden border-[3px] border-dashed border-explorer hover:border-explorer/80 transition-colors"
            >
              <div class="p-6">
                <!-- Sponsor Header -->
                <div class="flex items-center gap-4 mb-4">
                  <span class="text-4xl">{{ challenge.icon }}</span>
                  <div>
                    <p class="text-sm text-foreground/60">Repte proposat per</p>
                    <p class="font-bold text-explorer">{{ challenge.sponsor }}</p>
                  </div>
                </div>

                <!-- Challenge Info -->
                <h3 class="font-Goldman text-xl mb-2">{{ challenge.title }}</h3>
                <p class="text-foreground/70 mb-4">{{ challenge.description }}</p>

                <!-- Technologies -->
                <div class="flex flex-wrap gap-2 mb-4">
                  <span
                    v-for="tech in challenge.technologies"
                    :key="tech"
                    class="px-3 py-1 bg-primary/20 rounded-full text-sm font-medium text-primary"
                  >
                    {{ tech }}
                  </span>
                </div>

                <!-- Resources -->
                <p class="text-sm text-foreground/60 mb-3">
                  <strong>Recursos:</strong> {{ challenge.resources }}
                </p>

                <!-- Prizes -->
                <div v-if="challenge.prizes" class="flex flex-wrap gap-2">
                  <span
                    v-for="(value, key) in challenge.prizes"
                    :key="key"
                    class="px-3 py-1 bg-explorer/20 rounded-full text-sm font-medium text-explorer"
                  >
                    {{ key }}: {{ value }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div class="w-full flex justify-center mb-12">
            <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
          </div>

          <!-- AINA Resources Section -->
          <div class="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 text-white mb-12">
            <h2 class="font-Goldman text-3xl text-center mb-8">{{ ainaResources.title }}</h2>
            <p class="text-center text-white/80 mb-8">Acces via PublicAI - models preparats per fer inferencia</p>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div
                v-for="model in ainaResources.models"
                :key="model.name"
                class="bg-white/10 rounded-xl p-6"
              >
                <div class="flex items-center gap-3 mb-3">
                  <span class="text-3xl">{{ model.icon }}</span>
                  <h3 class="font-bold text-xl">{{ model.name }}</h3>
                </div>
                <p class="text-sm text-white/70 font-mono mb-2">{{ model.id }}</p>
                <p class="text-white/80">{{ model.description }}</p>
              </div>
            </div>

            <div class="text-center">
              <p class="text-white/70 mb-4">Enllacos utils:</p>
              <div class="flex flex-wrap justify-center gap-4">
                <a
                  v-for="link in ainaResources.links"
                  :key="link.text"
                  :href="link.url"
                  target="_blank"
                  class="px-4 py-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                >
                  {{ link.text }} →
                </a>
              </div>
            </div>
          </div>

          <!-- How it worked -->
          <div class="bg-secondary/30 rounded-2xl p-8 border-[3px] border-dashed border-volunteer">
            <h2 class="font-Goldman text-3xl text-center mb-8">Com funcionaven els reptes?</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div class="text-center">
                <div class="w-16 h-16 rounded-full bg-volunteer/20 flex items-center justify-center mx-auto mb-4">
                  <span class="text-3xl font-Monoton text-volunteer">1</span>
                </div>
                <h3 class="font-bold text-xl mb-2">Eleccio</h3>
                <p class="text-foreground/70">Cada equip podia escollir un dels reptes proposats segons els seus interessos i habilitats.</p>
              </div>
              <div class="text-center">
                <div class="w-16 h-16 rounded-full bg-volunteer/20 flex items-center justify-center mx-auto mb-4">
                  <span class="text-3xl font-Monoton text-volunteer">2</span>
                </div>
                <h3 class="font-bold text-xl mb-2">Desenvolupament</h3>
                <p class="text-foreground/70">Durant mes de 24 hores, els equips van treballar amb el suport de mentors experts.</p>
              </div>
              <div class="text-center">
                <div class="w-16 h-16 rounded-full bg-volunteer/20 flex items-center justify-center mx-auto mb-4">
                  <span class="text-3xl font-Monoton text-volunteer">3</span>
                </div>
                <h3 class="font-bold text-xl mb-2">Presentacio</h3>
                <p class="text-foreground/70">Els projectes es van presentar davant un jurat format per professionals de les empreses sponsors.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </PageLayout>
</template>
