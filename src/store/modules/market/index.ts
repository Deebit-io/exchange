import { defineStore } from 'pinia'
import router from '@/router'
import { inject, watch, ref, computed } from 'vue'
import { useUserStore } from '@/store/modules/user'
import { getLikeList, updateLike, getSpotOneDayList } from '@/api/spot'
import {
	quotationTabSubEnum,
	quotationTabThreeEnum,
	quotationTabEnum,
	quotationStockEnum
} from '@/enums/quotation-enum'
import { subscriptionDataEnum } from '@/enums/webWorker-enum'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import {
	getCommonPublicInfo as getPerpetuaContractList,
	getContractOptList as perpetualContractOptList,
	setContractOptList as perpetualSetOptList,
	getPerOneDayList
} from '@/api/futures'
import {
	getCommonPublicInfo as getStandardContractList,
	getContractOptList as standardContractOptList,
	setContractOptList as standardSetOptList,
	getStdOneDayList
} from '@/api/stfutures'
import { subscriptionActionEnum, subscriptionTypeEnum } from '@/enums/webWorker-enum'
import i18n from '@/i18n/index'
import { useThemeStore } from '@/store/modules/theme'
import notice from '@/components/base/notice'
import { getDigit, fieldSort } from '@/utils/futures'
// import { message } from '@/utils/customNavieComponent.ts'
import bus from '@/utils/event-bus'
import { fixdRose } from '@/utils'
import { routeTo } from '@/utils/routeTo'
export const wsUrl = `${import.meta.env.VITE_SPOT_GOODS_WS}`
export const perWsUrl = `${import.meta.env.VITE_PRETUAL_WS}`
const standardUrl = `${import.meta.env.VITE_STANDARD_WS}`
// const pretualOneDayUrl = `${import.meta.env.VITE_PRETUAL_ONE_DAY}`
const standardOneDayUrl = `${import.meta.env.VITE_STANDARD_ONE_DAY}`

export const useMarketStore = defineStore('market-store', () => {
	const params = ref({ pageSize: 15, currentPage: 1, keyWords: '' })
	const searchParams = ref({ pageSize: 15, currentPage: 1, keyWords: '' })
	const subscribers = ref<Array<any>>([])
	const keywordArr = ref<Array<string>>([])
	const userStore = useUserStore()
	const wsIsReady = false
	let listeners: Array<{ id: number; listener: () => void }> = []
	let listenerCount = 0

	// 是否登陆
	const isLogin = computed(() => {
		return userStore.isLogin
	})

	// 行情头部List
	const mainTabList = computed(() => {
		return [
			{
				name: 'market.text8',
				value: quotationTabEnum.overview
			},
			{
				name: 'market.text9',
				value: quotationTabEnum.tradeInfo
			}
		]
	})
	const spotLikeList: any = ref(null) // 现货自选列表
	const spotRecommendList: any = ref([]) // 推荐列表
	const postItemDetailTopicNo = ref(null)
	const isSpotOpenWs = ref(false) // 现货ws是否连接
	const lan = 'zh_CN' // 关联取数据的汇率计算等
	const sortInfo = ref({} as any) // 排序相关
	const tabSearchKey = ref({
		// tab key值
		head: quotationTabEnum.overview,
		sub: quotationTabSubEnum.perpetual,
		ownTab: quotationTabSubEnum.perpetual,
		contractType: isLogin.value ? quotationTabThreeEnum.all : quotationTabThreeEnum.cryptoCurrency,
		stockSub: quotationStockEnum.all,
		listHeader: {},
		headerShow: true // 是否显示列表的头部
	} as any)
	const searchValue = ref('') // 搜索内容
	const marketType = ref('USDT')
	const klineList = ref([])
	const appStore: any = inject('app-store')
	const getTabSearchKey = computed(() => {
		return tabSearchKey
	})
	const setSearchValue = (value: string) => {
		searchValue.value = value
	}
	//B_0 数字货币，B_1 股票，B_2 指数 ,B_3 外汇,B_4 大宗 B_5. ETF
	const marketTypeList = computed(() => {
		const menuList = [
			{ name: i18n.global.t(`market.text1`), value: quotationTabThreeEnum.all },
			{ name: i18n.global.t(`sfutures.text147`), value: quotationTabThreeEnum.cryptoCurrency },
			{ name: i18n.global.t(`sfutures.text148`), value: quotationTabThreeEnum.stock },
			{ name: i18n.global.t(`sfutures.text149`), value: quotationTabThreeEnum.index },
			{ name: i18n.global.t(`sfutures.text150`), value: quotationTabThreeEnum.forex },
			{ name: i18n.global.t(`sfutures.text151`), value: quotationTabThreeEnum.bulk },
			{ name: 'ETF', value: quotationTabThreeEnum.etf }
		]
		// if (standardContractGroupList.value && standardContractGroupList.value.length > 0) {
		// 	const standardList: any = standardContractGroupList.value?.map((item: any) => {
		// 		const someName = menuList.find((same) => same.value === item.kind)
		// 		return {
		// 			...someName,
		// 			...item
		// 		}
		// 	})
		// 	if (tabSearchKey.value.sub === 'own') {
		// 		return [
		// 			{ name: i18n.global.t(`market.text1`), value: quotationTabThreeEnum.all },
		// 			...standardList
		// 		]
		// 	} else {
		// 		return standardList
		// 	}
		// }
		return menuList
	})
	const allSymbolList = computed(() => {
		return appStore.getPublicInfo().market.market
	})
	const spotGoodsList = ref({ ...appStore?.getPublicInfo().market?.market['USDT'] })
	function toSearchResult() {
		void router.push('/quotation-search/quotation-search-result')
	}
	function subscribeTriggerSearch(cb: () => void) {
		subscribers.value.push(cb)
	}
	function notifyTriggerSearch() {
		subscribers.value.forEach((x) => x())
	}
	function clearSubscribe() {
		subscribers.value = []
	}
	function setPostItemDetailNo(no) {
		postItemDetailTopicNo.value = no
	}
	function setTabSearchKey(keyValue: any) {
		const { key, value } = keyValue
		tabSearchKey.value[key] = value
	}

	async function getSpotLikeList() {
		try {
			const res = await getLikeList()
			spotLikeList.value = res.symbols || []
			spotRecommendList.value = res.recommendIds || []
		} catch (error) {
			return Promise.reject(error)
		}
	}
	// 更新现货币对
	function upDataLike(row: object) {
		// operatinType 2删自选  1添加自选
		const operatinType: any = row.isStar ? '2' : '1'
		updateLike({
			operationType: operatinType,
			symbols: row?.name
		})
		setTimeout(() => {
			getSpotLikeList()
			notice.success(
				operatinType === '2' ? i18n.global.t('sfutures.text152') : i18n.global.t('sfutures.text153')
			)
		}, 2 * 1000)
	}
	// 现货发送行情批量
	function sendMarketBatchWs() {
		appStore.webSocketSend('Review', 'req', '', '')
		const spotGoodsList = ref({ ...appStore?.getPublicInfo().market?.market['USDT'] })
		appStore.webSocketSend(
			'sub_batch',
			'sub_batch',
			'',
			JSON.parse(JSON.stringify({ ...spotGoodsList.value }))
		)
	}
	// 发送深度ws请求
	function sendDeptWs() {
		const appStore: any = useAppStore()
		appStore.webSocketSend('Depth', 'sub', 'BTC/USDT', 0)
		// appStore.webSocketSend('Trade', 'req', 'btcusdt', '')
		// appStore.webSocketSend('Trade', 'sub', 'btcusdt', '')
	}
	// 现货24小时行情数据
	function listenerWebWorker() {
		const appStore: any = useAppStore()
		appStore.webWorker.post(
			JSON.parse(
				JSON.stringify({
					type: 'CREAT_WEBSOCKET',
					data: {
						wsUrl: wsUrl,
						lan,
						rate: appStore.getPublicInfo().market?.rateObj,
						symbolAll: appStore.symbolAll
					}
				})
			)
		)
		spotGoodsList.value = appStore?.getPublicInfo().market?.market[marketType.value]
		watch([() => appStore.webWorker.data], () => {
			if (appStore.webWorker.data) {
				const { type, data } = appStore.webWorker.data
				// // 监听 WebSocket 链接成功
				if (type === 'WEBSOCKET_ON_OPEN') {
					isSpotOpenWs.value = true
					sendMarketBatchWs()
					sendDeptWs()
				}
				if (type === subscriptionDataEnum.WEBSOCKET_DATA) {
					const { type, WsData } = data
					// 现货列表
					if (type === subscriptionDataEnum.MARKET_DATA) {
						const marketData = JSON.parse(data.WsData)?.data
						let list = JSON.parse(JSON.stringify(appStore?.getPublicInfo().market?.market['USDT']))
						if (Object.keys(spotGoodsList.value).length) {
							list = JSON.parse(JSON.stringify(spotGoodsList.value))
						}
						const updateObj: any = {}
						Object.entries(list).forEach(([key, value]) => {
							const toUpperCaseKey = key?.replace('/', '').toLocaleLowerCase()
							updateObj[key] = { ...value, ...marketData[toUpperCaseKey] }
						})
						spotGoodsList.value = updateObj
					}
				}
			}
		})
	}
	// 现货24小时市场行情行情
	const spotGoodsMarket = computed(() => {
		let list = []
		for (const symbol in spotGoodsList.value) {
			list.push(spotGoodsList.value[symbol])
		}
		// 默认排序
		const fileInfo = {
			sortType: 1, // 排序类型||数字  1 数字 2 字符
			sortName: 'sort',
			upOrDown: 'asc'
		}
		list = fieldSort(list, fileInfo)
		return list
	})
	const wsPerpetualUrl = ref('') // 永续合约url
	const perpetualSymbolList = ref('') // 永续合约币对
	const perpetualWsData = ref({} as any) // 永续合约ws
	const perpetualContractList = ref([]) // 永续合约列表
	const perpetualRecommendList = ref([]) // 永续合约推荐列表
	const perpetualOptList = ref(null) // 永续合约自选列表
	const perpetualHomeHotList = ref([]) //  首页热门币对

	const wsStandardUrl = ref(standardUrl) // 标准合约url
	const standardSymbolList = ref('') // 标准合约币对
	const standardWsData = ref({} as any) // 标准合约ws
	const standardContractList = ref([]) // 标准合约列表
	const standardRecommendList = ref([]) // 标准合约推荐列表
	const standardOptList = ref(null) // 标准合约自选列表
	const standardContractGroupList = ref([]) // 标准合约分组列表
	const spoodsGoodWsData = ref({ ...appStore?.getPublicInfo().market?.market[marketType.value] }) //现货币对
	const stdOneDayList = ref({}) // 标准24小时行情价格
	const perOneDayList = ref({}) // 永续24小时行情价格
	const spotOneDayList = ref({}) // 现货24小时行情价格
	const symbolBlocks: any = ref([]) // 币种板块列表
	const pannelActice = ref('All' as string) // 当前板块激活字段
	const pannelSymbol = ref([]) // 当前板块的币种

	// 获取永续合约
	async function fetchPerpetuaContract() {
		try {
			const body = await getPerpetuaContractList()
			const { contractList, hotContractIds, symbolBlock = [] } = body
			// wsPerpetualUrl.value = wsUrl
			wsPerpetualUrl.value = perWsUrl
			const contractIds = hotContractIds.split(',')
			const findHotIds = [] as any
			const filterShowList = symbolBlock?.filter((item) => item.isShow)
			if (filterShowList?.length) {
				symbolBlocks.value = [
					{
						code: 'All',
						id: 'all',
						symbol: 'all'
					},
					...filterShowList
				]
			}

			if (contractList && contractList.length) {
				const symbolList: any = []
				contractList.forEach((item: object) => {
					// const dataItem = item
					// const { contractName } = dataItem
					// 发送WS send 的时候使用的币对名
					// const symbolArr = contractName.toLowerCase().split('-')
					const symbol = item.subSymbol
					item.wsDatakey = symbol
					// 数量精度
					const volfix = getDigit(item.multiplier)
					item.volfix = volfix
					symbolList.push(symbol)
					const findIdx = contractIds.findIndex((ids) => Number(ids) === Number(item.id))
					if (findIdx >= 0) {
						findHotIds.push({
							...item,
							hotIndex: findIdx + 1
						})
					}
				})
				// 订阅合约的symbol 信息
				perpetualSymbolList.value = symbolList
				perpetualHomeHotList.value = findHotIds
				// 默认排序
				const fileInfo = {
					sortType: 1, // 排序类型||数字  1 数字 2 字符
					sortName: 'sort',
					upOrDown: 'asc'
				}
				perpetualContractList.value = fieldSort(contractList, fileInfo)
			}
			return Promise.resolve(body)
		} catch (error) {
			return Promise.reject(error)
		}
	}
	// 设置标准合约自选 isBatch 是否是批量
	async function setPertaulOptContract(row: any, isBatch?: any) {
		if (!isLogin.value) {
			routeTo('/login')
			return
		}
		try {
			let contractOptionalList = ''
			let inAr: any = ''
			if (isBatch) {
				contractOptionalList = row
			} else {
				let arrId: any = perpetualOptList.value || []
				inAr = perpetualOptList.value.includes(row.id + '')
				// 存在 删除
				if (inAr) {
					const delArr = perpetualOptList.value.filter((item) => item !== row.id + '')
					arrId = delArr
				} else {
					// 不存在 添加
					arrId.push(row.id)
				}
				contractOptionalList = arrId.join(',')
				if (contractOptionalList.indexOf(',') === 0) {
					contractOptionalList = contractOptionalList.replace(',', '')
				}
			}
			await perpetualSetOptList({ contractOptionalList: contractOptionalList })
			setTimeout(() => {
				fetchPerpetualOptContract()
				notice.success(inAr ? i18n.global.t('sfutures.text152') : i18n.global.t('sfutures.text153'))
			}, 200)
		} catch (error) {
			return Promise.reject(error)
		}
	}
	// 获取永续自选合约列表
	async function fetchPerpetualOptContract() {
		try {
			const body = await perpetualContractOptList()
			perpetualOptList.value =
				(body && body.collectIds !== '' && body?.collectIds?.split(',')) || []
			perpetualRecommendList.value =
				(body && body.recommendIds !== '' && body.recommendIds?.split(',')) || []
		} catch (error) {
			return Promise.reject(error)
		}
	}
	// 永续合约24小时行情订阅
	function marketBatchPerpetualWs() {
		// appStore.coWebSocketSend(
		// 	'Market',
		// 	'sub',
		// 	'',
		// 	JSON.parse(JSON.stringify(perpetualSymbolList.value))
		// )
		const appStore: any = useAppStore()
		appStore.coWebSocketSend('Review', 'req', '', '')
		// 合约24小时行情
		appStore.coWebSocketSend(
			'sub_batch',
			'sub_batch',
			'',
			JSON.parse(JSON.stringify(perpetualSymbolList.value))
		)
	}

	// 监听永续合约的数据变化
	function listenerPerpetuaWebWorker() {
		const appStore: any = useAppStore()
		if (!wsPerpetualUrl.value) {
			throw new Error('Invaild url param')
		}
		const lan = 'zh_CN' // 关联取数据的汇率计算等
		appStore.coWebWorker.post(
			JSON.parse(
				JSON.stringify({
					type: 'CREAT_WEBSOCKET',
					data: {
						wsUrl: wsPerpetualUrl.value, // 先写死
						lan,
						rate: '',
						symbolAll: perpetualSymbolList.value
					}
				})
			)
		)

		watch([() => appStore.coWebWorker.data], () => {
			if (appStore.coWebWorker.data) {
				const { data } = appStore.coWebWorker
				// // 监听 WebSocket 链接成功
				if (data.type === 'WEBSOCKET_ON_OPEN') {
					// 合约24小时行情
					marketBatchPerpetualWs()
				}
				// 监听 WS 数据
				const dataType = data.data.type
				if (data.type === 'WEBSOCKET_DATA') {
					if (dataType === 'FUTURE_MARKET_DATA') {
						perpetualWsData.value = JSON.parse(data.data.WsData)
					}
					if (dataType === 'KLINE_DATA_REQ') {
						const WsData = JSON.parse(data.data.WsData)
						klineList.value = WsData.data
						bus.emit('renderChart', WsData)
					}
				}
			}
		})
	}
	// 永续合约列表
	const pertualMarketList = computed(() => {
		let data: any = []
		let text = ''

		if (perpetualContractList.value && perpetualContractList.value.length) {
			perpetualContractList.value.forEach((item: any) => {
				// 混合合约 || 模拟合约
				if (item.contractType !== 'E') {
					text = `-${item.marginCoin}`
				} else {
					text = ''
				}
				const symbolName = item.symbol && item.symbol.replace('-', '')
				const itemWsData = perpetualWsData.value[item.wsDatakey]
				const { symbolPricePrecision } = item.coinResultVo || {}
				data.push({
					// type: state.filterType(item),
					id: item.id,
					base: item.base,
					quote: item?.quote,
					coinAlias: item.coinAlias,
					contractOtherName: item.contractOtherName, // 合约新名称
					key: item.wsDatakey,
					symbol: `${symbolName}${text}`,
					cusymbol: item.symbol,
					contractName: item.contractName,
					name: `${symbolName}`,
					sort: item.sort,
					close: itemWsData ? itemWsData.close : '0',
					amount: itemWsData ? itemWsData.amount : '0',
					market: itemWsData ? itemWsData.market : '0',
					rose: itemWsData ? itemWsData.rose : '0',
					priceFix: symbolPricePrecision,
					vol: itemWsData ? itemWsData.vol : '0',
					high: itemWsData ? itemWsData.high : '0',
					low: itemWsData ? itemWsData.low : '0',
					buyOne: itemWsData ? itemWsData.buyOne : '--',
					sellOne: itemWsData ? itemWsData.sellOne : '--',
					// list: itemWsData ? itemWsData.list : [],
					high52w: itemWsData ? itemWsData.high52w : '--',
					low52w: itemWsData ? itemWsData.low52w : '--',
					weight: itemWsData
						? itemWsData.vol * itemWsData.close * 0.001 + fixdRose(itemWsData.rose) * 10000
						: '0' // 热门权重
				})
			})
		}
		// 默认排序
		// 默认排序
		const fileInfo = {
			sortType: 1, // 排序类型||数字  1 数字 2 字符
			sortName: 'sort',
			upOrDown: 'asc'
		}
		data = fieldSort(data, fileInfo)
		return data
	})
	// 获取标准合约
	async function fetchStandardContract() {
		try {
			const body = await getStandardContractList()
			const { contractGroupList, wsUrl } = body
			standardContractGroupList.value = contractGroupList.map((item, idx) => {
				const contractList = item.contractList.sort(
					(a: any, b: any) => parseFloat(a.sort) - parseFloat(b.sort)
				)
				return {
					...item,
					sort: idx,
					contractList: contractList
				}
			})
			// wsStandardUrl.value = wsUrl
			const symbolList: any = []
			const contractListArr: any = []
			if (contractGroupList && contractGroupList.length) {
				contractGroupList.forEach((group: any) => {
					if (group.contractList && group.contractList.length > 0) {
						group.contractList.forEach((item: object) => {
							const dataItem: any = item
							dataItem.wsDatakey = item.subSymbol
							// 数量精度
							const volfix = getDigit(item.multiplier)
							dataItem.volfix = volfix
							contractListArr.push(dataItem)
							// const { contractName } = dataItem || {}
							// 发送WS send 的时候使用的币对名
							// const symbolArr = contractName.toLowerCase().split('-')
							const symbol = item.subSymbol
							symbolList.push(symbol)
						})
					}
				})
				// 订阅合约的symbol 信息
				standardSymbolList.value = symbolList
				standardContractList.value = contractListArr.sort(
					(a: any, b: any) => parseFloat(a.sort) - parseFloat(b.sort)
				)
			}
			return Promise.resolve(body)
		} catch (error) {
			return Promise.reject(error)
		}
	}
	// 发送实时成交ws请求
	function sendTradeWs(symbol?: any) {
		const appStore: any = useAppStore()
		appStore.coStWebSocketSend(subscriptionTypeEnum.Trade, subscriptionActionEnum.sub, symbol)
	}
	// 发送kline请求 old： 历史数据 重新订阅请求
	function sendKlineWs(symbol: any) {
		const appStore: any = useAppStore()
		appStore.webSocketStKlineSend(
			subscriptionActionEnum.req,
			symbol,
			'60min',
			Math.floor(Date.now() / 1000),
			1000
		)
	}
	// 发送实时成交ws请求 永续
	function sendTradePerPetuaWs(symbol?: any) {
		const appStore: any = useAppStore()
		appStore.coWebSocketSend(subscriptionTypeEnum.Trade, subscriptionActionEnum.sub, symbol)
	}
	// 发送kline请求 old： 历史数据 重新订阅请求 永续
	function sendKlinePerPetualWs(symbol: any) {
		const appStore: any = useAppStore()
		appStore.webSocketKlineSend(
			subscriptionActionEnum.req,
			symbol,
			'60min',
			Math.floor(Date.now() / 1000),
			1000
		)
	}
	// 获取标准自选合约列表
	async function fetchStandardOptContract() {
		try {
			const body = await standardContractOptList()

			standardOptList.value = (body && body?.collectIds?.split(',')) || []
			standardRecommendList.value = (body && body?.recommendIds?.split(',')) || []
		} catch (error) {
			return Promise.reject(error)
		}
	}
	// 设置标准合约自选
	async function setStandardOptContract(row: any, isBatch?: any) {
		if (!isLogin.value) {
			routeTo('/login')
			return
		}
		try {
			let inAr: any = ''
			let contractOptionalList: any = ''
			if (isBatch) {
				contractOptionalList = row
			} else {
				let arrId: any = standardOptList.value || []
				inAr = standardOptList.value.includes(row.id + '')
				// 存在 删除
				if (inAr) {
					const delArr = standardOptList.value.filter((item) => item !== row.id + '')
					arrId = delArr
				} else {
					// 不存在 添加
					arrId.push(row.id)
				}
				contractOptionalList = arrId.join(',')
				if (contractOptionalList.indexOf(',') === 0) {
					contractOptionalList = contractOptionalList.replace(',', '')
				}
			}
			await standardSetOptList({ contractOptionalList: contractOptionalList })
			setTimeout(() => {
				fetchStandardOptContract()
				notice.success(inAr ? i18n.global.t('sfutures.text152') : i18n.global.t('sfutures.text153'))
			}, 200)
		} catch (error) {
			return Promise.reject(error)
		}
	}
	// 标准合约市场列表
	const standardMarketList = computed(() => {
		let data: any = []
		const text = ''
		if (standardContractList.value && standardContractList.value.length) {
			standardContractList.value.forEach((item: any) => {
				const symbolName = item.symbol.replace('-', '')
				const itemWsData = standardWsData.value[item.wsDatakey]
				// 显示币种
				let name = ''
				const showIdex = item.contractType === quotationTabThreeEnum.forex
				if (!showIdex) {
					name = item?.base
				} else {
					name = item?.base.replace(item?.quote, '')
				}
				const { symbolPricePrecision } = item.coinResultVo || {}
				const contractType = item.contractType
				const isIN = [quotationTabThreeEnum.cryptoCurrency, quotationTabThreeEnum.forex].includes(
					item.contractType
				)
				const isTabIn = [
					quotationTabThreeEnum.cryptoCurrency,
					quotationTabThreeEnum.forex
				].includes(contractType)
				data.push({
					multiplierCoin: item.multiplierCoin,
					id: item.id,
					coinAlias: item.coinAlias,
					cusymbol: item.symbol,
					contractType: item.contractType,
					contractOtherName: item.contractOtherName, // 合约新名称
					key: item.wsDatakey,
					base: name,
					quote: isIN ? `${item?.quote}` : ``,
					name: isTabIn ? `${name}${item?.quote}` : name,
					symbol: `${symbolName}${text}`,
					contractName: item.contractName,
					sort: item.sort,
					close: itemWsData ? itemWsData.close : '0',
					rose: itemWsData ? itemWsData.rose : '0',
					priceFix: symbolPricePrecision,
					vol: itemWsData ? itemWsData.vol : '--',
					high: itemWsData ? itemWsData.high : '--',
					low: itemWsData ? itemWsData.low : '--',
					buyOne: itemWsData ? itemWsData.buyOne : '--',
					sellOne: itemWsData ? itemWsData.sellOne : '--',
					// list: itemWsData ? itemWsData.list : [],
					high52w: itemWsData ? itemWsData.high52w : '--',
					low52w: itemWsData ? itemWsData.low52w : '--',
					weight: itemWsData
						? itemWsData.vol * itemWsData.close * 0.001 + fixdRose(itemWsData.rose) * 10000
						: '0', // 热门权重
					market: item.market
				})
			})
		}
		// 默认排序
		data = data.sort((a: any, b: any) => parseFloat(a.sort) - parseFloat(b.sort))
		return data
	})

	const standardMarketListMap = computed(() =>
		standardMarketList.value.reduce((obj: any, item: any) => {
			obj[item.symbol] = item
			return obj
		}, {})
	)
	const perpetualMarketListMap = computed(() =>
		pertualMarketList.value.reduce((obj: any, item: any) => {
			obj[item.symbol] = item
			return obj
		}, {})
	)

	// 标准合约24小时行情订阅
	function marketBatchStandardWs() {
		const appStore: any = useAppStore()
		appStore.coStWebSocketSend('Review', 'req', '', '')
		// 合约24小时行情
		appStore.coStWebSocketSend(
			'sub_batch',
			'sub_batch',
			'',
			JSON.parse(JSON.stringify(standardSymbolList.value))
		)
	}
	// 监听标准合约的数据变化
	function listenerStandarStWebWorker() {
		if (!wsStandardUrl.value) {
			throw new Error('Invaild url param')
		}
		const appStore: any = useAppStore()
		const lan = 'zh_CN' // 关联取数据的汇率计算等
		appStore.coStWebWorker.post(
			JSON.parse(
				JSON.stringify({
					type: 'CREAT_WEBSOCKET',
					data: {
						wsUrl: wsStandardUrl.value,
						lan,
						rate: '',
						symbolAll: standardSymbolList.value
					}
				})
			)
		)

		watch([() => appStore.coStWebWorker.data], () => {
			if (appStore.coStWebWorker.data) {
				const { data } = appStore.coStWebWorker
				// // 监听 WebSocket 链接成功
				if (data.type === 'WEBSOCKET_ON_OPEN') {
					// // 合约24小时行情
					// appStore.coStWebSocketSend(
					// 	'Market',
					// 	'sub',
					// 	'',
					// 	JSON.parse(JSON.stringify(standardSymbolList.value))
					// )
					marketBatchStandardWs()
					if (data.data.type === 1) {
						// 代表可以传输数据了
						listeners.forEach((x) => x.listener())
					}
				}
				// 监听 WS 数据
				const dataType = data.data.type
				if (data.type === 'WEBSOCKET_DATA') {
					if (dataType === 'FUTURE_MARKET_DATA') {
						standardWsData.value = JSON.parse(data.data.WsData)
					}
					if (dataType === 'KLINE_DATA_REQ') {
						const WsData = JSON.parse(data.data.WsData)
						klineList.value = WsData.data
						bus.emit('renderChart', WsData)
					}
				}
			}
		})
	}
	// keyName 当前存储key值，sortDetail：当前存储的值
	function setSortInfo(sortDetail: any) {
		sortInfo.value[tabSearchKey.value.sub] = sortDetail
	}
	// 主题是否是黑色
	const isThemeDark = computed(() => {
		const theme = useThemeStore()
		return theme.value === 'dark'
	})
	// 是否是股票下 =>小分类
	const isStockSub = computed(() => {
		const stockSub = [quotationStockEnum.STOCKHK, quotationStockEnum.STOCKUS].includes(
			tabSearchKey.value.stockSub
		)
		const stock = [quotationTabThreeEnum.stock].includes(tabSearchKey.value.contractType)
		return stock && stockSub
	})

	// 订阅 ws 初始化执行回调函数
	const subscribeWSOpenMessage = (listener: () => void) => {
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
	}
	// 获取标准合约24小时行情列表
	async function fetchStandardOneDayList() {
		const isDev = window.location.href.includes('localhost')
		// const url = isDev
		// 	? standardOneDayUrl.replace('https://standard-futuresws-test.tradevert.co', '/std-ws') // 本地
		// 	: standardOneDayUrl
		try {
			const body = await getStdOneDayList()
			stdOneDayList.value = body
			return Promise.resolve(body)
		} catch (error) {
			return Promise.reject(error)
		}
	}
	// 获取永续合约24小时行情列表
	async function fetchPerpetualOneDayList() {
		// const isDev = window.location.href.includes('localhost')
		// const url = isDev
		// 	? pretualOneDayUrl.replace('https://futuresws-test.tradevert.co', '/per-ws') // 本地
		// 	: pretualOneDayUrl
		try {
			const body = await getPerOneDayList()

			perOneDayList.value = body
			return Promise.resolve(body)
		} catch (error) {
			return Promise.reject(error)
		}
	}
	// 获取永续合约24小时行情列表
	async function fetchSpotOneDayList() {
		try {
			const body = await getSpotOneDayList()
			spotOneDayList.value = body
			console.log(spotOneDayList.value)
			return Promise.resolve(body)
		} catch (error) {
			return Promise.reject(error)
		}
	}
	function handleSymbolBlock(item: object) {
		pannelActice.value = item?.code
		pannelSymbol.value = item.symbols
	}
	function filterPannel(arr: []) {
		if (pannelActice.value === 'All' || !pannelActice.value) return arr
		const pannels = [...arr].filter((x) =>
			[...pannelSymbol.value].some((y) => y?.symbol === x?.cusymbol)
		)
		return pannels
	}

	return {
		isStockSub,
		isLogin,
		isSpotOpenWs,
		mainTabList,
		marketTypeList,
		params,
		searchParams,
		subscribers,
		keywordArr,
		postItemDetailTopicNo,
		tabSearchKey,
		marketType,
		appStore,
		getTabSearchKey,
		allSymbolList,
		spotGoodsList,
		spotLikeList,
		spotRecommendList,
		perpetualHomeHotList,
		pannelActice,
		pannelSymbol,
		symbolBlocks,
		handleSymbolBlock,
		filterPannel,
		fetchPerpetualOptContract,
		fetchStandardOptContract,
		getSpotLikeList,
		upDataLike,
		toSearchResult,
		subscribeTriggerSearch,
		notifyTriggerSearch,
		clearSubscribe,
		setTabSearchKey,
		listenerWebWorker,
		setPostItemDetailNo,
		sortInfo,
		setSortInfo,
		fetchPerpetuaContract,
		listenerPerpetuaWebWorker,
		perpetualWsData,
		fetchStandardContract,
		listenerStandarStWebWorker,
		setStandardOptContract,
		setPertaulOptContract,
		sendTradePerPetuaWs,
		sendKlinePerPetualWs,
		sendTradeWs,
		sendKlineWs,
		standardContractGroupList,
		standardContractList,
		klineList,
		standardWsData,
		standardOptList,
		spoodsGoodWsData,
		pertualMarketList,
		spotGoodsMarket,
		standardMarketList,
		perpetualContractList,
		perpetualOptList,
		perpetualRecommendList,
		standardRecommendList,
		isThemeDark,
		subscribeWSOpenMessage,
		perpetualMarketListMap,
		standardMarketListMap,
		wsIsReady,
		fetchStandardOneDayList,
		fetchPerpetualOneDayList,
		fetchSpotOneDayList,
		stdOneDayList,
		perOneDayList,
		spotOneDayList,
		setSearchValue,
		searchValue
	}
})
