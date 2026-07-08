<script>
import { useRoute, RouterLink } from 'vue-router'
import { computed, ref, onMounted } from 'vue'
import { getEdition } from '@/config/editions'
import { getFeaturedPhotos } from '@/services/flickr'
import { getPhotoUrl } from '@/config/flickr'
import PageLayout from '@/layouts/PageLayout.vue'
import { Icon } from '@iconify/vue'
import UabTheHackLogo from '@/assets/images/uabthehack_logo.png'
import BannerImage from '/images/banner-linkedin-olas.png'
import { config } from '@/config/config'
import { faqs } from '@/config/faqs'
import JoinUsBox from '@/components/JoinUsBox.vue'
import CompanyBox from '@/components/CompanyBox.vue'
import FAQBox from '@/components/FAQBox.vue'
import { m } from '@/paraglide/messages'

export default {
  components: {
    PageLayout,
    RouterLink,
    Icon,
    JoinUsBox,
    CompanyBox,
    FAQBox,
  },
  data() {
    return {
      UabTheHackLogo,
      BannerImage,
      config,
      m,
      faqs,
      photos: [],
      loadingPhotos: true,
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
    getDateConfig() {
      const month = [
        m.january(),
        m.february(),
        m.march(),
        m.april(),
        m.may(),
        m.june(),
        m.july(),
        m.august(),
        m.september(),
        m.october(),
        m.november(),
        m.december(),
      ]

      const start = new Date(this.config.startDate)
      const end = new Date(this.config.endDate)

      start.setHours(0, 0, 0, 0)
      end.setHours(0, 0, 0, 0)

      const monthIndex = start.getMonth()
      const startDay = start.getDate()
      const endDay = end.getDate()

      return `${month[monthIndex].substring(0, 3).toUpperCase()} ${startDay} - ${endDay}`
    },
    getContacts() {
      const contacts = this.config.contacts;

      if (contacts.length === 1) {
        return `${contacts.phone} (${contacts.name})`;
      } else if (contacts.length === 2) {
        return `${contacts[0].phone} (${contacts[0].name}) ${m.or()} ${contacts[1].phone} (${contacts[1].name})`;
      } else {
        let contactsString = '';
        contacts.forEach((contact, index) => {
          if (index === contacts.length - 1) {
            contactsString += `${m.or()} ${contact.phone} (${contact.name})`;
          } else {
            contactsString += `${contact.phone} (${contact.name}), `;
          }
        });
        return contactsString;
      }
    },
  },
  methods: {
    getPhotoUrl
  },
  async mounted() {
    const fetchedPhotos = await getFeaturedPhotos(9)
    this.photos = fetchedPhotos
    this.loadingPhotos = false
  }
}
</script>

<template>
  <PageLayout>
    <main class="min-h-screen">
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

      <!-- Hero Section -->
      <div class="relative min-h-screen">
        <!-- Background Image -->
        <div class="absolute inset-0 w-full h-full">
          <img
            :src="BannerImage"
            alt="Pirates Theme Banner"
            class="w-full h-full object-cover"
          />
          <!-- Overlay gradient for better text readability -->
          <div class="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/40"></div>
        </div>

        <div class="w-full min-h-full backdrop-blur-[1px] pointer-events-none flex flex-col justify-between">
          <section
            class="flex flex-col justify-start items-center min-h-screen px-4 sm:px-6 pt-20 sm:pt-32 pb-16 sm:pb-20 lg:py-32 relative text-center pointer-events-none">
            <div class="flex flex-col justify-center items-center max-w-6xl mx-auto flex-1">
              <!-- Edition Badge -->
              <span class="inline-block px-3 sm:px-4 py-1 bg-explorer/90 text-black rounded-full text-xs sm:text-sm font-bold mb-4 pointer-events-auto">
                EDICIO FINALITZADA
              </span>

              <div class="flex flex-col px-2 sm:px-4 py-4 sm:py-6 lg:py-20 font-Monoton w-full">
                <div class="flex flex-row justify-center sm:justify-between w-full gap-4 sm:gap-2">
                  <div>
                    <h2 class="font-bold text-lg sm:text-2xl md:text-4xl lg:text-5xl text-shadow-black xl:text-7xl text-neon-border">
                      {{ getDateConfig }}
                    </h2>
                  </div>
                  <div>
                    <h2 class="font-bold text-lg sm:text-2xl md:text-4xl lg:text-5xl text-shadow-black xl:text-7xl text-neon-border">
                      32H
                    </h2>
                  </div>
                </div>
                <h1 class="font-bold text-foreground text-[32px] sm:text-[42px] md:text-[60px] lg:text-[68px] leading-[1] xl:text-9xl mt-2 sm:mt-3 md:mt-4">
                  UAB <span class="text-shadow-black text-neon-border">THE HACK</span>
                </h1>
              </div>
            </div>

            <div class="flex flex-col justify-center items-center gap-3 px-4">
              <h2 class="font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl text-shadow-black text-foreground">
                Universitat Autonoma de Barcelona 2025
              </h2>
            </div>
          </section>
        </div>
      </div>

      <div class="w-full flex justify-center">
        <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
      </div>

      <!-- Code to the next level Section -->
      <section id="next-level" class="w-full flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 bg-secondary/70">
        <div class="w-full text-foreground max-w-6xl mx-auto wrap-break-word">
          <div class="text-center pb-6">
            <h2 class="text-5xl font-bold font-Goldman">{{ m.code_to_the_next_level() }}</h2>
          </div>

          <div
            class="mt-6 flex flex-col md:flex-row gap-8 justify-center items-stretch w-full border-[3px] border-dashed border-white py-12 px-6 md:py-16 md:px-12 lg:py-20 lg:px-16">
            <div class="flex-1 flex flex-col items-center text-center md:text-left">
              <Icon icon="streamline-pixel:computer-old-electronics-bug" width="120" height="120"
                class="mx-auto md:mx-0" />
              <h3 class="text-3xl font-bold mt-4">{{ m.what_is_a_hackathon() }}</h3>
              <p class="text-justify leading-7 text-xl mt-4">
                {{ m.what_is_a_hackathon_description() }}
              </p>
            </div>

            <div class="flex-1 flex flex-col items-center text-center md:text-left">
              <img :src="UabTheHackLogo" alt="UAB The Hack Logo" class="mx-auto md:mx-0" width="120" />
              <h3 class="text-3xl font-bold mt-4">{{ m.about_uab_the_hack() }}</h3>
              <p class="text-justify leading-7 text-xl mt-4">
                {{ m.about_uab_the_hack_description() }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <div class="w-full flex justify-center">
        <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
      </div>

      <!-- Join Us / How to Participate Section -->
      <section id="join-us" class="w-full flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div class="w-full text-foreground max-w-6xl mx-auto">
          <div class="text-center pb-6">
            <h2 class="text-5xl font-bold font-Goldman">{{ m.how_to_participate() }}</h2>
            <p class="text-xl mt-4 opacity-70">Aixi es com van participar els nostres aventurers</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch justify-items-center max-w-[1000px] mx-auto px-4 md:px-0">
            <JoinUsBox v-for="player in config.players" :key="player.name" :player="player.name"
              :description="player.description" :link="player.link" :color="player.color" :image="player.image"
              size="small" />
          </div>
        </div>
      </section>

      <div class="w-full flex justify-center">
        <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
      </div>

      <!-- Gallery Preview -->
      <section class="py-12 bg-secondary/30">
        <div class="container mx-auto px-4">
          <h2 class="text-5xl font-bold font-Goldman text-center mb-8 text-foreground">Moments Destacats</h2>

          <div v-if="loadingPhotos" class="flex justify-center py-12">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>

          <div v-else class="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
            <div
              v-for="photo in photos"
              :key="photo.id"
              class="aspect-square rounded-lg overflow-hidden shadow-lg"
            >
              <img
                :src="getPhotoUrl(photo, 'm')"
                :alt="photo.title"
                class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          <div class="text-center mt-8">
            <RouterLink
              to="/galeria"
              class="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary/90 transition-colors"
            >
              Veure totes les fotos
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
              </svg>
            </RouterLink>
          </div>
        </div>
      </section>

      <div class="w-full flex justify-center">
        <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
      </div>

      <!-- Media Coverage Section -->
      <section class="w-full flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div class="w-full text-foreground max-w-6xl mx-auto">
          <h2 class="text-5xl font-bold text-center font-Goldman mb-8">Aparicions als Mitjans</h2>
          <div class="grid md:grid-cols-2 gap-6">
            <a href="https://www.uab.cat/es/ingenieria/noticias/20251112/uab-the-hack-2025-exito-maxima-participacion"
               target="_blank"
               class="bg-secondary/30 rounded-xl p-6 border border-primary/30 hover:border-primary transition-all hover:scale-105 block">
              <h3 class="text-xl font-bold text-foreground mb-2">🔗 UAB Noticies</h3>
              <p class="text-foreground/80">UAB THE HACK 2025: Exit amb maxima participacio</p>
              <p class="text-foreground/70 text-sm mt-2">Noticia oficial de la Universitat Autonoma de Barcelona</p>
            </a>
            <a href="https://www.lavanguardia.com/launi/20251106/11235988/uab-impulsa-hackaton-pionera-inteligencia-artificial-catalan.html"
               target="_blank"
               class="bg-secondary/30 rounded-xl p-6 border border-primary/30 hover:border-primary transition-all hover:scale-105 block">
              <h3 class="text-xl font-bold text-foreground mb-2">🔗 La Vanguardia</h3>
              <p class="text-foreground/80">La UAB impulsa un hackaton pionero en inteligencia artificial en catalan</p>
              <p class="text-foreground/70 text-sm mt-2">Reportatge sobre la innovacio en IA i catala a THE HACK 2025</p>
            </a>
          </div>
        </div>
      </section>

      <div class="w-full flex justify-center">
        <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
      </div>

      <!-- Sponsors Section -->
      <section id="sponsors-partners"
        class="w-full flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div class="w-full max-w-6xl mx-auto">
          <div class="text-center mb-12">
            <h2 class="text-5xl font-bold mb-4 font-Goldman text-gray-900">{{ m.sponsors() }} & {{ m.partners() }}</h2>
            <!-- Logos section -->
            <div class="mt-12">
              <h3 class="text-3xl font-bold mb-8 font-Goldman text-gray-800">{{ m.sponsors() }}</h3>
              <div class="flex flex-row flex-wrap items-center justify-center gap-10 mb-16">
                <CompanyBox v-for="sponsor in config.sponsors" :key="sponsor.name" :name="sponsor.name"
                  :image="sponsor.image" :link="sponsor.link" size="large" />
              </div>
              <h3 class="text-3xl font-bold mb-8 font-Goldman text-gray-800">{{ m.partners() }}</h3>
              <div class="flex flex-row flex-wrap items-center justify-center gap-10 mb-8">
                <CompanyBox v-for="partner in config.partners" :key="partner.name" :name="partner.name"
                  :image="partner.image" :link="partner.link" size="small" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="w-full flex justify-center">
        <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
      </div>

      <!-- FAQs Section -->
      <section id="faqs" class="w-full flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div class="w-full text-foreground max-w-6xl mx-auto">
          <div class="text-center mb-12">
            <h2 class="text-5xl font-bold font-Goldman">{{ m.faqs() }}</h2>
          </div>

          <div class="flex flex-col md:flex-row md:flex-wrap gap-8">
            <div class="flex-1 min-w-[300px]">
              <h3 class="text-3xl font-semibold mb-4">{{ m.about_uab_the_hack() }}</h3>
              <div class="flex flex-col gap-4">
                <FAQBox v-for="faq in faqs.aboutUabTheHack" :key="faq.question" :question="faq.question"
                  :answer="faq.answer" />
              </div>
            </div>

            <div class="flex-1 min-w-[300px]">
              <h3 class="text-3xl font-semibold mb-4">{{ m.applications() }}</h3>
              <div class="flex flex-col gap-4">
                <FAQBox v-for="faq in faqs.application" :key="faq.question" :question="faq.question"
                  :answer="faq.answer" />
              </div>
            </div>

            <div class="flex-1 min-w-[300px]">
              <h3 class="text-3xl font-semibold mb-4">{{ m.team() }}</h3>
              <div class="flex flex-col gap-4">
                <FAQBox v-for="faq in faqs.teams" :key="faq.question" :question="faq.question" :answer="faq.answer" />
              </div>
            </div>
          </div>

          <div class="w-full mt-12 py-8 px-4 text-center bg-secondary/70 rounded-xl p-6 lg:p-8 border-2 border-primary">
            <h3 class="text-2xl font-semibold mb-4">{{ m.what_if_i_have_another_question() }}</h3>
            <p v-html="m.what_if_i_have_another_question_description({contacts: getContacts})">
            </p>
          </div>
        </div>
      </section>
    </main>
  </PageLayout>
</template>
