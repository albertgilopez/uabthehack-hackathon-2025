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
            <h1 class="font-Goldman text-3xl lg:text-4xl text-primary mb-8">{{ m.legal_precios_title() }}</h1>

            <div class="prose prose-lg max-w-none">
              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_precios_info_title() }}</h2>
                <p class="text-gray-600">
                  {{ m.legal_precios_info_text() }}
                </p>
                <div class="bg-explorer/10 border border-explorer/30 rounded-lg p-4 mt-4">
                  <p class="text-gray-700 font-semibold text-center">
                    {{ m.legal_precios_gratuito() }}
                  </p>
                </div>
              </section>

              <!-- Pricing Cards -->
              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-6">{{ m.legal_precios_tipos_title() }}</h2>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose">
                  <!-- Exploradors -->
                  <div class="border-2 border-explorer rounded-2xl p-6 bg-explorer/5">
                    <div class="text-center">
                      <h3 class="font-bold text-xl mb-2">{{ m.legal_precios_exploradores() }}</h3>
                      <p class="text-gray-600 text-sm mb-4">{{ m.legal_precios_exploradores_desc() }}</p>
                      <div class="text-4xl font-bold text-explorer mb-4">{{ m.legal_precios_gratuito_label() }}</div>
                    </div>
                    <ul class="mt-6 space-y-3 text-sm">
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-explorer flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_exp_1() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-explorer flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_exp_2() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-explorer flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_exp_3() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-explorer flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_exp_4() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-explorer flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_exp_5() }}</span>
                      </li>
                    </ul>
                  </div>

                  <!-- Voluntaris -->
                  <div class="border-2 border-volunteer rounded-2xl p-6 bg-volunteer/5">
                    <div class="text-center">
                      <h3 class="font-bold text-xl mb-2">{{ m.legal_precios_voluntarios() }}</h3>
                      <p class="text-gray-600 text-sm mb-4">{{ m.legal_precios_voluntarios_desc() }}</p>
                      <div class="text-4xl font-bold text-volunteer mb-4">{{ m.legal_precios_gratuito_label() }}</div>
                    </div>
                    <ul class="mt-6 space-y-3 text-sm">
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-volunteer flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_vol_1() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-volunteer flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_vol_2() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-volunteer flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_vol_3() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-volunteer flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_vol_4() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-volunteer flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_vol_5() }}</span>
                      </li>
                    </ul>
                  </div>

                  <!-- Mentors -->
                  <div class="border-2 border-primary rounded-2xl p-6 bg-primary/5">
                    <div class="text-center">
                      <h3 class="font-bold text-xl mb-2">{{ m.legal_precios_mentores() }}</h3>
                      <p class="text-gray-600 text-sm mb-4">{{ m.legal_precios_mentores_desc() }}</p>
                      <div class="text-4xl font-bold text-primary mb-4">{{ m.legal_precios_gratuito_label() }}</div>
                    </div>
                    <ul class="mt-6 space-y-3 text-sm">
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_men_1() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_men_2() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_men_3() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_men_4() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_men_5() }}</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              <!-- Sponsor Pricing Cards -->
              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-6">{{ m.legal_precios_sponsors_title() }}</h2>
                <p class="text-gray-600 mb-6">
                  {{ m.legal_precios_sponsors_intro() }}
                </p>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 not-prose">
                  <!-- Bronze -->
                  <div class="border-2 border-amber-600 rounded-2xl p-6 bg-amber-50">
                    <div class="text-center">
                      <span class="inline-block px-3 py-1 bg-amber-600 text-white text-xs font-bold rounded-full mb-2">{{ m.legal_precios_bronze_tipo() }}</span>
                      <h3 class="font-bold text-xl mb-2">{{ m.legal_precios_bronze() }}</h3>
                      <div class="text-3xl font-bold text-amber-600 mb-1">750€</div>
                      <p class="text-gray-500 text-xs">+ IVA</p>
                    </div>
                    <ul class="mt-6 space-y-3 text-sm">
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-amber-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_bronze_1() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-amber-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_bronze_2() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-amber-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_bronze_3() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-amber-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_bronze_4() }}</span>
                      </li>
                    </ul>
                  </div>

                  <!-- Plata -->
                  <div class="border-2 border-gray-400 rounded-2xl p-6 bg-gray-50">
                    <div class="text-center">
                      <span class="inline-block px-3 py-1 bg-gray-400 text-white text-xs font-bold rounded-full mb-2">{{ m.legal_precios_plata_tipo() }}</span>
                      <h3 class="font-bold text-xl mb-2">{{ m.legal_precios_plata() }}</h3>
                      <div class="text-3xl font-bold text-gray-500 mb-1">1.500€</div>
                      <p class="text-gray-500 text-xs">+ IVA</p>
                    </div>
                    <p class="text-xs text-gray-500 text-center mt-2 mb-4">{{ m.legal_precios_plata_incluye() }}</p>
                    <ul class="space-y-3 text-sm">
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-gray-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_plata_1() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-gray-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_plata_2() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-gray-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_plata_3() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-gray-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_plata_4() }}</span>
                      </li>
                    </ul>
                  </div>

                  <!-- Or -->
                  <div class="border-2 border-yellow-500 rounded-2xl p-6 bg-yellow-50 relative overflow-hidden">
                    <div class="absolute top-0 right-0 bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">{{ m.legal_precios_oro_recomendado() }}</div>
                    <div class="text-center">
                      <span class="inline-block px-3 py-1 bg-yellow-500 text-white text-xs font-bold rounded-full mb-2">{{ m.legal_precios_oro_tipo() }}</span>
                      <h3 class="font-bold text-xl mb-2">{{ m.legal_precios_oro() }}</h3>
                      <div class="text-3xl font-bold text-yellow-600 mb-1">2.500€</div>
                      <p class="text-gray-500 text-xs">+ IVA {{ m.legal_precios_oro_premio() }}</p>
                    </div>
                    <p class="text-xs text-gray-500 text-center mt-2 mb-4">{{ m.legal_precios_oro_incluye() }}</p>
                    <ul class="space-y-3 text-sm">
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-yellow-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span><strong>{{ m.legal_precios_oro_1() }}</strong></span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-yellow-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_oro_2() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-yellow-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_oro_3() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-yellow-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_oro_4() }}</span>
                      </li>
                      <li class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-yellow-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        <span>{{ m.legal_precios_oro_5() }}</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <p class="text-gray-500 text-sm mt-4 text-center">
                  {{ m.legal_precios_iva_note() }} <a href="mailto:empresas@uabthehack.cat" class="text-primary hover:underline">empresas@uabthehack.cat</a> {{ m.legal_precios_iva_note2() }}
                </p>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_precios_incluido_title() }}</h2>
                <p class="text-gray-600 mb-4">
                  {{ m.legal_precios_incluido_intro() }}
                </p>
                <ul class="list-disc list-inside text-gray-600 space-y-2">
                  <li>{{ m.legal_precios_inc_1() }}</li>
                  <li>{{ m.legal_precios_inc_2() }}</li>
                  <li>{{ m.legal_precios_inc_3() }}</li>
                  <li>{{ m.legal_precios_inc_4() }}</li>
                  <li>{{ m.legal_precios_inc_5() }}</li>
                  <li>{{ m.legal_precios_inc_6() }}</li>
                  <li>{{ m.legal_precios_inc_7() }}</li>
                  <li>{{ m.legal_precios_inc_8() }}</li>
                  <li>{{ m.legal_precios_inc_9() }}</li>
                  <li>{{ m.legal_precios_inc_10() }}</li>
                  <li>{{ m.legal_precios_inc_11() }}</li>
                  <li>{{ m.legal_precios_inc_12() }}</li>
                </ul>
              </section>

              <section class="mb-8">
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_precios_premios_title() }}</h2>
                <p class="text-gray-600 mb-4">
                  {{ m.legal_precios_premios_intro() }}
                </p>
                <ul class="list-disc list-inside text-gray-600 space-y-2">
                  <li>{{ m.legal_precios_pre_1() }}</li>
                  <li>{{ m.legal_precios_pre_2() }}</li>
                  <li>{{ m.legal_precios_pre_3() }}</li>
                  <li>{{ m.legal_precios_pre_4() }}</li>
                  <li>{{ m.legal_precios_pre_5() }}</li>
                </ul>
              </section>

              <section>
                <h2 class="font-Goldman text-xl text-primary mb-4">{{ m.legal_precios_gratuito_title() }}</h2>
                <p class="text-gray-600 mb-4">
                  {{ m.legal_precios_gratuito_intro() }}
                </p>
                <ul class="list-disc list-inside text-gray-600 space-y-2">
                  <li><strong>{{ m.legal_precios_gra_1_label() }}</strong> {{ m.legal_precios_gra_1() }}</li>
                  <li><strong>{{ m.legal_precios_gra_2_label() }}</strong> {{ m.legal_precios_gra_2() }}</li>
                  <li><strong>{{ m.legal_precios_gra_3_label() }}</strong> {{ m.legal_precios_gra_3() }}</li>
                  <li><strong>{{ m.legal_precios_gra_4_label() }}</strong> {{ m.legal_precios_gra_4() }}</li>
                  <li><strong>{{ m.legal_precios_gra_5_label() }}</strong> {{ m.legal_precios_gra_5() }}</li>
                </ul>
                <p class="text-gray-600 mt-4">
                  {{ m.legal_precios_contacto() }} <a href="mailto:soporte@uabthehack.cat" class="text-primary hover:underline">soporte@uabthehack.cat</a>.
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
