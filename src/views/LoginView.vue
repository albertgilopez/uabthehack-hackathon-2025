<script>
import MinimalistPageLayout from '@/layouts/MinimalistPageLayout.vue';
import { m } from '@/paraglide/messages';

export default {
  components: {
    MinimalistPageLayout,
  },
  data() {
    return {
      email: '',
      password: '',
      errors: {},
      m,
    }
  },
  methods: {
    validateEmail() {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(this.email);
    },
    handleSubmit(e) {
      e.preventDefault();
      this.errors = {};

      if (!this.email) this.errors.email = m.email_required();
      else if (!this.validateEmail()) this.errors.email = m.invalid_email_format();

      if (!this.password) this.errors.password = m.password_required();
      else if (this.password.length < 8) this.errors.password = m.password_at_least_8_characters_long();

      if (Object.keys(this.errors).length === 0) {
        console.log('Form submitted', { email: this.email, password: this.password });
      }
    }
  }
}
</script>

<template>
  <MinimalistPageLayout>
    <div>
      <form action="" method="POST">
        <div class="min-h-screen flex flex-col justify-center items-center text-foreground px-4 pt-[40px]">
          <div class="max-w-md w-full border border-menu-border shadow-lg rounded-2xl p-8 text-center">
            <h2 class="font-extrabold text-3xl mb-4 ">
              {{ m.login() }}
            </h2>

            <div class="mb-4 text-left">
              <label for="email" class="block text-sm font-medium mb-1">{{ m.email() }}</label>
              <input type="email" id="email" v-model="email" required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                :class="{ 'border-semantic-error': errors.email }" />
              <p v-if="errors.email" class="text-semantic-error text-sm mt-1">{{ errors.email }}</p>
            </div>

            <div class="mb-6 text-left">
              <label for="password" class="block text-sm font-medium mb-1">{{ m.password() }}</label>
              <input type="password" id="password" v-model="password" required
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                :class="{ 'border-semantic-error': errors.password }" />
              <p v-if="errors.password" class="text-semantic-error text-sm mt-1">{{ errors.password }}</p>
            </div>

            <button @click="handleSubmit"
              class="w-full bg-primary text-foreground font-bold py-2 px-4 rounded-lg hover:opacity-90 transition-opacity cursor-pointer">
              {{ m.login() }}
            </button>
          </div>
        </div>
      </form>
    </div>
  </MinimalistPageLayout>
</template>
