<script setup>
import { getAllEditions } from '@/config/editions'
import PageLayout from '@/layouts/PageLayout.vue'
import { RouterLink } from 'vue-router'

const editions = getAllEditions()
</script>

<template>
  <PageLayout>
    <main class="min-h-screen bg-secondary/30 pt-28 sm:pt-24 pb-16">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-12">
          <h1 class="font-Goldman text-4xl sm:text-5xl lg:text-6xl text-foreground mb-4">
            Edicions
          </h1>
          <p class="text-lg text-foreground/70 max-w-2xl mx-auto">
            Explora la historia de THE HACK i descobreix les aventures tecnologiques de cada any.
          </p>
        </div>

        <!-- Editions Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <RouterLink
            v-for="edition in editions"
            :key="edition.year"
            :to="`/ediciones/${edition.year}`"
            class="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            <!-- Cover Image -->
            <div class="aspect-video relative overflow-hidden">
              <img
                :src="edition.coverImage"
                :alt="edition.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div class="absolute bottom-4 left-4 right-4">
                <span
                  v-if="edition.status === 'completed'"
                  class="inline-block px-3 py-1 bg-explorer/90 text-black text-xs font-bold rounded-full mb-2"
                >
                  Finalitzada
                </span>
                <h2 class="text-white font-Goldman text-2xl">{{ edition.title }}</h2>
              </div>
            </div>

            <!-- Content -->
            <div class="p-6">
              <p class="text-gray-500 text-sm mb-4">{{ edition.date }}</p>

              <!-- Stats -->
              <div class="grid grid-cols-2 gap-4">
                <div class="text-center">
                  <span class="block text-2xl font-bold text-explorer">{{ edition.stats.participants }}+</span>
                  <span class="text-xs text-gray-500 uppercase">Participants</span>
                </div>
                <div class="text-center">
                  <span class="block text-2xl font-bold text-explorer">{{ edition.stats.projects }}+</span>
                  <span class="text-xs text-gray-500 uppercase">Projectes</span>
                </div>
              </div>
            </div>
          </RouterLink>
        </div>
      </div>
    </main>
  </PageLayout>
</template>
