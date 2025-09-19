<template>
	<img class="my-image cursor-pointer" :src="src" alt="" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps({
	src: {
		type: String,
		default: ''
	}
})
const src = computed(() => {
	if (isExternalLink.value) {
		return props.src
	} else {
		const path = new URL(`/src/assets/img/${props.src}`, import.meta.url).href
		return path
	}
})

const isExternalLink = computed(() => typeof props.src === 'string' && props.src.startsWith('http'))
</script>
