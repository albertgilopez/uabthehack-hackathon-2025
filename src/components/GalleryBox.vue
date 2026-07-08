<script>
export default {
    props: ['src', 'alt', 'link', 'title'],
}
</script>

<template>
    <a
        :href="link"
        target="_blank"
        rel="noopener noreferrer"
        class="block w-[300px] h-[220px] rounded-xl overflow-hidden shadow-md hover:scale-105 transition-transform duration-300 group"
    >
        <div class="relative w-full h-full">
            <img
                :src="src"
                :alt="alt"
                class="w-full h-full object-cover brightness-75 group-hover:brightness-50"
            >
            <div class="absolute inset-0 flex items-center w-full bg-opacity-60 text-white text-lg font-semibold text-center px-4">
                <p v-html="title"></p>
            </div>
        </div>
    </a>
</template>
