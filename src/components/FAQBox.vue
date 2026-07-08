<script>
export default {
  props: ['question', 'answer'],
  data() {
    return {
      isOpen: false,
    }
  },
  computed: {
    symbol() {
      return this.isOpen ? '−' : '+'
    }
  },
  methods: {
    toggle() {
      this.isOpen = !this.isOpen
    }
  }
}
</script>

<template>
  <div class="border border-foreground rounded-lg overflow-hidden shadow-sm bg-faq-background text-foreground-dark">
    <button @click="toggle"
      class="w-full flex justify-between items-center px-4 py-3 text-left font-semibold text-lg cursor-pointer hover:bg-faq-muted transition">
      <span>{{ question }}</span>
      <span class="text-2xl font-bold">{{ symbol }}</span>
    </button>

    <transition name="accordion">
      <div v-if="isOpen" class="px-4 pb-4 leading-relaxed text-justify">
        <p v-html="answer"></p>
      </div>
    </transition>
  </div>
</template>

<style>
.accordion-enter-active,
.accordion-leave-active {
  transition: all 0.3s ease;
  max-height: 500px;
  opacity: 1;
}

.accordion-enter-from,
.accordion-leave-to {
  max-height: 0;
  opacity: 0;
}
</style>
