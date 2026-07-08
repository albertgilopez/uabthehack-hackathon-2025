<script>
import { Icon } from '@iconify/vue';
import UabTheHackLogo from '@/assets/images/uabthehack_logo.png';
import { RouterLink } from 'vue-router';
import { setLocale, locales, getLocale } from '@/paraglide/runtime';
import { m } from '@/paraglide/messages';

export default {
  components: { Icon, RouterLink },
  data() {
    return {
      UabTheHackLogo,
      isLanguageSelectorOpen: false,
      isMenuOpen: false,
      languages: locales,
      selectedLanguage: getLocale(),
      m,
    };
  },
  methods: {
    toggleLanguageSelector() {
      if (this.isMenuOpen) this.isMenuOpen = false;
      this.isLanguageSelectorOpen = !this.isLanguageSelectorOpen;
    },
    selectLanguage(lang) {
      this.selectedLanguage = lang;
      this.isLanguageSelectorOpen = false;
      setLocale(lang)
    },
    menuClick() {
      if (this.isLanguageSelectorOpen) this.isLanguageSelectorOpen = false;
      this.isMenuOpen = !this.isMenuOpen;
    },
    handleClickOutside(event) {
      const menu = this.$refs.menu;
      const language = this.$refs.languageSelector;

      if (menu && !menu.contains(event.target)) this.isMenuOpen = false;
      if (language && !language.contains(event.target)) this.isLanguageSelectorOpen = false;
    },
  },
  mounted() {
    document.addEventListener('click', this.handleClickOutside);
  },
  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside);
  },
};
</script>

<template>
  <header class="fixed z-10 w-full">
    <div class="flex flex-row px-4 items-center justify-between text-foreground h-[60px] bg-header-background">
      <div class="flex flex-row gap-4 items-center">
        <RouterLink to="/" class="flex flex-row gap-4 items-center">
          <img :src="UabTheHackLogo" alt="UAB The Hack Logo" width="40">
          <div class="text-2xl font-bold">UAB <span class="text-primary">THE HACK</span></div>
        </RouterLink>
      </div>

      <div class="flex flex-row items-center gap-3">
        <RouterLink to="/login"
          class="font-bold text-xl hover:text-primary hidden sm:block transition-transform duration-500">
          {{ m.login() }}
        </RouterLink>

        <div ref="languageSelector" class="flex flex-row gap-2 items-center relative transition-transform duration-500">
          <button @click="toggleLanguageSelector" class="text-2xl font-bold cursor-pointer">
            <Icon icon="clarity:language-solid" width="32" height="32" />
          </button>

          <transition enter-active-class="transition ease-out duration-300" enter-from-class="opacity-0 translate-x-4"
            enter-to-class="opacity-100 translate-x-0" leave-active-class="transition ease-in duration-200"
            leave-from-class="opacity-100 translate-x-0" leave-to-class="opacity-0 translate-x-4">
            <div v-if="isLanguageSelectorOpen" class="flex flex-row-reverse items-center gap-1 ml-[2px]">
              <span v-for="lang in languages" :key="lang" @click="selectLanguage(lang)"
                class="cursor-pointer px-2 py-1 rounded-lg hover:bg-primary/10 font-semibold transition text-sm uppercase"
                :class="selectedLanguage === lang ? 'border border-solid border-menu-border' : ''">
                {{ lang }}
              </span>
            </div>
          </transition>
        </div>

        <div ref="menu" class="relative block sm:hidden">
          <button @click="menuClick"
            class="cursor-pointer items-center appearance-none inline-flex justify-center text-center transition-all duration-200">
            <Icon icon="humbleicons:bars" width="32" height="32" />
          </button>

          <transition enter-active-class="transition transform ease-out duration-300"
            enter-from-class="opacity-0 -translate-y-2" enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition transform ease-in duration-200" leave-from-class="opacity-100 translate-y-0"
            leave-to-class="opacity-0 -translate-y-2">
            <div v-if="isMenuOpen"
              class="absolute right-0 mt-4 w-[224px] text-foreground border border-solid border-menu-border rounded-[6px] z-10 antialiased">
              <div class="flex flex-col bg-menu rounded-[6px] py-2 px-4 text-left space-y-2 font-semibold text-lg">
                <RouterLink to="/login" class="hover:text-primary block">{{ m.login() }}</RouterLink>
              </div>
            </div>
          </transition>
        </div>
      </div>
    </div>
  </header>
</template>
