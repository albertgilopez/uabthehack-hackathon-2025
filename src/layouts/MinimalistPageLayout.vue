<script>
import MinimalistFooter from '@/components/MinimalistFooter.vue';
import MinimalistHeader from '@/components/MinimalistHeader.vue';

export default {
  components: {
    MinimalistHeader,
    MinimalistFooter,
  }
}
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <MinimalistHeader />

    <main class="flex-1 flex flex-col">
      <slot></slot>
    </main>

    <MinimalistFooter />
  </div>
</template>
