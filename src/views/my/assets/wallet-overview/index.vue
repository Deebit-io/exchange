<script setup lang="ts">
import { TransitionPresets, useTransition } from '@vueuse/core'
import { fiatInfo } from '@/api/b2c'
import 'swiper/swiper-bundle.css'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { getThemeClass } from '@/utils/theme'
import BaseIcon from '@/components/base/icon/index.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import Empty from '@/components/common/empty.vue'
import { reactive, onMounted, computed, ref, watch, onUnmounted, onBeforeUnmount } from 'vue'
import BaseDropdown from '@/components/base/dropdown/index.vue'
import { useAssetsStore } from '@/store/modules/assets'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useRouter } from 'vue-router'
import { fixRateUSDT, roundToNDecimalPlaces, getCoin, IEventBusName } from '@/utils/index'
import { dateTimeFormat } from '@/utils/date'
import { lineTotalAssetsCount, getDepositWithdrawHisotry } from '@/api/assets'
import { assetsTabEnum } from '@/enums/assetsEnum'
import TransferPop from '@/components/transfer/index.vue'
import * as echarts from 'echarts'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/store/modules/theme'
import { formatNum, setClass, setPnlClass } from '@/utils/format.ts'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useUserStore } from '@/store/modules/user'
import withdrawPopup from '@/views/pay/withdraw/components/withdraw-popup.vue'
import bus from '@/utils/event-bus'
import { useUserAssets } from '@/hooks/useUserAssets'
const userStore = useUserStore()
const { isWeb } = useWindowResize()
const theme = useThemeStore()
const { t, locale } = useI18n()

const appStore = useAppStore()
const assetsStore = useAssetsStore()
const router = useRouter()
const transferTo = ref('contract')
const state = reactive({
	transferPopShow: false,
	recentTableData: [],
	active: 'a',
	lineType: 'day'
})
const hoverArrow = ref(false)
const { currencyAssetsList, getCurrencyAssets } = useUserAssets()
const currentCurrency = computed(() => appStore.globalCurrencyInfo.lang_coin)

const dateType = computed(() => {
	return [
		{
			value: 'day',
			label: t(`my.text201`)
		},
		{
			value: 'week',
			label: t(`my.text202`)
		},
		{
			value: 'month',
			label: t(`my.text203`)
		},
		{
			value: 'halfYear',
			label: t(`my.text204`)
		}
	]
})

const accountList = computed(() => {
	const futuresAmount =
		Number(assetsStore.overViewInfo.futuresTotalBalance) +
		Number(assetsStore.overViewInfo.standardFuturesBalance)
	return [
		{
			name: t(`home.text25`),
			amount: futuresAmount,
			icon: assetsStore.overViewInfo.totalBalanceSymbol,
			toFiat: fixRateUSDT(
				futuresAmount,
				assetsStore.overViewInfo.totalBalanceSymbol,
				appStore.globalCurrencyInfo,
				true,
				2
			),
			type: assetsTabEnum.standard,
			logo: 'my/futuresAccount1',
			path: '/my/assets/futures-account'
		},
		// {
		// 	name: t(`my.text133`),
		// 	amount: assetsStore.overViewInfo.followBalance,
		// 	icon: 'USDT',
		// 	toFiat: fixRateUSDT(
		// 		assetsStore.overViewInfo.followBalance,
		// 		'USDT',
		// 		appStore.globalCurrencyInfo,
		// 		true,
		// 		2
		// 	),
		// 	type: assetsTabEnum.follow,
		// 	logo: 'my/copyAccount',
		// 	path: '/my/assets/copy-trade-account'
		// },
		{
			name: t(`my.text331`),
			amount: assetsStore.overViewInfo.balance,
			icon: assetsStore.overViewInfo.totalBalanceSymbol,
			toFiat: fixRateUSDT(
				assetsStore.overViewInfo.balance,
				assetsStore.overViewInfo.totalBalanceSymbol,
				appStore.globalCurrencyInfo,
				true,
				2
			),
			type: assetsTabEnum.funds,
			logo: 'my/spotAccount',
			path: '/my/assets/spot-account'
		},
		{
			name: t(`pay.text38`),
			amount: assetsStore.overViewInfo.c2cBalance,
			icon: assetsStore.overViewInfo.totalBalanceSymbol,
			toFiat: fixRateUSDT(
				assetsStore.overViewInfo.c2cBalance,
				assetsStore.overViewInfo.totalBalanceSymbol,
				appStore.globalCurrencyInfo,
				true,
				2
			),
			type: assetsTabEnum.otc,
			logo: 'my/fundAccount',
			path: '/my/assets/otc-account'
		}
	]
})
const amountTotal = computed(() => {
	return fixRateUSDT(
		output.value,
		assetsStore.overViewInfo.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		false,
		2
	)
})

const hasAsset = computed(() => {
	const assetNum = assetsStore.overViewInfo.totalBalance
	const amount = String(assetNum).split('.')[0]
	const decimalCount = String(assetNum).split('.')[1]
		? String(assetNum).split('.')[1].substring(0, 4)
		: ''
	const fullNumstr = `${amount}.${decimalCount}`

	return Number(fullNumstr) > 0
})

const tansit_total = ref(0)

const output = useTransition(tansit_total, {
	duration: 1200,
	transition: TransitionPresets.easeInOutQuad
})

const pnlAmount = computed(() => {
	return fixRateUSDT(
		assetsStore.overViewInfo.pnlAmount,
		assetsStore.overViewInfo.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		true,
		2
	)
})
const currencyList = computed(() =>
	appStore.fiatCurrencyList.map((item) => {
		return {
			id: item,
			text: item
		}
	})
)
const selectCurrency = (currency: any) => {
	for (const key in appStore.publicInfo.market.rate) {
		if (Object.prototype.hasOwnProperty.call(appStore.publicInfo.market.rate, key)) {
			const item = appStore.publicInfo.market.rate[key]
			if (item.lang_coin === currency.text) {
				appStore.setGlobalCurrencyInfo(item)
			}
		}
	}
}
// 获取法币汇率列表
const getFiatInfo = async () => {
	const res = await fiatInfo()
	currencies.value = res.map((item) => {
		return {
			...item,
			hover: false
		}
	})
}
const linkToDeposit = () => {
	isWeb.value ? router.push('/deposit') : router.push('/deposit?key=overview')
}
let isModel = ref(false)
const linkToWithdraw = () => {
	const { email, mobileNumber, googleStatus } = userStore.traderInfo
	const trueCount = [email, mobileNumber, googleStatus].filter(Boolean).length
	if (trueCount < 2) {
		// 至少需要绑定两种方式才能进入提币页面
		isModel.value = true
	} else {
		isWeb.value ? router.push('/withdraw') : router.push('/withdraw?key=overview')
	}
}
const linkToTransfer = () => {
	state.transferPopShow = true
}
// linkToTransfer()
const linkToHistory = () => {
	router.push('/my/my-order/wallet-history-record')
}

const isFetchingHistory = ref(true)
const getAllInOutHistory = async () => {
	try {
		const params = {
			page: 1,
			pageSize: 4
		}
		const list = await getDepositWithdrawHisotry(params)
		state.recentTableData = list.financeList
	} catch (e) {}
	isFetchingHistory.value = false
}
const transferSuccess = () => {
	assetsStore.GetAssetInfo()
	assetsStore.GetSpot()
}
let bigChartInstance: any = null
let chartInstance: any = null

const resizeBigChartHandler = () => {
	if (bigChartInstance) {
		bigChartInstance.resize()
	}
}
const resizeChartHandler = () => {
	if (chartInstance) {
		chartInstance.resize()
	}
}
const handleExpandChart = async () => {
	expandChart.value = !expandChart.value
	await nextTick()
	bigChartInstance.resize()
	chartInstance.resize()
}
const chart = ref<HTMLElement | null>(null)
const bigChart = ref<HTMLElement | null>(null)
const chartPh = ref<HTMLElement | null>(null)
const lineXValue = ref([])
const lineData = ref([])
const halfYearKey = ref([])
const halfYearValue = ref([])
const sliceArray = (arr: Array<string | number>, type: string) => {
	// 按每天6条数据截取数据
	switch (type) {
		case 'day':
			return arr.slice(-6)
		case 'week':
			return arr.slice(-42)
		case 'month':
			return arr.slice(-180)
		default:
			return arr
	}
}
const getLineData = async () => {
	const result = await lineTotalAssetsCount({ statsTime: 'halfYear' })
	result.forEach((item) => {
		halfYearKey.value.push(item.timestamp)
		halfYearValue.value.push(item.balance)
	})
	lineXValue.value = sliceArray(halfYearKey.value, state.lineType)
	lineData.value = sliceArray(halfYearValue.value, state.lineType)
	lineInit()
}
// const getInterval = () => {
// 	switch (state.lineType) {
// 		case 'day':
// 			return 0
// 		case 'week':
// 			return Math.floor((lineXValue.value.length - 7) / 6)
// 		case 'month':
// 			return Math.floor((lineXValue.value.length - 10) / 9)
// 		case 'halfYear':
// 			return Math.floor((lineXValue.value.length - 14) / 13)
// 		default:
// 			return 0
// 	}
// }
const getShownIndexes = (dataLength: number, labelsToShow: number) => {
	const step = (dataLength - 1) / (labelsToShow - 1)
	return Array.from({ length: labelsToShow }, (_, i) => Math.round(i * step))
}
const shownIndexesFn = () => {
	switch (state.lineType) {
		case 'day':
			return getShownIndexes(lineXValue.value.length, 6)
		case 'week':
			return getShownIndexes(lineXValue.value.length, 7)
		case 'month':
			return getShownIndexes(lineXValue.value.length, 10)
		case 'halfYear':
			return getShownIndexes(lineXValue.value.length, 14)
		default:
			return getShownIndexes(lineXValue.value.length, 2)
	}
}
const isLineLoading = ref(true)
// 图表tooltip汇率计算
const bigChartTooltip = (val: number) => {
	return fixRateUSDT(
		val,
		assetsStore.overViewInfo.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		false,
		2
	)
}
const lineInit = () => {
	const shownIndexes = shownIndexesFn()

	// 将字符串数组转换为数字数组
	const numericLineData = lineData.value.map(Number)
	// 获取数据中的最小值
	const minYValue = Math.min(...numericLineData)
	if (chart.value) {
		chartInstance = echarts.init(chart.value)
		chartInstance.setOption({
			xAxis: {
				type: 'category',
				show: false,
				data: lineXValue.value,
				axisTick: false
			},
			yAxis: {
				type: 'value',
				show: false,
				min: minYValue - 10 // 可以设置为 0，或是手动设置为负数让图表有空间
			},
			grid: {
				left: 0,
				right: 0,
				bottom: 26 // 增加底部空间，根据需要调整百分比或具体像素值
			},
			series: [
				{
					data: lineData.value,
					type: 'line',
					smooth: true,
					symbol: 'none',
					lineStyle: {
						color: '#FF3F13'
					},
					areaStyle: {
						origin: 'auto',
						color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
							{
								offset: 0,
								color: 'rgba(255, 63, 19, 1)'
							},
							{
								offset: 0,
								color: 'rgba(255, 63, 19, 0.2)'
							},
							{
								offset: 1,
								color: 'rgba(255, 63, 19, 0)'
							}
						])
					}
				}
			]
		})
		chartInstance.on('finished', () => (isLineLoading.value = false))
		window.addEventListener('resize', resizeChartHandler)
	}
	if (bigChart.value) {
		bigChartInstance = echarts.init(bigChart.value)
		bigChartInstance.setOption({
			xAxis: {
				type: 'category',
				data: lineXValue.value,
				axisTick: false,
				axisLine: {
					show: false
				},
				axisLabel: {
					show: true,
					textStyle: {
						color: '#8E8E92'
					},
					interval: 0,
					margin: 12,
					formatter: (value: Date, index: number) => {
						if (shownIndexes.includes(index)) {
							if (state.lineType === 'day') {
								return dateTimeFormat(Number(value), 'MM/DD HH:mm')
							} else {
								return dateTimeFormat(Number(value), 'MM/DD')
							}
						} else {
							return ''
						}
					}
				}
			},
			yAxis: {
				type: 'value',
				show: false,
				min: minYValue - 10 // 可以设置为 0，或是手动设置为负数让图表有空间
			},
			tooltip: {
				trigger: 'axis',
				axisPointer: {
					type: 'line',
					lineStyle: {
						color: '#fff'
					}
				},
				backgroundColor: '#FF3F13',
				borderColor: '#FF3F13',
				borderWidth: 1,
				borderRadius: 8,
				padding: [4, 8],
				textStyle: {
					color: '#fff'
				},
				formatter: (params: any) => {
					const point = params[0]
					const dateStr = dateTimeFormat(
						Number(point.axisValue),
						state.lineType === 'day' ? 'MM/DD,HH:mm' : 'MM/DD'
					)
					// 计算汇率
					const formattedValue = bigChartTooltip(point.value)

					return `<div class='tooltipBox'>
								<div class='tooltipName'>${dateStr}</div>
								<div class='tooltipValue'>${appStore.currencyUnit}${formattedValue}</div>
							</div>`
				}
			},
			grid: {
				left: 20,
				right: 20,
				bottom: 40 // 增加底部空间，根据需要调整百分比或具体像素值
			},
			series: [
				{
					data: lineData.value,
					type: 'line',
					smooth: true,
					symbol: 'none',
					lineStyle: {
						color: '#FF3F13'
					},
					areaStyle: {
						origin: 'start',
						color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
							{
								offset: 0,
								color: 'rgba(255, 63, 19, 1)'
							},
							{
								offset: 0,
								color: 'rgba(255, 63, 19, 0.2)'
							},
							{
								offset: 1,
								color: 'rgba(255, 63, 19, 0)'
							}
						])
					}
				}
			]
		})
		bigChartInstance.on('finished', () => (isLineLoading.value = false))
		window.addEventListener('resize', resizeBigChartHandler)
	}
	if (chartPh.value) {
		const myChart = echarts.init(chartPh.value)
		myChart.setOption({
			xAxis: {
				type: 'category',
				data: lineXValue.value,
				axisTick: false,
				axisLine: {
					show: false
				},
				axisLabel: {
					show: true,
					rotate: 25,
					fontSize: 10,
					textStyle: {
						color: '#8E8E92'
					},
					align: 'center',
					interval: 0,
					margin: 20,
					formatter: (value: Date, index: number) => {
						if (shownIndexes.includes(index)) {
							if (state.lineType === 'day') {
								return dateTimeFormat(value, 'MM/DD HH:mm')
							} else {
								return dateTimeFormat(value, 'MM/DD')
							}
						} else {
							return ''
						}
					}
				}
			},
			yAxis: {
				type: 'value',
				show: false,
				min: minYValue - 10 // 可以设置为 0，或是手动设置为负数让图表有空间
			},
			tooltip: {
				trigger: 'axis',
				axisPointer: {
					type: 'line',
					lineStyle: {
						color: '#fff'
					}
				},
				backgroundColor: '#FF3F13',
				borderColor: '#FF3F13',
				borderWidth: 1,
				borderRadius: 8,
				padding: [4, 8],
				textStyle: {
					color: '#fff'
				},
				formatter: (params: any) => {
					const point = params[0]
					const dateStr = dateTimeFormat(
						Number(point.axisValue),
						state.lineType === 'day' ? 'MM/DD,HH:mm' : 'MM/DD'
					)
					// 计算汇率
					const formattedValue = bigChartTooltip(point.value)

					return `<div class='tooltipBox'>
								<div class='tooltipName'>${dateStr}</div>
								<div class='tooltipValue'>${appStore.currencyUnit}${formattedValue}</div>
							</div>`
				}
			},
			grid: {
				left: 15,
				right: 15,
				bottom: 40 // 增加底部空间，根据需要调整百分比或具体像素值
			},
			series: [
				{
					data: lineData.value,
					type: 'line',
					smooth: true,
					symbol: 'none',
					lineStyle: {
						color: '#FF3F13'
					},
					areaStyle: {
						color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
							{
								offset: 0,
								color: 'rgba(255, 63, 19, 1)'
							},
							{
								offset: 0,
								color: 'rgba(255, 63, 19, 0.2)'
							},
							{
								offset: 1,
								color: 'rgba(255, 63, 19, 0)'
							}
						])
					}
				}
			]
		})
		myChart.on('finished', () => (isLineLoading.value = false))
		window.addEventListener('resize', () => myChart.resize())
	}
}

const hanldeLineType = (value: string) => {
	state.lineType = value
	lineXValue.value = sliceArray(halfYearKey.value, value)
	lineData.value = sliceArray(halfYearValue.value, value)
	lineInit()
}

const accountPecent = computed(() => {
	const total =
		Number(assetsStore.overViewInfo.followBalance) +
		Number(assetsStore.overViewInfo.futuresTotalBalance) +
		Number(assetsStore.overViewInfo.standardFuturesBalance) +
		Number(assetsStore.overViewInfo.c2cBalance) +
		Number(assetsStore.overViewInfo.balance)

	if (total === 0) {
		// 如果总值为 0，返回所有账户的百分比为 0
		return [
			// { value: 0, name: t(`my.text133`), id: 'Copy', itemStyle: { color: '#305AF3' } },
			{ value: 0, name: t(`home.text25`), id: 'Futures', itemStyle: { color: '#7E64BF' } },
			{ value: 0, name: t(`pay.text38`), id: 'Funding', itemStyle: { color: '#3B85E1' } },
			{ value: 0, name: t(`my.text331`), id: 'Spot', itemStyle: { color: '#2EBD85' } }
		]
	}
	const copyNum = (Number(assetsStore.overViewInfo.followBalance) / total) * 100
	const futuresNum =
		((Number(assetsStore.overViewInfo.futuresTotalBalance) +
			Number(assetsStore.overViewInfo.standardFuturesBalance)) /
			total) *
		100
	const fundingNum = (Number(assetsStore.overViewInfo.c2cBalance) / total) * 100
	// const spotNum = (Number(assetsStore.overViewInfo.balance) / total) * 100
	// 为了避免分差，先计算其它三个总和，再用100-前三个总和
	const firstThreeTotal = copyNum + futuresNum + fundingNum
	// 第四个值 = 100% - 前三个总和
	const spotNum = Math.max(100 - firstThreeTotal, 0)
	let accountList = [
		// { value: copyNum, name: t(`my.text133`), id: 'Copy', itemStyle: { color: '#305AF3' } },
		{ value: futuresNum, name: t(`home.text25`), id: 'Futures', itemStyle: { color: '#7E64BF' } },
		{ value: fundingNum, name: t(`pay.text38`), id: 'Funding', itemStyle: { color: '#3B85E1' } },
		{ value: spotNum, name: t(`my.text331`), id: 'Spot', itemStyle: { color: '#2EBD85' } }
	]
	// 从小到大排序处理
	return accountList.sort((a, b) => b.value - a.value)
})

const coinPercent = computed(() => {
	let totalCoinNum = 0
	currencyAssetsList.value.forEach((item) => {
		totalCoinNum = totalCoinNum + Number(item.usdtValuatin)
	})

	if (totalCoinNum === 0) {
		// 如果总值为 0，返回所有币种的百分比为 0
		return [
			{ value: 0, name: 'USDT', id: 'USDT', itemStyle: { color: '#2EBD85' } },
			{ value: 0, name: 'BTC', id: 'BTC', itemStyle: { color: '#FFCE1F' } },
			{ value: 0, name: 'ETH', id: 'ETH', itemStyle: { color: '#7E64BF' } },
			{ value: 0, name: t('my.text430'), id: 'Altcoins', itemStyle: { color: '#3B85E1' } }
		]
	}
	const altcoinList = currencyAssetsList.value.filter(
		(item: any) => item.coinName !== 'USDT' && item.coinName !== 'BTC' && item.coinName !== 'ETH'
	)
	const alt_usdtValuatin = altcoinList.reduce((acc, item) => acc + Number(item.usdtValuatin), 0)
	const usdt_usdtValuatin = currencyAssetsList.value.find(
		(item: any) => item.coinName === 'USDT'
	)?.usdtValuatin
	const btc_usdtValuatin = currencyAssetsList.value.find(
		(item: any) => item.coinName === 'BTC'
	)?.usdtValuatin
	const eth_usdtValuatin = currencyAssetsList.value.find(
		(item: any) => item.coinName === 'ETH'
	)?.usdtValuatin
	const usdtNum = (Number(usdt_usdtValuatin) / totalCoinNum) * 100
	const btcNum = (Number(btc_usdtValuatin) / totalCoinNum) * 100
	const ethNum = (Number(eth_usdtValuatin) / totalCoinNum) * 100
	const altNum = alt_usdtValuatin === 0 ? 0 : 100 - usdtNum - btcNum - ethNum

	let arrList = [
		{
			value: usdtNum,
			usdtValuatin: usdt_usdtValuatin,
			name: 'USDT',
			id: 'USDT',
			itemStyle: { color: '#2EBD85' }
		},
		{
			value: btcNum,
			usdtValuatin: btc_usdtValuatin,
			name: 'BTC',
			id: 'BTC',
			itemStyle: { color: '#FFCE1F' }
		},
		{
			value: ethNum,
			usdtValuatin: eth_usdtValuatin,
			name: 'ETH',
			id: 'ETH',
			itemStyle: { color: '#7E64BF' }
		}
	]
	let AltcoinsList = {
		value: altNum,
		name: t('my.text430'),
		id: 'Altcoins',
		itemStyle: { color: '#3B85E1' }
	}
	// 排序，其它币种排在最后面，其它从大到小排序
	return [...arrList].sort((a, b) => b.value - a.value).concat(AltcoinsList)
})
const carouselKey = ref(1)
watch([() => theme.value, () => locale.value], () => {
	carouselKey.value = carouselKey.value + 1
	initAccountPie()
	lineInit()
})
watch(
	() => assetsStore.isShowAssets,
	() => {
		initAccountPie()
	}
)
watch(
	() => locale.value,
	() => {
		getAllInOutHistory()
	}
)
const isPieLoading = ref(true)
let accountPieInstance: any = null
let accountPieInstancePh: any = null
const resizeAccountPieHandler = () => {
	if (accountPieInstance) {
		accountPieInstance.resize()
	}
	if (accountPieInstancePh) {
		accountPieInstancePh.resize()
	}
}
const accountPie = ref<HTMLElement | null>(null)
const accountPiePh = ref<HTMLElement | null>(null)
const highlightIndex = ref(null)
const initAccountPie = () => {
	// 销毁旧的实例，避免图表状态残留
	if (accountPieInstance) {
		accountPieInstance.dispose()
	}
	if (accountPieInstancePh) {
		accountPieInstancePh.dispose()
	}
	const option1 = {
		series: [
			{
				name: 'Trading Types',
				type: 'pie',
				radius: ['60%', '80%'],
				center: ['50%', '50%'],
				selectedOffset: 10,
				label: {
					show: false,
					position: 'center'
				},
				emphasis: {
					scaleSize: 5,
					label: {
						show: true,
						fontSize: 20,
						fontWeight: 'bold',
						color: getThemeClass('#f7f7fa', '#0c0d0f'),
						fontFamily: 'HarmonyOS Sans SC Bold',
						formatter: function (params) {
							return [
								`{top|${params.data.name}}`,
								`{bottom|${assetsStore.isShowAssets ? (params.data.value > 0 && params.data.value < 0.01 ? '<0.01' : params.data.value.toFixed(2) + '%') : '****'}}`
							].join('\n')
						},
						rich: {
							top: {
								fontSize: 12,
								padding: [2, 0],
								fontWeight: 'normal',
								color: getThemeClass('#f7f7fa', '#0c0d0f')
							},
							bottom: {
								fontSize: 24,
								padding: [4, 0],
								fontWeight: 'bold',
								color: getThemeClass('#f7f7fa', '#0c0d0f')
							}
						}
					}
				},
				data: assetView.value === 'account' ? accountPecent.value : coinPercent.value
			}
		]
	}
	const option2 = {
		series: [
			{
				name: 'Trading Types',
				type: 'pie',
				radius: ['65px', '90px'],
				center: ['50%', '50%'],
				selectedMode: 'single', // 设置为单选模式
				selectedOffset: 0,
				label: {
					show: false,
					position: 'center'
				},
				emphasis: {
					scaleSize: 5,
					label: {
						show: true,
						fontSize: 20,
						fontWeight: 'bold',
						color: getThemeClass('#f7f7fa', '#0c0d0f'),
						fontFamily: 'HarmonyOS Sans SC Bold',
						formatter: function (params) {
							return [
								`{top|${params.data.name}}`,
								`{bottom|${assetsStore.isShowAssets ? (params.data.value > 0 && params.data.value < 0.01 ? '<0.01' : params.data.value.toFixed(2) + '%') : '****'}}`
							].join('\n')
						},
						rich: {
							top: {
								fontSize: 12,
								padding: [2, 0],
								fontWeight: 'normal',
								color: getThemeClass('#f7f7fa', '#0c0d0f')
							},
							bottom: {
								fontSize: 24,
								padding: [4, 0],
								fontWeight: 'bold',
								color: getThemeClass('#f7f7fa', '#0c0d0f')
							}
						}
					}
				},
				data: assetView.value === 'account' ? accountPecent.value : coinPercent.value
			}
		]
	}
	const data = assetView.value === 'account' ? accountPecent.value : coinPercent.value
	const maxIndex = data.findIndex((item) => item.value === Math.max(...data.map((d) => d.value)))

	if (accountPie.value) {
		accountPieInstance = echarts.init(accountPie.value)
		accountPieInstance.setOption(option1)

		accountPieInstance.dispatchAction({
			type: 'highlight',
			seriesIndex: 0, // 系列的索引，只有一个系列则为0
			dataIndex: maxIndex // 高亮的数据项索引
		})

		// 监听鼠标移入图例事件，移入时高亮对应扇形
		accountPieInstance.on('mouseover', function (params) {
			const dataIndex = data.findIndex((item) => item.id === params.data.id)
			highlightIndex.value = dataIndex
			accountPieInstance.dispatchAction({
				type: 'downplay',
				seriesIndex: 0, // 系列的索引，只有一个系列则为0
				dataIndex: maxIndex // 高亮的数据项索引
			})

			accountPieInstance.dispatchAction({
				type: 'highlight',
				seriesIndex: 0,
				dataIndex: dataIndex
			})
		})

		// 监听鼠标移出图例事件，移出后恢复高亮默认项（最大值）
		accountPieInstance.on('mouseout', function (params) {
			highlightIndex.value = null
			const dataIndex = data.findIndex((item) => item.id === params.data.id)
			accountPieInstance.dispatchAction({
				type: 'downplay',
				seriesIndex: 0,
				dataIndex: dataIndex
			})
			// 恢复默认的高亮项（最大值）
			accountPieInstance.dispatchAction({
				type: 'highlight',
				seriesIndex: 0,
				dataIndex: maxIndex
			})
		})

		accountPieInstance.on('finished', () => {
			isPieLoading.value = false
		})
		window.addEventListener('resize', resizeAccountPieHandler)
	}
	if (accountPiePh.value) {
		accountPieInstancePh = echarts.init(accountPiePh.value)
		accountPieInstancePh.setOption(option2)

		accountPieInstancePh.dispatchAction({
			type: 'highlight',
			seriesIndex: 0, // 系列的索引，只有一个系列则为0
			dataIndex: maxIndex // 高亮的数据项索引
		})

		// 监听鼠标点击图例事件
		accountPieInstancePh.on('mousedown', function (params) {
			const dataIndex = data.findIndex((item) => item.id === params.data.id)
			highlightIndex.value = dataIndex
			accountPieInstancePh.dispatchAction({
				type: 'downplay',
				seriesIndex: 0, // 系列的索引，只有一个系列则为0
				dataIndex: [0, 1, 2, 3].filter((item) => item !== dataIndex) // 取消高亮的数据项索引
			})
			accountPieInstancePh.dispatchAction({
				type: 'highlight',
				seriesIndex: 0,
				dataIndex: dataIndex // 高亮点击项
			})
		})

		accountPieInstancePh.on('finished', () => {
			isPieLoading.value = false
		})

		window.addEventListener('resize', resizeAccountPieHandler)
	}
}

const handleMouseOver = (params) => {
	const data = assetView.value === 'account' ? accountPecent.value : coinPercent.value
	const maxIndex = data.findIndex((item) => item.value === Math.max(...data.map((d) => d.value)))
	const dataIndex = data.findIndex((item) => item.id === params.id)
	accountPieInstance.dispatchAction({
		type: 'downplay',
		seriesIndex: 0, // 系列的索引，只有一个系列则为0
		dataIndex: maxIndex // 取消高亮的数据项索引
	})
	accountPieInstance.dispatchAction({
		type: 'highlight',
		seriesIndex: 0,
		dataIndex: dataIndex
	})
}
const handleMouseOut = (params) => {
	const data = assetView.value === 'account' ? accountPecent.value : coinPercent.value
	const maxIndex = data.findIndex((item) => item.value === Math.max(...data.map((d) => d.value)))
	const dataIndex = data.findIndex((item) => item.id === params.id)
	accountPieInstance.dispatchAction({
		type: 'downplay',
		seriesIndex: 0, // 系列的索引，只有一个系列则为0
		dataIndex: dataIndex // 取消高亮的数据项索引
	})
	accountPieInstance.dispatchAction({
		type: 'highlight',
		seriesIndex: 0,
		dataIndex: maxIndex
	})
}

const handleClickLegend = (params) => {
	const data = assetView.value === 'account' ? accountPecent.value : coinPercent.value
	const dataIndex = data.findIndex((item) => item.id === params.id)
	highlightIndex.value = dataIndex
	accountPieInstancePh.dispatchAction({
		type: 'downplay',
		seriesIndex: 0, // 系列的索引，只有一个系列则为0
		dataIndex: [0, 1, 2, 3] // 取消高亮的数据项索引
	})
	accountPieInstancePh.dispatchAction({
		type: 'highlight',
		seriesIndex: 0, // 系列的索引，只有一个系列则为0
		dataIndex: dataIndex // 高亮的数据项索引
	})
}

const assetView = ref('account')
const togglePieView = (type: string) => {
	assetView.value = type
	highlightIndex.value = null
	initAccountPie()
}
const renderCapitalChart = async () => {
	await assetsStore.GetAssetInfo()
	await getLineData()
	togglePieView(assetView.value)
}

const expand = ref(false)
const expandChart = ref(false)
const currencies = ref([])
onMounted(async () => {
	getCurrencyAssets()
	bus.on(IEventBusName.reRenderCapitalChart, renderCapitalChart)
	getFiatInfo()
	await assetsStore.GetAssetInfo()
	tansit_total.value = Number(assetsStore.overViewInfo.totalBalance)
	await assetsStore.GetSpot()
	await getAllInOutHistory()
	await getLineData()
	initAccountPie()
})

onBeforeUnmount(() => {
	bus.off(IEventBusName.reRenderCapitalChart, renderCapitalChart)
})

onUnmounted(() => {
	if (bigChartInstance) {
		window.removeEventListener('resize', resizeBigChartHandler)
		bigChartInstance.dispose()
		bigChartInstance = null
	}
	if (chartInstance) {
		window.removeEventListener('resize', resizeChartHandler)
		chartInstance.dispose()
		chartInstance = null
	}
	if (accountPieInstance) {
		window.removeEventListener('resize', resizeAccountPieHandler)
		accountPieInstance.dispose()
		accountPieInstance = null
	}
})
</script>

<template>
	<div class="pdph:hidden w-full pt-[24px]">
		<div class="flex justify-between items-center">
			<h3 class="text-style-h-3-700 text-text-primary">{{ t(`home.text26`) }}</h3>
			<div class="flex-1 flex w-full justify-end">
				<div
					@click="linkToDeposit"
					class="bg-background-inverse-primary h-[34px] flex items-center justify-center rounded-full text-style-medium-500 px-4 py-[7px] text-text-inverse-primary cursor-pointer hover:bg-background-inverse-disabled">
					{{ t(`home.text144`) }}
				</div>
				<div
					@click="router.push('/buy-coin/quick/buy')"
					class="ml-3 rounded-full h-[34px] flex items-center justify-center text-style-medium-500 border border-border-strong px-4 py-[7px] text-text-primary cursor-pointer hover:bg-background-secondary">
					{{ t(`home.text1`) }}
				</div>
				<div
					@click="linkToWithdraw"
					class="ml-3 rounded-full h-[34px] flex items-center justify-center text-style-medium-500 border border-border-strong px-4 py-[7px] text-text-primary cursor-pointer hover:bg-background-secondary">
					{{ t(`my.text158`) }}
				</div>
				<div
					@click="linkToTransfer"
					class="ml-3 rounded-full flex items-center justify-center text-style-medium-500 border border-border-strong px-4 py-[7px] text-text-primary cursor-pointer hover:bg-background-secondary">
					{{ t(`pay.text1`) }}
				</div>
			</div>
		</div>
		<div :class="expandChart ? 'items-end' : 'items-center'" class="flex justify-between">
			<div>
				<div class="text-text-secondary flex items-center">
					<!-- <div class="underline decoration-dashed decoration-text-tertiary underline-offset-4"> -->
					<span class="text-style-body-400">{{ t(`my.text141`) }}</span>
					<!-- </div> -->
					<div class="ml-1" @click="() => assetsStore.setIsShowAssets(!assetsStore.isShowAssets)">
						<base-icon
							v-if="assetsStore.isShowAssets"
							:size="16"
							name="my/overview/my-show-assets-icon"></base-icon>
						<base-icon v-else :size="16" name="my/overview/my-hidden-assets-icon"></base-icon>
					</div>
				</div>
				<div class="mt-2 flex items-end">
					<div class="text-text-primary text-style-h-2-700">
						{{ assetsStore.isShowAssets ? amountTotal : '******' }}
					</div>
					<div class="ml-2 flex mb-1">
						<base-dropdown
							v-model="currentCurrency"
							popoverContainerClass="!-bottom-[5px] -right-[10px]"
							v-model:show="expand"
							:options="currencyList"
							width="70px"
							@select="selectCurrency">
							<div class="flex items-center cursor-pointer">
								<span class="text-style-medium-500 text-text-primary">{{ currentCurrency }}</span>
								<base-icon
									:class="[expand ? 'rotate-180' : '']"
									:size="16"
									:fill-class="'text-text-tertiary'"
									name="header/header-down-icon"></base-icon>
							</div>
						</base-dropdown>
					</div>
				</div>
				<div class="mt-2 flex items-center">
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
					<div class="text-style-medium-400" :class="setPnlClass(pnlAmount, 'text-text-secondary')">
						{{ assetsStore.isShowAssets ? pnlAmount : '****' }}
						({{ assetsStore.isShowAssets ? assetsStore.overViewInfo.pnlRate : '**' }})
					</div>
				</div>
			</div>
			<div v-show="!expandChart" class="w-[18vw] min-w-[265px] h-[188px] relative">
				<div v-if="isLineLoading" class="absolute w-full h-full flex justify-center items-center">
					<LottieIcon />
				</div>
				<div ref="chart" class="w-full h-full"></div>
				<div
					@click="handleExpandChart"
					v-if="!isLineLoading && lineXValue.length !== 0"
					class="absolute w-[40px] h-[16px] bg-border-subtle flex justify-center items-center bottom-0 right-1/2 translate-x-1/2 cursor-pointer rounded-b-[4px]">
					<base-icon
						:class="[expandChart ? 'rotate-180' : '']"
						:size="16"
						:fill-class="'text-text-tips'"
						name="header/header-down-icon"></base-icon>
				</div>
			</div>
			<div v-show="expandChart" class="flex p-[2px] bg-background-tertiary rounded-full">
				<div
					@click="hanldeLineType(item.value)"
					v-for="item in dateType"
					:key="item.value"
					class="py-[4px] px-[10.5px] text-style-small-500 rounded-full cursor-pointer"
					:class="
						state.lineType === item.value
							? 'bg-background-primary text-text-primary'
							: 'text-text-tertiary'
					">
					{{ item.label }}
				</div>
			</div>
		</div>
		<!-- 展开折线图 -->
		<div v-show="expandChart" class="w-full h-[184px] relative">
			<div ref="bigChart" class="w-full h-full"></div>
			<div
				@click="handleExpandChart"
				class="absolute w-[40px] h-[16px] bg-border-subtle flex justify-center items-center bottom-0 right-1/2 translate-x-1/2 cursor-pointer rounded-b-[4px]">
				<base-icon
					:class="[expandChart ? 'rotate-180' : '']"
					:size="16"
					:fill-class="'text-text-tips'"
					name="header/header-down-icon"></base-icon>
			</div>
		</div>
		<!-- 无资产 -->
		<div
			v-if="!hasAsset"
			class="p-[24px] w-full min-h-[160px] border border-border-subtle rounded-[16px] mt-[40px]">
			<h3 class="text-style-h-3-700 text-text-primary mb-[24px]">{{ t('my.text427') }}</h3>
			<div
				@click="linkToDeposit"
				@mouseenter="hoverArrow = true"
				@mouseleave="hoverArrow = false"
				class="w-[50%] min-h-[160px] border border-border-strong hover:border-border-input rounded-[12px] p-[16px] cursor-pointer">
				<div class="flex justify-between items-center mb-[16px]">
					<BaseIcon name="my/newAssetPlus" :size="40" class="text-text-primary" />
					<BaseIcon
						v-if="hoverArrow"
						name="right-arrow-icon"
						:size="24"
						class="text-text-primary" />
				</div>
				<h5 class="text-style-h-5-700 text-text-primary mb-[8px]">{{ t('home.text144') }}</h5>
				<div class="text-style-medium-400 text-text-primary">
					{{ t('my.text428') }}
				</div>
			</div>
			<!-- <div class="mb-[16px] mt-[24px] flex justify-between items-center">
				<div class="text-style-h-5-700 text-text-primary">{{ t('my.text429') }}</div>
				<div @click="router.push('/buy-coin/quick/buy')" class="flex items-center cursor-pointer">
					<span class="text-style-medium-500 text-text-primary">{{ t('pay.text34') }}</span>
					<base-icon
						:size="16"
						class="-rotate-90"
						fill-class="text-text-primary"
						name="header/header-down-icon"></base-icon>
				</div>
			</div> -->
			<!-- 充值方式 -->
			<!-- <swiper :space-between="16" slides-per-view="auto">
				<swiper-slide
					v-for="(item, index) in currencies"
					@mouseenter="item.hover = true"
					@mouseleave="item.hover = false"
					@click="router.push({ path: '/buy-coin/quick/buy', query: { currency: item.currency } })"
					:key="index"
					class="h-[132px] !w-[376px] p-[16px] rounded-[12px] border border-border-strong hover:border-border-input cursor-pointer">
					<div class="flex justify-between items-center">
						<div class="flex items-center">
							<img :src="item.icon" class="w-10 h-10" />
							<div class="ml-[8px]">
								<div class="text-style-h-5-700 text-text-primary">{{ item.currency }}</div>
								<div class="text-style-small-400 text-text-secondary">{{ item.countryName }}</div>
							</div>
						</div>
						<div v-if="item.hover">
							<BaseIcon name="right-arrow-icon" :size="24" class="text-text-primary" />
						</div>
					</div>
					<div class="mt-[16px]">
						<div class="text-style-medium-400 text-text-primary">
							{{ item.rate }} {{ item.currency }} ≈ 1 USDT
						</div>
						<div class="flex">
							<BaseIcon name="my/visa" :size="20" />
							<BaseIcon name="my/master" :size="20" class="mx-[4px]" />
							<BaseIcon name="my/applePay" :size="20" />
						</div>
					</div>
				</swiper-slide>
			</swiper> -->
		</div>
		<!-- 有资产 -->
		<div v-else>
			<!-- 账户类别 -->
			<div :class="expandChart ? 'mt-[24px]' : 'mt-[40px]'">
				<h5 class="text-style-h-5-700 text-text-primary mb-[16px]">{{ t(`home.text27`) }}</h5>
				<div class="flex flex-wrap justify-between gap-[16px]">
					<div
						v-for="(item, index) in accountList"
						:key="index"
						@click="router.push(item.path)"
						class="flex-grow max-w-[calc(32%-16px)] w-[calc(32%-16px)] py-[16px] px-[20px] border border-border-subtle rounded-[12px] cursor-pointer hover:bg-background-secondary">
						<BaseIcon :name="item.logo" :size="40" class="text-text-tertiary" />
						<div class="my-2 text-style-medium-500 text-text-primary">{{ item.name }}</div>
						<div class="mb-[2px] text-style-h-5-700 text-text-primary">
							{{
								assetsStore.isShowAssets
									? roundToNDecimalPlaces(item.amount, 'USDT', 2) + 'USDT'
									: '****'
							}}
						</div>
						<div class="text-style-medium-400 text-text-tertiary">
							{{ assetsStore.isShowAssets ? item.toFiat : '****' }}
						</div>
					</div>
				</div>
			</div>
			<div class="w-full flex flex-wrap justify-between gap-[16px] my-[40px]">
				<!-- 资产信息切换 -->
				<div
					class="flex-grow max-w-[calc(50%-16px)] w-[calc(50%-16px)] h-[320px] p-[24px] border border-border-subtle rounded-[12px] relative">
					<div class="flex justify-between items-center">
						<h5 class="text-style-h-5-700 text-text-primary">{{ t('my.text346') }}</h5>
						<div
							class="flex bg-background-secondary p-[2px] rounded-full text-text-tertiary text-style-small-400">
							<div
								@click="togglePieView('account')"
								:class="assetView === 'account' ? 'bg-border-strong text-text-primary' : ''"
								class="px-[7px] py-[2px] rounded-full cursor-pointer">
								{{ t('home.text27') }}
							</div>
							<div
								@click="togglePieView('coin')"
								:class="assetView === 'coin' ? 'bg-border-strong text-text-primary' : ''"
								class="px-[7px] py-[2px] rounded-full cursor-pointer">
								{{ t('my.text177') }}
							</div>
						</div>
					</div>
					<div
						v-if="isPieLoading"
						class="absolute w-full h-[calc(100%-48px)] flex justify-center items-center">
						<LottieIcon />
					</div>
					<div class="flex justify-between items-center w-full mt-[16px]">
						<!-- 饼图 -->
						<div class="w-1/2">
							<div ref="accountPie" class="w-full h-[232px]"></div>
						</div>
						<!-- 信息 -->
						<div v-if="!isPieLoading" class="w-1/2">
							<div v-if="assetView === 'account'">
								<div
									@mouseover="handleMouseOver(item)"
									@mouseout="handleMouseOut(item)"
									v-for="(item, index) in accountPecent"
									:key="index"
									:class="highlightIndex === index ? 'bg-background-secondary' : ''"
									class="mb-[8px] w-full flex justify-between rounded-full text-style-medium-400 text-text-secondary hover:bg-background-secondary py-[2px] px-3 cursor-pointer">
									<div class="flex items-center">
										<div
											class="w-2 h-2 mr-2"
											:style="`background-color: ${item.itemStyle.color}`"></div>
										<span>{{ item.name }}</span>
									</div>
									<div v-if="item.value > 0 && item.value < 0.01">
										{{ assetsStore.isShowAssets ? '< 0.01%' : '****' }}
									</div>
									<div v-else>
										{{ assetsStore.isShowAssets ? formatNum(item.value, '', 2) + '%' : '****' }}
									</div>
								</div>
							</div>
							<div v-else>
								<div
									@mouseover="handleMouseOver(item)"
									@mouseout="handleMouseOut(item)"
									v-for="(item, index) in coinPercent"
									:key="index"
									:class="highlightIndex === index ? 'bg-background-secondary' : ''"
									class="mb-[8px] w-full flex justify-between rounded-full text-style-medium-400 text-text-secondary hover:bg-background-secondary py-[2px] px-3 cursor-pointer">
									<div class="flex items-center">
										<div
											class="w-2 h-2 mr-2"
											:style="`background-color: ${item.itemStyle.color}`"></div>
										<span>{{ item.name }}</span>
									</div>
									<div v-if="item.value > 0 && item.value < 0.01">{{ '< 0.01%' }}</div>
									<div v-else>{{ formatNum(item.value, '', 2) }}%</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<!-- 活动 -->
				<div
					class="flex-grow max-w-[calc(50%-16px)] w-[calc(50%-16px)] h-[320px] p-[24px] border border-border-subtle rounded-[12px]">
					<div class="flex justify-between items-center mb-[16px]">
						<h5 class="text-style-h-5-700 text-text-primary">{{ t('my.text347') }}</h5>
						<div @click="linkToHistory" class="flex items-center cursor-pointer">
							<span class="text-style-medium-500 text-text-primary">{{ t('pay.text34') }}</span>
							<BaseIcon
								name="header/header-down-icon"
								:size="16"
								class="text-text-primary -rotate-90" />
						</div>
					</div>
					<!-- 列表 -->
					<div v-if="isFetchingHistory" class="w-full h-full flex justify-center items-center">
						<LottieIcon />
					</div>
					<div v-else class="w-full h-full">
						<div
							v-if="state.recentTableData.length"
							class="h-[232px] w-full overflow-y-auto scrollHidden">
							<div
								v-for="(item, index) in state.recentTableData"
								:key="index"
								class="flex justify-between rounded-lg items-center h-[56px] mb-[4px] py-[9px] px-[8px] cursor-pointer hover:bg-background-secondary">
								<div class="flex">
									<div class="mr-[8px] relative w-[32px] h-[32px]">
										<img :src="getCoin(item.symbol)" class="w-[32px] h-[32px]" />
										<BaseIcon
											:name="item.type === 1 ? 'my/deposit' : 'my/withdrawal'"
											:size="12"
											class="absolute bottom-0 right-0 text-text-inverse-primary" />
									</div>
									<div>
										<div class="text-style-medium-700 text-text-primary">
											{{ item.type === 1 ? t('home.text144') : t(`pay.text12`) }}
										</div>
										<div
											class="text-style-small-400 text-text-tertiary mt-0.5 border border-border-subtle rounded-full px-[6px]">
											{{ item.type === 1 ? t('pay.text3') : t('pay.text2') }} {{ t('my.text331') }}
										</div>
									</div>
								</div>
								<div class="text-right">
									<div class="text-style-medium-700 text-text-primary">
										{{
											assetsStore.isShowAssets
												? (item.type === 1 ? '+' : '-') + item.amount + ' ' + item.symbol
												: '****'
										}}
									</div>
									<div class="text-style-small-400 text-text-tertiary mt-0.5">
										{{ dateTimeFormat(item.createdAt) }}
									</div>
									<div class="flex items-center justify-end">
										<!-- <div class="mr-1 w-[5px] h-[5px] rounded-full bg-text-tertiary"></div> -->
										<!-- <div class="text-style-small-400 text-text-tertiary">
											{{ item.status_text }}
										</div> -->
									</div>
								</div>
							</div>
						</div>
						<div v-else class="w-full h-full flex justify-center items-center"><Empty /></div>
					</div>
				</div>
			</div>
		</div>
		<!-- banner展示 -->
		<div class="mt-[40px] flex flex-wrap gap-[16px] mb-[10px]">
			<h5
				class="flex-grow max-w-[calc(50%-16px)] w-[calc(50%-16px)] text-style-h-5-700 text-text-primary">
				{{ t('my.text348') }}
			</h5>
			<h5
				class="flex-grow max-w-[calc(50%-16px)] w-[calc(50%-16px)] text-style-h-5-700 text-text-primary">
				{{ t('my.text351') }}
			</h5>
		</div>
		<div class="flex flex-wrap gap-[16px] mb-[32px]">
			<div class="flex-grow max-w-[calc(50%-16px)] w-[calc(50%-16px)]">
				<!-- <div class="text-style-h-5-700 text-text-primary mb-[10px]">{{ t('my.text348') }}</div> -->
				<div
					@click="router.push('/proof-of-reserve')"
					class="bg-background-blue-soft h-full px-[24px] py-[31px] rounded-[12px] flex justify-between items-center cursor-pointer">
					<div class="flex-1">
						<h5 class="text-style-h-5-700 text-text-primary mb-2">{{ t('my.text349') }}</h5>
						<p class="text-style-medium-400 text-text-secondary">{{ t('my.text350') }}</p>
					</div>
					<div class="ml-[24px] w-[88px] h-[88px] pt-[8px] pb-[16px] pl-[7px] pr-[10px]">
						<BaseIcon
							name="my/balance"
							:size="70"
							class="text-text-inverse-primary !cursor-default" />
					</div>
				</div>
			</div>
			<div class="flex-grow max-w-[calc(50%-16px)] w-[calc(50%-16px)]">
				<!-- <div class="text-style-h-5-700 text-text-primary mb-[10px]">{{ t('my.text351') }}</div> -->
				<n-carousel
					:key="carouselKey"
					autoplay
					draggable
					class="h-full rounded-[12px] cursor-pointer overflow-hidden">
					<div
						@click="router.push('/welfare-center')"
						class="w-full h-full overflow-hidden border-0 bg-function-brand-light2-background px-[24px] py-[31px] rounded-[12px] flex justify-between items-center">
						<div>
							<h5 class="text-style-h-5-700 text-text-primary">{{ t('my.text353') }}</h5>
							<h5 class="text-style-h-5-700 text-text-primary">
								{{ t('my.text354') }}
								<span class="text-text-brand">5,000+ USDT</span>
							</h5>
						</div>
						<div>
							<base-icon
								:name="theme.value === 'light' ? 'login/illustration' : 'login/illustration_dark'"
								:size="88"
								class="mx-auto"></base-icon>
						</div>
					</div>
					<div
						@click="router.push('/my/rebate')"
						class="w-full h-full overflow-hidden border-0 bg-background-purple-soft px-[24px] py-[31px] rounded-[12px] flex justify-between items-center">
						<div>
							<h5 class="text-style-h-5-700 text-text-primary">{{ t('my.text352') }}</h5>
						</div>
						<div>
							<BaseIcon name="my/rebateBanner" :size="88" class="!cursor-default" />
						</div>
					</div>
					<template #dots="{ total, currentIndex, to }">
						<ul class="flex absolute bottom-[16px] left-[24px]">
							<li
								v-for="index of total"
								:key="index"
								class="w-[24px] h-[4px] bg-background-inverse-primary mr-[3px] cursor-pointer rounded-[4px]"
								:class="{ ['!w-[8px] h-[4px] !bg-text-disabled']: currentIndex === index - 1 }"
								@click="to(index)" />
						</ul>
					</template>
				</n-carousel>
			</div>
		</div>
	</div>
	<!-- 手机视窗 -->
	<div class="web:hidden w-[100vw]">
		<div class="px-[16px] pt-[16px]">
			<div class="text-style-medium-400 text-text-secondary flex items-center">
				{{ t(`my.text141`) }}
				<div class="ml-1" @click="() => assetsStore.setIsShowAssets(!assetsStore.isShowAssets)">
					<base-icon
						v-if="assetsStore.isShowAssets"
						:size="16"
						name="my/overview/my-show-assets-icon"></base-icon>
					<base-icon v-else :size="16" name="my/overview/my-hidden-assets-icon"></base-icon>
				</div>
			</div>
			<div class="flex items-end flex-wrap">
				<div class="text-text-primary max-w-full text-wrap !break-words text-style-h-3-700 mr-2">
					{{ assetsStore.isShowAssets ? amountTotal : '******' }}
				</div>
				<div class="flex mb-1">
					<base-dropdown
						v-model="currentCurrency"
						:options="currencyList"
						v-model:show="expand"
						width="70px"
						@select="selectCurrency">
						<div class="flex items-center">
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
			</div>
			<div class="flex items-center flex-wrap">
				<n-popover
					trigger="hover"
					class="!p-[10px] !bg-background-tooltip"
					arrow-class="!bg-background-tooltip">
					<template #trigger>
						<div
							class="text-text-secondary text-style-medium-400 mr-1 underline decoration-dashed decoration-text-tertiary underline-offset-4 cursor-pointer">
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
					({{ assetsStore.isShowAssets ? assetsStore.overViewInfo.pnlRate : '**' }})
				</div>
			</div>
		</div>
		<!-- 按钮 -->
		<div class="flex flex-wrap gap-3 items-center w-[100%] my-[24px] px-[16px]">
			<div
				@click="linkToDeposit"
				class="bg-background-inverse-primary flex items-center rounded-full text-style-medium-500 px-[8px] py-[4px] text-text-inverse-primary whitespace-nowrap">
				<div class="min-w-10 h-auto text-center cursor-pointer">
					{{ t(`home.text144`) }}
				</div>
			</div>
			<div
				@click="router.push('/buy-coin/quick/buy')"
				class="bg-background-primary rounded-full border border-border-strong flex items-center text-style-medium-500 px-[8px] py-[4px] text-text-primary whitespace-nowrap">
				<div class="min-w-10 h-auto text-center cursor-pointer">
					{{ t(`home.text1`) }}
				</div>
			</div>
			<div
				@click="linkToWithdraw"
				class="bg-background-primary rounded-full border border-border-strong flex items-center text-style-medium-500 px-[8px] py-[4px] text-text-primary whitespace-nowrap">
				<div class="min-w-10 h-auto text-center cursor-pointer">
					{{ t(`my.text158`) }}
				</div>
			</div>
			<div
				@click="linkToTransfer"
				class="bg-background-primary rounded-full border border-border-strong flex items-center text-style-medium-500 px-[8px] py-[4px] text-text-primary whitespace-nowrap">
				<div class="min-w-10 h-auto text-center cursor-pointer">
					{{ t(`pay.text1`) }}
				</div>
			</div>
		</div>
		<!-- 有资产展示 -->
		<template v-if="hasAsset">
			<!-- 折线图 -->
			<div class="px-[16px] relative">
				<div v-if="isLineLoading" class="absolute w-full h-full flex justify-center items-center">
					<LottieIcon />
				</div>
				<div v-if="!isLineLoading" class="flex">
					<div class="flex bg-background-tertiary rounded-full p-0.5">
						<div
							@click="hanldeLineType(item.value)"
							v-for="item in dateType"
							:key="item.value"
							class="py-[4px] px-[10.5px] text-style-small-500 rounded-full cursor-pointer"
							:class="
								state.lineType === item.value
									? 'bg-background-primary text-text-primary'
									: 'text-text-tertiary'
							">
							{{ item.label }}
						</div>
					</div>
				</div>
				<div ref="chartPh" class="w-full h-[160px]"></div>
			</div>
			<!-- 账号 -->
			<h5 class="text-style-h-5-700 text-text-primary p-4 pt-10">{{ t(`home.text27`) }}</h5>
			<div class="flex flex-wrap justify-between px-4">
				<div
					v-for="(item, index) in accountList"
					:key="index"
					@click="router.push(item.path)"
					:class="index < 2 ? 'mb-2' : ''"
					class="p-[16px] w-[calc(50%-4px)] border border-border-subtle rounded-[12px] cursor-pointer hover:bg-background-secondary">
					<BaseIcon :name="item.logo" :size="40" class="text-text-tertiary" />
					<div class="my-2 text-style-medium-500 text-text-primary">{{ item.name }}</div>
					<div class="mb-[2px] text-style-medium-700 text-text-primary">
						{{
							assetsStore.isShowAssets
								? roundToNDecimalPlaces(item.amount, 'USDT', 2) + 'USDT'
								: '****'
						}}
					</div>
					<div class="text-style-medium-400 text-text-tertiary">
						{{ assetsStore.isShowAssets ? item.toFiat : '****' }}
					</div>
				</div>
			</div>
			<!-- 资产信息切换 -->
			<div class="px-[16px] mb-6 mt-10">
				<div class="border border-border-subtle rounded-[12px] p-4 pb-[40px] relative">
					<div class="flex justify-between items-center">
						<h5 class="text-style-h-5-700 text-text-primary">{{ t('my.text346') }}</h5>
						<div
							class="flex bg-background-secondary p-[2px] rounded-full text-text-tertiary text-style-small-400">
							<div
								@click="togglePieView('account')"
								:class="assetView === 'account' ? 'bg-border-strong text-text-primary' : ''"
								class="px-[6px] py-[2px] rounded-full cursor-pointer">
								{{ t('home.text27') }}
							</div>
							<div
								@click="togglePieView('coin')"
								:class="assetView === 'coin' ? 'bg-border-strong text-text-primary' : ''"
								class="px-[7px] py-[2px] rounded-full cursor-pointer">
								{{ t('my.text177') }}
							</div>
						</div>
					</div>
					<div
						v-if="isPieLoading"
						class="absolute w-full h-[calc(100%-40px)] flex justify-center items-center">
						<LottieIcon />
					</div>
					<!-- 饼图 -->
					<div class="pt-4 w-[100%]">
						<div ref="accountPiePh" class="w-[100%] h-[220px] mb-6"></div>
						<div v-if="!isPieLoading" class="w-full">
							<div v-if="assetView === 'account'">
								<div
									@click="handleClickLegend(item)"
									v-for="(item, index) in accountPecent"
									:key="index"
									:class="highlightIndex === index ? 'bg-background-secondary' : ''"
									class="mb-[8px] w-full flex justify-between rounded-full text-style-medium-400 text-text-secondary hover:bg-background-secondary py-[2px] px-3 cursor-pointer">
									<div class="flex items-center">
										<div
											class="w-2 h-2 mr-2"
											:style="`background-color: ${item.itemStyle.color}`"></div>
										<span>{{ item.name }}</span>
									</div>
									<div v-if="item.value > 0 && item.value < 0.01">
										{{ assetsStore.isShowAssets ? '< 0.01%' : '****' }}
									</div>
									<div v-else>
										{{ assetsStore.isShowAssets ? formatNum(item.value) + '%' : '****' }}
									</div>
								</div>
							</div>
							<div v-else>
								<div
									@click="handleClickLegend(item)"
									v-for="(item, index) in coinPercent"
									:key="index"
									class="mb-[8px] w-full flex justify-between rounded-full text-style-medium-400 text-text-secondary hover:bg-background-secondary py-[2px] px-3 cursor-pointer">
									<div class="flex items-center">
										<div
											class="w-2 h-2 mr-2"
											:style="`background-color: ${item.itemStyle.color}`"></div>
										<span>{{ item.name }}</span>
									</div>
									<div v-if="item.value > 0 && item.value < 0.01">{{ '< 0.01%' }}</div>
									<div v-else>{{ formatNum(item.value, '', 2) }}%</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="px-[16px]">
				<div class="border border-border-subtle rounded-[12px] h-[320px] p-4">
					<div class="flex justify-between items-center mb-[16px]">
						<h5 class="text-style-h-5-700 text-text-primary">{{ t('my.text347') }}</h5>
						<div @click="linkToHistory" class="flex items-center cursor-pointer">
							<span class="text-style-medium-500 text-text-primary">{{ t('pay.text34') }}</span>
							<BaseIcon
								name="header/header-down-icon"
								:size="16"
								class="text-text-primary -rotate-90" />
						</div>
					</div>
					<!-- 列表 -->
					<div v-if="isFetchingHistory" class="flex justify-center items-center w-full h-full">
						<LottieIcon />
					</div>
					<div v-else class="w-full h-full">
						<div
							v-if="state.recentTableData.length"
							class="h-[248px] w-full overflow-y-auto scrollHidden">
							<div
								v-for="(item, index) in state.recentTableData"
								:key="index"
								class="flex justify-between rounded-lg items-center h-[56px] mb-[4px] py-[9px] px-[8px] cursor-pointer hover:bg-background-secondary">
								<div>
									<div class="text-style-medium-700 text-text-primary">
										{{ item.type === 1 ? t('home.text144') : t(`pay.text12`) }}
									</div>
									<div
										class="text-style-small-400 text-text-tertiary mt-0.5 border border-border-subtle rounded-full px-[6px]">
										{{ item.type === 1 ? t('pay.text3') : t('pay.text2') }} {{ t('my.text331') }}
									</div>
								</div>

								<div class="text-right">
									<div class="text-style-medium-700 text-text-primary">
										{{
											assetsStore.isShowAssets
												? (item.type === 1 ? '+' : '-') + item.amount + ' ' + item.symbol
												: '****'
										}}
									</div>
									<div class="text-style-small-400 text-text-tertiary mt-0.5">
										{{ dateTimeFormat(item.createdAt) }}
									</div>
								</div>
							</div>
						</div>
						<div v-else class="flex justify-center items-center w-full h-full"><Empty /></div>
					</div>
				</div>
			</div>
		</template>
		<!-- 无资产展示 -->
		<div class="px-4 py-8" v-else>
			<div class="text-style-h-4-700 text-text-primary">{{ t('my.text427') }}</div>
			<div
				@click="linkToDeposit"
				class="border border-border-strong rounded-[12px] px-[16px] py-[24px] my-[24px] cursor-pointer">
				<div class="flex justify-between items-center mb-[16px]">
					<BaseIcon name="my/newAssetPlus" :size="40" class="text-text-primary" />
					<BaseIcon name="right-arrow-icon" :size="24" class="text-text-primary" />
				</div>
				<div class="text-style-h-5-700 text-text-primary mb-[8px]">{{ t('home.text144') }}</div>
				<div class="text-style-medium-400 text-text-primary">
					{{ t('my.text428') }}
				</div>
			</div>
			<div class="mb-[16px] mt-[24px] flex justify-between items-center">
				<div class="text-style-body-700 text-text-primary">{{ t('my.text429') }}</div>
				<div @click="router.push('/buy-coin/quick/buy')" class="flex items-center cursor-pointer">
					<span class="text-style-medium-500 text-text-primary">{{ t('pay.text34') }}</span>
					<base-icon
						:size="16"
						class="-rotate-90"
						fill-class="text-text-primary"
						name="header/header-down-icon"></base-icon>
				</div>
			</div>
			<!-- 充值方式 -->
			<swiper :space-between="8" slides-per-view="auto" class="custom-swiper">
				<swiper-slide
					v-for="(item, index) in currencies"
					@click="router.push({ path: '/buy-coin/quick/buy', query: { currency: item.currency } })"
					:key="index"
					class="!h-auto !w-[160px] flex flex-col justify-between p-[8px] rounded-[8px] border border-border-strong cursor-pointer">
					<div class="flex items-center">
						<img :src="item.icon" class="w-8 h-8" />
						<div class="ml-[8px]">
							<div class="text-style-body-700 text-text-primary">{{ item.currency }}</div>
							<div class="text-style-small-400 text-text-secondary">{{ item.countryName }}</div>
						</div>
					</div>
					<div class="mt-[8px]">
						<div class="text-style-small-400 text-text-primary">
							{{ item.rate }} {{ item.currency }} ≈ 1 USDT
						</div>
						<div class="flex">
							<BaseIcon name="my/visa" :size="20" />
							<BaseIcon name="my/master" :size="20" class="mx-[4px]" />
							<BaseIcon name="my/applePay" :size="20" />
						</div>
					</div>
				</swiper-slide>
			</swiper>
		</div>
		<div class="px-4 mt-8">
			<div class="text-style-h-5-700 text-text-primary mb-[12px]">{{ t('my.text348') }}</div>
			<div
				@click="router.push('/proof-of-reserve')"
				class="bg-background-blue-soft p-4 rounded-[12px] flex justify-between items-center">
				<div class="flex-1">
					<h5 class="text-style-h-5-700 text-text-primary mb-2">{{ t('my.text349') }}</h5>
					<p class="text-style-medium-400 text-text-secondary">{{ t('my.text350') }}</p>
				</div>
				<div class="ml-[16px]">
					<BaseIcon
						name="my/balance"
						:size="64"
						class="text-text-inverse-primary !cursor-default" />
				</div>
			</div>
		</div>
		<div class="px-4 my-8">
			<h5 class="text-style-h-5-700 text-text-primary mb-[12px]">{{ t('my.text351') }}</h5>
			<n-carousel
				:key="theme.value"
				autoplay
				draggable
				class="h-[124px] rounded-[12px] cursor-pointer">
				<div
					@click="router.push('/welfare-center')"
					class="w-full h-full overflow-hidden border-0 p-[16px] flex justify-between items-center bg-function-brand-light2-background">
					<div>
						<div class="text-style-body-700 text-text-primary">{{ t('my.text353') }}</div>
						<div class="text-style-body-700 text-text-primary">
							{{ t('my.text354') }}
							<span class="text-text-brand">5,000+ USDT</span>
						</div>
					</div>
					<div>
						<!-- <BaseIcon
							:name="theme.value === 'dark' ? 'my/Welfare_dark' : 'my/WelfareBanner'"
							:size="64"
							class="!cursor-default" /> -->
						<base-icon
							:name="theme.value === 'light' ? 'login/illustration' : 'login/illustration_dark'"
							:size="88"
							class="mx-auto"></base-icon>
					</div>
				</div>
				<div
					@click="router.push('/my/rebate')"
					class="w-full h-full overflow-hidden border-0 p-[16px] flex justify-between items-center bg-background-purple-soft">
					<div>
						<div class="text-style-body-700 text-text-primary">{{ t('my.text352') }}</div>
					</div>
					<div>
						<BaseIcon name="my/rebateBanner" :size="64" class="!cursor-default" />
					</div>
				</div>
				<template #dots="{ total, currentIndex, to }">
					<ul class="flex absolute bottom-[16px] left-[24px]">
						<li
							v-for="index of total"
							:key="index"
							class="w-[24px] h-[4px] bg-background-inverse-primary mr-[3px] cursor-pointer rounded-[4px]"
							:class="{ ['!w-[8px] h-[4px] !bg-text-disabled']: currentIndex === index - 1 }"
							@click="to(index - 1)" />
					</ul>
				</template>
			</n-carousel>
		</div>
	</div>
	<TransferPop
		v-model:show="state.transferPopShow"
		@confirm="transferSuccess"
		:from="'wallet'"
		:to="transferTo"></TransferPop>
	<withdrawPopup
		ref="withdrawPopupRef"
		v-model="isModel"
		:error-text="t('my.text467')"
		@resetErrTxt="''"></withdrawPopup>
</template>

<style scoped lang="scss">
.ph-tabs::v-deep {
	.n-tabs-nav--line-type {
		border-bottom: 1px solid var(--color-border-gutter);
		.n-tabs-nav-scroll-wrapper {
			padding: 0 16px;
		}
	}
}
.tabClass {
	:deep(.n-tabs-tab-pad) {
		width: 32px;
	}
}
.custom-swiper {
	:deep(.swiper-wrapper) {
		align-items: stretch;
	}
}
.tooltipBox {
	.tooltipName {
		text-align: center;
		font-family: 'HarmonyOS Sans SC';
		font-size: 10px;
		font-style: normal;
		font-weight: 400;
		line-height: 12px;
	}
	.tooltipValue {
		text-align: center;
		font-family: 'HarmonyOS Sans SC';
		font-size: 14px;
		font-style: normal;
		font-weight: 700;
		line-height: 20px;
	}
}
</style>
