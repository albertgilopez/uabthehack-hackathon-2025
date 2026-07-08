<script>
import { RouterLink } from 'vue-router';
import { m } from '@/paraglide/messages';

export default {
  components: [
    RouterLink,
  ],
  data() {
    return {
      m,
    }
  }
}
</script>

<template>
  <div class="pt-[56px] text-foreground flex flex-col justify-center items-center min-h-screen px-10">
    <div class="max-w-[604.688px] w-full">
      <h1 class="text-4xl font-bold">Not found</h1>
      <p class="mb-7">{{m.page_was_not_found()}}</p>
      <hr class="opacity-30">
    </div>
    <div class="mt-8 text-center">
      <RouterLink to="/"
        class="text-[16px] font-bold bg-primary hover:opacity-90 px-4 py-3 rounded-[3px] antialiased">
        {{m.go_home()}}
      </RouterLink>
    </div>
    <div class="text-sm text-foreground opacity-50 mt-8 text-center">
      © UAB THE HACK {{ new Date().getFullYear() }}. {{ m.all_rights_reserved() }}
    </div>
  </div>
</template>
