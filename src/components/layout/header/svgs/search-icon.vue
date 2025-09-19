<template>
	<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
		<g clip-path="url(#clip0_37290_27504)">
			<path
				d="M8.95703 14.582C12.0636 14.582 14.582 12.0636 14.582 8.95703C14.582 5.85043 12.0636 3.33203 8.95703 3.33203C5.85043 3.33203 3.33203 5.85043 3.33203 8.95703C3.33203 12.0636 5.85043 14.582 8.95703 14.582Z"
				:stroke="fillColor"
				stroke-width="1.66667"
				stroke-linecap="round"
				stroke-linejoin="round" />
			<path
				d="M13.332 13.332L16.6654 16.6654"
				:stroke="fillColor"
				stroke-width="1.66667"
				stroke-linecap="round"
				stroke-linejoin="round" />
		</g>
		<defs>
			<clipPath id="clip0_37290_27504">
				<rect width="20" height="20" fill="white" />
			</clipPath>
		</defs>
	</svg>
</template>

<script setup lang="ts">
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
const fillColor = computed(() => {
	return theme.value !== 'dark' ? '#0C0D0F' : '#F7F7FA'
})
</script>
