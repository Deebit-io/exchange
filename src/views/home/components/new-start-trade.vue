<script lang="ts" setup>
import { ref, onMounted, onUnmounted, computed, reactive } from 'vue'
import BaseIcon from '@/components/base/icon/index.vue'
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/store/modules/theme'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
import { versionV1 } from '@/api/home.ts'
import { trackEvent } from '@/analytics'
const appStore = useAppStore()
const theme = useThemeStore()
const { t } = useI18n()
const { isPh, isWeb, ios, android } = useWindowResize()
const router = useRouter()
const goMarket = () => {
	router.push({ path: '/market' })
}

const currentUrl = ref(window.location.origin + '/download')
const opacity = ref(isWeb.value ? 0 : 1)
const translateX = ref(0)
const bg_translateX = ref(0)
const el = document.getElementById('app')
const onScroll = () => {
	if (!isWeb.value) return
	const scrollTop = el.scrollTop || 0
	const windowHeight = el.clientHeight || 0
	const height = document.querySelector('.start-content').offsetHeight - 200
	const offsetTop = document.querySelector('.start-content').offsetTop
	if (scrollTop + windowHeight > offsetTop && scrollTop < offsetTop + height) {
		const percent = (scrollTop + windowHeight - offsetTop) / height
		if (percent > 1) {
			opacity.value = 1
			translateX.value = 0
			bg_translateX.value = (100 - percent * 100) * 4
		} else {
			opacity.value = percent
			translateX.value = (100 - percent * 100) * 4
			bg_translateX.value = 0
		}
	}
}

const isEnglish = computed(() => {
	return appStore.globalLan == 'en_US'
})

// const handleToTV = () => {
// 	open('https://www.tradingview.com/symbols/BTCUSD/')
// }

onMounted(() => {
	if (isWeb.value) el.addEventListener('scroll', onScroll)
})
onUnmounted(() => {
	if (isWeb.value) el.removeEventListener('scroll', onScroll)
})
const state = reactive({
	iosTestConfig: {},
	androidTestConfig: {}
})
const fetchTestAppConfig = async () => {
	state.iosTestConfig = await versionV1({ time: Date.now() }, 1)
	state.androidTestConfig = await versionV1({ time: Date.now() }, 3)
}

onMounted(() => {
	fetchTestAppConfig()
})
const handleToTestDownload = (type: number) => {
	const types = {
		1: 'IOS',
		2: 'ANDROID'
	}
	const ways = {
		1: 'AppStore',
		2: 'GooglePlay'
	}
	const eventType = type === 1 ? 'download_ios_testflight_click' : ' '
	if (!android.value || !ios.value) {
		trackEvent('device_os_detected', { os_type: 'UNKNOWN' })
	} else {
		trackEvent('device_os_detected', { os_type: types[type] || 'UNKNOWN' })
	}
	trackEvent(eventType, { download_way: ways[type] || 'UNKNOWN' })
	if (type === 1) {
		state?.iosTestConfig?.downloadUrl && open(state.iosTestConfig.downloadUrl)
	} else {
		state?.androidTestConfig?.downloadUrl && open(state.androidTestConfig.downloadUrl)
	}
}
</script>
<template>
	<div
		id="download-box"
		class="py-[100px] w-full start-content overflow-hidden bg-background-primary-m relative download-box"
		v-if="isWeb">
		<!-- <div class="absolute top-[123px] -left-[200px]">
			<p :style="{ transform: `translateX(${bg_translateX}px)` }" class="banner whitespace-nowrap">
				DEEBIT EXCHANGE
			</p>
		</div> -->
		<div class="flex web-container justify-between items-center">
			<div
				class="web:w-[685px]"
				:style="{ opacity: opacity, transform: `translateX(-${translateX}px)` }">
				<div
					:class="isEnglish ? 'top-mona' : 'text-style-large-2-700'"
					class="text-text-primary mb-4">
					<p v-html="t('home.text209')" class="download-title"></p>
				</div>
				<p class="text-style-body-400 text-text-secondary download-desc">{{ t('home.text210') }}</p>
				<div class="mt-14 text-style-h-4-500 text-text-primary mb-4">{{ t('home.text211') }}</div>
				<div class="flex items-center rounded-[24px]">
					<div>
						<div class="p-1 bg-always-white rounded-[8px] flex items-center justify-center mr-6">
							<n-qr-code :value="currentUrl" :size="160" :padding="0" />
						</div>
					</div>
					<div class="flex">
						<div class="mr-5">
							<div class="text-style-body-700">IOS</div>
							<div>
								<div class="py-2" @click="appStore.handleToDownloadApp(1, 1)">
									<img
										class="w-[210px] cursor-pointer"
										src="@/assets/img/home/downloads/appstore.png" />
								</div>
								<div @click="handleToTestDownload(1)">
									<img
										class="w-[210px] cursor-pointer"
										src="@/assets/img/home/downloads/testflight.png" />
								</div>
							</div>
						</div>
						<div>
							<div class="text-style-body-700">Android</div>
							<div>
								<div class="py-2" @click="appStore.handleToDownloadApp(2, 1)">
									<img
										class="w-[210px] cursor-pointer"
										src="@/assets/img/home/downloads/googleplay.png" />
								</div>
								<div @click="handleToTestDownload(2)">
									<img class="w-[210px] cursor-pointer" src="@/assets/img/home/downloads/apk.png" />
								</div>
							</div>
						</div>
					</div>
					<div v-if="false">
						<div class="items-center justify-between mt-4">
							<div class="androidApk btn-glisten" @click="handleToTestDownload(2)">
								<base-icon
									name="home/newAndroidApk"
									:size="20"
									fill-class="text-text-primary"></base-icon>
								<div class="text">{{ t('home.text179') }}</div>
							</div>
							<div class="flex">
								<div
									class="skip-btn flex mr-[8px] btn-glisten"
									@click="appStore.handleToDownloadApp(1, 1)">
									<base-icon
										class=""
										name="home/appleStore"
										:size="20"
										fill-class="text-text-primary"></base-icon>
									<div class="btn-title">
										<p class="bottom-title">{{ t('home.text175') }}</p>
										<p class="top-title">{{ t('home.text177') }}</p>
									</div>
								</div>
								<div class="skip-btn flex btn-glisten" @click="appStore.handleToDownloadApp(2, 1)">
									<base-icon
										class=""
										name="home/googlePlay"
										:size="20"
										fill-class="text-text-primary"></base-icon>
									<div class="btn-title">
										<p class="bottom-title">{{ t('home.text176') }}</p>
										<p class="top-title">{{ t('home.text178') }}</p>
									</div>
								</div>
							</div>
							<!-- <div @click="appStore.handleToDownloadApp(2, 1)" class="icon-container">
								<base-icon
									name="home/googlePlay"
									:size="32"
									fill-class="text-text-primary"></base-icon>
							</div>
							<div @click="handleToTestDownload(2)" class="icon-container">
								<base-icon
									:name="theme.value === 'dark' ? 'home/androidApk' : 'home/androidApk_light'"
									:size="32"></base-icon>
							</div>
							<div @click="appStore.handleToDownloadApp(1, 1)" class="icon-container">
								<base-icon
									name="home/appleStore"
									:size="32"
									fill-class="text-text-primary"></base-icon>
							</div> -->
						</div>
					</div>
				</div>
			</div>
			<div
				class="web:min-w-[495px] w-[495px] h-[580px] overflow-hidden relative"
				:style="{ opacity: opacity, transform: `translateX(${translateX}px)` }">
				<img
					src="@/assets/img/home/startTradeLogo.png"
					class="min-w-[495px] w-[495px] right-0 absolute top-0" />
			</div>
		</div>
	</div>
	<div v-else class="px-4 py-[60px] bg-background-primary-m download-box-m" id="download-box">
		<div
			:class="isEnglish ? 'mobile-top-mona' : 'text-style-h-3-700'"
			class="text-text-primary mb-3 text-center">
			<p v-html="t('home.text209')" class="download-title"></p>
		</div>
		<p class="text-style-medium-400 text-text-secondary text-center">{{ t('home.text210') }}</p>

		<div class="w-full h-[471px] mt-8 overflow-hidden flex justify-center">
			<img src="@/assets/img/home/startTradeLogo.png" class="min-w-[358px] w-[358px]" />
		</div>
		<div class="px-2">
			<div class="flex items-center w-full" v-if="ios">
				<img
					src="@/assets/img/home/downloads/mobile/appstore.png"
					class="w-[48%] cursor-pointer mr-[4%]"
					@click="appStore.handleToDownloadApp(1, 1)" />
				<img
					src="@/assets/img/home/downloads/mobile/testflight.png"
					class="w-[48%] cursor-pointer"
					@click="handleToTestDownload(1)" />
			</div>
			<div class="flex items-center w-full" v-else>
				<img
					src="@/assets/img/home/downloads/mobile/googleplay.png"
					class="w-[48%] cursor-pointer mr-[4%]"
					@click="appStore.handleToDownloadApp(2, 1)" />
				<img
					src="@/assets/img/home/downloads/mobile/apk.png"
					class="w-[48%] cursor-pointer"
					@click="handleToTestDownload(2)" />
			</div>
		</div>
		<div v-if="false">
			<div class="flex items-center justify-center mt-4">
				<div @click="appStore.handleToDownloadApp(2, 1)" class="icon-container">
					<base-icon name="home/googlePlay" :size="32" fill-class="text-text-primary"></base-icon>
				</div>
				<div @click="handleToTestDownload(2)" class="icon-container">
					<!-- <base-icon
						:name="theme.value === 'dark' ? 'home/AndroidApk' : 'home/androidApk_light'"
						:size="32"></base-icon> -->
					<base-icon name="home/androidApk" fill-class="text-text-primary" :size="32"></base-icon>
				</div>
				<div @click="appStore.handleToDownloadApp(1, 1)" class="icon-container">
					<base-icon name="home/appleStore" :size="32" fill-class="text-text-primary"></base-icon>
				</div>
			</div>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.banner {
	font-family: 'MonaSans-ExtraBold';
	font-size: 400px;
	font-weight: 800;
	font-style: normal;
	line-height: normal;
	color: rgba(255, 255, 255, 0.04);
}
.top-mona {
	font-family: Roboto;
	font-weight: 600;
	font-size: 56px;
	line-height: 64px;
	letter-spacing: -0.02em;
}
.mobile-top-mona {
	font-family: 'MonaSans-ExtraBold';
	font-size: 32px;
	font-style: normal;
	font-weight: 700;
	line-height: 40px;
}
.download-box {
	padding-top: 200px;
	height: 848px;
	// background-image: url('@/assets/img/home/home-download-boxBg.jpg');
	background-repeat: no-repeat;
	background-position: center;
}
.download-box-m {
	padding-top: 120px;
	background: url('@/assets/img/home/home-m-download-boxBg.png');
	background-repeat: no-repeat;
	background-position: top;
	background-size: contain;
}
.download-title {
	background: linear-gradient(180deg, #ffffff 0%, #c3d2f8 100%);
	-webkit-background-clip: text;
	-webkit-text-fill-color: transparent;
}

.download-desc {
	font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
	font-weight: 400;
	font-size: 16px;
	line-height: 24px;
	vertical-align: middle;
}

.icon-container {
	@apply mr-4 flex items-center justify-center w-16 h-16 cursor-pointer rounded-full bg-always-w12 border border-always-w32;
	position: relative;
	overflow: hidden;
	transition: transform 0.3s ease;
}

.icon-container:hover {
	transform: scale(1.1);
}

.icon-container::after {
	content: '';
	position: absolute;
	top: 0;
	left: -100%;
	width: 100%;
	height: 100%;
	background: linear-gradient(
		120deg,
		transparent 30%,
		rgba(255, 255, 255, 0.4) 50%,
		transparent 70%
	);
	transform: skewX(-20deg);
	transition: left 0.5s ease-in-out;
}

.icon-container:hover::after {
	left: 100%;
}

.androidApk {
	margin: 16px 0;
	max-width: 160px;
	display: flex;
	padding: 10px 16px;
	justify-content: center;
	align-items: center;
	gap: 4px;
	border-radius: 999px;
	background: var(--color-always-white);
	max-height: 40px;
	cursor: pointer;
	.text {
		color: var(--color-text-inverse-primary);
		text-align: center;
		font-size: 14px;
		font-style: normal;
		font-weight: 500;
		line-height: 20px;
		margin-left: 4px;
	}
}
.skip-btn {
	display: flex;
	padding: 10px 16px;
	justify-content: center;
	align-items: center;
	gap: 4px;
	border-radius: 999px;
	cursor: pointer;
	border: 1px solid var(--color-always-w32);
	max-height: 40px;
	min-width: 160px;
	.btn-title {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		margin-left: 8px;
		.top-title {
			color: var(--color-text-tertiary);
			font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
			text-align: center;
			font-size: 12px;
			font-style: normal;
			font-weight: 400;
			line-height: 14px;
		}
		.bottom-title {
			color: var(--color-always-white);
			font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
			text-align: center;
			font-size: 14px;
			font-style: normal;
			font-weight: 500;
			line-height: 14px;
		}
	}
}
</style>
