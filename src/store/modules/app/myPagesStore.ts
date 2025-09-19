import { defineStore } from 'pinia'
import { useWebWorker } from '@vueuse/core'
import type { UseWebWorkerReturn } from '@vueuse/core'
import { getDisplayLinks, getGoogleReCaptchaId } from '@/api/index'
import { changeLang, setLocaleMessage } from '@/i18n'
import { changeHeaderLang } from '@/utils/axios.ts'
import { getItem, setItem } from '@/utils/storage'
import { getCommonPublicInfo as getContractList } from '@/api/futures'
import { getCommonPublicInfo as getStandardContractList } from '@/api/stfutures'
// import { IEventBusName, initCaptchaV3Script } from '@/utils'
import { IEventBusName } from '@/utils'
import bus from '@/utils/event-bus.ts'
import { getDialingCode } from '@/api/login'
import { trackEvent } from '@/analytics'
import { useWindowResize } from '@/hooks/useWindowResize'

const { android, ios } = useWindowResize()

export interface appState {
	isScroll: boolean
	mq: string
	cookieTipShow: number
	cookieCheckList: any[]
	cacheComponentNameArr: Array<string> // 控制 keepAlive 得数组
	publicInfo: any // 全局得一些配置属性 走后台配置
	publicIcon: any // 全局得一些配置属性 走后台配置
	lanList: any // 语言列表
	languageLoading: boolean // 是否正在加载语言
	globalLan: string // 当前语言
	globalCurrencyInfo: any // 当前法币信息
	USDTCurrencyInfo: any // 当前法币信息
	fiatCurrencyList: Array<string> // 法币列表
	webWorker: UseWebWorkerReturn<any>
	coWebWorker: UseWebWorkerReturn<any> // 永续合约
	coStWebWorker: UseWebWorkerReturn<any> // 标准合约
	notifyWebWorker: UseWebWorkerReturn<any> // 标准合约
	links: object
	downloadAppConfig: { [key: string]: any }
	contracts: any[]
	captchaIdConfig: {
		v3Key: ''
		v2Key: ''
	}
	depositOrWithdrawList: any[]
	hotTradeList: any[]
	keepAlive: boolean
	userIpCountry: string
	isFromApp: boolean
	currencyUnit: string
	coinList: any[]
}

export const useAppStore = defineStore({
	id: 'app-store',
	state: (): appState => {
		return {
			isScroll: true,
			mq: 'web',
			cacheComponentNameArr: [],
			publicInfo: {},
			publicIcon: {},
			lanList: [],
			languageLoading: true,
			globalLan: 'en_US',
			cookieTipShow: getItem('cookieTipShow') === 1 ? 1 : 2,
			cookieCheckList: getItem('cookieCheckList') || [1],
			globalCurrencyInfo: getItem('globalCurrencyInfo') || {},
			USDTCurrencyInfo: {}, // USDT币对信息
			fiatCurrencyList: [],
			webWorker: useWebWorker('/assets/web-worker/websocket.js'),
			coWebWorker: useWebWorker('/assets/web-worker/futureWebsocket.js'),
			coStWebWorker: useWebWorker('/assets/web-worker/futureStWebsocket.js'), //标准合约 隐藏
			notifyWebWorker: useWebWorker('/assets/web-worker/notifyWebsocket.js'), //标准合约
			links: {}, // 地址集
			downloadAppConfig: {
				iosDownloadConfig: '',
				androidDownloadConfig: ''
			}, // 存放获取app下载链接相关
			contracts: [],
			captchaIdConfig: {
				v3Key: '',
				v2Key: ''
			},
			depositOrWithdrawList: [],
			hotTradeList: [],
			keepAlive: true,
			userIpCountry: '',
			isFromApp: false,
			currencyUnit: '$', // 货币单位
			coinList: [] // 货币数组
		}
	},
	actions: {
		setCoinList(list: any[]) {
			this.coinList = list
		},
		setCurrencyUnit(val: string) {
			this.currencyUnit = val
		},
		setIsFromApp(flag: boolean) {
			this.isFromApp = flag
		},
		setKeepAlive(alive: boolean) {
			this.keepAlive = alive
		},
		setTradingViewLang(lan: string) {
			if (lan === 'zh_CN') {
				return 'zh'
			} else if (lan === 'el_GR') {
				return 'zh_TW'
			} else if (lan === 'ja_JP') {
				return 'ja'
			} else if (lan === 'ko_KR') {
				return 'ko'
			} else if (lan === 'ru_RU') {
				return 'ru'
			} else if (lan === 'pt_BR') {
				return 'pt'
			} else if (lan === 'vi_VN') {
				return 'vi'
			} else if (lan === 'th_TH') {
				return 'th'
			} else if (lan === 'it_IT') {
				return 'it'
			} else {
				return 'en'
			}
		},
		setHotTradeList(list: any[]) {
			this.hotTradeList = list
		},
		async setGlobalLan(lan: string, asyncLoad?: boolean) {
			const isDev = window.location.href.includes('localhost')
			if (asyncLoad && !isDev) {
				this.languageLoading = true
				const messages = await this.getAllLangJson(lan)
				setTimeout(() => {
					if (messages?.length) {
						this.languageLoading = false
					}
				}, 500)
				if (messages) {
					this.getAllLangJson(lan)
					this.globalLan = lan
					localStorage.setItem('language', lan)
					changeLang(lan)
					changeHeaderLang(lan)
					this.setDisplayLinks()
				}
			} else {
				this.languageLoading = true
				this.setDisplayLinks()
				const messages = await this.getAllLangJson(lan)
				setTimeout(() => {
					if (messages?.length) {
						this.languageLoading = false
					}
				}, 500)
				if (messages) {
					changeLang(lan)
					changeHeaderLang(lan)
					this.globalLan = lan
					// console.log(lan)

					localStorage.setItem('language', lan)
				}
			}
		},
		setLanList(list: Array<object>) {
			this.lanList = list
		},
		setDepositOrWithdrawList(list: any[]) {
			this.depositOrWithdrawList = list
		},
		setIsScroll(flag: boolean) {
			this.isScroll = flag
		},
		setGlobalCurrencyInfo(info: any) {
			setItem('globalCurrencyInfo', info)
			this.globalCurrencyInfo = info
		},
		setUSDTCurrencyInfo(info: any) {
			// 保存USDT币种信息
			this.USDTCurrencyInfo = info
		},
		setFiatCurrencyList(list: Array<string>) {
			this.fiatCurrencyList = list
		},
		getPublicInfo(): any {
			return this.publicInfo
		},
		setPublicInfo(info: any) {
			this.publicInfo = info
		},
		setPublicIcon(info: any) {
			this.publicIcon = info
		},
		// 获取地址集
		async setDisplayLinks() {
			this.links = await getDisplayLinks()
		},
		checkScreenWidth() {
			const mqlWeb = window.matchMedia('(min-width: 1200px)')
			const mqlPd = window.matchMedia('(min-width: 744px) and (max-width: 1200px)')
			const mqlPh = window.matchMedia('(max-width: 744px)')
			if (mqlWeb.matches) {
				this.mq = 'web'
				return
			} else if (mqlPd.matches) {
				this.mq = 'pd'
				return
			} else if (mqlPh.matches) {
				this.mq = 'ph'
				return
			}
		},
		// 永续合约发送
		coWebSocketSend(type: string, sendType: string, symbolData: any, symbolList: any) {
			this.coWebWorker.post({
				type: 'WEBSOCKET_SEND',
				data: {
					type,
					sendType,
					symbolData,
					symbolList
				}
			})
		},
		// 标准合约发送
		coStWebSocketSend(type: string, sendType: string, symbolData: any, symbolList: any) {
			this.coStWebWorker.post({
				type: 'WEBSOCKET_SEND',
				data: {
					type,
					sendType,
					symbolData,
					symbolList
				}
			})
		},
		// 行情发送
		webSocketSend(type: string, sendType: string, symbolData: any, symbolList: any) {
			this.webWorker.post({
				type: 'WEBSOCKET_SEND',
				data: {
					type,
					sendType,
					symbolData,
					symbolList
				}
			})
		},
		//永续合约 kline 发送
		webSocketKlineSend(sendType: string, symbol: any, lastTimeS: any, lTime: any) {
			const lastTimeSval = lastTimeS === 'Line' ? '1min' : lastTimeS
			this.coWebWorker.post({
				type: 'WEBSOCKET_KLINE_SEND',
				data: {
					type: sendType,
					sendType,
					symbol,
					symbolData: symbol,
					lastTimeS: lastTimeSval,
					lTime,
					number: 1000 // default 150
				}
			})
		},
		//标准合约 kline 发送
		webSocketStKlineSend(sendType: string, symbol: any, lastTimeS: any, lTime: any, number = 1000) {
			const lastTimeSval = lastTimeS === 'Line' ? '1min' : lastTimeS
			this.coStWebWorker.post({
				type: 'WEBSOCKET_KLINE_SEND',
				data: {
					type: sendType,
					sendType,
					symbol,
					symbolData: symbol,
					lastTimeS: lastTimeSval,
					lTime,
					number: number // default 150
				}
			})
		},
		// 现货行情合约推送
		spotWebSocketKlineSend(sendType: string, symbol: any, lastTimeS?: any, lTime?: any) {
			const lastTimeSval = lastTimeS === 'Line' ? '1min' : lastTimeS
			this.webWorker.post({
				type: 'WEBSOCKET_KLINE_SEND',
				data: {
					type: sendType,
					sendType,
					symbol,
					symbolData: symbol,
					lastTimeS: lastTimeSval,
					lTime,
					number: 150 // default 150
				}
			})
		},
		async getAllLangJson(lan: string) {
			const urls = this.lanList.filter((item: any) => {
				if (item.langKey !== lan) return false
				return {
					langKey: item.langKey,
					nowFileAddress: item.nowFileAddress,
					updateTime: item.mtime
				}
			})
			const isDev = window.location.href.includes('localhost')
			// const isDev = true
			let messages: null | object = null
			try {
				const fetchPromises = urls.map((lang: { langKey: string; nowFileAddress: string }) =>
					fetch(
						isDev
							? lang.nowFileAddress.replace(
									'https://tradog-test.s3.ap-northeast-1.amazonaws.com',
									'/api'
								) // 本地
							: lang.nowFileAddress
					).then(async (response) => {
						if (!response.ok) {
							throw new Error(`Failed to fetch language file for ${lang}`)
						} else {
							const data = await response.json()
							setItem('languageData', data)
							setLocaleMessage(lang.langKey, data)
							return data
						}
					})
				)

				messages = await Promise.all(fetchPromises)
				const flag = Boolean(messages)
				urls.forEach((lang: any, index: number) => {
					if (flag) {
						setLocaleMessage(lang.langKey, messages[index])
					}
					// sessionStorage.setItem(lang.langKey + '_time', lang.mtime)
				})
				messages && bus.emit(IEventBusName.loadedI18NLang)
			} catch (error) {
				console.error('Error loading languages:', error)
			}
			return messages
		},
		handleToDownloadApp(type: number, openWay?: number) {
			// 暂时屏蔽APP下载链接
			const types = {
				1: 'IOS',
				2: 'ANDROID'
			}
			const ways = {
				1: 'AppStore',
				2: 'GooglePlay'
			}
			const eventType =
				type === 1 ? 'download_ios_appstore_click' : 'download_android_googleplay_click'
			if (!android.value || !ios.value) {
				trackEvent('device_os_detected', { os_type: 'UNKNOWN' })
			} else {
				trackEvent('device_os_detected', { os_type: types[type] || 'UNKNOWN' })
			}
			trackEvent(eventType, { download_way: ways[type] || 'UNKNOWN' })
			console.log(eventType, '>>>>>>>>', trackEvent)
			if (openWay) {
				if (type === 1) {
					// ios
					window.open(this.downloadAppConfig.iosDownloadConfig.downloadUrl)
				} else {
					window.open(this.downloadAppConfig.androidDownloadConfig.downloadUrl)
				}
			} else {
				if (type === 1) {
					// ios
					location.href = this.downloadAppConfig.iosDownloadConfig.downloadUrl
				} else {
					location.href = this.downloadAppConfig.androidDownloadConfig.downloadUrl
				}
			}
		},
		async getContractLists() {
			console.log('getStandardContractList-=======&*****')
			getContractList().then(({ contractList = [] }) => {
				const contracts = contractList.map((item: any) => {
					return item
				})
				this.contracts = [...this.contracts, ...contracts]
			})
			getStandardContractList().then(({ contractGroupList = [] }) => {
				let contracts = contractGroupList.map((item: any) => {
					return item.contractList || {}
				})
				contracts = contracts.flat()
				this.contracts = [...this.contracts, ...contracts]
			})
		},
		async getCaptchaId() {
			const res = await getGoogleReCaptchaId()
			this.captchaIdConfig.v3Key = res.reCaptchaId
			this.captchaIdConfig.v2Key = res.reCaptchaIdV2
			// initCaptchaV3Script(this.captchaIdConfig)
		},
		async getUserIpCountry() {
			try {
				const result = await getDialingCode()
				if (result?.countryCode) {
					this.userIpCountry = result.countryCode
				}
			} catch (err) {
				console.log(err)
			}
		}
	},
	getters: {
		tabBarHeight() {},
		symbolAll() {
			// 所有交易对的 symbol 信息
			const obj: any = {}
			// 获取所有配置的币对 symbol
			const market = this.publicInfo?.market?.market
			market &&
				Object.entries(market).map(([, value]) => {
					// key 代表 u 本位或者 b本位  usdt 或者 btc
					Object.entries(value as object).map(([symbol, symbolObj]) => {
						obj[symbol] = symbolObj
					})
				})
			return obj
		},
		coinAll() {
			const coinList: any = this.publicInfo?.market?.coinList || []
			return coinList
		},
		coinIconMap() {
			const list = this.coinAll
			const obj: any = {}
			for (const item in list) {
				obj[item] = list[item].icon
			}
			return obj
		},
		contractsAll(state) {
			return state.contracts
		},
		contractsByName(state) {
			return (contractName: string) => {
				const contractItem: any =
					state.contracts.find((item) => item.contractName === contractName) || {}
				const precision =
					(contractItem.multiplier ? `${contractItem.multiplier}` : '').split('.')?.[1]?.length || 2
				const pricePrecision = contractItem?.coinResultVo?.symbolPricePrecision || 2
				const marginPrecision = contractItem?.coinResultVo?.marginCoinPrecision || 2
				return {
					precision, // 币种精度，如BTC
					pricePrecision, // 价格精度
					marginPrecision, // 保证金精度
					...contractItem
				}
			}
		}
	}
})
