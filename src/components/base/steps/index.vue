<template>
	<div class="base-steps">
		<slot></slot>
	</div>
</template>

<script setup lang="ts">
import { provide } from 'vue'

const props = defineProps({
	value: {
		type: Number,
		default: 1
	},
	total: {
		type: Number,
		required: true
	}
})
provide('total', props.total)
</script>
