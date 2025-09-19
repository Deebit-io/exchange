<template>
	<div v-if="isWeb">
		<div class="w-full bg-background-primary-m h-[560px] relative">
			<div class="w-full overflow-hidden absolute top-o flex justify-center z-0">
				<img
					:src="theme.value === 'dark' ? lineImage : lineImageLight"
					class="h-[560px]"
					alt="bg" />
				<img
					:src="theme.value === 'dark' ? lineImage : lineImageLight"
					class="h-[560px] -translate-x-[1px]"
					alt="bg" />
			</div>
			<div class="flex items-center justify-between pt-[124px] mx-auto w-[1167px] relative z-10">
				<div class="m-w-[491px] max-w-[600px] p-[10px]">
					<h1 class="mb-8 text-style-large-700 text-text-primary">
						{{ t('about.text27') }} DeeBit
					</h1>
					<p class="mb-[14px] text-style-body-400 text-text-secondary">{{ t('about.text58') }}</p>
					<p
						class="mb-[14px] text-style-body-400 text-text-secondary"
						v-html="t('about.text59', { url: TMImage })"></p>
					<p class="mb-[14px] text-style-body-400 text-text-secondary" v-if="$te('about.text91')">
						{{ t('about.text91') }}
					</p>
					<p class="mb-[14px] text-style-body-400 text-text-secondary" v-if="$te('about.text92')">
						{{ t('about.text92') }}
					</p>
				</div>
				<img
					:src="theme.value === 'dark' ? darkLogo : lightLogo"
					class="w-[380px] h-[347px]"
					alt="" />
			</div>
		</div>
		<div class="w-full bg-background-primary-m">
			<div class="mx-auto w-[1200px] h-[120px] flex items-center">
				<div
					class="flex-1 h-full bg-background-secondary rounded-xl flex flex-col justify-center items-center">
					<p class="text-style-h-2-700 text-text-primary">6,000+</p>
					<p class="text-style-body-400 text-text-tertiary mt-1">{{ t('about.text60') }}</p>
				</div>
				<div
					class="flex-1 h-full bg-background-secondary rounded-xl flex flex-col justify-center items-center mx-[50px]">
					<p class="text-style-h-2-700 text-text-primary">100,000+</p>
					<p class="text-style-body-400 text-text-tertiary mt-1">{{ t('home.text218') }}</p>
				</div>
				<div
					class="flex-1 h-full bg-background-secondary rounded-xl flex flex-col justify-center items-center">
					<p class="text-style-h-2-700 text-text-primary">160+</p>
					<p class="text-style-body-400 text-text-tertiary mt-1">{{ t('about.text61') }}</p>
				</div>
			</div>
		</div>
	</div>
	<div v-else>
		<div class="w-full bg-background-primary-m pt-[60px] px-4 pb-6">
			<h1 class="text-style-h-3-700 text-text-primary text-center">
				{{ t('about.text27') }} DeeBit
			</h1>
			<p class="my-2 text-style-small-400 text-text-secondary">
				{{ t('about.text58') }}
			</p>
			<p
				class="my-2 text-style-small-400 text-text-secondary"
				v-html="t('about.text59', { url: TMImage })"></p>

			<p class="my-2 text-style-small-400 text-text-secondary" v-if="$te('about.text91')">
				{{ t('about.text91') }}
			</p>
			<p class="my-2 text-style-small-400 text-text-secondary" v-if="$te('about.text92')">
				{{ t('about.text92') }}
			</p>
		</div>
		<div class="w-full bg-background-primary-m py-6 px-4">
			<div
				class="w-full h-[116px] bg-background-secondary rounded-xl flex flex-col justify-center items-center">
				<p class="text-style-h-3-700 text-text-primary">6,000+</p>
				<p class="text-style-medium-400 text-text-tertiary mt-2">{{ t('about.text60') }}</p>
			</div>
			<div
				class="w-full h-[116px] bg-background-secondary rounded-xl flex flex-col justify-center items-center my-4">
				<p class="text-style-h-3-700 text-text-primary">100,000+</p>
				<p class="text-style-medium-400 text-text-tertiary mt-2">{{ t('home.text218') }}</p>
			</div>
			<div
				class="w-full h-[116px] bg-background-secondary rounded-xl flex flex-col justify-center items-center">
				<p class="text-style-h-3-700 text-text-primary">160+</p>
				<p class="text-style-medium-400 text-text-tertiary mt-2">{{ t('about.text61') }}</p>
			</div>
		</div>
	</div>
</template>
<script setup>
import lineImage from '@/assets/img/about-us/line.png'
import lineImageLight from '@/assets/img/about-us/line_light.png'
import TMImage from '@/assets/img/about-us/TM.svg'
import darkLogo from '@/assets/img/about-us/logo.png'
import lightLogo from '@/assets/img/about-us/logo_light.png'
import { useThemeStore } from '@/store/modules/theme'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const { t } = useI18n()
const theme = useThemeStore()
</script>
