<script lang="ts">
import { config } from '@/config/config'
import { Icon } from '@iconify/vue'
import { m } from '@/paraglide/messages'

export default {
  components: { Icon },
  data() {
    return {
      config,
      m,
    }
  }
}
</script>

<template>
  <footer class="w-full bg-secondary/30 text-foreground mt-10 border-t border-primary">
    <div class="text-center border-t border-neon-border py-4 text-sm flex flex-col gap-2">
      <div class="flex flex-row justify-between px-20">
        <div>
          <p class="text-sm">
            {{ m.made_by() }}
            <a href="https://www.linkedin.com/in/jan-peix-499a27346/" target="_blank"
              class="text-primary hover:underline font-semibold">Jan Peix</a>
            {{ m.and() }}
            <a href="https://www.linkedin.com/in/natalia-cort%C3%A9s-21a2bb239/" target="_blank"
              class="text-primary hover:underline font-semibold">Natàlia Cortés</a>
          </p>
        </div>
        <div class="flex flex-row gap-2">
          <a href="https://www.instagram.com/hackathonuab/?hl=es" target="_blank" aria-label="Instagram">
            <Icon icon="mdi:instagram" width="28" height="28" class="hover:text-pink-500 transition-colors" />
          </a>
          <a href="https://www.linkedin.com/company/uab-the-hack/" target="_blank" aria-label="LinkedIn">
            <Icon icon="mdi:linkedin" width="28" height="28" class="hover:text-blue-500 transition-colors" />
          </a>
        </div>
      </div>
      <div>© UAB THE HACK {{ new Date().getFullYear() }}. {{ m.all_rights_reserved() }}</div>
    </div>
  </footer>
</template>
