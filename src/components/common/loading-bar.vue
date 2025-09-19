<template>
	<div class="absolute top-0 w-full h-[2px]">
		<div
			class="h-full transition-all delay-300"
			:class="[state.bg]"
			:style="{ width: state.pression + '%' }"></div>
	</div>
</template>
<script lang="ts" setup>
import { reactive } from 'vue'

const state = reactive({
	show: false,
	bg: 'bg-function-brand',
	pression: 0
})
const start = () => {
	state.show = true
	state.pression = 70
}
const finish = () => {
	state.pression = 100
	setTimeout(() => {
		state.show = false
	}, 300)
}
const error = () => {
	state.bg = 'bg-function-sell'
	setTimeout(() => {
		state.pression = 100
		state.show = false
	}, 300)
}
// expose({
// 	start,
// 	finish,
// 	error
// })
</script>
