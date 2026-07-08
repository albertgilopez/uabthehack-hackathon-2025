<script setup>
import PageLayout from '@/layouts/PageLayout.vue'
import { RouterLink } from 'vue-router'
import { m } from '@/paraglide/messages'

const legalLinks = [
  { path: '/legal/aviso-legal', labelKey: 'legal_nav_aviso' },
  { path: '/legal/privacidad', labelKey: 'legal_nav_privacidad' },
  { path: '/legal/cookies', labelKey: 'legal_nav_cookies' },
  { path: '/legal/terminos', labelKey: 'legal_nav_terminos' },
  { path: '/legal/precios', labelKey: 'legal_nav_precios' },
]
</script>

<template>
  <PageLayout>
    <main class="min-h-screen bg-secondary/30 pt-28 pb-16">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-4xl mx-auto">
          <!-- Legal Navigation -->
          <nav class="mb-8">
            <div class="flex flex-wrap gap-2 justify-center">
              <RouterLink
                v-for="link in legalLinks"
                :key="link.path"
                :to="link.path"
                class="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                :class="$route.path === link.path ? 'bg-primary text-white' : 'bg-white text-gray-600 hover:bg-gray-100'"
              >
                {{ m[link.labelKey]() }}
              </RouterLink>
            </div>
          </nav>

          <!-- Content -->
          <article class="bg-white rounded-2xl shadow-lg p-8 lg:p-12">
            <h1 class="font-Goldman text-3xl lg:text-4xl text-primary mb-8">{{ m.legal_terminos_title() }}</h1>

            <div class="prose prose-lg max-w-none">
              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_terminos_intro_title() }}</h2>
                <p class="text-gray-600">
                  {{ m.legal_terminos_intro_text1() }}
                </p>
                <p class="text-gray-600 mt-4">
                  {{ m.legal_terminos_intro_text2() }}
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_terminos_objeto_title() }}</h2>
                <p class="text-gray-600">
                  {{ m.legal_terminos_objeto_text1() }}
                </p>
                <p class="text-gray-600 mt-4">
                  {{ m.legal_terminos_objeto_text2() }}
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_terminos_requisitos_title() }}</h2>
                <p class="text-gray-600 mb-4">{{ m.legal_terminos_requisitos_intro() }}</p>
                <ul class="list-disc list-inside text-gray-600 space-y-2">
                  <li>{{ m.legal_terminos_requisitos_1() }}</li>
                  <li>{{ m.legal_terminos_requisitos_2() }}</li>
                  <li>{{ m.legal_terminos_requisitos_3() }}</li>
                  <li>{{ m.legal_terminos_requisitos_4() }}</li>
                  <li>{{ m.legal_terminos_requisitos_5() }}</li>
                </ul>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_terminos_inscripcion_title() }}</h2>
                <p class="text-gray-600 mb-4">
                  {{ m.legal_terminos_inscripcion_text() }}
                </p>
                <ul class="list-disc list-inside text-gray-600 space-y-2">
                  <li>{{ m.legal_terminos_inscripcion_1() }}</li>
                  <li>{{ m.legal_terminos_inscripcion_2() }}</li>
                  <li>{{ m.legal_terminos_inscripcion_3() }}</li>
                  <li>{{ m.legal_terminos_inscripcion_4() }}</li>
                </ul>
                <p class="text-gray-600 mt-4">
                  {{ m.legal_terminos_inscripcion_confirmacion() }}
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_terminos_cancelacion_title() }}</h2>
                <p class="text-gray-600 mb-4">
                  {{ m.legal_terminos_cancelacion_text1() }}
                </p>
                <p class="text-gray-600">
                  {{ m.legal_terminos_cancelacion_text2() }} <a href="mailto:soporte@uabthehack.cat" class="text-primary hover:underline">soporte@uabthehack.cat</a> {{ m.legal_terminos_cancelacion_text3() }}
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_terminos_propiedad_title() }}</h2>
                <p class="text-gray-600 mb-4">
                  {{ m.legal_terminos_propiedad_intro() }}
                </p>
                <ul class="list-disc list-inside text-gray-600 space-y-2">
                  <li>{{ m.legal_terminos_propiedad_1() }}</li>
                  <li>{{ m.legal_terminos_propiedad_2() }}</li>
                </ul>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_terminos_conducta_title() }}</h2>
                <p class="text-gray-600 mb-4">
                  {{ m.legal_terminos_conducta_intro() }}
                </p>
                <ul class="list-disc list-inside text-gray-600 space-y-2">
                  <li>{{ m.legal_terminos_conducta_1() }}</li>
                  <li>{{ m.legal_terminos_conducta_2() }}</li>
                  <li>{{ m.legal_terminos_conducta_3() }}</li>
                  <li>{{ m.legal_terminos_conducta_4() }}</li>
                  <li>{{ m.legal_terminos_conducta_5() }}</li>
                  <li>{{ m.legal_terminos_conducta_6() }}</li>
                </ul>
                <p class="text-gray-600 mt-4 font-semibold">
                  {{ m.legal_terminos_conducta_warning() }}
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_terminos_imagen_title() }}</h2>
                <p class="text-gray-600 mb-4">
                  {{ m.legal_terminos_imagen_intro() }}
                </p>
                <ul class="list-disc list-inside text-gray-600 space-y-2">
                  <li>{{ m.legal_terminos_imagen_1() }}</li>
                  <li>{{ m.legal_terminos_imagen_2() }}</li>
                  <li>{{ m.legal_terminos_imagen_3() }}</li>
                  <li>{{ m.legal_terminos_imagen_4() }}</li>
                </ul>
                <p class="text-gray-600 mt-4">
                  {{ m.legal_terminos_imagen_note() }}
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_terminos_responsabilidad_title() }}</h2>
                <p class="text-gray-600 mb-4">
                  {{ m.legal_terminos_responsabilidad_intro() }}
                </p>
                <ul class="list-disc list-inside text-gray-600 space-y-2">
                  <li>{{ m.legal_terminos_responsabilidad_1() }}</li>
                  <li>{{ m.legal_terminos_responsabilidad_2() }}</li>
                  <li>{{ m.legal_terminos_responsabilidad_3() }}</li>
                </ul>
                <p class="text-gray-600 mt-4">
                  {{ m.legal_terminos_responsabilidad_note() }}
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_terminos_proteccion_title() }}</h2>
                <p class="text-gray-600">
                  {{ m.legal_terminos_proteccion_text() }} <RouterLink to="/legal/privacidad" class="text-primary hover:underline">{{ m.legal_terminos_proteccion_link() }}</RouterLink>.
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_terminos_modificaciones_title() }}</h2>
                <p class="text-gray-600">
                  {{ m.legal_terminos_modificaciones_text() }}
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_terminos_conflictos_title() }}</h2>
                <p class="text-gray-600">
                  {{ m.legal_terminos_conflictos_text() }}
                </p>
              </section>

              <section>
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_terminos_aceptacion_title() }}</h2>
                <p class="text-gray-600">
                  {{ m.legal_terminos_aceptacion_text1() }}
                </p>
                <p class="text-gray-600 mt-4 font-semibold">
                  {{ m.legal_terminos_aceptacion_text2() }}
                </p>
              </section>
            </div>

            <div class="mt-8 pt-8 border-t border-gray-200 text-sm text-gray-500">
              <p>{{ m.legal_last_update() }}: {{ m.january() }} 2026</p>
            </div>
          </article>
        </div>
      </div>
    </main>
  </PageLayout>
</template>
