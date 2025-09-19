<template>
	<n-config-provider
		:theme="themeStore.value === 'dark' ? darkTheme : lightTheme"
		:theme-overrides="themeStore.value === 'dark' ? darkThemeOverrides : lightThemeOverrides"
		:locale="localLan"
		:date-locale="localDateLan"
		class="web:h-full"
		:class="!isSroll && 'overflow-hidden'">
		<download-app-banner
			v-if="show && !registerStore.isKolInvited && $route.path !== '/download'"
			class="web:hidden"></download-app-banner>
		<layout-header v-if="show"></layout-header>
		<n-message-provider placement="top-right" :max="1">
			<div
				:class="isKolRegister ? '' : 'bg-background-primary'"
				class="text-text-primary min-h-[70vh] web:pt-[64px] ph:pt-0 pd:pt-0">
				<router-view v-slot="{ Component }">
					<keep-alive :include="appStore.cacheComponentNameArr" :max="5" v-if="appStore.keepAlive">
						<component :is="Component" />
					</keep-alive>
					<component :is="Component" v-else />
				</router-view>
				<n-back-top :right="16" :bottom="120" v-if="$route.path !== '/download'"></n-back-top>
			</div>
		</n-message-provider>
		<template v-if="show">
			<layout-footer v-if="isWeb ? !route.meta.hiddenFooter : !route.meta.phHiddenFooter" />
		</template>
		<CustomerTip v-if="$route.path !== '/download'"></CustomerTip>
		<CookieTip v-if="appStore.cookieTipShow === 2"></CookieTip>
		<Upgrade />
		<div
			class="fixed bottom-0 left-0 right-0 w-full bg-background-primary-m px-[20px] z-[500]"
			v-if="!isWeb"
			style="
				box-shadow:
					0px 0px 2px 0px rgba(255, 255, 255, 0.16),
					0px 0px 12px 0px rgba(255, 255, 255, 0.08);
			">
			<tabs v-if="show && !registerStore.isKolInvited" />
		</div>
		<div
			v-if="appStore.languageLoading && !isWeb"
			class="fixed w-[100vw] h-[100vh] top-0 left-0 right-0 bottom-0 margin-auto z-[999] bg-[rgba(0,0,0,0.5)]">
			<n-spin :show="appStore.languageLoading">
				<div class="w-[100vw] h-[100vh] top-0 left-0 right-0 bottom-0 margin-auto"></div>
			</n-spin>
		</div>
	</n-config-provider>
</template>

<script setup lang="ts">
// import 'virtual:svg-icons-register'
import { useTheme } from '@/utils/theme'
import { useLang } from '@/utils/lang'
import {
	onMounted,
	onBeforeMount,
	watch,
	provide,
	ref,
	onUnmounted,
	computed,
	onBeforeUnmount
} from 'vue'
import { NConfigProvider } from 'naive-ui'
import { darkThemeOverrides, lightThemeOverrides } from '@/utils/naive-ui'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useC2CStore } from '@/store/modules/c2c'
import { getPublicInfo, getCommonPublicCoin, publicInfoLan } from '@/api/common'
import { useRoute } from 'vue-router'
import LayoutHeader from '@/components/layout/header/index.vue'
import LayoutFooter from '@/components/layout/footer/index.vue'
import CookieTip from '@/components/common/cookie-tip/index.vue'
import CustomerTip from '@/components/common/customer-tip/index.vue'
import Upgrade from '@/views/upgrade/index.vue'
import { useThemeStore } from '@/store/modules/theme'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useConnectAppStore } from '@/store/modules/connect-app/connect-app-store.ts'
import DownloadAppBanner from '@/components/download-app-banner/download-app-banner.vue'
import tabs from '@/components/tab/index.vue'
import { getUserLolLang, loadScript } from '@/utils'
import { candleTypeEnums } from '@/enums/kline-enum'
import { getItem } from './utils/storage'
import { setLocaleMessage } from '@/i18n'
import kolBg from '@/assets/img/register/register-bg.jpg'
import { useRegisterStore } from '@/store/modules/user/register.ts'
import { useI18n } from 'vue-i18n'
const { locale, t } = useI18n()

const documentTitle = computed(() => t('router.txt16'))
watch([locale, documentTitle], () => {
	document.title = documentTitle.value

	// 通知APP更新页面title
	window.TitleContent?.postMessage?.(documentTitle.value)
})
const registerStore = useRegisterStore()
const c2cStore = useC2CStore()
const appStore = useAppStore()
const route = useRoute()
const themeStore = useThemeStore()
const { isWeb, ios } = useWindowResize()
// provide('app-store', appStore)
const theme = useTheme()
const connectAppStore = useConnectAppStore()
const show = computed(() => {
	return !(connectAppStore.isPlatformApp || route.query.hide)
})
const isKolRegister = computed(() => {
	const result = route.path === '/register' && route.query.uid
	if (result) {
		document.getElementById('app').style.background =
			`url(${kolBg}) center center / cover no-repeat`
	} else {
		document.getElementById('app').style.background = ''
	}
	if (result) {
		registerStore.isKolInvited = true
	}
	return result
})
watch(
	() => route.path,
	() => {
		if (route.meta.keepAlive && route.name) {
			if (!appStore.cacheComponentNameArr.includes(route.name)) {
				appStore.cacheComponentNameArr.push(route.name)
			}
		}
	},
	{ immediate: true }
)

type LocalListType = {
	[key: string]: any
}
const localList: LocalListType = ref({})
const localLan = computed(() => localList.value[appStore.globalLan]?.local)
const localDateLan = computed(() => localList.value[appStore.globalLan]?.dateLocal)
const isSroll = computed(() => appStore.isScroll)
const pubTimer = ref() as any
useLang()
watch([() => theme.curTheme.value], () => {
	// vuetifyTheme.global.name.value = theme.curTheme.value
	forceUpdateCSSVariable(route.name)
})
watch(
	() => route.path,
	(val) => {
		appStore.setIsScroll(true)
		let arr = [
			'/download'
			// '/recruit-trader',
			// '/apply-trader',
			// '/about-us',
			// '/invite-job-home',
			// '/invite-job-list',
			// '/invite-job-details',
			// '/invite-job-apply',
			// '/risk-statement',
			// '/user-agreement',
			// '/copy-trade-agreement',
			// '/privacy-policy',
			// '/invitation-rebate-rules'
		]
		if (arr.includes(val)) {
			themeStore.value = 'dark'
		} else {
			themeStore.value = themeStore.value
		}
	},
	{
		deep: true
	}
)
watch(
	() => route.name,
	(val) => {
		forceUpdateCSSVariable(val)
	},
	{
		deep: true
	}
)
const forceUpdateCSSVariable = (name: any) => {
	let tradePage = [
		'stFuture',
		'spot',
		'futures',
		'trader-detail-overview',
		'trader-detail-insights'
	]
	const rootElement = document.documentElement
	if (tradePage.includes(name)) {
		rootElement.style.setProperty(
			'--color-background-primary',
			rootElement.classList.contains('dark') ? '#161618' : '#ffffff'
		)
	} else {
		rootElement.style.setProperty(
			'--color-background-primary',
			rootElement.classList.contains('dark') ? '#0c0d0f' : '#ffffff'
		)
	}
}
const pollingPublicInfo = () => {
	pubTimer.value = setInterval(async () => {
		const publicInfo = await getPublicInfo()
		appStore.setPublicInfo({ market: publicInfo })
		handleCurrencyList(publicInfo)
	}, 60000)
	appStore.setDisplayLinks()
}
const handleCurrencyList = (publicInfo: any) => {
	let currencyList = [] as any
	publicInfo?.rate.forEach((item: any) => {
		currencyList.push(item?.lang_coin ? item.lang_coin : '')
		if (
			appStore.globalCurrencyInfo?.lang_coin &&
			item?.lang_coin === appStore.globalCurrencyInfo?.lang_coin
		) {
			appStore.setGlobalCurrencyInfo(item)
		} else if (
			!appStore.globalCurrencyInfo?.lang_coin &&
			item.langType?.toLocaleLowerCase().includes(appStore.globalLan)
		) {
			appStore.setGlobalCurrencyInfo(item)
		} else if (!appStore.globalCurrencyInfo?.lang_coin && item?.lang_coin === 'USDT') {
			appStore.setGlobalCurrencyInfo(item)
		}
	})
	currencyList = [...new Set(currencyList)]

	appStore.setFiatCurrencyList(currencyList)
}
const setGlobalLangInfo = async () => {
	let defaultLan = localStorage.getItem('language')
	const urlLang = new URLSearchParams(location.search).get('language')
	if (urlLang) {
		defaultLan = urlLang as string
	}
	// console.log('navigator.language>>>', navigator.language)
	appStore.setGlobalLan(defaultLan || getUserLolLang())
	const lang = getItem('languageData')
	try {
		if (lang && Object.keys(lang).length !== 0) {
			setLocaleMessage(defaultLan, lang)
		}
	} catch (error) {}
	try {
		const publicLan = await publicInfoLan()
		appStore.setLanList(publicLan.langList.filter((item) => item.type === 1))
		const defaultLan = localStorage.getItem('language')
		appStore.setGlobalLan(defaultLan || getUserLolLang())
		// 保存货币数据(用于后续精度截取)
		appStore.setCoinList(Object.values(publicLan.coinList))
		// await appStore.getAllLangJson() // 多语言优化，切换的时候在调用
	} catch (error) {}
	if (['/register', '/login'].includes(route.path)) {
		appStore.getCaptchaId()
	}
}
const darkTheme = ref({})
const lightTheme = ref({})
const importNavieI18n = async () => {
	const {
		itIT,
		dateItIT,
		jaJP,
		dateJaJP,
		koKR,
		dateKoKR,
		ptBR,
		datePtBR,
		ruRU,
		dateRuRU,
		thTH,
		dateThTH,
		viVN,
		dateViVN,
		zhTW,
		dateZhTW,
		enUS,
		dateEnUS,
		darkTheme: darkT,
		lightTheme: lightT
	} = await import('async-naive-ui')
	darkTheme.value = darkT
	lightTheme.value = lightT
	localList.value = {
		el_GR: {
			local: zhTW,
			dateLocal: dateZhTW
		},
		en_US: {
			local: enUS,
			dateLocal: dateEnUS
		},
		vi_VN: {
			local: viVN,
			dateLocal: dateViVN
		},
		th_TH: {
			local: thTH,
			dateLocal: dateThTH
		},
		ru_RU: {
			local: ruRU,
			dateLocal: dateRuRU
		},
		pt_BR: {
			local: ptBR,
			dateLocal: datePtBR
		},
		ko_KR: {
			local: koKR,
			dateLocal: dateKoKR
		},
		ja_JP: {
			local: jaJP,
			dateLocal: dateJaJP
		},
		it_IT: {
			local: itIT,
			dateLocal: dateItIT
		}
	}
}
const initSvgs = async () => {
	import('svgs').then((res) => {
		// console.log(res)
	})
}
onBeforeMount(() => {
	setGlobalLangInfo()
})
onMounted(async () => {
	const appElement = document.querySelector('#app')
	if (appElement && !ios.value) {
		appElement.classList.add('non-ios')
	}
	// setTimeout(() => {
	// 	setGlobalLangInfo()
	// }, 800)
	loadScript([candleTypeEnums.library, candleTypeEnums.datafeeds])
	initSvgs()
	appStore.checkScreenWidth()
	window.addEventListener('resize', appStore.checkScreenWidth)
	const publicIcon = await getCommonPublicCoin()
	appStore.setPublicIcon(publicIcon)
	const publicInfo = await getPublicInfo()
	appStore.setPublicInfo({ market: publicInfo })
	if (publicInfo.rate && publicInfo.rate.length) {
		let object = publicInfo.rate.reduce((obj: any, item: any) => {
			if (!item) return obj
			obj[item.langType] = item
			return obj
		}, {})
		publicInfo.rateObj = object
	}
	if (Object.keys(appStore.globalCurrencyInfo).length === 0) {
		appStore.setGlobalCurrencyInfo(publicInfo.rate[0])
	}
	appStore.setPublicInfo({ market: publicInfo, publicIcon: publicIcon })
	handleCurrencyList(publicInfo)
	clearInterval(pubTimer)
	pollingPublicInfo()
	c2cStore.GetOtCPublicInfo()
	importNavieI18n()
})
onUnmounted(() => {
	clearInterval(pubTimer)
})
const initLang = () => {
	const lang = localStorage.getItem('language')
	if (lang === 'zh_CN') {
		localStorage.setItem('language', '')
		localStorage.setItem('languageData', '')
		location.reload()
	}
}
initLang()

// start-IOS手机打开H5页面弹出键盘时会吃掉页面
function handleFocusIn() {
	document.body.classList.add('keyboard-up')
}

function handleFocusOut() {
	// 适当延迟，等待键盘收起
	setTimeout(() => {
		document.body.classList.remove('keyboard-up')
		window.scrollTo(0, 0) // 修复页面位置
	}, 100)
}

onMounted(() => {
	window.addEventListener('focusin', handleFocusIn)
	window.addEventListener('focusout', handleFocusOut)
})

onBeforeUnmount(() => {
	window.removeEventListener('focusin', handleFocusIn)
	window.removeEventListener('focusout', handleFocusOut)
})

function updateLdJsonScript(ldjson: any) {
	const old = document.getElementById('ldjson-script')
	if (old) old.remove()
	if (!ldjson) return
	const script = document.createElement('script')
	script.type = 'application/ld+json'
	script.id = 'ldjson-script'
	script.textContent = JSON.stringify(ldjson)
	document.head.appendChild(script)
}

watch(
	() => route.meta.ldjson,
	(ldjson) => {
		updateLdJsonScript(ldjson)
	},
	{ immediate: true }
)
</script>

<style lang="scss">
html,
body,
#app {
	height: 100%; //基于app滚动
	background-color: var(--color-background-primary);
}
body {
	font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
	overflow: hidden; //防止双滚动条
}
#app {
	overflow-y: auto;
}

@media (max-width: 1024px) {
	#app {
		padding-bottom: 240px;
	}
	#app.non-ios {
		padding-bottom: 240px;
	}
}
#launcher {
	display: none;
}
</style>
