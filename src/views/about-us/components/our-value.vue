<template>
	<div v-if="isWeb" class="w-full bg-background-primary-m pt-[221px]">
		<div class="mx-auto w-[1200px]">
			<h2 class="text-style-large-2-700 text-text-primary text-center mb-[78px]">
				{{ t('about.text69') }}
			</h2>
			<div class="w-full flex justify-between">
				<div class="w-[270px] pb-[17px]">
					<img
						:src="theme.value === 'dark' ? value1 : value1_light"
						alt="value1"
						class="w-[110px] h-[110px]" />
					<h5 class="text-style-h-5-500 text-text-primary mt-10">{{ t('about.text70') }}</h5>
					<p class="text-style-medium-300 text-text-tertiary mt-3">{{ t('about.text71') }}</p>
				</div>
				<div class="w-[270px] pb-[17px]">
					<img
						:src="theme.value === 'dark' ? value2 : value2_light"
						alt="value1"
						class="w-[110px] h-[110px]" />
					<h5 class="text-style-h-5-500 text-text-primary mt-10">{{ t('about.text72') }}</h5>
					<p class="text-style-medium-300 text-text-tertiary mt-3">{{ t('about.text73') }}</p>
				</div>
				<div class="w-[270px] pb-[17px]">
					<img
						:src="theme.value === 'dark' ? value3 : value3_light"
						alt="value1"
						class="w-[110px] h-[110px]" />
					<h5 class="text-style-h-5-500 text-text-primary mt-10">{{ t('about.text74') }}</h5>
					<p class="text-style-medium-300 text-text-tertiary mt-3">{{ t('about.text75') }}</p>
				</div>
				<div class="w-[270px] pb-[17px]">
					<img
						:src="theme.value === 'dark' ? value4 : value4_light"
						alt="value1"
						class="w-[110px] h-[110px]" />
					<h5 class="text-style-h-5-500 text-text-primary mt-10">{{ t('about.text76') }}</h5>
					<p class="text-style-medium-300 text-text-tertiary mt-3">{{ t('about.text77') }}</p>
				</div>
			</div>
		</div>
	</div>
	<div v-else class="w-full bg-background-primary-m pt-[60px] px-4 pb-6">
		<h2 class="text-style-h-3-700 text-text-primary text-center mb-8">
			{{ t('about.text69') }}
		</h2>
		<div class="w-full flex flex-col items-center justify-center mb-6">
			<img
				:src="theme.value === 'dark' ? value1 : value1_light"
				alt="value1"
				class="w-[70px] h-[70px]" />
			<h5 class="text-style-h-5-500 text-text-primary mt-4 mb-2">{{ t('about.text70') }}</h5>
			<p class="text-style-medium-300 text-text-tertiary">{{ t('about.text71') }}</p>
		</div>
		<div class="w-full flex flex-col items-center justify-center mb-6">
			<img
				:src="theme.value === 'dark' ? value2 : value2_light"
				alt="value1"
				class="w-[70px] h-[70px]" />
			<h5 class="text-style-h-5-500 text-text-primary mt-4 mb-2">{{ t('about.text72') }}</h5>
			<p class="text-style-medium-300 text-text-tertiary">{{ t('about.text73') }}</p>
		</div>
		<div class="w-full flex flex-col items-center justify-center mb-6">
			<img
				:src="theme.value === 'dark' ? value3 : value3_light"
				alt="value1"
				class="w-[70px] h-[70px]" />
			<h5 class="text-style-h-5-500 text-text-primary mt-4 mb-2">{{ t('about.text74') }}</h5>
			<p class="text-style-medium-300 text-text-tertiary">{{ t('about.text75') }}</p>
		</div>
		<div class="w-full flex flex-col items-center justify-center">
			<img
				:src="theme.value === 'dark' ? value4 : value4_light"
				alt="value1"
				class="w-[70px] h-[70px]" />
			<h5 class="text-style-h-5-500 text-text-primary mt-4 mb-2">{{ t('about.text76') }}</h5>
			<p class="text-style-medium-300 text-text-tertiary">{{ t('about.text77') }}</p>
		</div>
	</div>
</template>
<script setup>
import value1 from '@/assets/img/about-us/value1.png'
import value2 from '@/assets/img/about-us/value2.png'
import value3 from '@/assets/img/about-us/value3.png'
import value4 from '@/assets/img/about-us/value4.png'
import value1_light from '@/assets/img/about-us/value1_light.png'
import value2_light from '@/assets/img/about-us/value2_light.png'
import value3_light from '@/assets/img/about-us/value3_light.png'
import value4_light from '@/assets/img/about-us/value4_light.png'
import { useThemeStore } from '@/store/modules/theme'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const { t } = useI18n()
const theme = useThemeStore()
</script>
<style lang="scss" scoped></style>
