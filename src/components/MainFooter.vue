<script lang="ts">
import { config } from '@/config/config'
import { Icon } from '@iconify/vue'
import { m } from '@/paraglide/messages'
import { RouterLink } from 'vue-router'

export default {
  components: { Icon, RouterLink },
  data() {
    return {
      config,
      m,
      legalLinks: [
        { path: '/legal/aviso-legal', label: 'Avis Legal' },
        { path: '/legal/privacidad', label: 'Privacitat' },
        { path: '/legal/cookies', label: 'Cookies' },
        { path: '/legal/terminos', label: 'Termes' },
        { path: '/legal/precios', label: 'Preus' },
      ]
    }
  }
}
</script>

<template>
  <footer class="w-full bg-secondary/30 text-foreground mt-10 border-t border-primary">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
      <div class="w-full sm:col-span-2 md:col-span-1">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d11952.744727432453!2d2.112113!3d41.50024!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12a495d5c73a87eb%3A0x21585445892b1413!2sUAB%20School%20Of%20Engineering%20and%20Economics!5e0!3m2!1sen!2ses!4v1755701976570!5m2!1sen!2ses"
          width="100%" height="200" style="border:0;" allowfullscreen loading="lazy"
          referrerpolicy="no-referrer-when-downgrade" class="rounded-xl shadow-md border border-neon-border">
        </iframe>
      </div>

      <div>
        <h3 class="text-lg font-semibold mb-4 text-primary">{{m.contact()}}</h3>
        <div class="space-y-4">
          <div v-for="contact in config.contacts" :key="contact.email" class="text-sm">
            <p class="text-[16.5px] font-semibold">{{ contact.name }}</p>
            <p class="text-[15px]">{{ contact.phone }}</p>
            <p class="text-[15px]">
              <a :href="'mailto:' + contact.email" class="hover:underline transition-colors">
                {{ contact.email }}
              </a>
            </p>
            <p class="text-[15px]">
              <a :href="contact.linkedin" target="_blank"
                class="text-primary hover:underline font-semibold">LinkedIn</a>
            </p>
          </div>
        </div>
      </div>

      <div>
        <h3 class="text-lg font-semibold mb-4 text-primary">Legal</h3>
        <ul class="space-y-2">
          <li v-for="link in legalLinks" :key="link.path">
            <RouterLink :to="link.path" class="text-[15px] hover:text-primary hover:underline transition-colors">
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </div>

      <div class="flex flex-col justify-between">
        <div>
          <h3 class="text-lg font-semibold mb-4 text-primary">{{m.credits()}}</h3>
          <p class="text-[15px]">
            {{m.made_by()}}
            <a href="https://www.linkedin.com/in/jan-peix-499a27346/" target="_blank"
              class="text-primary hover:underline font-semibold">Jan Peix</a>
            {{m.and()}}
            <a href="https://www.linkedin.com/in/natalia-cort%C3%A9s-21a2bb239/" target="_blank"
              class="text-primary hover:underline font-semibold">Natalia Cortes</a>
          </p>
        </div>

        <div class="flex flex-col gap-4 mt-6">
          <h3 class="text-lg font-semibold text-primary">{{m.follow_us()}}</h3>
          <div class="flex flex-row gap-4">
            <a href="https://www.instagram.com/hackathonuab/?hl=es" target="_blank" aria-label="Instagram">
              <Icon icon="mdi:instagram" width="28" height="28" class="hover:text-instagram transition-colors" />
            </a>
            <a href="https://www.linkedin.com/company/uab-the-hack/" target="_blank" aria-label="LinkedIn">
              <Icon icon="mdi:linkedin" width="28" height="28" class="hover:text-linkedin transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </div>

    <div class="text-center border-t border-neon-border py-3 sm:py-4 text-xs sm:text-sm px-4">
      © UAB THE HACK {{ new Date().getFullYear() }}. {{m.all_rights_reserved()}}
    </div>
  </footer>
</template>
