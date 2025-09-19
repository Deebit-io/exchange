<script lang="ts" setup>
import SymbolIcon from '@/components/common/symbol-icon.vue'
import { computed, h, onMounted, reactive, ref, watch } from 'vue'
import { useMarketStore } from '@/store/modules/market'
import { useI18n } from 'vue-i18n'
import { fixdRose, fixdRoseTxtColor } from '@/utils'
import { fieldSort, contractSymbol } from '@/utils/futures'
import { useThemeStore } from '@/store/modules/theme'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import LottieIcon from '@/components/common/lottie-icon.vue'
import { routeTo } from '@/utils/routeTo'
import { useWindowResize } from '@/hooks/useWindowResize'
import marketRecommend from '@/views/market/components/recommend.vue'
import { quotationTabSubEnum, quotationTabThreeEnum } from '@/enums/quotation-enum'
import { fixD, division, cut, thousandsComma, nul, add } from '@/utils/MathUtils'
const { isWeb } = useWindowResize()
const appStore = useAppStore()
const marketStore = useMarketStore()
const { t } = useI18n()
const theme = useThemeStore()
const stFuturesColumn = (item) => {
	return [
		{
			width: '40%',
			title: t(`futures.txt164`),
			render: (rowData: any) => {
				// const isShowCoinAlias = [quotationTabThreeEnum.stock, quotationTabThreeEnum.etf].includes(
				// 	rowData?.contractType
				// )
				let isCrypto =
					rowData?.contractName.startsWith('B_0') || rowData?.contractName.startsWith('E')
				return h('div', [
					h('div', { class: 'flex items-center' }, [
						item.showIcon
							? h(
									SymbolIcon,
									{
										symbol: isCrypto ? rowData.base : rowData.name,
										imgClass: 'w-[24px] h-[24px] rounded-full mr-[8px]'
									},
									''
								)
							: '',
						h('div', {}, [
							h('div', { class: 'flex items-center overflow-hidden' }, [
								h(
									'div',
									{
										class:
											'w-[156px] text-style-medium-500 text-text-primary mr-0.5 whitespace-nowrap overflow-hidden'
									},
									[
										contractSymbol(rowData) + ' ',
										h(
											'span',
											{ class: 'text-style-small-400 text-text-tertiary break-keep' },
											` ${
												rowData.contractName.startsWith('B')
													? t('sfutures.text94')
													: t('sfutures.text31')
											}`
										)
									]
								)
							])
						])
					])
				])
			}
		},
		{
			width: '30%',
			titleAlign: 'right',
			align: 'right',
			title: t(`sfutures.text98`),
			render: (rowData: any) => {
				return h('div', { class: 'text-text-primary text-style-medium-500' }, [
					h(
						'div',
						{ class: 'whitespace-nowrap' },
						`${transAmount(rowData.close, rowData.priceFix)}`
					)
				])
			}
		},
		{
			title: t(`futures.txt166`),
			width: '30%',
			render(rowData: any) {
				return h(
					'div',
					{
						class: `${fixdRoseTxtColor(rowData.rose)} text-style-medium-500 whitespace-nowrap`
					},
					fixdRose(rowData.rose) + '%'
				)
			}
		}
	]
}

const collect = ref({
	id: 0,
	title: 'sfutures.text146',
	showIcon: true,
	selectShow: false,
	hideSelect: true,
	selectModel: marketStore.marketTypeList[0].value,
	selectName: marketStore.marketTypeList[0].name,
	typeList: marketStore.marketTypeList,
	data: []
})
const hotList = ref({
	title: 'home.text136',
	id: 1,
	showIcon: true,
	selectShow: false,
	selectModel: marketStore.marketTypeList[0].value,
	selectName: marketStore.marketTypeList[0].name,
	typeList: marketStore.marketTypeList,
	data: []
})
const upList = ref({
	title: 'market.text3',
	id: 2,
	showIcon: true,
	selectShow: false,
	selectModel: marketStore.marketTypeList[0].value,
	selectName: marketStore.marketTypeList[0].name,
	typeList: marketStore.marketTypeList,
	data: []
})
const downList = ref({
	title: 'market.text7',
	id: 3,
	showIcon: true,
	selectShow: false,
	selectModel: marketStore.marketTypeList[0].value,
	selectName: marketStore.marketTypeList[0].name,
	typeList: marketStore.marketTypeList,
	data: []
})
const volumeList = ref({
	title: 'market.text2',
	id: 4,
	showIcon: true,
	selectShow: false,
	selectModel: marketStore.marketTypeList[0].value,
	selectName: marketStore.marketTypeList[0].name,
	typeList: marketStore.marketTypeList,
	data: []
})
const stdList = ref({
	title: 'home.text5',
	id: 5,
	showIcon: true,
	selectShow: false,
	hideSelect: true,
	selectModel: marketStore.marketTypeList[0].value,
	selectName: marketStore.marketTypeList[0].name,
	typeList: marketStore.marketTypeList,
	data: []
})
const futureList = ref({
	title: 'futures.perpetual',
	id: 6,
	showIcon: true,
	selectShow: false,
	hideSelect: true,
	selectModel: marketStore.marketTypeList[0].value,
	selectName: marketStore.marketTypeList[0].name,
	typeList: marketStore.marketTypeList,
	data: []
})
const tradeList = computed(() => {
	return [
		hotList.value,
		upList.value,
		downList.value,
		volumeList.value,
		stdList.value,
		futureList.value
	]
})
const goToTrade = (params: any) => {
	const isFuture = params.contractName.startsWith('E-')
	routeTo(
		`/${isFuture ? 'futures' : 'stFuture'}/${params.cusymbol ? params.cusymbol : params.base + '-' + params.quote}`
	)
}
const rowProps = (row: any) => {
	return {
		style: 'cursor: pointer;height: 40px',
		onClick: () => {
			goToTrade(row)
		}
	}
}

const transAmount = (amount: any, precision: number) => {
	if (!Number(amount)) return '--'
	const thAmount = thousandsComma(fixD(amount, precision))
	return thAmount
}
const handleSelectOption = (selection: any, item: any) => {
	item.selectModel = selection.value
	item.selectName = selection.name
	// 数据过滤
	item.selectShow = false
}
const sortFun = (
	arr: [],
	filterType: quotationTabThreeEnum,
	sortName: string,
	sortType: number,
	upOrDown?: string
) => {
	if (!arr) return []
	let filterList: any =
		filterType !== quotationTabThreeEnum.all
			? arr.filter((item: any) => item?.contractName?.startsWith(filterType))
			: arr
	const fileInfo = {
		sortType, // 排序类型||数字  1 数字 2 字符
		sortName,
		upOrDown: upOrDown || 'desc'
	}
	const sortArr = fieldSort(filterList, fileInfo)
	return sortArr
}

const findMax = (arr: [], key: 'market') => {
	const maxValue = arr.reduce(
		(max, item) => (Number(item[key]) > Number(max) ? item[key] : max),
		-Infinity
	)
	const minValue = arr.reduce(
		(min, item) => (Number(item[key]) < Number(min) ? item[key] : min),
		Infinity
	)
	return {
		max: maxValue,
		min: minValue
	}
}
const calculateScore = (x, max, min) => {
	return division(cut(x, min), cut(max, min))
}
const calculateHotsort = (hotArr: []) => {
	const marketArr: any = hotArr.filter((item) => item.market && item.market !== '0')
	const marketMax = findMax(marketArr, 'market').max
	const marketMin = findMax(marketArr, 'market').min
	const volArr: any = hotArr.filter((item) => item.vol && item.vol !== '0')
	const volMax = findMax(volArr, 'vol').max
	const volMin = findMax(volArr, 'vol').min
	const roseArr: any = hotArr.filter((item) => item.rose && item.rose !== '0')
	const roseMin = findMax(roseArr, 'rose').min
	const roseMax = findMax(roseArr, 'rose').max
	const fallMax = findMax(roseArr, 'rose').min
	const fallMin = findMax(roseArr, 'rose').max
	const marketNoZero = hotArr.filter((item) => item.market && item.market !== '0')
	marketNoZero.forEach((item) => {
		const marketScore = nul(calculateScore(item.market, marketMax, marketMin), 0.4)
		const volScore = nul(calculateScore(item.vol, volMax, volMin), 0.35)
		const roseScore = nul(calculateScore(item.rose, roseMax, roseMin), 0.15)
		const fallScore = nul(calculateScore(item.rose, fallMax, fallMin), 0.1)
		item.overallScore = fixD(add(add(marketScore, volScore), add(roseScore, fallScore)), 5)
	})
	return sortFun(marketNoZero, upList.value.selectModel, 'overallScore', 1)
}

const setFlag = ref(true)
const setList = () => {
	if (!setFlag.value) return
	setFlag.value = false
	setTimeout(() => {
		let stdFilterArr: any = [...marketStore.pertualMarketList]
		let perFilterArr: any = [...marketStore.pertualMarketList]
		// const map = new Map()
		// filterArr = filterArr.filter((item) => !map.has(item.base) && map.set(item.base, true))
		// debugger
		hotList.value.data = sortFun(
			perFilterArr,
			futureList.value.selectModel,
			'sort',
			1,
			'asc'
		)?.slice(0, 8)
		upList.value.data = sortFun(stdFilterArr, upList.value.selectModel, 'rose', 1)?.slice(0, 8)
		volumeList.value.data = sortFun(stdFilterArr, volumeList.value.selectModel, 'amount', 1)?.slice(
			0,
			10
		)
		downList.value.data = sortFun(
			stdFilterArr,
			downList.value.selectModel,
			'rose',
			1,
			'asc'
		)?.slice(0, 8)
		stdList.value.data = sortFun(stdFilterArr, stdList.value.selectModel, 'weight', 1)?.slice(0, 8)
		futureList.value.data = calculateHotsort(stdFilterArr)?.slice(0, 8)

		let a = marketStore.perpetualOptList || []
		let b = marketStore.pertualMarketList || []
		const fromArr: any = [...b].filter((x) => [...a].some((y) => y + '' === x.id + ''))
		if (
			(!fromArr.length && !marketStore.perpetualRecommendList?.length) ||
			!marketStore.perpetualOptList.length
		) {
			marketStore.fetchPerpetualOptContract()
		}
		collect.value.data = fromArr
		setFlag.value = true
	}, 2000)
}

watch(
	() => marketStore.pertualMarketList,
	() => {
		setList()
	}
)
const filterShow = ref(false)
const filterItemId = ref()
const handleFilterShow = (id: number) => {
	filterItemId.value = id
	filterShow.value = true
}
const filterIdActive = computed(() => {
	let str = ''
	switch (filterItemId.value) {
		case 1:
			str = hotList.value.selectModel
			break
		case 2:
			str = upList.value.selectModel
			break
		case 3:
			str = downList.value.selectModel
			break
		case 4:
			str = volumeList.value.selectModel
			break

		default:
			break
	}
	return str
})
const handleFilter = (item: any) => {
	switch (filterItemId.value) {
		case 1:
			handleSelectOption(item, hotList.value)
			break
		case 2:
			handleSelectOption(item, upList.value)
			break
		case 3:
			handleSelectOption(item, downList.value)
			break
		case 4:
			handleSelectOption(item, volumeList.value)
			break

		default:
			break
	}
	filterItemId.value = ''
	filterShow.value = false
}
onMounted(async () => {
	if (!marketStore.pertualMarketList?.length) {
		// await marketStore.fetchStandardContract()
		await marketStore.fetchPerpetuaContract()
	}
	// marketStore.listenerStandarStWebWorker()
	marketStore.listenerPerpetuaWebWorker()
})
const tabs = computed(() => {
	return [collect.value, hotList.value, upList.value, futureList.value]
})
const activeTab = ref(tabs.value?.[1].id)
const data = computed(() => {
	return (tabs.value[tabs.value.findIndex((item) => item.id === activeTab.value)] || { data: [] })
		.data
})
marketStore.tabSearchKey.contractType = quotationTabThreeEnum.all
marketStore.tabSearchKey.sub = quotationTabSubEnum.standard
watch(activeTab, (val) => {
	if (val === 0) {
		marketStore.tabSearchKey.sub = quotationTabSubEnum.standard
		marketStore.tabSearchKey.contractType = quotationTabThreeEnum.all
	}
})
</script>

<template>
	<div :class="[isWeb ? 'border border-border-subtle rounded-[12px] h-[516px]' : 'pt-10']">
		<div :class="isWeb ? 'p-6' : 'pb-4'" class="flex items-center justify-between">
			<h4 :class="[isWeb ? 'text-style-h-4-700' : 'text-style-h-5-700']">
				{{ t('home.text2') }}
			</h4>
			<div
				v-if="isWeb"
				class="border border-border-strong hover:bg-background-secondary rounded-full py-1.5 px-4 cursor-pointer select-none"
				@click="$router.push('/market')">
				<div class="text-style-medium-500">{{ t('copy.txt67') }}</div>
			</div>
		</div>
		<div>
			<div class="px-0">
				<n-tabs
					type="line"
					:tabs-padding="isWeb ? 24 : 0"
					style="--n-tab-gap: 16px; --n-pane-padding-top: 0"
					:style="{ '--n-tab-padding': isWeb ? '8px 0' : '12px 0' }"
					animated
					v-model:value="activeTab">
					<n-tab-pane
						v-for="item in tabs"
						:key="item.id"
						:name="item.id"
						:tab="t(item.title)"
						class="web:px-6"></n-tab-pane>
				</n-tabs>
			</div>
			<div
				v-if="activeTab === 0 && !data.length && !marketStore.perpetualOptList.length"
				class="px-0 web:px-6">
				<div>
					<marketRecommend :splitLen="4" />
				</div>
			</div>
			<div v-else>
				<div class="px-0 web:px-6 h-[480px] overflow-y-auto">
					<n-data-table
						class="custom-data-table-class mt-[8px] market-custom-data-table-class custom-data-table-class-px-0"
						:bordered="false"
						:bottom-bordered="false"
						:columns="stFuturesColumn(tabs[tabs.findIndex((item) => item.id === activeTab)] || {})"
						single-column
						:row-props="rowProps"
						:data="data">
						<template #empty>
							<LottieIcon class="mt-[170px]"></LottieIcon>
						</template>
					</n-data-table>
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
@use '../../../../styles/index.scss';
:deep(.n-data-table .n-data-table-th .n-data-table-th__title-wrapper) {
	display: block;
}
:deep(.market-custom-data-table-class) {
	.n-data-table-tr {
		&:hover {
			border-radius: 8px !important;
			background-color: var(--color-background-secondary) !important;
		}
	}
	.n-data-table-td {
		padding: 9px 0 !important;
		@media screen and (max-width: 768px) {
			padding: 8px !important;
		}
		&:first-child {
			padding-left: 8px !important;
		}
		&:last-child {
			padding-right: 8px !important;
		}
	}
}
</style>
