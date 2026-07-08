<script>
export default {
  props: {
    name: String,
    image: String,
    link: String,
    size: {
      type: String,
      default: 'medium' // 'small', 'medium', 'large'
    }
  },
  computed: {
    sizeClasses() {
      const sizes = {
        small: 'w-[200px] h-[80px] sm:w-[220px] sm:h-[88px] md:w-[250px] md:h-[100px]',
        medium: 'w-[240px] h-[96px] sm:w-[270px] sm:h-[108px] md:w-[300px] md:h-[120px]',
        large: 'w-[280px] h-[112px] sm:w-[320px] sm:h-[128px] md:w-[350px] md:h-[140px]'
      }
      return sizes[this.size] || sizes.medium
    }
  }
}
</script>

<template>
  <div
    :class="['rounded-[8px] bg-white p-1 cursor-pointer transition-transform duration-300 ease-in-out hover:scale-105 hover:brightness-110', sizeClasses]">
    <a :href="link" target="_blank" class="block w-full h-full">
      <img :src="image" :alt="name" class="w-full h-full object-contain" />
    </a>
  </div>
</template>
