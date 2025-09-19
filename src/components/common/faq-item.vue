<script setup lang="ts">
import { ref } from 'vue'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
defineProps<{
	question: string
	answer: string
}>()
const expand = ref(false)
</script>
<template>
	<div :class="{ 'bg-background-secondary': expand, 'mb-[16px]': expand }">
		<div
			class="faq-question flex items-center cursor-pointer"
			:class="[isWeb ? 'p-[16px]' : 'py-[16px] px-']"
			@click="expand = !expand">
			<div class="h-[24px] w-[24px]">
				<img v-if="expand" src="@/assets/img/copy-trade/minus.svg" />
				<img v-else src="@/assets/img/copy-trade/plus.svg" />
			</div>
			<div
				class="ml-[8px]"
				:class="{
					'text-function-brand': expand,
					'text-style-h-5-700': isWeb,
					'text-style-medium-700': !isWeb
				}">
				{{ question }}
			</div>
		</div>
		<div v-if="expand" class="pb-[16px] text-style-body-400 ml-[34px] web:ml-[50px]">
			{{ answer }}
		</div>
	</div>
</template>
<style lang="scss" scoped>
.faq-question:hover {
	background: var(--color-background-secondary);
}
</style>
