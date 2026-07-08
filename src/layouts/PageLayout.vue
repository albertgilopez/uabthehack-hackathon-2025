<script>
import MainFooter from '@/components/MainFooter.vue';
import MainHeader from '@/components/MainHeader.vue';
import ScrollToTop from '@/components/ScrollToTop.vue';

export default {
  components: {
    MainHeader,
    MainFooter,
    ScrollToTop,
  }
}
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <MainHeader />

    <main class="flex-1 flex flex-col">
      <slot></slot>
    </main>

    <MainFooter />
    <ScrollToTop />
  </div>
</template>
