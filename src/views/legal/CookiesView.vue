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
            <h1 class="font-Goldman text-3xl lg:text-4xl text-primary mb-8">{{ m.legal_cookies_title() }}</h1>

            <div class="prose prose-lg max-w-none">
              <p class="text-gray-600 mb-6">
                {{ m.legal_cookies_intro() }}
              </p>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_cookies_que_son_title() }}</h2>
                <p class="text-gray-600">
                  {{ m.legal_cookies_que_son_text() }}
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_cookies_utilizamos_title() }}</h2>
                <div class="bg-explorer/10 border border-explorer/30 rounded-lg p-4 mb-4">
                  <p class="text-gray-700 font-semibold">
                    {{ m.legal_cookies_utilizamos_aviso() }}
                  </p>
                </div>

                <div class="overflow-x-auto">
                  <table class="min-w-full border border-gray-200 text-sm">
                    <thead class="bg-gray-50">
                      <tr>
                        <th class="px-4 py-3 text-left font-semibold">{{ m.legal_cookies_tabla_cookie() }}</th>
                        <th class="px-4 py-3 text-left font-semibold">{{ m.legal_cookies_tabla_finalidad() }}</th>
                        <th class="px-4 py-3 text-left font-semibold">{{ m.legal_cookies_tabla_duracion() }}</th>
                        <th class="px-4 py-3 text-left font-semibold">{{ m.legal_cookies_tabla_tipo() }}</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
                      <tr>
                        <td class="px-4 py-3 font-mono text-sm">paraglide_locale</td>
                        <td class="px-4 py-3">{{ m.legal_cookies_paraglide_finalidad() }}</td>
                        <td class="px-4 py-3">{{ m.legal_cookies_paraglide_duracion() }}</td>
                        <td class="px-4 py-3"><span class="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">{{ m.legal_cookies_paraglide_tipo() }}</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_cookies_terceros_title() }}</h2>
                <div class="bg-primary/10 border border-primary/30 rounded-lg p-4">
                  <p class="text-gray-700">
                    {{ m.legal_cookies_terceros_text() }}
                  </p>
                </div>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_cookies_desactivar_title() }}</h2>
                <p class="text-gray-600 mb-4">
                  {{ m.legal_cookies_desactivar_text() }}
                </p>
                <ul class="list-disc list-inside text-gray-600 space-y-2">
                  <li><a href="https://support.google.com/chrome/answer/95647" target="_blank" class="text-primary hover:underline">Google Chrome</a></li>
                  <li><a href="https://support.mozilla.org/ca/kb/habiliteu-i-inhabiliteu-les-galetes" target="_blank" class="text-primary hover:underline">Mozilla Firefox</a></li>
                  <li><a href="https://support.apple.com/ca-es/guide/safari/sfri11471/mac" target="_blank" class="text-primary hover:underline">Safari</a></li>
                  <li><a href="https://support.microsoft.com/ca-es/microsoft-edge/eliminar-les-galetes-a-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" class="text-primary hover:underline">Microsoft Edge</a></li>
                </ul>
              </section>

              <section>
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_cookies_mas_info_title() }}</h2>
                <p class="text-gray-600">
                  {{ m.legal_cookies_mas_info_text() }} <a href="mailto:soporte@uabthehack.cat" class="text-primary hover:underline">soporte@uabthehack.cat</a>.
                </p>
                <p class="text-gray-600 mt-2">
                  <strong>{{ m.legal_cookies_responsable() }}:</strong> {{ m.legal_aviso_uab() }}.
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
