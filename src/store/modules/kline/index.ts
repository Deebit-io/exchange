import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { candleTypeEnums } from '@/enums/kline-enum'
import { getThemeClass } from '@/utils/theme'
import { useWindowResize } from '@/hooks/useWindowResize'
import { app } from '@/main.ts'
import { getItem, setItem } from '@/utils/storage'
import { klineStorageEnum } from '@/enums/storageKey-enum'
export const useKlineStore = defineStore('kline-store', () => {
	const t = app.config.globalProperties.$t
	const lastTimeS = ref(
		getItem(klineStorageEnum?.lastTimeS) || {
			value: '15min',
			key: '15',
			name: 'dateAction.fifteenMin'
		}
	) //选择时间
	const studyTemplate = ref(getItem(klineStorageEnum?.studyTemplate) || null)
	const tvIndicator = ref(['Moving Average', 'Volume', 'Moving Average Channel'])
	const chartType = ref(1) // 1=K线 2=echart图
	const priceType = ref(getItem(klineStorageEnum?.priceType) || 1)
	const priceDropdownOptions = computed(() => {
		return [
			{ id: 1, text: t('my.text194') },
			{ id: 2, text: t('sfutures.text34') },
			{ id: 3, text: t('futures.txt167') }
		]
	})
	const priceDropdownData = computed(() => {
		return priceDropdownOptions.value.find((item) => item.id === priceType.value)
	})
	function setHeight() {
		const { isWeb } = useWindowResize()
		if (!isWeb.value) {
			return {
				minHeight: `${284 + 100 * subActive?.value.length || 0}px`,
				height: `${284 + 100 * subActive?.value.length || 0}px`
			}
		} else {
			return {
				height: `${515}px`
			}
		}
	}

	// 显示样式
	const candleType = ref(getItem(klineStorageEnum?.candleType) || 'candle_solid')
	// 时间选择
	const timeArr = ref([
		{ value: '1min', key: '1', name: 'dateAction.time', isArea: 1 },
		{
			value: '1min',
			key: '1',
			name: 'dateAction.oneMin'
		},
		{
			value: '5min',
			key: '5',

			name: 'dateAction.fiveMin'
		},
		{
			value: '15min',
			key: '15',
			name: 'dateAction.fifteenMin'
		},
		{
			value: '30min',
			key: '30',
			name: 'dateAction.thirtyMin'
		},
		{
			value: '60min',
			key: '60',
			name: 'dateAction.oneHour'
		},
		{
			value: '4h',
			key: '240',
			name: 'dateAction.fourHour'
		},
		{
			value: '1day',
			key: '1D',
			name: 'dateAction.day'
		},
		{
			value: '1week',
			key: '1W',
			name: 'dateAction.week'
		},
		{
			value: '1month',
			key: '1M',
			name: 'dateAction.oneMon'
		}
	])
	// k线时间数组
	const resolutions = ['1', '5', '15', '30', '60', '240', '1D', '1W', '1M']
	const resolutionsKey = {
		'1min': '1',
		'5min': '5',
		'15min': '15',
		'30min': '30',
		'60min': '60',
		'4h': '240',
		'1day': '1D',
		'1week': '1W',
		'1month': '1M'
	}
	//主图指标
	const mainIndicators = ['MA', 'BOLL']
	// 主图已选择指标
	const mainActive = ref(getItem(klineStorageEnum?.mainActive) || (['MA'] as any[]))
	//副图指标
	const subIndicators = ['VOL', 'MACD', 'RSI', 'KDJ', 'WR']
	const subIndicatorsKey: any = {
		VOL: 'Volume',
		MACD: 'MACD',
		RSI: 'Relative Strength Index',
		KDJ: 'Stochastic',
		WR: 'Williams %R'
	}
	// 副图已选择指标
	const subActive = ref(getItem(klineStorageEnum?.subActive) || (['VOL'] as any[]))
	// 切换k线样式
	function setAreaActive(data: any) {
		console.log(11111)
		if (data) {
			if (
				(candleType.value === candleTypeEnums.area && !lastTimeS.value.isArea) ||
				lastTimeS.value.isArea === 1
			) {
				data.chart().setChartType(2) // 切换k线
				data.chart().setResolution(lastTimeS.value.key)
			} else {
				data.chart().setChartType(1) // 切换k线
				data.chart().setResolution(lastTimeS.value.key)
			}
		}
	}
	// 缓存指标
	function setStudies(data: any) {
		if (data) {
			const options = {}
			studyTemplate.value = data.activeChart().createStudyTemplate(options)
			setItem(klineStorageEnum.studyTemplate, studyTemplate.value)
		}
	}
	// 设置指标
	function setIndicator(data: any) {
		if (studyTemplate.value) {
			data.activeChart().applyStudyTemplate(studyTemplate.value)
		} else {
			tvIndicator.value.forEach((indicator: string) => {
				data.activeChart().createStudy(indicator, false, false, [])
			})
		}
	}
	// 设置主图
	function setMainActive(data: any) {
		if (data) {
			const mainActiveArr = mainActive.value
			const getIndicator = data.chart().getAllStudies()
			const bollIndicator: any = []
			const maIndicator: any = []
			getIndicator.forEach((item: any) => {
				if (item.name === 'Bollinger Bands') {
					bollIndicator.push(item)
				}
				if (item.name === 'Moving Average') {
					maIndicator.push(item)
				}
			})
			if (mainActiveArr.includes('BOLL') && bollIndicator.length === 0) {
				data
					.chart()
					.createStudy('Bollinger Bands', !1, !1, [7], null, { 'plot.color': 'rgb(118,32,99)' })
			} else if (!mainActiveArr.includes('BOLL')) {
				if (bollIndicator.length > 0) {
					bollIndicator.forEach((indicator: any) => {
						data.chart().removeEntity(indicator.id)
					})
				}
			}
			if (mainActiveArr.includes('MA') && maIndicator.length === 0) {
				data.activeChart().createStudy(
					'Moving Average',
					false,
					false,
					{ length: 7 },
					{
						'plot.color': '#F5CB89'
					}
				)
				data.activeChart().createStudy(
					'Moving Average',
					false,
					false,
					{ length: 25 },
					{
						'plot.color': '#5FCFBF'
					}
				)
				data.activeChart().createStudy(
					'Moving Average',
					false,
					false,
					{ length: 99 },
					{
						'plot.color': '#DD89F5'
					}
				)
			} else if (!mainActiveArr.includes('MA')) {
				if (maIndicator.length > 0) {
					maIndicator.forEach((indicator: any) => {
						data.chart().removeEntity(indicator.id)
					})
				}
			}
		}
	}
	// 设置副图
	function setSubActive(data: any) {
		if (data) {
			const subActiveArr = subActive.value
			// 取差集 删除未选中的副图
			const sub = [...subIndicators].filter((x) => [...subActiveArr].every((y) => y !== x))
			const getIndicator = data.chart().getAllStudies()
			if (sub && sub.length) {
				for (const name of sub) {
					const hasIndicator: any = []
					getIndicator.forEach((item: any) => {
						if (item.name === subIndicatorsKey[name]) {
							hasIndicator.push(item)
						}
					})
					if (hasIndicator.length > 0) {
						hasIndicator.forEach((indicator: any) => {
							data.chart().removeEntity(indicator.id)
						})
					}
				}
			}
			if (subActiveArr && subActiveArr.length > 0) {
				// false ：是否在同一个图层
				for (const name of subActiveArr) {
					const hasIndicator = getIndicator.some((item: any) => {
						return item.name === subIndicatorsKey[name]
					})
					if (!hasIndicator) {
						switch (name) {
							case 'EMA':
								data.chart().createStudy(subIndicatorsKey[name], !1, !1, [7], null, {})
								data.chart().createStudy(subIndicatorsKey[name], !1, !1, [25], null, {})
								data.chart().createStudy(subIndicatorsKey[name], !1, !1, [99], null, {})
								break
							case 'KDJ':
								data.chart().createStudy(subIndicatorsKey[name], !1, !1, [7], null, {
									'plot.color': 'rgb(118,32,99)'
								})
								break
							case 'WR':
								data.chart().createStudy(subIndicatorsKey[name], !1, !1, [14], null, {})
								break
							case 'RSI':
								data.chart().createStudy(subIndicatorsKey[name], !1, !1, [6], null, {})
								break
							default:
								data.chart().createStudy(subIndicatorsKey[name], false, false, [], null, {
									id: 'volume' // 可选的 ID，可以用来标识这个指标
								})
								break
						}
					}
				}
			}
		}
	}
	// 切换币对
	function setSymbol(data: any, symbol: string, successCallback?: () => void) {
		console.log(11111, '切换币对')
		if (data) {
			if (
				(candleType.value === candleTypeEnums.area && !lastTimeS.value.isArea) ||
				lastTimeS.value.isArea === 1
			) {
				data.chart().setChartType(2) // 切换k线
			} else {
				data.chart().setChartType(1) // 切换k线
			}
			data.setSymbol(symbol, lastTimeS.value.key, () => {
				successCallback && successCallback()
			})
		}
	}
	// 切换主题颜色
	function setTheme(data: any, theme: string) {
		if (data) {
			data.changeTheme(theme)
			setTimeout(() => {
				setOverrides(data)
			}, 0)
		}
	}
	function setOverrides(data: any) {
		if (data) {
			data.activeChart().applyOverrides({
				'paneProperties.backgroundType': 'solid',
				'paneProperties.background': getThemeClass('#161618', '#ffffff'),
				'paneProperties.vertGridProperties.color': getThemeClass('#252629', '#f3f3f5'),
				'paneProperties.horzGridProperties.color': getThemeClass('#252629', '#f3f3f5'),
				'scalesProperties.lineColor': getThemeClass('#252629', '#f3f3f5'),
				'scalesProperties.showStudyLastValue': false,
				'paneProperties.separatorColor': getThemeClass('#252629', '#f3f3f5'), // 窗格分隔符颜色
				'mainSeriesProperties.candleStyle.upColor': '#2ebd85', // K线上涨时的颜色
				'mainSeriesProperties.candleStyle.borderUpColor': '#2ebd85', // K线上涨时的边框颜色
				'mainSeriesProperties.candleStyle.wickUpColor': '#2ebd85', // K线上涨时的影线颜色
				'mainSeriesProperties.candleStyle.downColor': '#f6465d', // K线下跌时的颜色
				'mainSeriesProperties.candleStyle.borderDownColor': '#f6465d', // K线下跌时的边框颜色
				'mainSeriesProperties.candleStyle.wickDownColor': '#f6465d' // K线下跌时的影线颜色
			})
			data.chart().getSeries().setChartStyleProperties(2, {
				color: '#2ebd85'
			})
		}
	}

	function setLastTimeS(data: any) {
		if (data) {
			data.chart().setResolution(lastTimeS.value.key)
		}
	}
	return {
		lastTimeS,
		resolutions,
		resolutionsKey,
		timeArr,
		chartType,
		priceType,
		mainActive,
		mainIndicators,
		subIndicators,
		subIndicatorsKey,
		subActive,
		candleType,
		setLastTimeS,
		setAreaActive,
		setMainActive,
		setSubActive,
		setSymbol,
		setTheme,
		setOverrides,
		setIndicator,
		setStudies,
		setHeight,
		priceDropdownOptions,
		priceDropdownData
	}
})
