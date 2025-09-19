<template>
	<div v-if="isWeb" class="w-full bg-background-primary-m pt-[129px]">
		<h2 class="text-style-large-2-700 text-text-primary text-center">{{ t('about.text15') }}</h2>
		<p class="text-style-body-2-400 text-text-secondary w-[1200px] my-[22px] mx-auto">
			{{ t('about.text62') }}
		</p>
		<p class="text-style-body-2-400 text-text-secondary w-[1200px] mx-auto">
			{{ t('about.text63') }}
		</p>
		<div class="pt-[98px] w-[1200px] mx-auto flex items-stretch">
			<div
				@mouseenter="isHover1 = true"
				@mouseleave="isHover1 = false"
				class="cursor-pointer w-[586px] min-h-[390px] p-10 bg-background-secondary hover:bg-text-brand rounded-[29px] relative">
				<h3
					:class="isHover1 ? 'text-always-white' : 'text-text-primary'"
					class="text-style-h-2-700">
					{{ t('about.text64') }}
				</h3>
				<h5
					:class="isHover1 ? 'text-always-white' : 'text-text-primary'"
					class="mt-5 mb-[10px] text-style-h-5-500">
					{{ t('about.text16') }}
				</h5>
				<p
					:class="isHover1 ? 'text-always-white' : 'text-text-secondary'"
					class="mb-[150px] text-style-medium-400">
					{{ t('about.text65') }}
				</p>
				<img
					:src="story1Image"
					alt="story1"
					class="w-[252px] h-[194px] absolute bottom-[19px] right-[27px]" />
			</div>
			<div
				@mouseenter="isHover2 = true"
				@mouseleave="isHover2 = false"
				class="cursor-pointer w-[586px] min-h-[390px] p-10 ml-[28px] bg-background-secondary hover:bg-text-brand rounded-[29px] relative">
				<h3
					:class="isHover2 ? 'text-always-white' : 'text-text-primary'"
					class="text-style-h-2-700">
					{{ t('about.text66') }}
				</h3>
				<h5
					:class="isHover2 ? 'text-always-white' : 'text-text-primary'"
					class="mt-5 mb-[10px] text-style-h-5-500">
					{{ t('about.text67') }}
				</h5>
				<p
					:class="isHover2 ? 'text-always-white' : 'text-text-secondary'"
					class="mb-[150px] text-style-medium-400">
					{{ t('about.text68') }}
				</p>
				<img
					:src="story2Image"
					alt="story1"
					class="w-[252px] h-[194px] absolute bottom-[10px] right-[32px]" />
			</div>
		</div>
	</div>
	<div v-else class="w-full bg-background-primary-m pt-[60px]">
		<div class="w-full bg-background-primary-m pb-6 px-4">
			<h1 class="text-style-h-3-700 text-text-primary text-center">{{ t('about.text15') }}</h1>
			<p class="text-style-medium-400 text-text-secondary mt-4 mb-1">
				{{ t('about.text62') }}
			</p>
			<p class="text-style-medium-400 text-text-secondary">
				{{ t('about.text63') }}
			</p>
		</div>
		<div class="w-full bg-background-primary-m pb-6 px-4">
			<div
				@mouseenter="isHover1 = true"
				@mouseleave="isHover1 = false"
				class="cursor-pointer w-full bg-background-secondary hover:bg-text-brand rounded-[8px] py-6 px-8">
				<h3
					:class="isHover1 ? 'text-always-white' : 'text-text-primary'"
					class="text-style-h-3-500">
					{{ t('about.text64') }}
				</h3>
				<p
					:class="isHover1 ? 'text-always-white' : 'text-text-primary'"
					class="mt-3 mb-1 text-style-body-500">
					{{ t('about.text16') }}
				</p>
				<p
					:class="isHover1 ? 'text-always-white' : 'text-text-secondary'"
					class="text-style-medium-400">
					{{ t('about.text65') }}
				</p>
				<div class="flex justify-end mt-5">
					<img :src="story1Image" alt="story1" class="w-[180px] h-[140px]" />
				</div>
			</div>
			<div
				@mouseenter="isHover2 = true"
				@mouseleave="isHover2 = false"
				class="cursor-pointer w-full bg-background-secondary hover:bg-text-brand rounded-[8px] py-6 px-8 mt-4">
				<h3
					:class="isHover2 ? 'text-always-white' : 'text-text-primary'"
					class="text-style-h-3-500">
					{{ t('about.text66') }}
				</h3>
				<p
					:class="isHover2 ? 'text-always-white' : 'text-text-primary'"
					class="mt-3 mb-1 text-style-body-500">
					{{ t('about.text67') }}
				</p>
				<p
					:class="isHover2 ? 'text-always-white' : 'text-text-secondary'"
					class="text-style-medium-400">
					{{ t('about.text68') }}
				</p>
				<div class="flex justify-end mt-5">
					<img :src="story2Image" alt="story2" class="w-[180px] h-[140px]" />
				</div>
			</div>
		</div>
	</div>
</template>
<script setup>
import story1 from '@/assets/img/about-us/newStory1.png'
import story1_light from '@/assets/img/about-us/newStory1_light.png'
import story2 from '@/assets/img/about-us/newStory2.png'
import story2_light from '@/assets/img/about-us/newStory2_light.png'
import { ref } from 'vue'
import { useThemeStore } from '@/store/modules/theme'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const { t } = useI18n()
const theme = useThemeStore()

const story1Image = computed(() => {
	if (isHover1.value) {
		return story1_light
	} else {
		return theme.value === 'dark' ? story1 : story1_light
	}
})
const story2Image = computed(() => {
	if (isHover2.value) {
		return story2_light
	} else {
		return theme.value === 'dark' ? story2 : story2_light
	}
})

const isHover1 = ref(false)
const isHover2 = ref(false)
</script>
<style lang="scss" scoped></style>
