<script>
import { RouterLink } from 'vue-router';
import { m } from '@/paraglide/messages';
import { config } from '@/config/config';

export default {
  props: {
    player: String,
    description: String,
    color: String,
    link: String,
    image: String,
    size: {
      type: String,
      default: 'normal' // 'normal' or 'small'
    }
  },
  components: { RouterLink },
  data() {
    return {
      m,
      config,
    }
  },
  computed: {
    resolvedColor() {
      return `var(--color-${this.color})`;
    },
    isRegistrationOpen() {
      // Map player names to registration keys
      const roleMap = {
        [m.explorer()]: 'explorer',
        [m.volunteer()]: 'volunteer',
        [m.mentor()]: 'mentor',
        [m.partner()]: 'partner',
        [m.sponsor()]: 'sponsor'
      };

      const roleKey = roleMap[this.player];
      return roleKey ? config.registrationsOpen[roleKey] : true;
    },
    sizeClasses() {
      return this.size === 'small'
        ? 'w-full max-w-[280px] opacity-80 scale-95'
        : 'w-full max-w-[400px]';
    }
  }
}
</script>

<template>
  <div :class="['flex flex-col justify-between p-6 shadow-lg border-[3px] border-dashed h-full', sizeClasses]"
    :style="{ borderColor: resolvedColor }">

    <div class="flex-1">
      <div v-if="image" class="w-full aspect-[16/9] mb-4">
        <img :src="image" :alt="player" class="w-full h-full object-contain rounded-lg">
      </div>
      <h3 class="text-2xl font-bold text-center mb-4">{{ player }}</h3>
      <p class="text-justify leading-7 text-[16px]">{{ description }}</p>
    </div>

    <!-- Registration Open -->
    <template v-if="isRegistrationOpen">
      <a
        :href="link"
        target="_blank"
        class="mt-6 inline-block text-center w-full py-3 rounded-md font-bold text-black text-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
        :style="{ backgroundColor: resolvedColor }"
        v-if="player === m.explorer() || player === m.volunteer() || player === m.mentor()"
      >
        {{ m.join_us() }}
      </a>
      <RouterLink v-else :to="`/register/${link.toLowerCase()}`"
        class="mt-6 inline-block text-center w-full py-3 rounded-md font-bold text-black text-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
        :style="{ backgroundColor: resolvedColor }">
        {{ m.join_us() }}
      </RouterLink>
    </template>

    <!-- Registration Closed -->
    <div v-else
      class="mt-6 inline-block text-center w-full py-3 rounded-md font-semibold text-white text-xl bg-gray-600 opacity-70 cursor-not-allowed">
      {{ m.registrations_closed_button() }}
    </div>
  </div>
</template>
