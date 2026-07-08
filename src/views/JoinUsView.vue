<script>
import MinimalistPageLayout from '@/layouts/MinimalistPageLayout.vue';
import { config } from '@/config/config';
import ExplorerForm from '@/components/ExplorerForm.vue';
import { m } from '@/paraglide/messages';

export default {
  components: {
    MinimalistPageLayout,
    ExplorerForm,
  },
  data() {
    return {
      role: this.$route.params.role,
      config,
      m,
    };
  },
  beforeMount() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },
};
</script>

<template>
  <MinimalistPageLayout>
    <div class="flex flex-col justify-center items-center min-h-screen text-foreground px-4 pt-[40px]">
      <ExplorerForm v-if="role === 'explorer'" />
      <div v-else class="max-w-md w-full border border-menu-border shadow-lg rounded-2xl p-8 text-center">
        <h2 class="font-extrabold text-3xl mb-4 ">
          {{m.registration_form_not_available()}}
        </h2>

        <p class="text-lg leading-relaxed mb-6">
          {{m.no_form_for_role()}}
          <strong class="text-primary">{{ role }}</strong>.
        </p>

        <p class="opacity-50 text-lg mb-6">
          {{m.please_get_contact_with()}}
        </p>

        <div v-for="contact in config.contacts" :key="contact.email" class="flex flex-col space-y-2 mb-6">
          <span class="text-primary text-lg font-semibold">{{ contact.phone }} ({{ contact.name }})</span>
          <span class="text-primary text-lg font-semibold">
            <a :href="`mailto:${contact.email}`" class="hover:underline hover:underline-offset-4">
              {{ contact.email }}
            </a></span>
        </div>

        <RouterLink to="/"
          class="inline-block text-white font-bold bg-primary hover:opacity-90 transition-colors px-6 py-3 rounded-lg shadow-md">
          {{ m.go_home() }}
        </RouterLink>
      </div>
    </div>
  </MinimalistPageLayout>
</template>
