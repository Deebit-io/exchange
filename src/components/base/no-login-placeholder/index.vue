<template>
	<div class="flex justify-center text-style-medium-500 text-text-secondary">
		<a class="text-link-default mr-1 cursor-pointer hover:text-link-hover" href="/login">
			{{ $t(`home.text15`) }}
		</a>
		<div>{{ $t(`spot.text8`) }}</div>
		<a class="text-link-default mx-1 cursor-pointer hover:text-link-hover" href="/register">
			{{ $t(`login.text64`) }}
		</a>
		<div v-if="props.tradetShow">{{ $t(`spot.text53`) }}</div>
	</div>
</template>

<script lang="ts" setup>
const props = defineProps({
	text: {
		type: String,
		default: ''
	},
	tradetShow: {
		type: Boolean,
		default: true
	}
})
</script>
