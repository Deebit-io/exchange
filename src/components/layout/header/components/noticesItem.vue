<template>
	<div
		class="flex items-center py-[6px] text-text-primary text-style-medium-500 px-4 hover:bg-background-tertiary flex-1">
		<div
			class="flex items-center justify-center border border-border-strong bg-background-disabled rounded-md mr-2 w-[36px] h-[36px]">
			<NoticeIcon />
		</div>
		<span v-html="getHighLightText(data.title)"></span>
	</div>
</template>
<script setup lang="ts">
import NoticeIcon from '../svgs/notice-icon.vue'
import { useSearchKeyword } from '@/hooks/useSearchKeyword'
const { getHighLightText } = useSearchKeyword()
defineProps({
	data: {
		type: Object,
		default: () => {}
	}
})
</script>
