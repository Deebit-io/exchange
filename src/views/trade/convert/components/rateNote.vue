<template>
	<n-modal v-model:show="model">
		<div
			:class="isPh ? 'w-full mx-[8px]' : 'w-[400px]'"
			class="p-[16px] border-[1px] border-solid border-border-subtle rounded-[8px] bg-background-primary">
			<h6 class="text-style-h-6-700 text-text-primary">{{ $t('convert.text12') }}</h6>
			<div class="text-style-medium-400 text-text-primary mt-[8px] mb-[16px]">
				{{ $t('convert.text14') }}
			</div>
			<div
				@click="model = false"
				class="w-full py-[10px] text-center text-style-medium-500 text-text-inverse-primary rounded bg-background-inverse-primary">
				{{ $t('copy.txt61') }}
			</div>
		</div>
	</n-modal>
</template>

<script setup>
import { ref } from 'vue'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isPh } = useWindowResize()
const model = defineModel()
</script>

<style scoped></style>
