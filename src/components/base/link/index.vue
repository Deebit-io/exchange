<template>
	<a v-if="isExternalLink" v-bind="$attrs" :href="to" target="_blank">
		<slot />
	</a>
	<router-link class="my-link" v-else to="to" v-bind="$attrs"><slot /></router-link>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
	to: {
		type: String,
		default: ''
	}
})

const isExternalLink = computed(() => typeof props.to === 'string' && props.to.startsWith('http'))
</script>
