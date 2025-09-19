<template>
	<div
		class="flex flex-1 py-[6px] items-center text-text-primary text-style-medium-500 px-4 hover:bg-background-tertiary">
		<div
			class="flex items-center justify-center border border-border-strong bg-background-disabled rounded-md w-[36px] h-[36px] mr-2">
			<QuestionsIcon />
		</div>
		<div class="line-clamp-2">
			<span v-html="getHighLightText(data.title)"></span>
		</div>
	</div>
</template>
<script setup lang="ts">
import QuestionsIcon from '../svgs/questions-icon.vue'
import { useSearchKeyword } from '@/hooks/useSearchKeyword'
const { getHighLightText } = useSearchKeyword()
defineProps({
	data: {
		type: Object,
		default: () => {}
	}
})
</script>
