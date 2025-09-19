<template>
	<div class="w-full flex flex-col items-center">
		<base-image
			src="common/empty_dark.svg"
			v-if="theme.value === 'dark'"
			class="!cursor-default"></base-image>
		<base-image src="common/empty_light.svg" v-else class="!cursor-default"></base-image>
		<div class="mt-[16px] text-style-small-400 text-text-tips web:text-text-tertiary">
			{{ text || t('home.text155') }}
		</div>
	</div>
</template>

<script lang="ts" setup>
import BaseImage from '@/components/base/image/index.vue'
import { useThemeStore } from '@/store/modules/theme'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const theme = useThemeStore()
defineProps({
	text: {
		type: String,
		default: ''
	}
})
</script>
