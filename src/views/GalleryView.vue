<script setup>
import { ref, onMounted, computed } from 'vue'
import PageLayout from '@/layouts/PageLayout.vue'
import { m } from '@/paraglide/messages'
import { getFlickrPhotos } from '@/services/flickr'
import { getPhotoUrl, FLICKR_CONFIG } from '@/config/flickr'

const photos = ref([])
const loading = ref(true)
const error = ref(null)
const selectedPhoto = ref(null)
const visibleCount = ref(50)

const totalPhotos = computed(() => photos.value.length)

const visiblePhotos = computed(() => photos.value.slice(0, visibleCount.value))

const hasMore = computed(() => visibleCount.value < totalPhotos.value)

const loadMore = () => {
  visibleCount.value = Math.min(visibleCount.value + 50, totalPhotos.value)
}

const openLightbox = (photo) => {
  selectedPhoto.value = photo
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  selectedPhoto.value = null
  document.body.style.overflow = 'auto'
}

const navigatePhoto = (direction) => {
  if (!selectedPhoto.value) return
  const currentIndex = photos.value.findIndex(p => p.id === selectedPhoto.value.id)
  let newIndex = currentIndex + direction
  if (newIndex < 0) newIndex = photos.value.length - 1
  if (newIndex >= photos.value.length) newIndex = 0
  selectedPhoto.value = photos.value[newIndex]
}

onMounted(async () => {
  try {
    const fetchedPhotos = await getFlickrPhotos()
    photos.value = fetchedPhotos
  } catch (e) {
    error.value = 'Error loading photos'
    console.error(e)
  } finally {
    loading.value = false
  }
})

// Keyboard navigation for lightbox
const handleKeydown = (e) => {
  if (!selectedPhoto.value) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowLeft') navigatePhoto(-1)
  if (e.key === 'ArrowRight') navigatePhoto(1)
}

if (typeof window !== 'undefined') {
  window.addEventListener('keydown', handleKeydown)
}
</script>

<template>
  <PageLayout>
    <main class="min-h-screen bg-secondary/30 pt-28 sm:pt-24 pb-16">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Header -->
        <div class="text-center mb-12">
          <h1 class="font-Goldman text-4xl sm:text-5xl lg:text-6xl text-foreground mb-4">
            {{ m.gallery() }}
          </h1>
          <p class="text-lg text-foreground/70 max-w-2xl mx-auto">
            Reviu els millors moments de THE HACK 2025. Mes de 600 fotografies de l'aventura pirata.
          </p>
          <div class="flex items-center justify-center gap-4 mt-6">
            <span class="px-4 py-2 bg-explorer/20 text-explorer rounded-full font-bold">
              {{ totalPhotos }} fotos
            </span>
            <a
              :href="FLICKR_CONFIG.albumUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="px-4 py-2 bg-primary/10 text-primary rounded-full font-medium hover:bg-primary/20 transition-colors"
            >
              Veure a Flickr
            </a>
          </div>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="flex flex-col items-center justify-center py-20">
          <div class="animate-spin rounded-full h-16 w-16 border-b-2 border-explorer mb-4"></div>
          <p class="text-gray-600">Carregant galeria...</p>
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="flex flex-col items-center justify-center py-20">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-gray-600">{{ error }}</p>
          <a
            :href="FLICKR_CONFIG.albumUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-4 px-6 py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Veure galeria a Flickr
          </a>
        </div>

        <!-- Photo Grid -->
        <div v-else>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            <div
              v-for="photo in visiblePhotos"
              :key="photo.id"
              class="aspect-square rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
              @click="openLightbox(photo)"
            >
              <img
                :src="getPhotoUrl(photo, 'm')"
                :alt="photo.title"
                class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                loading="lazy"
              />
            </div>
          </div>

          <!-- Load More Button -->
          <div v-if="hasMore" class="text-center mt-12">
            <button
              @click="loadMore"
              class="px-8 py-4 bg-primary text-white rounded-full font-bold text-lg hover:bg-primary/90 transition-colors"
            >
              Carregar mes fotos ({{ visibleCount }} de {{ totalPhotos }})
            </button>
          </div>

          <!-- All Loaded Message -->
          <div v-else class="text-center mt-12">
            <p class="text-gray-500">Has vist totes les {{ totalPhotos }} fotos!</p>
          </div>
        </div>
      </div>
    </main>

    <!-- Lightbox -->
    <Teleport to="body">
      <div
        v-if="selectedPhoto"
        class="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
        @click.self="closeLightbox"
      >
        <!-- Close Button -->
        <button
          @click="closeLightbox"
          class="absolute top-4 right-4 text-white hover:text-explorer transition-colors z-10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <!-- Previous Button -->
        <button
          @click="navigatePhoto(-1)"
          class="absolute left-4 text-white hover:text-explorer transition-colors z-10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <!-- Image -->
        <img
          :src="getPhotoUrl(selectedPhoto, 'b')"
          :alt="selectedPhoto.title"
          class="max-h-[90vh] max-w-[90vw] object-contain"
        />

        <!-- Next Button -->
        <button
          @click="navigatePhoto(1)"
          class="absolute right-4 text-white hover:text-explorer transition-colors z-10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <!-- Photo Title -->
        <div class="absolute bottom-4 left-4 right-4 text-center">
          <p class="text-white text-lg">{{ selectedPhoto.title }}</p>
        </div>
      </div>
    </Teleport>
  </PageLayout>
</template>
