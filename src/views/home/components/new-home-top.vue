<template>
	<div v-if="isWeb" class="homeTop">
		<div class="content">
			<div class="content_left">
				<h1 class="title">
					<div>{{ $t('home.text204') }}</div>
					<div>{{ $t('home.text205') }}</div>
				</h1>
				<div v-if="!userStore.isLogin">
					<div class="Quick-login">
						<div class="input">
							<input-btn
								v-model="loginPword"
								:input-class="'bg-background-primary h-[72px]'"
								type="text"
								:style="{ width: '100%', fontSize: '24px' }"
								:search="false"
								needAutoComplete
								:maxlength="50"
								:placeholder="$t('login.text1')"
								title-class="text-style-medium-400"
								subtitle-class="text-style-small-400 cursor-pointer text-text-secondary"
								tip=""
								:error="''"
								:appendFix="$t('home.text16')"
								:isWeb="true"
								:isZh="true"></input-btn>
						</div>
					</div>
					<div class="tripartite flex mt-[40px]">
						<div
							class="skip-btn flex mr-[20px] btn-glisten"
							@click="appStore.handleToDownloadApp(1, 1)">
							<base-icon
								class=""
								name="home/appleStore"
								:size="40"
								fill-class="text-text-primary"></base-icon>
							<div class="btn-title">
								<p class="top-title">{{ t('home.text177') }}</p>
								<p class="bottom-title">{{ t('home.text175') }}</p>
							</div>
						</div>
						<div
							class="skip-btn flex mr-[20px] btn-glisten"
							@click="appStore.handleToDownloadApp(2, 1)">
							<base-icon
								class=""
								name="home/googlePlay"
								:size="40"
								fill-class="text-text-primary"></base-icon>
							<div class="btn-title">
								<p class="top-title">{{ t('home.text178') }}</p>
								<p class="bottom-title">{{ t('home.text176') }}</p>
							</div>
						</div>
						<!-- <div
							class="skip-btn flex mr-[20px] !cursor-not-allowed"
							@click="appStore.handleToDownloadApp(1, 1)">
							<base-icon
								class="!cursor-not-allowed"
								name="home/newAppleStore"
								:size="40"
								fill-class="text-text-primary"></base-icon>
							<div class="btn-title">
								<p class="top-title">Coming soon</p>
								<p class="bottom-title new-bottom-title">AppStore</p>
							</div>
						</div>
						<div
							class="skip-btn flex mr-[20px] btn-glisten"
							@click="appStore.handleToDownloadApp(2, 1)">
							<base-icon
								class=""
								name="home/googlePlay"
								:size="40"
								fill-class="text-text-primary"></base-icon>
							<div class="btn-title">
								<p class="top-title">Get it on Google Play</p>
								<p class="bottom-title">Google Play</p>
							</div>
						</div> -->
						<n-popover
							raw
							trigger="hover"
							:show-arrow="false"
							placement="bottom-start"
							class="!rounded-b-2xl !bg-background-secondary"
							@update:show="(val) => (showQr = val)">
							<template #trigger>
								<div
									class="p-[13px] rounded-[8px] border border-border-button_strong cursor-pointer popover-qrocde btn-glisten">
									<base-icon
										name="home/qrCodeIcon"
										:size="40"
										fill-class="text-text-primary"></base-icon>
								</div>
							</template>
							<div class="p-4 rounded-xl text-center bg-background-primary">
								<div class="text-style-medium-500 text-text-primary mb-3">
									{{ t(`home.text31`) }}
								</div>
								<div class="p-3 bg-always-white rounded-lg flex items-center justify-center mb-3">
									<qr-code :value="currentUrl" :size="142" :padding="0" />
								</div>
								<div
									@click="toDownload"
									class="rounded-full py-3 px-5 border border-always-w32 hover:bg-background-secondary text-style-medium-500 cursor-pointer">
									{{ t('other.text115') }}
								</div>
							</div>
						</n-popover>
					</div>
				</div>
				<div v-if="userStore.isLogin" class="property">
					<div class="property-title flex items-center">
						<span>{{ t(`my.text141`) }}</span>
						<div class="ml-1" @click="() => assetsStore.setIsShowAssets(!assetsStore.isShowAssets)">
							<base-icon
								v-if="assetsStore.isShowAssets"
								:size="16"
								name="my/overview/my-show-assets-icon"></base-icon>
							<base-icon v-else :size="16" name="my/overview/my-hidden-assets-icon"></base-icon>
						</div>
					</div>
					<div class="money">
						<div class="mt-2 flex items-end">
							<div class="text-text-primary text-style-h-2-700 price">
								{{ assetsStore.isShowAssets ? amountTotal : '******' }}
							</div>
							<div class="ml-2 flex pb-1 mx-[8px]">
								<base-dropdown
									v-model="currentCurrency"
									popoverContainerClass="!-bottom-[5px] -right-[10px]"
									v-model:show="expand"
									:options="currencyList"
									width="70px"
									@select="selectCurrency">
									<div class="flex items-center cursor-pointer">
										<span class="text-style-medium-500 text-text-primary">
											{{ currentCurrency }}
										</span>
										<base-icon
											:class="[expand ? 'rotate-180' : '']"
											:size="16"
											:fill-class="'text-text-tertiary'"
											name="header/header-down-icon"></base-icon>
									</div>
								</base-dropdown>
							</div>
							<div class="text-style-medium-500 text-text-primary USDT">
								<span class="mr-[2px]">≈</span>
								<span>${{ assetsStore.isShowAssets ? amountUSDT : '******' }}</span>
							</div>
						</div>
					</div>
					<div class="profit">
						<div class="mt-2 flex items-center flex-wrap">
							<n-popover
								trigger="hover"
								class="!p-[10px] !bg-background-tooltip"
								arrow-class="!bg-background-tooltip">
								<template #trigger>
									<div
										class="text-text-secondary text-style-medium-400 mr-2 underline decoration-dashed decoration-text-tertiary underline-offset-4 cursor-help">
										{{ t(`my.text175`) }}
									</div>
								</template>
								<p class="text-style-small-400 text-always-white max-w-[300px]">
									{{ t(`my.text432`) }}
								</p>
							</n-popover>
							<div
								class="text-style-medium-400 max-w-full text-wrap break-words"
								:class="setPnlClass(pnlAmount, 'text-text-secondary')">
								{{ assetsStore.isShowAssets ? pnlAmount : '****' }}
								({{ assetsStore.isShowAssets ? assetsStore?.overViewInfo?.pnlRate : '**' }})
							</div>
						</div>
					</div>
					<div class="property-skipBtn flex">
						<router-link to="/deposit" class="btn">
							{{ t(`home.text144`) }}
						</router-link>
						<router-link to="/futures/BTC-USDT" class="btn mx-[24px]">
							{{ t(`my.text7`) }}
						</router-link>
						<router-link to="/convert" class="btn">
							{{ t(`convert.text1`) }}
						</router-link>
					</div>
					<div class="inform">
						<front-page-banner-bulletin />
					</div>
				</div>
			</div>
			<div class="content_right" v-if="false">
				<div class="carousel">
					<img
						v-for="(img, index) in images"
						:key="index"
						:src="img"
						:class="{ show: currentIndex === index }"
						class="carousel-img"
						alt="" />
				</div>
			</div>
		</div>
		<div class="roll">
			<newHomeMarketBanner />
		</div>
	</div>
	<div v-else class="bg-background-primary-m w-full py-10 ph-homeTop">
		<div class="title pb-[10px]">
			<div>{{ $t('home.text204') }}</div>
			<div>{{ $t('home.text205') }}</div>
		</div>
		<div class="ph-Quick-login">
			<div class="input">
				<input-btn
					v-model="loginPword"
					:input-class="'bg-background-primary h-[48px]'"
					type="text"
					:style="{ width: '100%' }"
					:search="false"
					needAutoComplete
					:maxlength="50"
					:placeholder="$t('login.text1')"
					title-class="text-style-medium-400"
					subtitle-class="text-style-small-400 cursor-pointer text-text-secondary"
					tip=""
					:error="''"
					:appendFix="$t('home.text16')"
					:isWeb="false"
					:isZh="true"></input-btn>
			</div>
		</div>
		<!-- <div class="my-[24px] flex ph-tripartite">
			<div class="appStore-btn flex mr-[16px]" @click="appStore.handleToDownloadApp(1, 1)"></div>
			<div class="google-btn flex" @click="appStore.handleToDownloadApp(2, 1)"></div>
		</div> -->
		<div class="roll">
			<newHomeMarketBanner />
		</div>
		<div
			class="w-[258px] h-[559px] rounded-[20px] border-[2px] border-border-strong overflow-hidden mx-auto ph:hidden">
			<div ref="containerRef" class="w-[258px] h-[559px]"></div>
		</div>
	</div>
</template>

<script setup>
import BaseInput from '@/components/base/input/index.vue'
import InputBtn from '@/components/base/input/input-btn.vue'
import newHomeMarketBanner from './new-home-market-banner.vue'

import { ref, onMounted, onBeforeUnmount, computed, watch, shallowRef } from 'vue'
import BaseIcon from '@/components/base/icon/index.vue'
import { useAppStore } from '@/store/modules/app/myPagesStore.ts'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
import lottie from 'lottie-web'
import { useThemeStore } from '@/store/modules/theme'
import { useUserStore } from '@/store/modules/user/index.ts'
import { useAssetsStore } from '@/store/modules/assets'
import BaseDropdown from '@/components/base/dropdown/index.vue'
import { fixRateUSDT } from '@/utils/index'
import { TransitionPresets, useTransition } from '@vueuse/core'
import { setPnlClass } from '@/utils/format.ts'
import FrontPageBannerBulletin from '@/views/home/components/front-page-banner-bulletin/front-page-banner-bulletin.vue'
import { homeTradeEnum } from '@/enums/quotation-enum'
import { trackEvent } from '@/analytics'
const assetsStore = useAssetsStore()
const userStore = useUserStore()
const theme = useThemeStore()
const showQr = ref(false)
const qrCode = shallowRef(null)

const toDownload = () => {
	document.getElementById('download-box')?.scrollIntoView({
		behavior: 'smooth',
		block: 'center'
	})
}

watch(showQr, (val) => {
	if (val && !qrCode.value) {
		import('naive-ui/es/qr-code').then((res) => {
			qrCode.value = res.NQrCode
		})
	}
})
const { isWeb, isPd, isPh } = useWindowResize()
const { t } = useI18n()
const appStore = useAppStore()
const currentUrl = ref(window.location.origin + '/download')
const isEnglish = computed(() => {
	return appStore.globalLan == 'en_US'
})
const animationInstance = ref()
const containerRef = ref()
const loadAnimation = () => {
	if (animationInstance.value) {
		// 销毁之前的动画实例
		animationInstance.value.destroy()
	}
	// 加载新的动画
	if (theme.value === 'dark') {
		import('@/assets/lottie/homeApp1.json').then((res) => {
			animationInstance.value = lottie.loadAnimation({
				container: containerRef.value,
				renderer: 'svg',
				loop: true,
				autoplay: true,
				animationData: res.default
			})
		})
	} else {
		import('@/assets/lottie/homeApp1_light.json').then((res) => {
			animationInstance.value = lottie.loadAnimation({
				container: containerRef.value,
				renderer: 'svg',
				loop: true,
				autoplay: true,
				animationData: res.default
			})
		})
	}
}

let loginPword = ref('')
watch(theme, () => {
	loadAnimation()
})
const images = [
	new URL('@/assets/img/home/Messi1.svg', import.meta.url).href,
	new URL('@/assets/img/home/Messi2.svg', import.meta.url).href,
	new URL('@/assets/img/home/Messi3.svg', import.meta.url).href,
	new URL('@/assets/img/home/Messi4.svg', import.meta.url).href,
	new URL('@/assets/img/home/Messi5.svg', import.meta.url).href,
	new URL('@/assets/img/home/Messi6.svg', import.meta.url).href,
	new URL('@/assets/img/home/Messi7.svg', import.meta.url).href
]

const currentIndex = ref(0)
// 梅西动画
let animationFn = () => {
	const interval = 600
	const total = images.length
	const step = () => {
		if (currentIndex.value < total - 1) {
			currentIndex.value++
			setTimeout(step, interval)
		}
	}
	setTimeout(step, interval)
}
// 监听弹窗是否关闭
watch(
	() => userStore.isModal,
	(newVal) => {
		if (!newVal) {
			// 关闭了才执行动画
			animationFn()
		}
	},
	{
		immediate: true
	}
)
onMounted(async () => {
	if (userStore.isLogin) {
		// 用户登录了直接执行动画，否则需要关闭弹窗后才执行
		animationFn()
	}

	loadAnimation()

	window.addEventListener('resize', loadAnimation)
	// 判断有没有登录
	if (userStore.isLogin) {
		// 已经登录
		await assetsStore.GetAssetInfo()
		tansit_total.value = Number(assetsStore?.overViewInfo?.totalBalance)
		tansit_total2.value = Number(assetsStore?.overViewInfo?.totalBalance)
	}
})
onBeforeUnmount(() => {
	window.removeEventListener('resize', loadAnimation)
	if (animationInstance.value) animationInstance.value.destroy()
})

//
const expand = ref(false)
const currentCurrency = computed(() => appStore.globalCurrencyInfo.lang_coin)
// 资产单位
const currencyList = computed(() =>
	appStore.fiatCurrencyList.map((item) => {
		return {
			id: item,
			text: item
		}
	})
)
// 切换资产单位
const selectCurrency = (currency) => {
	for (const key in appStore.publicInfo.market.rate) {
		if (Object.prototype.hasOwnProperty.call(appStore.publicInfo.market.rate, key)) {
			const item = appStore.publicInfo.market.rate[key]
			if (item.lang_coin === currency.text) {
				appStore.setGlobalCurrencyInfo(item)
			}
		}
	}
}
const defaultUSDT = (currency) => {
	for (const key in appStore.publicInfo.market.rate) {
		if (Object.prototype.hasOwnProperty.call(appStore.publicInfo.market.rate, key)) {
			const item = appStore.publicInfo.market.rate[key]
			if (item.lang_coin === currency) {
				appStore.setUSDTCurrencyInfo(item)
			}
		}
	}
}
watch(
	() => appStore.publicInfo.market,
	(newVal) => {
		if (newVal) {
			defaultUSDT('USDT')
		}
	},
	{ immediate: true }
)

const tansit_total = ref(0)
const output = useTransition(tansit_total, {
	duration: 1200,
	transition: TransitionPresets.easeInOutQuad
})
// 当前币种资产金额
const amountTotal = computed(() => {
	return fixRateUSDT(
		output.value,
		assetsStore?.overViewInfo?.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		false,
		2
	)
})

const tansit_total2 = ref(0)
const output2 = useTransition(tansit_total2, {
	duration: 1200,
	transition: TransitionPresets.easeInOutQuad
})
// USDT币种资产
const amountUSDT = computed(() => {
	return fixRateUSDT(
		output2.value,
		assetsStore?.overViewInfo?.totalBalanceSymbol,
		appStore.USDTCurrencyInfo,
		false,
		2
	)
})
// 今日盈亏
const pnlAmount = computed(() => {
	return fixRateUSDT(
		assetsStore.overViewInfo?.pnlAmount,
		assetsStore?.overViewInfo?.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		true,
		2
	)
})
</script>

<style lang="scss" scoped>
@use '@/styles/index.scss';

.homeTop {
	width: 100%;
	height: 664px;
	// height: 847px;
	// height: 783px;
	background: url('@/assets/img/home/homeBgc_top.png');
	background-size: 100% 100%;
	background-repeat: no-repeat;
	position: relative;
	overflow: hidden;
	.content {
		width: 1200px;
		height: 600px;
		// height: 783px;
		margin: 0 auto;
		display: flex;
		align-items: center;
		.content_left {
			width: 652px;
			.title {
				width: 652px;
				font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
				font-size: 60px;
				font-style: normal;
				font-weight: 600;
				line-height: 82px;
				letter-spacing: -1.28px;
				background: linear-gradient(180deg, #fff 0%, #c3d2f8 100%);
				background-clip: text;
				-webkit-background-clip: text;
				-webkit-text-fill-color: transparent;
			}

			.Quick-login {
				margin-top: 56px;
				.input {
					display: flex;
					width: 524px;
					height: 72px;
					justify-content: space-between;
					align-items: center;
					border: 1px solid #000;
					border-radius: 999px;
					background: rgba(80, 92, 125, 0.3);
				}
			}
			.tripartite {
				.skip-btn {
					display: flex;
					width: 210px;
					height: 64px;
					padding: 12px 20px;
					justify-content: center;
					align-items: center;
					gap: 12px;
					border-radius: 999px;
					cursor: pointer;
					border: 1px solid var(--color-always-w32);
					.btn-title {
						.top-title {
							color: var(--color-text-tertiary);
							font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
							font-size: 12px;
							font-style: normal;
							font-weight: 400;
							line-height: 16px;
						}
						.bottom-title {
							color: var(--color-always-white);
							font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
							font-size: 18px;
							font-style: normal;
							font-weight: 600;
							line-height: 24px;
						}
						.new-bottom-title {
							color: var(--color-text-tertiary);
							font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
							font-size: 18px;
							font-style: normal;
							font-weight: 600;
							line-height: 24px;
						}
					}
				}

				.popover-qrocde {
					display: flex;
					width: 64px;
					height: 64px;
					padding: 12px 20px;
					justify-content: center;
					align-items: center;
					gap: 12px;
					border-radius: 100%;
					border: 1px solid var(--color-always-w32);
				}
			}
			.property {
				margin-top: 40px;
				.property-title {
					color: var(--color-text-secondary);
					font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
					font-size: 14px;
					font-style: normal;
					font-weight: 400;
					line-height: 20px;
				}
				.money {
					margin: 8px 0;
					.price {
						color: var(--color-text-primary);
						font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
						font-size: 40px;
						font-style: normal;
						font-weight: 600;
						line-height: 48px;
						letter-spacing: -0.8px;
					}
					.USDT {
						color: var(--color-text-primary);
						font-size: 14px;
						font-style: normal;
						line-height: 20px;
						margin-bottom: 3px;
					}
				}
				.property-skipBtn {
					margin: 40px 0;
					.btn {
						display: flex;
						min-width: 120px;
						padding: 14px 40px;
						justify-content: center;
						align-items: center;
						gap: 10px;
						border-radius: 999px;
						background: #252629;
					}
					.btn:hover {
						background: var(--color-function-brand-hover);
					}
				}
				.inform {
					width: 425px;
					overflow: hidden;
					padding-top: 0 !important;
				}
			}
		}
		.content_right {
			width: 548px;
			height: 600px;
			.carousel {
				position: relative;
				width: 100%;
				height: 100%;
				.carousel-img {
					position: absolute;
					top: 0;
					left: 0;
					width: 100%;
					height: auto;
					opacity: 0;
					transition: opacity 300ms linear;
				}

				.carousel-img.show {
					opacity: 1;
					animation: dissolve-in 300ms linear;
				}

				@keyframes dissolve-in {
					from {
						opacity: 0;
					}
					to {
						opacity: 1;
					}
				}
			}
		}
	}
	.roll {
		position: absolute;
		bottom: 0px;
		z-index: 9;
	}
}
.ph-homeTop {
	width: 100%;
	height: 100%;
	background: url('@/assets/img/home/homeBgc_top.png');
	background-size: 100% 260px;
	background-repeat: no-repeat;
	.title {
		text-align: center;
		font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
		font-size: 40px;
		font-style: normal;
		font-weight: 700;
		line-height: 48px; /* 120% */
		text-transform: capitalize;
		background: linear-gradient(180deg, #fff 0%, #c3d2f8 100%);
		background-clip: text;
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		margin-top: 80px;
	}
	.ph-Quick-login {
		margin-top: 56px;
		width: 100%;
		display: flex;
		justify-content: center;
		.input {
			width: 90%;
		}
	}
	.ph-tripartite {
		width: 100%;
		display: flex;
		justify-content: center;
		.appStore-btn {
			width: 171px;
			height: 52px;
			background: url('@/assets/img/home/ph-appStore.png');
			background-size: 100% 100%;
			background-repeat: no-repeat;
		}
		.google-btn {
			width: 171px;
			height: 52px;
			background: url('@/assets/img/home/ph-google.png');
			background-size: 100% 100%;
			background-repeat: no-repeat;
		}
	}
}

.en-top {
	font-family: 'MonaSans-ExtraBold';
	font-size: 56px;
	font-weight: 800;
	font-style: normal;
	line-height: 72px;
}
.mobile-en-top {
	font-family: 'MonaSans-ExtraBold';
	font-size: 40px;
	font-weight: 800;
	font-style: normal;
	line-height: 48px;
}
.cn-tips {
	font-weight: 500;
	font-size: 28px;
	font-family: 'HarmonyOs Sans SC Medium';
}
.en-tips {
	font-weight: 600;
	font-size: 28px;
	font-family: 'MonaSans-ExtraBold';
}
.en-tips-mobile {
	font-family: 'MonaSans-ExtraBold';
	font-weight: 600;
	font-size: 16px;
	line-height: 24px;
}
</style>
