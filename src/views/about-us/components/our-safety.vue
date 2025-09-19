<template>
	<div v-if="isWeb" class="w-full bg-background-primary-m pt-[140px]">
		<div class="w-[1200px] mx-auto">
			<h2 class="text-style-large-2-700 text-text-primary mb-5 text-center">
				{{ t('about.text78') }}
			</h2>
			<div class="w-full flex justify-center">
				<div
					@mouseenter="isHover4 = true"
					@mouseleave="isHover4 = false"
					@click="goDetail"
					:class="isHover4 ? btn_bg : ''"
					class="cursor-pointer min-w-[131px] h-10 px-4 py-[10px] rounded-full border border-border-input flex items-center justify-center text-style-medium-700">
					<span class="mr-[10px]" :class="isHover4 ? btn_text : 'text-text-primary'">
						{{ t('my.text114') }}
					</span>
					<baseIcon
						:fill-class="isHover4 ? btn_text : 'text-text-primary'"
						:size="15"
						name="common/btn_to"></baseIcon>
				</div>
			</div>
			<div class="w-full mt-[60px] flex justify-between items-stretch">
				<div
					@mouseenter="isHover1 = true"
					@mouseleave="isHover1 = false"
					class="flex flex-col justify-between w-[373px] min-h-[452px] pt-[59px] pb-[40px] px-[40px] rounded-[20px] bg-background-secondary hover:bg-text-brand hover:pt-[53px] text-text-primary hover:text-background-primary cursor-pointer">
					<h6
						:class="isHover1 ? 'text-always-white' : 'text-text-primary'"
						class="text-style-h-6-500">
						{{ t('about.text79') }}
					</h6>
					<img :src="safety1Img" class="w-[294px] h-[189px]" alt="" />
				</div>
				<div
					@mouseenter="isHover2 = true"
					@mouseleave="isHover2 = false"
					class="flex flex-col justify-between w-[373px] min-h-[452px] pt-[59px] pb-[40px] px-[40px] rounded-[20px] bg-background-secondary hover:bg-text-brand hover:pt-[53px] text-text-primary hover:text-background-primary cursor-pointer">
					<h6
						:class="isHover2 ? 'text-always-white' : 'text-text-primary'"
						class="text-style-h-6-500">
						{{ t('about.text80') }}
					</h6>
					<img :src="safety2Img" class="w-[294px] h-[189px]" alt="" />
				</div>
				<div
					@mouseenter="isHover3 = true"
					@mouseleave="isHover3 = false"
					class="flex flex-col justify-between w-[373px] min-h-[452px] pt-[59px] pb-[40px] px-[40px] rounded-[20px] bg-background-secondary hover:bg-text-brand hover:pt-[53px] text-text-primary hover:text-background-primary cursor-pointer">
					<h6
						:class="isHover3 ? 'text-always-white' : 'text-text-primary'"
						class="text-style-h-6-500">
						{{ t('about.text81') }}
					</h6>
					<img :src="isHover3 ? safety3_hover : safety3" class="w-[294px] h-[189px]" alt="" />
				</div>
			</div>
		</div>
	</div>
	<div v-else class="w-full bg-background-primary-m pt-[60px] pb-6 px-4">
		<h2 class="text-style-h-3-700 text-text-primary text-center">
			{{ t('about.text78') }}
		</h2>
		<div class="w-full flex justify-center my-6">
			<div
				@mouseenter="isHover4 = true"
				@mouseleave="isHover4 = false"
				@click="goDetail"
				:class="isHover4 ? btn_bg : ''"
				class="cursor-pointer min-w-[131px] h-10 px-4 py-[10px] rounded-full border border-border-input flex items-center justify-center text-style-medium-700">
				<span class="mr-[10px]" :class="isHover4 ? btn_text : 'text-text-primary'">
					{{ t('my.text114') }}
				</span>
				<baseIcon
					:fill-class="isHover4 ? btn_text : 'text-text-primary'"
					:size="15"
					name="common/btn_to"></baseIcon>
			</div>
		</div>
		<div
			@mouseenter="isHover1 = true"
			@mouseleave="isHover1 = false"
			class="flex flex-col items-center w-full p-8 rounded-[8px] bg-background-secondary hover:bg-text-brand text-text-primary hover:text-background-primary cursor-pointer">
			<p
				:class="isHover1 ? 'text-always-white' : 'text-text-primary'"
				class="text-style-body-500 mb-6">
				{{ t('about.text79') }}
			</p>
			<img :src="safety1Img" class="w-[250px] h-[160px]" alt="" />
		</div>
		<div
			@mouseenter="isHover2 = true"
			@mouseleave="isHover2 = false"
			class="flex flex-col items-center w-full p-8 my-4 rounded-[8px] bg-background-secondary hover:bg-text-brand text-text-primary hover:text-background-primary cursor-pointer">
			<p
				:class="isHover2 ? 'text-always-white' : 'text-text-primary'"
				class="text-style-body-500 mb-6">
				{{ t('about.text80') }}
			</p>
			<img :src="safety2Img" class="w-[250px] h-[160px]" alt="" />
		</div>
		<div
			@mouseenter="isHover3 = true"
			@mouseleave="isHover3 = false"
			class="flex flex-col items-center w-full p-8 my-4 rounded-[8px] bg-background-secondary hover:bg-text-brand text-text-primary hover:text-background-primary cursor-pointer">
			<p
				:class="isHover3 ? 'text-always-white' : 'text-text-primary'"
				class="text-style-body-500 mb-6">
				{{ t('about.text81') }}
			</p>
			<img :src="isHover3 ? safety3_hover : safety3" class="w-[250px] h-[160px]" alt="" />
		</div>
	</div>
</template>
<script setup>
import safety1 from '@/assets/img/about-us/safety1.png'
import safety2 from '@/assets/img/about-us/safety2.png'
import safety3 from '@/assets/img/about-us/safety3.png'
import safety1_light from '@/assets/img/about-us/safety1_light.png'
import safety2_light from '@/assets/img/about-us/safety2_light.png'
import safety1_hover from '@/assets/img/about-us/safety1_hover.png'
import safety2_hover from '@/assets/img/about-us/safety2_hover.png'
import safety3_hover from '@/assets/img/about-us/safety3_hover.png'
import baseIcon from '@/components/base/icon/index.vue'
import { useThemeStore } from '@/store/modules/theme'
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
import { getHelpLink } from '@/utils/helpCenterLink'
const { isWeb } = useWindowResize()
const { t, locale } = useI18n()
const theme = useThemeStore()

const isHover1 = ref(false)
const isHover2 = ref(false)
const isHover3 = ref(false)
const isHover4 = ref(false)
const safety1Img = computed(() => {
	if (isHover1.value) {
		return safety1_hover
	} else {
		return theme.value === 'dark' ? safety1 : safety1_light
	}
})
const safety2Img = computed(() => {
	if (isHover2.value) {
		return safety2_hover
	} else {
		return theme.value === 'dark' ? safety2 : safety2_light
	}
})

const goDetail = () => {
	const url = getHelpLink('aboutUsComplianceAndSafety', locale.value)
	window.open(url, '_blank')
}

const btn_bg = computed(() => {
	if (theme.value === 'dark') {
		return 'bg-always-white'
	} else {
		return 'bg-always-black'
	}
})
const btn_text = computed(() => {
	if (theme.value === 'dark') {
		return 'text-always-black'
	} else {
		return 'text-always-white'
	}
})
</script>
<style lang="scss" scoped></style>
