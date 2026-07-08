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
      schedule: {
        day1: {
          date: '8 de Novembre 2025',
          dayName: 'Dissabte',
          events: [
            { time: '08:30', title: 'Registre', description: 'Recepcio auditori de Filosofia i Lletres (UAB)', type: 'registration' },
            { time: '09:00', title: 'Opening Ceremony', description: 'Recepcio auditori de Filosofia i Lletres (UAB)', type: 'ceremony' },
            { time: '11:00', title: 'Coffee-break & Teams Building', description: "Escola d'Enginyeria UAB", type: 'team' },
            { time: '13:30', title: 'Lunch', description: 'Dining Room', type: 'food' },
            { time: '16:00', title: 'Surprise Activity', description: 'Lobby', type: 'workshop' },
            { time: '17:00', title: 'Videogames', description: 'Gaming Zone', type: 'hacking' },
            { time: '17:30', title: 'Coffee-break', description: 'Coffee-break Zone', type: 'food' },
            { time: '20:30', title: 'Dinner', description: 'Dining Room', type: 'food' },
            { time: '22:30', title: 'Karaoke', description: 'Entry', type: 'workshop' },
          ]
        },
        day2: {
          date: '9 de Novembre 2025',
          dayName: 'Diumenge',
          events: [
            { time: '00:00', title: 'Surprise Game', description: 'Gaming Zone', type: 'hacking' },
            { time: '01:30', title: 'Midnight Snack', description: 'Coffee-break Zone', type: 'food' },
            { time: '03:30', title: 'Board Games', description: 'Gaming Zone', type: 'hacking' },
            { time: '09:00', title: 'Breakfast', description: 'Dining Room', type: 'food' },
            { time: '11:00', title: 'End of the Hacking Phase', description: 'Data limit entrega de projectes', type: 'deadline' },
            { time: '11:30', title: 'Coffee-break', description: 'Coffee-break Zone', type: 'food' },
            { time: '12:00', title: 'Project Presentation', description: "Escola d'Enginyeria UAB", type: 'presentation' },
            { time: '14:00', title: 'Awards & Closing Ceremony', description: "Escola d'Enginyeria UAB", type: 'ceremony' },
          ]
        }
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
  methods: {
    getEventTypeColor(type) {
      const colors = {
        registration: 'bg-blue-500',
        ceremony: 'bg-explorer',
        team: 'bg-purple-500',
        hacking: 'bg-primary',
        food: 'bg-orange-500',
        mentoring: 'bg-volunteer',
        workshop: 'bg-pink-500',
        checkpoint: 'bg-gray-500',
        deadline: 'bg-red-500',
        presentation: 'bg-indigo-500',
      }
      return colors[type] || 'bg-gray-400'
    }
  }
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
          <h1 class="font-Goldman text-5xl text-foreground mb-4">Horari {{ edition?.title }}</h1>
          <p class="text-xl text-foreground/70">Mes de 24 hores de hacking intensiu</p>
        </div>
      </section>

      <div class="w-full flex justify-center">
        <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
      </div>

      <!-- Content -->
      <section class="py-12 px-4 sm:px-6 lg:px-8">
        <div class="container mx-auto max-w-5xl text-foreground">

          <!-- Day 1 -->
          <div class="mb-12">
            <div class="flex items-center gap-4 mb-8">
              <div class="bg-primary text-white px-6 py-3 rounded-lg">
                <span class="text-sm font-medium">{{ schedule.day1.dayName }}</span>
                <p class="text-lg font-bold">{{ schedule.day1.date }}</p>
              </div>
              <div class="flex-1 h-1 bg-gradient-to-r from-primary to-transparent rounded"></div>
            </div>

            <div class="space-y-4">
              <div
                v-for="event in schedule.day1.events"
                :key="event.time"
                class="flex gap-4 bg-secondary/30 rounded-xl p-4 border-[2px] border-dashed border-white/30 hover:border-explorer transition-colors"
              >
                <div class="flex-shrink-0 w-20 text-right">
                  <span class="text-2xl font-bold text-primary font-Monoton">{{ event.time }}</span>
                </div>
                <div :class="['w-1 rounded-full', getEventTypeColor(event.type)]"></div>
                <div class="flex-1">
                  <h3 class="font-bold text-lg">{{ event.title }}</h3>
                  <p class="text-foreground/70">{{ event.description }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="w-full flex justify-center mb-12">
            <div class="h-[2px] w-1/2 bg-gradient-to-r from-transparent via-neon-border to-transparent blur-sm"></div>
          </div>

          <!-- Day 2 -->
          <div>
            <div class="flex items-center gap-4 mb-8">
              <div class="bg-explorer text-black px-6 py-3 rounded-lg">
                <span class="text-sm font-medium">{{ schedule.day2.dayName }}</span>
                <p class="text-lg font-bold">{{ schedule.day2.date }}</p>
              </div>
              <div class="flex-1 h-1 bg-gradient-to-r from-explorer to-transparent rounded"></div>
            </div>

            <div class="space-y-4">
              <div
                v-for="event in schedule.day2.events"
                :key="event.time"
                class="flex gap-4 bg-secondary/30 rounded-xl p-4 border-[2px] border-dashed border-white/30 hover:border-explorer transition-colors"
              >
                <div class="flex-shrink-0 w-20 text-right">
                  <span class="text-2xl font-bold text-explorer font-Monoton">{{ event.time }}</span>
                </div>
                <div :class="['w-1 rounded-full', getEventTypeColor(event.type)]"></div>
                <div class="flex-1">
                  <h3 class="font-bold text-lg">{{ event.title }}</h3>
                  <p class="text-foreground/70">{{ event.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </PageLayout>
</template>
