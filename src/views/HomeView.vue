<script>
import PageLayout from '@/layouts/PageLayout.vue'
import BannerImage from '/images/banner-linkedin-olas.png'
import { config } from '@/config/config'
import { faqs } from '@/config/faqs'
import CompanyBox from '@/components/CompanyBox.vue'
import FAQBox from '@/components/FAQBox.vue'
import { m } from '@/paraglide/messages'
import { RouterLink } from 'vue-router'
import { getFeaturedPhotos } from '@/services/flickr'
import { getPhotoUrl } from '@/config/flickr'

export default {
  components: {
    PageLayout,
    CompanyBox,
    FAQBox,
    RouterLink,
  },
  data() {
    return {
      BannerImage,
      config,
      m,
      faqs,
      photos: [],
      loadingPhotos: true,
      stats: {
        participants: 200,
        projects: 50,
        hours: 32,
        mentors: 20
      }
    }
  },
  computed: {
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
    }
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
    <!-- Hero Section - Event Closure -->
    <div class="relative min-h-screen">
      <!-- Background Image -->
      <div class="absolute inset-0 w-full h-full">
        <img
          :src="BannerImage"
          alt="Pirates Theme Banner"
          class="w-full h-full object-cover"
        />
        <!-- Overlay gradient for better text readability -->
        <div class="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60"></div>
      </div>

      <div class="w-full min-h-full flex flex-col justify-between relative z-10">
        <section class="flex flex-col justify-center items-center min-h-screen px-6 pt-32 pb-20 sm:pt-40 lg:py-32 text-center">
          <div class="flex flex-col justify-center items-center max-w-6xl mx-auto">
            <!-- Thank You Badge -->
            <span class="inline-block px-6 py-2 bg-explorer/90 text-black rounded-full text-lg font-bold mb-6">
              {{ m.home_thanks_everyone() }}
            </span>

            <div class="flex flex-col px-4 py-6 sm:py-10 lg:py-12 font-Monoton">
              <h1 class="font-bold text-foreground text-[42px] sm:text-[60px] md:text-[68px] leading-[1] lg:text-9xl">
                UAB <span class="text-shadow-black text-neon-border">THE HACK</span>
              </h1>
              <h2 class="font-bold text-2xl sm:text-4xl md:text-5xl text-shadow-black lg:text-6xl text-neon-border mt-4">
                2025
              </h2>
            </div>

            <p class="text-xl sm:text-2xl text-white/90 max-w-2xl mb-8">
              {{ m.home_adventure_ended() }}
            </p>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 pointer-events-auto">
              <RouterLink
                to="/ediciones/2025"
                class="font-bold text-lg sm:text-xl px-8 py-4 bg-neon-border text-secondary rounded-lg hover:bg-explorer/90 transition-colors"
              >
                {{ m.home_discover_edition() }}
              </RouterLink>
              <RouterLink
                to="/galeria"
                class="font-bold text-lg sm:text-xl px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white/10 transition-colors"
              >
                {{ m.home_view_gallery() }}
              </RouterLink>
            </div>
          </div>

          <!-- Scroll indicator -->
          <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </section>
      </div>
    </div>

    <div class="w-full flex justify-center">
      <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
    </div>

    <!-- Stats Section -->
    <section id="stats" class="w-full py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-4xl sm:text-5xl font-bold font-Goldman text-gray-900">{{ m.home_stats_title() }}</h2>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div class="text-center">
            <span class="block text-5xl sm:text-6xl font-bold text-explorer">{{ stats.participants }}+</span>
            <span class="text-gray-500 uppercase text-sm font-medium">{{ m.home_stats_participants() }}</span>
          </div>
          <div class="text-center">
            <span class="block text-5xl sm:text-6xl font-bold text-explorer">{{ stats.projects }}+</span>
            <span class="text-gray-500 uppercase text-sm font-medium">{{ m.home_stats_projects() }}</span>
          </div>
          <div class="text-center">
            <span class="block text-5xl sm:text-6xl font-bold text-explorer">{{ stats.hours }}</span>
            <span class="text-gray-500 uppercase text-sm font-medium">{{ m.home_stats_hours() }}</span>
          </div>
          <div class="text-center">
            <span class="block text-5xl sm:text-6xl font-bold text-explorer">{{ stats.mentors }}+</span>
            <span class="text-gray-500 uppercase text-sm font-medium">{{ m.home_stats_mentors() }}</span>
          </div>
        </div>
      </div>
    </section>

    <div class="w-full flex justify-center">
      <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
    </div>

    <!-- Gallery Preview Section -->
    <section id="gallery-preview" class="w-full py-16 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div class="container mx-auto max-w-6xl">
        <div class="text-center mb-12">
          <h2 class="text-4xl sm:text-5xl font-bold font-Goldman text-foreground">{{ m.home_moments_title() }}</h2>
          <p class="text-xl text-foreground/70 mt-4">{{ m.home_moments_subtitle() }}</p>
        </div>

        <!-- Loading State -->
        <div v-if="loadingPhotos" class="flex justify-center py-12">
          <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-explorer"></div>
        </div>

        <!-- Photo Grid -->
        <div v-else class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div
            v-for="(photo, index) in photos"
            :key="photo.id"
            :class="[
              'rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow',
              index === 0 ? 'col-span-2 row-span-2' : ''
            ]"
          >
            <img
              :src="getPhotoUrl(photo, index === 0 ? 'b' : 'm')"
              :alt="photo.title"
              class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>

        <!-- View All Button -->
        <div class="text-center mt-12">
          <RouterLink
            to="/galeria"
            class="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary/90 transition-colors"
          >
            {{ m.home_view_all_photos() }} (609+)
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

    <!-- Sponsors Section -->
    <section id="sponsors-partners" class="w-full py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div class="w-full max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-4xl sm:text-5xl font-bold mb-4 font-Goldman text-gray-900">{{ m.sponsors() }} & {{ m.partners() }}</h2>
          <p class="text-lg text-gray-600">{{ m.home_sponsors_thanks() }}</p>
        </div>

        <div class="mt-12">
          <h3 class="text-3xl font-bold mb-8 font-Goldman text-gray-800 text-center">{{ m.sponsors() }}</h3>
          <div class="flex flex-row flex-wrap items-center justify-center gap-10 mb-16">
            <CompanyBox v-for="sponsor in config.sponsors" :key="sponsor.name" :name="sponsor.name"
              :image="sponsor.image" :link="sponsor.link" size="large" />
          </div>
          <h3 class="text-3xl font-bold mb-8 font-Goldman text-gray-800 text-center">{{ m.partners() }}</h3>
          <div class="flex flex-row flex-wrap items-center justify-center gap-10 mb-8">
            <CompanyBox v-for="partner in config.partners" :key="partner.name" :name="partner.name"
              :image="partner.image" :link="partner.link" size="small" />
          </div>
        </div>
      </div>
    </section>

    <div class="w-full flex justify-center">
      <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
    </div>

    <!-- Edition CTA Section -->
    <section id="edition-cta" class="w-full py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary to-primary/80">
      <div class="container mx-auto max-w-4xl text-center text-white">
        <h2 class="text-4xl sm:text-5xl font-bold font-Goldman mb-6">{{ m.home_explore_edition_title() }}</h2>
        <p class="text-xl text-white/80 mb-8">
          {{ m.home_explore_edition_text() }}
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <RouterLink
            to="/ediciones/2025"
            class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-explorer text-black rounded-lg font-bold text-lg hover:bg-explorer/90 transition-colors"
          >
            {{ m.home_view_edition() }}
          </RouterLink>
          <RouterLink
            to="/ediciones"
            class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold text-lg hover:bg-white/10 transition-colors"
          >
            {{ m.home_all_editions() }}
          </RouterLink>
        </div>
      </div>
    </section>

    <div class="w-full flex justify-center">
      <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
    </div>

    <!-- FAQs Section -->
    <section id="faqs" class="w-full py-16 px-4 sm:px-6 lg:px-8">
      <div class="w-full text-foreground max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-4xl sm:text-5xl font-bold font-Goldman">{{ m.faqs() }}</h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <div>
            <h3 class="text-xl sm:text-2xl font-semibold mb-4">{{ m.about_uab_the_hack() }}</h3>
            <div class="flex flex-col gap-4">
              <FAQBox v-for="faq in faqs.aboutUabTheHack" :key="faq.question" :question="faq.question"
                :answer="faq.answer" />
            </div>
          </div>

          <div>
            <h3 class="text-xl sm:text-2xl font-semibold mb-4">{{ m.applications() }}</h3>
            <div class="flex flex-col gap-4">
              <FAQBox v-for="faq in faqs.application" :key="faq.question" :question="faq.question"
                :answer="faq.answer" />
            </div>
          </div>

          <div>
            <h3 class="text-xl sm:text-2xl font-semibold mb-4">{{ m.team() }}</h3>
            <div class="flex flex-col gap-4">
              <FAQBox v-for="faq in faqs.teams" :key="faq.question" :question="faq.question" :answer="faq.answer" />
            </div>
          </div>
        </div>

        <div class="w-full mt-8 sm:mt-12 py-6 sm:py-8 px-4 text-center bg-secondary/70 rounded-xl p-4 sm:p-6 lg:p-8 border-2 border-primary">
          <h3 class="text-xl sm:text-2xl font-semibold mb-4">{{ m.what_if_i_have_another_question() }}</h3>
          <p class="text-sm sm:text-base" v-html="m.what_if_i_have_another_question_description({contacts: getContacts})">
          </p>
        </div>
      </div>
    </section>
  </PageLayout>
</template>

<style>
.neon-button::before {
  content: '';
  position: absolute;
  top: -2px;
  left: 50%;
  height: calc(100% + 4px);
  width: 0;
  background: linear-gradient(90deg, transparent, #44ffc2, #44ffc2, #44ffc2, transparent);
  filter: blur(8px);
  transform-origin: center center;
  transform: translateX(-50%) scaleX(0);
  animation: neon-wave 3s ease-in-out infinite;
  z-index: -1;
}

@keyframes neon-wave {

  0%,
  100% {
    width: 0;
    transform: translateX(-50%) scaleX(0);
    opacity: 0;
  }

  50% {
    width: 200%;
    transform: translateX(-50%) scaleX(1);
    opacity: 1;
  }
}

.neon-button:hover {
  box-shadow:
    0 0 10px #44ffc2,
    0 0 20px #44ffc2;
}

.colorBox {
  z-index: 2;
  filter: brightness(1.1);
  transition: 2s ease;
  position: relative;
  margin: 0;
  background: transparent;
}

.colorBox:hover {
  background: #44ffc2;
  transition-duration: 0s;
}

/* Animation removed - using static image */
</style>
