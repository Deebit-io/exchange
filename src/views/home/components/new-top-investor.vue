<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'

import darkVideo from '@/assets/video/traders.mp4'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useIntersectionObserver } from '@vueuse/core'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
const { isWeb, isPh, width } = useWindowResize()
const appStore = useAppStore()
import { useI18n } from 'vue-i18n'

const isEnglish = computed(() => {
	return appStore.globalLan == 'en_US'
})

const { t } = useI18n()

const getTopTxtClass = () => {
	if (isWeb.value && isEnglish.value) {
		return 'top-mona'
	} else if (isWeb.value && !isEnglish.value) {
		return 'text-style-large-2-700'
	} else if (!isWeb.value && isEnglish.value) {
		return 'mobile-top-mona'
	} else if (!isWeb.value && !isEnglish.value) {
		return 'text-style-h-3-700'
	}
}

// 提前预加载视频资源
const preloadVideos = (videos: string[]) => {
	const isPreloaded = sessionStorage.getItem('isPreloaded')
	if (isPreloaded) return
	videos.forEach((video) => {
		const videoEl = document.createElement('video')
		videoEl.src = video
		videoEl.preload = 'auto'
	})
	sessionStorage.setItem('isPreloaded', 'true')
}

onMounted(() => {
	// 在挂载时预加载视频
	preloadVideos([darkVideo])
	useIntersectionObserver(traders.value, ([{ isIntersecting }]) => {
		if (isIntersecting) {
			traders.value.load()
		} else {
			traders.value.load()
		}
	})
})
const tradersLabel = ref('100,000+')
const followersLabel = ref('200,000+')
const pnlLabel = ref('$200M+')
const traders = ref()
</script>
<template>
	<div v-if="!isPh" :class="isWeb ? 'pt-[80px]' : 'py-[64px]'" class="bg-background-primary-m">
		<div class="web-container flex items-center h-[700px]">
			<div class="w-[540px] h-[540px]">
				<video
					muted
					autoplay
					preload="auto"
					loop
					ref="traders"
					class="w-[540px] h-[540px]"
					:src="darkVideo"></video>
			</div>
			<div class="w-[660px] pl-10">
				<h2
					:class="(getTopTxtClass(), isEnglish ? 'top-mona' : 'text-style-large-2-700')"
					class="text-text-primary title-bg pb-2">
					{{ t('home.text216') }}
				</h2>
				<div
					:class="isWeb ? 'text-style-body-400' : 'text-style-medium-400'"
					class="mt-4 text-text-secondary download-desc">
					{{ t('home.text217') }}
				</div>
				<div class="flex items-center justify-start">
					<div :class="isWeb ? 'min-w-[220px]' : 'flex-1'" class="py-4">
						<h4
							:class="isWeb ? 'text-style-h-4-700' : 'text-style-h-5-700'"
							class="mb-1 text-text-primary">
							{{ tradersLabel }}
						</h4>
						<div class="text-style-medium-400 text-text-secondary">{{ t('home.text218') }}</div>
					</div>
					<div :class="isWeb ? 'min-w-[220px]' : 'flex-1'" class="mx-6 py-4">
						<h4
							:class="isWeb ? 'text-style-h-4-700' : 'text-style-h-5-700'"
							class="mb-1 text-text-primary">
							{{ followersLabel }}
						</h4>
						<div class="text-style-medium-400 text-text-secondary">{{ t('copy.txt143') }}</div>
					</div>
					<div :class="isWeb ? 'min-w-[220px]' : 'flex-1'" class="py-4">
						<h4
							:class="isWeb ? 'text-style-h-4-700' : 'text-style-h-5-700'"
							class="mb-1 text-text-primary">
							{{ pnlLabel }}
						</h4>
						<div class="text-style-medium-400 text-text-secondary">{{ t('copy.txt150') }}</div>
					</div>
				</div>
				<div class="pt-6">
					<router-link
						to="/copy-trade"
						class="inline-block text-center px-4 bg-text-brand hover:bg-function-brand-hover w-[240px] h-[60px] leading-[60px] items-center text-[18px] !text-always-white rounded-full cursor-pointer mx-auto">
						{{ t('home.text219') }}
					</router-link>
					<p
						:class="isWeb ? 'pb-5' : 'px-4'"
						class="text-style-small-400 text-text-disabled mt-4"
						v-html="t('home.text220')"></p>
				</div>
			</div>
		</div>
	</div>
	<div v-else class="py-15 px-4 bg-background-primary-m">
		<div :class="getTopTxtClass()" class="text-text-primary text-center title-bg pb-2">
			{{ t('home.text216') }}
		</div>
		<div
			:class="isWeb ? 'text-style-body-400 w-[900px]' : 'text-style-medium-400'"
			class="my-6 text-text-secondary mx-auto text-center">
			{{ t('home.text217') }}
		</div>
		<div
			:class="isWeb ? 'justify-center' : 'justify-between px-4'"
			class="w-full flex items-center">
			<div :class="isWeb ? 'min-w-[220px]' : 'flex-1'" class="text-center">
				<h3
					:class="isWeb ? 'text-style-h-3-700' : 'text-style-h-5-700'"
					class="mb-1 text-text-primary">
					{{ tradersLabel }}
				</h3>
				<div class="text-style-medium-400 text-text-secondary">{{ t('home.text218') }}</div>
			</div>
			<div :class="isWeb ? 'min-w-[220px]' : 'flex-1'" class="text-center mx-6">
				<h3
					:class="isWeb ? 'text-style-h-3-700' : 'text-style-h-5-700'"
					class="mb-1 text-text-primary">
					{{ followersLabel }}
				</h3>
				<div class="text-style-medium-400 text-text-secondary">{{ t('copy.txt143') }}</div>
			</div>
			<div :class="isWeb ? 'min-w-[220px]' : 'flex-1'" class="text-center">
				<h3
					:class="isWeb ? 'text-style-h-3-700' : 'text-style-h-5-700'"
					class="mb-1 text-text-primary">
					{{ pnlLabel }}
				</h3>
				<div class="text-style-medium-400 text-text-secondary">{{ t('copy.txt150') }}</div>
			</div>
		</div>
		<div class="my-[34px]">
			<video
				muted
				autoplay
				playsinline
				preload="auto"
				ref="traders"
				class="w-full"
				:src="theme.value === 'dark' ? darkVideo : lightVideo"></video>
		</div>
		<div class="text-center mt-8 pb-16">
			<router-link
				to="/copy-trade"
				class="inline-block text-center px-4 bg-text-brand hover:bg-function-brand-hover py-[14px] min-w-[181px] items-center text-style-medium-700 text-always-white rounded-full cursor-pointer mx-auto">
				{{ t('home.text219') }}
			</router-link>
			<p
				:class="isWeb ? 'pb-5' : 'px-1'"
				class="text-[10px] text-text-disabled mt-4"
				v-html="t('home.text220')"></p>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.download-desc {
	font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
	font-weight: 400;
	font-size: 16px;
	line-height: 24px;
	vertical-align: middle;
}
.top-mona {
	font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
	font-size: 56px;
	font-style: normal;
	font-weight: 700;
	line-height: 64px;
}
.mobile-top-mona {
	font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
	font-size: 32px;
	font-style: normal;
	font-weight: 700;
	line-height: 40px;
}
.title-bg {
	font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
	font-weight: 600;
	font-size: 56px;
	line-height: 64px;
	letter-spacing: -0.02em;
	background: linear-gradient(180deg, #ffffff 0%, #c3d2f8 100%);
	-webkit-background-clip: text;
	-webkit-text-fill-color: transparent;

	@screen ph {
		font-size: 32px;
		line-height: 40px;
		letter-spacing: 0;
	}
}
</style>
