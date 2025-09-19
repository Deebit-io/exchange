<script setup lang="ts">
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
</script>
<template>
	<div class="mb-6 border border-border-gutter rounded-[12px] p-6">
		<div
			@click="$router.push('/welfare-center')"
			class="inline-flex py-2 px-3 bg-text-brand rounded-full mb-3 cursor-pointer hover:bg-function-brand-hover">
			<div class="text-style-medium-400 text-always-white">{{ t('welfareCenter.text62') }}</div>
		</div>
		<div class="text-style-body-500 text-text-secondary">{{ t('home.text235') }}</div>
		<div class="flex items-end justify-between">
			<div
				@click="$router.push('/welfare-center')"
				class="inline-flex py-2 px-6 bg-background-inverse-primary hover:bg-background-inverse-disabled rounded-full cursor-pointer">
				<div class="text-style-medium-400 text-text-inverse-primary">{{ t('pay.text56') }}</div>
			</div>
			<div class="h-[120px]">
				<base-icon
					:name="theme.value === 'light' ? 'login/illustration' : 'login/illustration_dark'"
					:size="120"
					class="mx-auto"></base-icon>
			</div>
		</div>
	</div>
</template>
