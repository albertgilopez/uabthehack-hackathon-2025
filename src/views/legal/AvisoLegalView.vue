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
            <h1 class="font-Goldman text-3xl lg:text-4xl text-primary mb-8">{{ m.legal_aviso_title() }}</h1>

            <div class="prose prose-lg max-w-none">
              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_aviso_datos_title() }}</h2>
                <div class="overflow-x-auto">
                  <table class="min-w-full border border-gray-200 text-sm">
                    <tbody class="divide-y divide-gray-200">
                      <tr>
                        <td class="px-4 py-3 font-semibold bg-gray-50 w-1/3">{{ m.legal_aviso_titular() }}</td>
                        <td class="px-4 py-3">{{ m.legal_aviso_uab() }}</td>
                      </tr>
                      <tr>
                        <td class="px-4 py-3 font-semibold bg-gray-50">{{ m.legal_aviso_cif() }}</td>
                        <td class="px-4 py-3">Q-0818002-H</td>
                      </tr>
                      <tr>
                        <td class="px-4 py-3 font-semibold bg-gray-50">{{ m.legal_aviso_domicilio() }}</td>
                        <td class="px-4 py-3">{{ m.legal_aviso_uab_address() }}</td>
                      </tr>
                      <tr>
                        <td class="px-4 py-3 font-semibold bg-gray-50">{{ m.legal_aviso_email() }}</td>
                        <td class="px-4 py-3">soporte@uabthehack.cat</td>
                      </tr>
                      <tr>
                        <td class="px-4 py-3 font-semibold bg-gray-50">{{ m.legal_aviso_registro() }}</td>
                        <td class="px-4 py-3">{{ m.legal_aviso_uab_registro() }}</td>
                      </tr>
                      <tr>
                        <td class="px-4 py-3 font-semibold bg-gray-50">{{ m.legal_aviso_organizador() }}</td>
                        <td class="px-4 py-3">{{ m.legal_aviso_consell() }}</td>
                      </tr>
                      <tr>
                        <td class="px-4 py-3 font-semibold bg-gray-50">{{ m.legal_aviso_evento() }}</td>
                        <td class="px-4 py-3">{{ m.legal_aviso_hackathon() }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_aviso_objeto_title() }}</h2>
                <p class="text-gray-600">
                  {{ m.legal_aviso_objeto_text() }}
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_aviso_propiedad_title() }}</h2>
                <p class="text-gray-600">
                  {{ m.legal_aviso_propiedad_text() }}
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_aviso_responsabilidad_title() }}</h2>
                <p class="text-gray-600 mb-4">
                  {{ m.legal_aviso_responsabilidad_text() }}
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_aviso_jurisdiccion_title() }}</h2>
                <p class="text-gray-600">
                  {{ m.legal_aviso_jurisdiccion_text() }}
                </p>
              </section>

              <section>
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_aviso_contacto_title() }}</h2>
                <p class="text-gray-600">
                  {{ m.legal_aviso_contacto_text() }} <a href="mailto:soporte@uabthehack.cat" class="text-primary hover:underline">soporte@uabthehack.cat</a>.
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
