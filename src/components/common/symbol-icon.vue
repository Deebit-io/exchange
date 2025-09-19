<script setup lang="ts">
import { getCoin } from '@/utils'
import Image from '@/components/common/image.vue'
import coinDefaultDark from '@/assets/img/coins/coin-default-dark.png'
import coinDefaultLight from '@/assets/img/coins/coin-default-light.png'
import { useThemeStore } from '@/store/modules/theme'
import { computed } from 'vue'
const theme = useThemeStore()
defineProps({
	// 图片地址
	symbol: {
		type: String,
		required: true
	},
	imgClass: {
		type: String,
		default: ''
	}
})
const iconDefault = computed(() => {
	return theme.value === 'light' ? coinDefaultLight : coinDefaultDark
})
</script>
<template>
	<Image
		:src="getCoin(symbol) || iconDefault"
		:fallbackSrc="iconDefault"
		:imgClass="`rounded-full h-[24px] w-[24px] ${imgClass}`" />
</template>
