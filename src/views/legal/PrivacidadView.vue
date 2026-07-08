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
            <h1 class="font-Goldman text-3xl lg:text-4xl text-primary mb-8">{{ m.legal_privacidad_title() }}</h1>

            <div class="prose prose-lg max-w-none">
              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_privacidad_responsable_title() }}</h2>
                <div class="overflow-x-auto">
                  <table class="min-w-full border border-gray-200 text-sm">
                    <tbody class="divide-y divide-gray-200">
                      <tr>
                        <td class="px-4 py-3 font-semibold bg-gray-50 w-1/3">{{ m.legal_privacidad_responsable() }}</td>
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
                        <td class="px-4 py-3 font-semibold bg-gray-50">{{ m.legal_privacidad_contacto() }}</td>
                        <td class="px-4 py-3">soporte@uabthehack.cat</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_privacidad_dpd_title() }}</h2>
                <p class="text-gray-600 mb-4">
                  {{ m.legal_privacidad_dpd_text() }}
                </p>
                <p class="text-gray-600">
                  <strong>{{ m.legal_privacidad_dpd_contacto() }}:</strong> <a href="mailto:proteccio.dades@uab.cat" class="text-primary hover:underline">proteccio.dades@uab.cat</a>
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_privacidad_finalidad_title() }}</h2>
                <ul class="list-disc list-inside text-gray-600 space-y-2">
                  <li>{{ m.legal_privacidad_finalidad_1() }}</li>
                  <li>{{ m.legal_privacidad_finalidad_2() }}</li>
                  <li>{{ m.legal_privacidad_finalidad_3() }}</li>
                  <li>{{ m.legal_privacidad_finalidad_4() }}</li>
                  <li>{{ m.legal_privacidad_finalidad_5() }}</li>
                </ul>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_privacidad_base_title() }}</h2>
                <ul class="list-disc list-inside text-gray-600 space-y-2">
                  <li>{{ m.legal_privacidad_base_1() }}</li>
                  <li>{{ m.legal_privacidad_base_2() }}</li>
                  <li>{{ m.legal_privacidad_base_3() }}</li>
                  <li>{{ m.legal_privacidad_base_4() }}</li>
                </ul>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_privacidad_destinatarios_title() }}</h2>
                <p class="text-gray-600 mb-4">
                  {{ m.legal_privacidad_destinatarios_intro() }}
                </p>
                <ul class="list-disc list-inside text-gray-600 space-y-2">
                  <li>{{ m.legal_privacidad_destinatarios_1() }}</li>
                  <li>{{ m.legal_privacidad_destinatarios_2() }}</li>
                  <li>{{ m.legal_privacidad_destinatarios_3() }}</li>
                </ul>
                <p class="text-gray-600 mt-4">
                  {{ m.legal_privacidad_destinatarios_note() }}
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_privacidad_conservacion_title() }}</h2>
                <p class="text-gray-600">
                  {{ m.legal_privacidad_conservacion_text() }}
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_privacidad_derechos_title() }}</h2>
                <p class="text-gray-600 mb-4">
                  {{ m.legal_privacidad_derechos_intro() }}
                </p>
                <ul class="list-disc list-inside text-gray-600 space-y-2">
                  <li>{{ m.legal_privacidad_derecho_acceso() }}</li>
                  <li>{{ m.legal_privacidad_derecho_rectificacion() }}</li>
                  <li>{{ m.legal_privacidad_derecho_supresion() }}</li>
                  <li>{{ m.legal_privacidad_derecho_limitacion() }}</li>
                  <li>{{ m.legal_privacidad_derecho_portabilidad() }}</li>
                  <li>{{ m.legal_privacidad_derecho_oposicion() }}</li>
                </ul>
                <p class="text-gray-600 mt-4">
                  {{ m.legal_privacidad_derechos_ejercer() }} <a href="mailto:soporte@uabthehack.cat" class="text-primary hover:underline">soporte@uabthehack.cat</a> {{ m.legal_privacidad_derechos_indicando() }}
                </p>
                <p class="text-gray-600 mt-4">
                  {{ m.legal_privacidad_derechos_aepd() }} (<a href="https://www.aepd.es" target="_blank" class="text-primary hover:underline">www.aepd.es</a>) {{ m.legal_privacidad_derechos_aepd_si() }}
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_privacidad_seguridad_title() }}</h2>
                <p class="text-gray-600 mb-4">
                  {{ m.legal_privacidad_seguridad_intro() }}
                </p>
                <ul class="list-disc list-inside text-gray-600 space-y-2">
                  <li>{{ m.legal_privacidad_seguridad_1() }}</li>
                  <li>{{ m.legal_privacidad_seguridad_2() }}</li>
                  <li>{{ m.legal_privacidad_seguridad_3() }}</li>
                  <li>{{ m.legal_privacidad_seguridad_4() }}</li>
                </ul>
              </section>

              <section>
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_privacidad_actualizacion_title() }}</h2>
                <p class="text-gray-600">
                  {{ m.legal_privacidad_actualizacion_text() }}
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
