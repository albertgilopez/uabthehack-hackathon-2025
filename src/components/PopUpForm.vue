<script>
export default {
  props: {
    show: Boolean,
    message: String,
    success: Boolean
  }
}
</script>

<template>
  <transition enter-active-class="transition-transform transition-opacity duration-500 ease-out"
    enter-from-class="-translate-y-full opacity-0" enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition-transform transition-opacity duration-500 ease-in"
    leave-from-class="translate-y-0 opacity-100" leave-to-class="-translate-y-full opacity-0">
    <div v-if="show" class="fixed top-10 left-1/2 -translate-x-1/2 bg-white border p-4 rounded shadow-lg z-50"
      :class="{ 'border-semantic-success': success, 'border-semantic-error': !success }">
      <p class="text-sm" :class="{ 'text-semantic-success': success, 'text-semantic-error': !success }">
        {{ message }}
      </p>
    </div>
  </transition>
</template>
