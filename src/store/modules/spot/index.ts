import { defineStore } from 'pinia'
import {
	orderList,
	getLikeList,
	entrustList,
	tradeNewList,
	accountBalance,
	updateSymbol
} from '@/api/spot'
import { coinMarketInfo } from '@/api/index'
import { watch, ref } from 'vue'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useUserStore } from '@/store/modules/user/index'
import { formatDate, formatTime } from '@/utils/index'
import { getItem, setItem } from '@/utils/storage'
import { setRate, division, thousandsComma } from '@/utils/MathUtils'
import { excludeRepeatArray } from '@/utils/futures'
import {
	subscriptionTypeEnum,
	subscriptionActionEnum,
	subscriptionStatusEnum,
	subscriptionDataEnum
} from '@/enums/webWorker-enum'
const userStore = useUserStore()
import dayjs from 'dayjs'
import { app } from '@/main.ts'
import { useKlineStore } from '@/store/modules/kline/index'
const klineStore = useKlineStore()
import { useMarketStore } from '@/store/modules/market'
const marketStore = useMarketStore()
const t = app.config.globalProperties.$t
export const wsGoodsUrl = `${import.meta.env.VITE_SPOT_GOODS_WS}`
const appStore = useAppStore()
let listeners: Array<{ id: number; listener: () => void }> = []
let listenerCount = 0
export const useSpotStore = defineStore({
	id: 'spot-store',
	state: () => ({
		symbol: getItem('spotSymbol') || 'btcusdt',
		wsUrl: '',
		countCoin: getItem('countCoin') || 'USDT',
		baseCoin: getItem('baseCoin') || 'BTC',
		baseCoinBalance: '',
		countCoinBalance: '',
		side: 'BUY',
		isOpenWs: false,
		type: 1, // number 1限价 2市价
		orderList: [] as any[], // 当前委托列表
		historyList: [] as any[], // 历史委托列表
		closedList: [] as any[], // 历史成交列表
		assetsList: [] as any[], // 现货资产列表
		WsDeptData: null as any,
		deptTickData: {} as any, // 深度图数据
		depth: 0 as string | number,
		// 实时交易数据
		tradeData: [] as any,
		// k线图部分
		chartType: 1, // 1 基础 2 tradingview 3 深度图
		klineDataList: [] as any[],
		klineTvInfo: {} as any, // tv的k线数据
		realKlineData: null as any,
		// 点击右边时候回显价格
		sendPrice: '',
		spotInfo: {
			name: ''
		}, // 存储现货的信息
		spotLikeList: [], // 现货自选列表
		serveTimeDiff: 0, // 服务器当前时间和本地时间的差
		isShowNowCoin: getItem('isShowNowCoin') || false, // 只显示当前币对开关
		isShowZeroAssets: getItem('isShowZeroAssets') || false, // 显示资产为0的货币
		sortName: '', // 按名字排序
		sortPrice: '', // 按价格排序
		sortUp: '', // 按涨幅排序
		listFilterVal: '', // 输入框搜索
		spotAllList: {}, //现货列表
		coinInfo: {}, // 当前货币信息
		guideShow: false, // 现货引导
		isLoadData: false, // 是否加载历史数据
		current: 0, // 当前页数
		total: 0, // 总数量
		pageNum: 1, // 当前页数
		pageSize: 30, // 每页数量
		latesSpotPriceColor: '' // 最新价格颜色
	}),
	actions: {
		RESET_QUERY_DATA() {
			this.current = 0
			this.total = 0
			this.pageNum = 1
			this.historyList = []
			this.closedList = []
		},
		// 搜索输入
		setListFilterVal(data: string) {
			this.listFilterVal = data
		},
		SORT_NAME(data: any) {
			this.sortName = data
			this.sortPrice = ''
			this.sortUp = ''
		},
		SORT_PRICE(data: any) {
			this.sortPrice = data
			this.sortName = ''
			this.sortUp = ''
		},
		SORT_UP(data: any) {
			this.sortUp = data
			this.sortName = ''
			this.sortPrice = ''
		},
		setSendPrice(price: string) {
			this.sendPrice = price
		},
		setSymbol(symbol: string) {
			setItem('spotSymbol', symbol)
			this.symbol = symbol
		},
		setBaseCoin(coin: string) {
			setItem('baseCoin', coin)
			this.baseCoin = coin
		},
		setCountCoin(coin: string) {
			setItem('countCoin', coin)
			this.countCoin = coin
		},
		setSide(side: string) {
			this.side = side
		},
		setType(type: number) {
			this.type = type
		},
		// 更新当前委托列表
		setOrderList(list: any[]) {
			this.orderList = list
		},
		// 更新历史委托列表
		setHistoryList(list: any[]) {
			this.historyList = [...this.historyList, ...list]
		},
		// 更新历史成交列表
		setClosedList(list: any[]) {
			this.closedList = [...this.closedList, ...list]
		},
		// 更新现货资产列表
		setAssetsList(list: any[]) {
			this.assetsList = list
		},
		setPrecision(val: string | number) {
			this.unSubDepth(val)
			this.subDepth()
		},
		// 是否展示当前币对列表
		isShowNowCoinChange() {
			this.isShowNowCoin = !this.isShowNowCoin
			setItem('isShowNowCoin', this.isShowNowCoin)
		},
		// 是否显示资产为0的货币
		isShowZeroAssetsChange() {
			this.isShowZeroAssets = !this.isShowZeroAssets
			setItem('isShowZeroAssets', this.isShowZeroAssets)
		},
		subDepth() {
			appStore.webSocketSend(
				subscriptionTypeEnum.Depth,
				subscriptionActionEnum.sub,
				this.baseCoin + '/' + this.countCoin,
				this.depth
			)
		},
		reqTradeTicker() {
			appStore.webSocketSend(
				subscriptionTypeEnum.Trade,
				subscriptionActionEnum.req,
				this.baseCoin + '/' + this.countCoin,
				''
			)
		},
		unSubDepth(val: string | number) {
			appStore.webSocketSend(
				subscriptionTypeEnum.Depth,
				subscriptionActionEnum.unsub,
				this.baseCoin + '/' + this.countCoin,
				val
			)
		},
		// 获取当前币对部分信息
		getNowSymbolInfo() {
			if (!this.symbol || !userStore.isLogin) return
			return orderList({ symbol: this.symbol }).then((res) => {
				this.baseCoinBalance = res.baseCoinBalance
				this.countCoinBalance = res.countCoinBalance
				if (this.isShowNowCoin) {
					this.setOrderList(res.orderList)
				}
			})
		},
		// 获取当前货币信息
		getCoinSymbolIntroduce() {
			return coinMarketInfo(this.baseCoin).then((res) => {
				this.coinInfo = res
			})
		},
		// 获取当前币对列表
		getOrderList() {
			if (!this.symbol || !userStore.isLogin) return
			const params = this.isShowNowCoin ? { symbol: this.symbol } : {}
			return orderList(params).then((res) => {
				this.setOrderList(res.orderList)
			})
		},
		// 获取历史委托列表
		getHistoryOrderList() {
			if (!this.symbol || !userStore.isLogin) return
			return entrustList({
				page: 1,
				pageSize: 50,
				symbol: this.isShowNowCoin ? this.symbol : '',
				isShowCanceled: 1
			}).then((res) => {
				this.setHistoryList(res.orderList || [])
				this.current = this.pageNum
				this.total = res.count
			})
		},
		// 获取历史委托列表
		getClosedOrderList() {
			if (!this.symbol || !userStore.isLogin) return
			return tradeNewList({
				page: 1,
				pageSize: 50,
				symbol: this.isShowNowCoin ? this.symbol : ''
			}).then((res) => {
				this.setClosedList(res.orderList)
				this.current = this.pageNum
				this.total = res.count
			})
		},
		// 获取现货资产列表
		getAccountBalanceList() {
			if (!userStore.isLogin) return
			return accountBalance().then((res) => {
				const list = [] as any
				for (const key in res?.allCoinMap) {
					if (Object.prototype.hasOwnProperty.call(res?.allCoinMap, key)) {
						const item = res?.allCoinMap[key]
						if (item.coinName) {
							list.push(item)
						}
					}
				}
				this.setAssetsList(list)
			})
		},
		listenWebWorkerDepth() {
			this.spotAllList = ref({ ...appStore?.getPublicInfo().market?.market['USDT'] })
			if (this.isOpenWs || marketStore.isSpotOpenWs) {
				this.sendMarket()
				this.sendDepth()
				this.sendTrade()
			} else {
				appStore.webWorker.post(
					JSON.parse(
						JSON.stringify({
							type: subscriptionStatusEnum.CREAT_WEBSOCKET,
							data: {
								wsUrl: wsGoodsUrl,
								// wsUrl: wsGoodsUrl || 'wss://ws.uptx.com/kline-api/ws',
								symbolAll: appStore.symbolAll,
								lan: 'zh_CN',
								rate: appStore.getPublicInfo().market?.rateObj
							}
						})
					)
				)
			}
			watch([() => appStore.webWorker.data], () => {
				if (appStore.webWorker.data) {
					const { type, data } = appStore.webWorker.data
					// // 监听 WebSocket 链接成功
					if (type === subscriptionStatusEnum.WEBSOCKET_ON_OPEN) {
						if (data.type === 1) {
							// 代表可以传输数据了
							this.isOpenWs = true
							listeners.forEach((x) => x.listener())
						}
						this.sendMarket()
						this.sendDepth()
						this.sendTrade()
					}
					// 监听 WS 数据
					if (type === subscriptionDataEnum.WEBSOCKET_DATA) {
						const { type, WsData } = data
						if (type === subscriptionDataEnum.DEPTH_DATA) {
							this.WsDeptData = WsData
						}
						if (type === subscriptionDataEnum.TRADE_DATA) {
							// console.log('WsData======TRADE_DATA')
							// console.log(WsData)
							this.setTradeData(WsData)
						}
						if (type === subscriptionDataEnum.KLINE_DATA_REQ) {
							// k线历史数据
							const wsData = data.WsData
							if (this.isMatchKline(wsData.channel) || this.chartType === 1) {
								this.setKlineData(wsData)
							}
						}
						if (type === subscriptionDataEnum.KLINE_DATA_SUB) {
							// k线实时成交
							const wsData = data.WsData
							if (this.isMatchKline(wsData.channel)) {
								this.setKlineData(wsData)
							}
						}
						// 现货列表
						if (type === subscriptionDataEnum.MARKET_DATA) {
							const marketData = JSON.parse(data.WsData)?.data
							let list = JSON.parse(
								JSON.stringify(appStore?.getPublicInfo().market?.market['USDT'])
							)
							if (Object.keys(this.spotAllList).length) {
								list = JSON.parse(JSON.stringify(this.spotAllList))
							}
							const updateObj: any = {}
							Object.entries(list).forEach(([key, value]) => {
								const toUpperCaseKey = key?.replace('/', '').toLocaleLowerCase()
								updateObj[key] = { ...value, ...marketData[toUpperCaseKey] }
							})
							this.spotAllList = updateObj
						}
						// 深度图数据
						if (type === subscriptionDataEnum.DEPTHTRADE_DATA_SUB) {
							this.deptTickData = JSON.parse(data.WsData)
						}
					}
				}
			})
		},
		isMatchKline(type: string) {
			const [, symbol, , channel] = type.split('_')
			return (
				symbol.toUpperCase() === this.symbolName.replace('/', '') &&
				channel === klineStore.lastTimeS.value
			)
		},
		sendDepthTradeWs() {
			appStore.webSocketSend(
				subscriptionTypeEnum.Depthtrade,
				subscriptionActionEnum.req,
				this.baseCoin + '/' + this.countCoin,
				''
			)
			appStore.webSocketSend(
				subscriptionTypeEnum.Depthtrade,
				subscriptionActionEnum.sub,
				this.baseCoin + '/' + this.countCoin,
				''
			)
		},
		sendUnDepthTradeWs(old: string) {
			appStore.webSocketSend(subscriptionTypeEnum.Depthtrade, subscriptionActionEnum.unsub, old, '')
		},
		// 订阅 ws 初始化执行回调函数
		spotWSOpenMessage(listener: () => void) {
			const id = (listenerCount += 1)
			listeners.push({
				id,
				listener
			})

			return {
				id,
				unsubscribe: () => {
					listeners = listeners.filter((x) => x.id !== id)
				}
			}
		},
		sendMarket() {
			appStore.webSocketSend('Review', 'req', '', '')
			const spotGoodsList = ref({ ...appStore?.getPublicInfo().market?.market['USDT'] })
			appStore.webSocketSend(
				'sub_batch',
				'sub_batch',
				'',
				JSON.parse(JSON.stringify({ ...spotGoodsList.value }))
			)
		},
		sendDepth() {
			appStore.webSocketSend(
				subscriptionTypeEnum.Depth,
				subscriptionActionEnum.sub,
				this.baseCoin + '/' + this.countCoin,
				this.depth
			)
		},
		sendTrade() {
			appStore.webSocketSend(
				subscriptionTypeEnum.Trade,
				subscriptionActionEnum.req,
				this.baseCoin + '/' + this.countCoin,
				''
			)
			appStore.webSocketSend(
				subscriptionTypeEnum.Trade,
				subscriptionActionEnum.sub,
				this.baseCoin + '/' + this.countCoin,
				''
			)
		},
		sendOldKineWs(unsubSymbol?: string) {
			const appStore: any = useAppStore()
			if (unsubSymbol) {
				appStore.spotWebSocketKlineSend(
					subscriptionActionEnum.unsub,
					unsubSymbol,
					klineStore.lastTimeS.value
				)
			}
		},
		sendKlineWs(unsubSymbol?: string, old?: string) {
			const appStore: any = useAppStore()
			if (unsubSymbol) {
				appStore.spotWebSocketKlineSend(subscriptionActionEnum.unsub, unsubSymbol, old)
			}
			appStore.spotWebSocketKlineSend(
				subscriptionActionEnum.req,
				this.symbol,
				klineStore.lastTimeS.value
			)
			appStore.spotWebSocketKlineSend(
				subscriptionActionEnum.sub,
				this.symbol,
				klineStore.lastTimeS.value
			)
		},
		sendHistoryKlineWs(firstTime: any) {
			const appStore: any = useAppStore()
			appStore.spotWebSocketKlineSend(
				subscriptionActionEnum.req,
				this.symbol,
				klineStore.lastTimeS.value,
				firstTime
			)
		},
		setTradeData(WsData: any) {
			if (WsData.event_rep === subscriptionActionEnum.req) {
				const arr = WsData.data.splice(-100)
				console.log('历史成交>>>>>>>>>>>>', arr)
				const newArr = []
				arr.forEach((item: any, index: number) => {
					let side = ''
					if (index === 0) {
						side = item.side === 'SELL' ? 'text-function-sell' : 'text-function-buy'
					} else {
						side =
							item.price > arr[index - 1].price
								? 'text-function-buy'
								: item.price < arr[index - 1].price
									? 'text-function-sell'
									: newArr[index - 1].side
					}
					newArr.push({
						time: formatTime(item.ts).split(' ')[1],
						ts: item.ts,
						price: item.price,
						vol: item.vol,
						side: side
					})
				})
				const repeatArr = excludeRepeatArray('ts', newArr)
				this.tradeData = repeatArr
					.sort((a: any, b: any) => parseFloat(b.ts) - parseFloat(a.ts))
					.slice(0, 100)
			} else {
				const tick = WsData.tick
				const arr = [
					{
						time: tick.ts && formatTime(tick.ts).split(' ')[1],
						ts: tick.ts,
						price: tick.price,
						vol: tick.vol,
						side:
							tick.price > this.tradeData[0]?.price
								? 'text-function-buy'
								: tick.price < this.tradeData[0]?.price
									? 'text-function-sell'
									: this.tradeData[0]?.side
					},
					...this.tradeData
				]
				const repeatArr = excludeRepeatArray('ts', arr)
				// const repeatArr = arr
				this.tradeData = repeatArr
					// .sort((a: any, b: any) => parseFloat(b.ts) - parseFloat(a.ts))
					.splice(0, 100)
				console.log(this.tradeData, '实时成交数据>>>>>>>>>>')
			}
		},
		// 设置websocket数据
		setKlineData(WsData: any) {
			const [, symbol, , channel] = WsData.channel.split('_')
			if (WsData.event_rep === subscriptionActionEnum.req) {
				const convData = formatKlineArr(WsData.data)
				if (this.chartType === 1) {
					this.klineTvInfo = {
						klineDataList: convData,
						symbol: symbol.toUpperCase(),
						channel: channel
					}
				} else {
					this.klineDataList = convData
				}
			} else {
				const convData2 = {
					...WsData.tick,
					symbol: symbol.toUpperCase(),
					time: dayjs(WsData.tick?.ds).unix()
				}
				this.realKlineData = convData2
				// this.klineDataList.push(convData2)
			}
			// 格式化数据
			function formatKlineArr(WsData: any) {
				if (!WsData) return []
				if (Array.isArray(WsData)) {
					let data = WsData.map((item) => ({
						...item,
						time: dayjs(item.ds).unix()
					}))
					data = data.sort((a: any, b: any) => parseFloat(a.id) - parseFloat(b.id))
					return data
				} else {
					return {
						...WsData,
						time: dayjs(WsData.ds).unix()
					}
				}
			}
		},
		spotSymbolChange(data: any) {
			const coins = data.name.split('/')
			this.setSymbol(data.name.replace('/', '').toLowerCase())
			this.setBaseCoin(coins[0])
			this.setCountCoin(coins[1])
			this.setSpotName(data.name)
		},
		switchSpotSymbol(data: any) {
			this.spotSymbolChange(data)
			this.depth = 0
			this.sendDepth()
			this.sendTrade()
		},
		setSpotName(name?: string) {
			name = name || getItem('spotName') || ''
			this.spotInfo.name = name
			setItem('spotName', name)
		},
		getSpotLikeList() {
			if (userStore.isLogin) {
				getLikeList().then((res) => {
					this.spotLikeList = res.symbols || []
				})
			}
		},
		// 服务器当前时间和本地时间的差
		SERVE_TIME_DIFF(data: any) {
			// 用来倒计时
			this.serveTimeDiff = data
		},
		// 设置自选合约
		async fetchCollectSpot(param: any) {
			try {
				const body = await updateSymbol(param)
				return Promise.resolve(body)
			} catch (error) {
				return Promise.reject(error)
			}
		}
	},
	getters: {
		// 总页数
		getCanQuery(state) {
			const totalPage = state.total ? Math.ceil(state.total / state.pageSize) : 1
			return state.pageNum <= totalPage
		},
		// 获取交易对例如BTC/USDT
		symbolName: (state) => {
			return (state.baseCoin + '/' + state.countCoin).toUpperCase()
		},
		// 当前委托列表
		currentOrderList: (state) => {
			return state.orderList.map((item) => {
				item.typeText = item.type === 1 ? t('my.text185') : t('my.text186')
				item.sideText = item.side === 'BUY' ? t('sfutures.text17') : t('sfutures.text18')
				item.priceText = thousandsComma(item.price)
				item.volumeText = thousandsComma(item.volume)
				item.dealRatio = setRate(division(item.deal_volume, item.volume))
				item.created_time = formatDate(item.time_long, 'YYYY-MM-DD HH:mm:ss')
				return item
			})
		},
		// 当前委托数量
		currentNumber: (state) => {
			return state.orderList.length
		},
		// 历史委托列表
		getHistoryList: (state) => {
			return state.historyList.map((item) => {
				item.typeText = item.type === 1 ? t(`my.text185`) : t(`my.text186`)
				item.sideText = item.side === 'BUY' ? t('sfutures.text17') : t('sfutures.text18')
				item.priceText = thousandsComma(item.price)
				item.deal_volumeText = thousandsComma(item.deal_volume)
				item.volumeText = thousandsComma(item.volume)
				item.deal_moneyText = thousandsComma(item.deal_money)
				item.created_time = formatDate(item.time_long, 'YYYY-MM-DD HH:mm:ss')
				return item
			})
		},
		// 历史成交列表
		getClosedList: (state) => {
			return state.closedList.map((item) => {
				item.sideText = item.trendSide === 'BUY' ? t('sfutures.text17') : t('sfutures.text18')
				item.priceText = thousandsComma(item.price)
				item.feeText = thousandsComma(item.fee)
				item.volumeText = thousandsComma(item.volume)
				item.dealPriceText = thousandsComma(item.dealPrice)
				item.usdtTotalText = thousandsComma(item.usdtTotal)
				item.created_time = formatDate(item.ctime, 'YYYY-MM-DD HH:mm:ss')
				return item
			})
		},
		// 现货资产列表
		getAssetsList: (state) => {
			return state.assetsList.filter((item) => {
				item.total_balanceText = thousandsComma(item.total_balance)
				item.normal_balanceText = thousandsComma(item.normal_balance)
				item.lock_balanceText = thousandsComma(item.lock_balance)
				item.usdtValuatinText = thousandsComma(item.usdtValuatin)
				return state.isShowZeroAssets ? Number(item.total_balance) : item
			})
		},
		// 最新价格
		latesSpotPrice(state) {
			let spotItem = {}
			if (Object.keys(state.spotAllList).length) {
				spotItem = state.spotAllList[state.baseCoin + '/' + state.countCoin] || {}
			}
			return spotItem.close || 0
		},
		// 价格精度
		volumePrecision(state) {
			let spotItem = {}
			if (Object.keys(state.spotAllList).length) {
				spotItem = state.spotAllList[state.baseCoin + '/' + state.countCoin] || {}
			}
			return spotItem.volume || 0
		},
		pricePrecision(state) {
			let spotItem = {}
			if (Object.keys(state.spotAllList).length) {
				spotItem = state.spotAllList[state.baseCoin + '/' + state.countCoin] || {}
			}
			return spotItem.showPrecision || 0
		},
		// 数量精度
		// 现货列表
		spotList(state) {
			const list = JSON.parse(JSON.stringify(state.spotAllList))
			let data = Object.values(list)
				.filter((item: any) => item.isShow)
				.map((item: any) => {
					const arr = item.showName.split('/')
					item.showSymbol = {
						symbol: arr[0],
						unit: arr[1]
					}
					item.collect = state.spotLikeList.some((i) => {
						return i === item.name.toLowerCase()
					})
					// item.close = item.close?.data ? item.close : { data: '--', price: '--', class: '' }
					// item.rose = item.rose?.data ? item.rose : { data: '--', class: '' }
					item.roseClass = item.rose
						? item.rose > 0
							? 'text-function-buy'
							: 'text-function-sell'
						: 'text-text-primary'
					return item
				})
			// 搜索
			if (state.listFilterVal) {
				const reg = new RegExp(state.listFilterVal, 'gim')
				data = data.filter((item: any) => item.symbol.match(reg))
			}
			// 排序
			if (state.sortName === 'up') {
				return data.sort((a: any, b: any) => a.showName.localeCompare(b.showName))
			} else if (state.sortName === 'down') {
				return data.sort((a: any, b: any) => b.showName.localeCompare(a.showName))
			} else if (state.sortPrice === 'up') {
				return data.sort(
					(a: any, b: any) =>
						parseFloat(a.close.data.replace('--', '0')) -
						parseFloat(b.close.data.replace('--', '0'))
				)
			} else if (state.sortPrice === 'down') {
				return data.sort(
					(a: any, b: any) =>
						parseFloat(b.close.data.replace('--', '0')) -
						parseFloat(a.close.data.replace('--', '0'))
				)
			} else if (state.sortUp === 'up') {
				return data.sort(
					(a: any, b: any) =>
						parseFloat(a.rose.data.replace('--', '0%')) -
						parseFloat(b.rose.data.replace('--', '0%'))
				)
			} else if (state.sortUp === 'down') {
				return data.sort(
					(a: any, b: any) =>
						parseFloat(b.rose.data.replace('--', '0%')) -
						parseFloat(a.rose.data.replace('--', '0%'))
				)
			} else {
				return data
			}
		},
		// 当前币对的数据
		spotItem(state) {
			let spotItem = {}
			if (Object.keys(state.spotAllList).length) {
				spotItem = state.spotAllList[state.baseCoin + '/' + state.countCoin] || {}
			}
			return spotItem
		},
		// 当前币对深度数组
		depathList(state) {
			let spotItem = {}
			if (Object.keys(appStore.symbolAll).length) {
				spotItem = appStore.symbolAll[state.baseCoin + '/' + state.countCoin] || {}
			}
			let list = spotItem.depth ? spotItem?.depth.split(',') : []
			list = list.map((item: any, index: any) => {
				return { id: index, text: item }
			})
			return list
		}
	}
})
