<template>
	<div class="web:mt-2">
		<!-- 筛选栏 -->
		<div class="flex items-center ph:hidden pd:hidden">
			<n-select
				class="rounded-full w-[180px] custom-select-height mr-4"
				v-model:value="state.dateType"
				:options="options"
				:show-checkmark="false"
				:render-tag="renderTimeTag"
				:render-label="renderTimeLabel">
				<template #arrow>
					<base-icon name="down-arrow" class="text-text-primary" :size="16"></base-icon>
				</template>
			</n-select>
			<n-select
				class="rounded-full w-[180px] custom-select-height"
				v-model:value="state.coin"
				:options="coinOptions"
				:show-checkmark="false"
				:render-tag="renderCoinTag"
				:render-label="renderCoinLabel">
				<template #arrow>
					<base-icon name="down-arrow" class="text-text-primary" :size="16"></base-icon>
				</template>
			</n-select>
			<div
				@click="search"
				class="mx-4 px-4 border border-border-strong rounded-full py-2.5 bg-background-inverse-primary text-text-inverse-primary text-style-medium-500 cursor-pointer">
				{{ t(`sfutures.text154`) }}
			</div>
			<div
				@click="resetList"
				class="px-4 border border-border-strong rounded-full py-2.5 text-text-primary text-style-medium-500 cursor-pointer">
				{{ t(`sfutures.text128`) }}
			</div>
		</div>
		<!-- 表格 -->
		<div class="mt-6 ph:hidden pd:hidden">
			<n-data-table
				class="custom-data-table-class mb-10 custom-data-table-class-px-16"
				:bordered="false"
				:columns="t_column"
				:data="state.data"
				:loading="loading"
				remote
				table-layout="fixed"
				:pagination="paginationReactive.itemCount > 0 ? pagination : false">
				<template #loading><LottieIcon /></template>
				<template #empty>
					<base-empty class="mt-[32px]" />
				</template>
			</n-data-table>
		</div>
		<!-- 手机视窗 -->
		<div class="web:hidden">
			<div class="px-[16px]">
				<div class="flex items-center justify-end h-[48px] py-[12px] border-b border-border-gutter">
					<div
						class="flex items-center justify-end text-text-primary"
						@click="filterShow = !filterShow">
						<BaseIcon name="order/filter" class="text-text-primary" :size="16"></BaseIcon>
						<p class="text-style-medium-400 text-text-primary ml-1">{{ t('futures.txt117') }}</p>
					</div>
				</div>
			</div>
			<!-- 列表 -->
			<div class="px-[16px]">
				<n-infinite-scroll class="h-full pb-5" :distance="10" @load="onLoad">
					<div class="w-full">
						<div
							v-for="(item, index) in state.phList"
							:key="index"
							class="py-[16px] border-b border-border-gutter">
							<div class="mb-[12px] text-style-medium-700 text-text-primary">
								{{
									item.side === 'BUY' ? item.quote + '/' + item.base : item.base + '/' + item.quote
								}}
							</div>
							<div class="flex justify-between items-center mb-[8px]">
								<div class="text-style-medium-400 text-text-tertiary">
									{{ t(`convert.text22`) }}
								</div>
								<div class="text-style-medium-500 text-text-primary">
									{{ formatDate(item.ctime) }}
								</div>
							</div>
							<div class="flex justify-between items-center mb-[8px]">
								<div class="text-style-medium-400 text-text-tertiary">{{ t(`my.text163`) }}</div>
								<div class="text-style-medium-500 text-text-primary">{{ t('my.text331') }}</div>
							</div>
							<div class="flex justify-between items-center mb-[8px]">
								<div class="text-style-medium-400 text-text-tertiary">
									{{ t(`sfutures.text97`) }}
								</div>
								<div class="text-style-medium-500 text-text-primary">
									{{ t(`sfutures.text13`) }}
								</div>
							</div>
							<div class="flex justify-between items-center mb-[8px]">
								<div class="text-style-medium-400 text-text-tertiary">
									{{ t(`convert.text30`) }}
								</div>
								<div class="text-style-medium-500 text-text-primary">
									{{ item.side === 'BUY' ? item.quoteVolume : item.baseVolume }}
									{{ item.side === 'BUY' ? item.quote : item.base }}
								</div>
							</div>
							<div class="flex justify-between items-center mb-[8px]">
								<div class="text-style-medium-400 text-text-tertiary">
									{{ t(`convert.text31`) }}
								</div>
								<div class="text-style-medium-500 text-text-primary">
									{{ item.side === 'BUY' ? item.baseVolume : item.quoteVolume }}
									{{ item.side === 'BUY' ? item.base : item.quote }}
								</div>
							</div>
							<div class="flex justify-between items-center mb-[8px]">
								<div class="text-style-medium-400 text-text-tertiary">
									{{ t(`convert.text12`) }}
								</div>
								<div class="text-style-medium-500 text-text-primary text-right">
									{{ getDisplayRate(item) }}
								</div>
							</div>
							<div class="flex justify-between items-center">
								<div class="text-style-medium-400 text-text-tertiary">
									{{ t(`sfutures.text103`) }}
								</div>
								<div class="text-style-medium-500 text-text-primary">
									{{ item.status === '1' ? t('my.text125') : t('pay.text7') }}
								</div>
							</div>
						</div>
					</div>
					<div v-if="loading" class="text-text-tertiary flex justify-center my-3">
						<!-- {{ $t(`home.text142`) }} -->
						<LottieIcon />
					</div>
					<div
						v-if="finished && !loading && state.phList.length"
						class="text-text-tertiary text-center my-3">
						{{ $t(`home.text143`) }}
					</div>
					<BaseEmpty v-if="!loading && !state.phList.length" class="my-[80px]" />
				</n-infinite-scroll>
			</div>
			<!-- 筛选弹框 -->
			<n-drawer
				v-if="!isWeb"
				v-model:show="filterShow"
				placement="bottom"
				height="60%"
				class="border-t border-border-subtle !rounded-t-[8px] bg-background-primary">
				<n-drawer-content>
					<div class="h-full px-[16px]">
						<div class="w-full flex items-center justify-between py-4">
							<h5 class="text-style-h-5-700 text-text-primary">{{ t('futures.txt117') }}</h5>
							<base-icon
								name="close"
								class="text-text-tertiary"
								:size="24"
								@click="filterShow = false" />
						</div>
						<div>
							<div class="mt-6">
								<p class="text-style-small-400 text-text-secondary mb-[4px]">
									{{ t('sfutures.text69') }}
								</p>
								<div class="flex items-center justify-between">
									<div
										v-for="item in options"
										:key="item.label"
										@click="handleSelectDateType(item)"
										class="px-4 py-2.5 border border-border-strong rounded-full text-style-medium-500 text-text-primary"
										:class="state.dateType === item.value && 'border-text-primary'">
										{{ item.label }}
									</div>
								</div>
							</div>
							<div class="mt-6">
								<p class="text-style-small-400 text-text-secondary mb-[4px]">
									{{ t('spot.text30') }}
								</p>
								<div
									@click="showCoinDrawer = true"
									class="w-full h-[40px] border border-border-strong rounded-full text-style-medium-400 text-text-primary flex items-center justify-between pl-[12px] pr-[4px] py-[10px]">
									<p>
										{{ coinOptions.find((item) => item.value === state.coin).label }}
									</p>
									<base-icon name="down-arrow" class="text-text-primary" :size="16"></base-icon>
								</div>
							</div>
							<!-- 按钮 -->
							<div
								class="fixed bottom-0 flex items-center bottom-0 justify-between border-t-[1px] py-[12px] border-border-gutter w-full">
								<div
									class="flex-1 bg-background-tertiary text-style-medium-500 text-text-primary text-center py-[10px] rounded"
									@click="resetList">
									{{ t(`sfutures.text128`) }}
								</div>
								<div class="mx-[12px]"></div>
								<div
									class="flex-1 bg-background-inverse-primary text-style-medium-500 text-text-inverse-primary text-center py-[10px] rounded"
									@click="phSearch">
									{{ t(`sfutures.text154`) }}
								</div>
							</div>
						</div>
					</div>
				</n-drawer-content>
			</n-drawer>
			<!-- 币种弹框 -->
			<n-drawer
				v-if="!isWeb"
				v-model:show="showCoinDrawer"
				placement="bottom"
				height="calc(100% - 84px)"
				class="border-t border-border-subtle !rounded-t-[8px] bg-background-primary">
				<n-drawer-content>
					<div class="h-full px-[16px]">
						<div class="w-full flex items-center justify-between py-4">
							<base-input
								width="314px"
								:placeholder="$t(`sfutures.text154`)"
								@update:model-value="searchInput"
								v-model="searchText"></base-input>
							<div @click="showCoinDrawer = false" class="text-style-medium-400 text-text-primary">
								{{ $t('pay.text7') }}
							</div>
						</div>
						<!-- 币种列表 -->
						<div class="px-[16px] h-[calc(100%-80px)] overflow-y-auto scroll mt-[4px]">
							<div
								class="py-[10px] text-style-body-400 text-text-primary flex justify-between items-center"
								v-for="item in filterCoinOptions"
								:key="item.value"
								@click="selectCoin(item)">
								<span>{{ item.label }}</span>
								<base-icon
									v-if="state.coin === item.value"
									name="buy-coin/checked"
									class="text-text-primary"
									:size="18"
									@click="showCoinDrawer = false" />
							</div>
						</div>
					</div>
				</n-drawer-content>
			</n-drawer>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { computed, h, onMounted, reactive, ref, watch, watchEffect } from 'vue'
import BaseEmpty from '@/components/common/empty.vue'
import { useI18n } from 'vue-i18n'
import BaseIcon from '@/components/base/icon/index.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import BaseInput from '@/components/base/input/index.vue'
import { getConvertOrderList } from '@/api/convert'
import { useWindowResize } from '@/hooks/useWindowResize'
import { formatDate } from '@/utils'
import { getConvertCurrency } from '@/api/convert'

const { isWeb } = useWindowResize()
const { t } = useI18n()

const renderTimeTag: SelectRenderTag = ({ option, handleClose }) => {
	return h(
		'div',
		{
			class: `text-style-medium-400 text-text-primary active:border-none flex items-center justify-between`
		},
		[h('div', { class: 'text-text-tertiary' }, t(`sfutures.text69`)), h('div', option.label)]
	)
}
const renderCoinTag: SelectRenderTag = ({ option, handleClose }) => {
	return h(
		'div',
		{
			class: `text-style-medium-400 text-text-primary active:border-none flex items-center justify-between`
		},
		[h('div', { class: 'text-text-tertiary' }, t(`spot.text30`)), h('div', option.label)]
	)
}
const renderTimeLabel: SelectRenderLabel = (option: any, selected: boolean) => {
	return h(
		'div',
		{
			class: `text-style-medium-400 text-text-primary active:border-none`
		},
		option.label
	)
}
const renderCoinLabel: SelectRenderLabel = (option: any, selected: boolean) => {
	return h(
		'div',
		{
			class: `text-style-medium-400 text-text-primary active:border-none`
		},
		option.label
	)
}

const paginationReactive = reactive({
	class: 'custom-pagination-class',
	selectProps: {
		menuProps: {
			class: 'custom-pagination-select-menu-class'
		}
	},
	page: 1,
	pageSize: 10,
	showSizePicker: true,
	itemCount: 0,
	pageSizes: [
		{ label: '10/' + t('utils.txt21'), value: 10 },
		{ label: '20/' + t('utils.txt21'), value: 20 },
		{ label: '50/' + t('utils.txt21'), value: 50 }
	],
	onChange: (page: number) => {
		paginationReactive.page = page
		getList()
	},
	onUpdatePageSize: (pageSize: number) => {
		paginationReactive.pageSize = pageSize
		paginationReactive.page = 1
		listLength.value = pageSize
		getList()
	}
})
const pagination = computed(() => {
	return {
		...paginationReactive,
		pageSizes: [
			{ label: '10/' + t('utils.txt21'), value: 10 },
			{ label: '20/' + t('utils.txt21'), value: 20 },
			{ label: '50/' + t('utils.txt21'), value: 50 }
		]
	}
})

const getDisplayRate = (item: any) => {
	if (item.side === 'BUY') {
		return `1 ${item.quote} ≈ ${item.dealRate} ${item.base}`
	} else {
		return `1 ${item.base} ≈ ${item.reverseRate} ${item.quote}`
	}
}

const t_column = computed(() => {
	return [
		{
			title: t(`convert.text22`),
			render(row) {
				return h('div', { class: 'flex flex-wrap items-center' }, [
					h(
						'div',
						{ class: 'text-text-primary text-style-small-400 w-full' },
						formatDate(row.ctime)
					)
				])
			}
		},
		{
			title: t(`my.text163`),
			render(row) {
				return h(
					'div',
					{ class: 'text-style-small-400 text-text-primary' },
					row.payType === 'spot' ? t('my.text331') : '--'
				)
			}
		},
		{
			title: t(`sfutures.text155`),
			render(row) {
				return h(
					'div',
					{ class: 'text-style-small-400 text-text-primary' },
					row.side === 'BUY' ? row.quote + '/' + row.base : row.base + '/' + row.quote
				)
			}
		},
		{
			title: t(`sfutures.text97`),
			render(row) {
				return h('div', { class: 'text-style-small-400 text-text-primary' }, t('sfutures.text13'))
			}
		},
		{
			title: t(`convert.text30`),
			render(row) {
				return h('div', { class: 'text-style-small-400 text-text-primary' }, [
					h('span', row.side === 'BUY' ? row.quoteVolume : row.baseVolume),
					h('span', row.side === 'BUY' ? row.quote : row.base)
				])
			}
		},
		{
			title: t(`convert.text31`),
			render(row) {
				return h('div', { class: 'text-style-small-400 text-text-primary' }, [
					h('span', row.side === 'BUY' ? row.baseVolume : row.quoteVolume),
					h('span', row.side === 'BUY' ? row.base : row.quote)
				])
			}
		},
		{
			title: t(`convert.text12`),
			width: '20%',
			render(row) {
				return h('div', { class: 'text-style-small-400 text-text-primary' }, [
					row.side === 'BUY'
						? h('p', '1 ' + row.quote + ' ≈ ' + row.dealRate + ' ' + row.base)
						: h('p', '1 ' + row.base + ' ≈ ' + row.reverseRate + ' ' + row.quote)
				])
			}
		},
		{
			title: t(`sfutures.text103`),
			render(row) {
				return h(
					'div',
					{ class: 'text-style-small-400 text-text-primary' },
					row.status === '1' ? t('my.text125') : t('pay.text7')
				)
			}
		}
	]
})

const state = reactive({
	column: [],
	data: [],
	startTime: '',
	endTime: '',
	phList: [],
	noMore: false,
	loading: false,
	currentPage: 1,
	dateType: 'threeMonth',
	coin: 'ALL'
})
const listLength = ref(10)
const filterShow = ref(false)
const showCoinDrawer = ref(false)
const searchText = ref('')
const finished = computed(() => state.noMore)
const loading = computed(() => state.loading)

const currentTime = +new Date()
const genDaySeconds = (days: number) => {
	return 1000 * 60 * 60 * 24 * days
}
const options = computed(() => {
	return [
		{
			label: t(`my.text179`),
			value: 'day',
			time: [currentTime - genDaySeconds(1), currentTime]
		},
		{
			label: t(`my.text180`),
			value: 'week',
			time: [currentTime - genDaySeconds(7), currentTime]
		},
		{
			label: t(`my.text181`),
			value: 'month',
			time: [currentTime - genDaySeconds(30), currentTime]
		},
		{
			label: t(`my.text182`),
			value: 'threeMonth',
			time: [currentTime - genDaySeconds(90), currentTime]
		}
	]
})
watchEffect(() => {
	const option = options.value.find((item) => item.value === state.dateType)
	state.startTime = option.time[0]
	state.endTime = option.time[1]
})
const handleSelectDateType = (item: any) => {
	state.startTime = item.time[0]
	state.endTime = item.time[1]
	state.dateType = item.value
}

const phSearch = () => {
	state.phList = []
	state.currentPage = 1
	paginationReactive.pageSize = 10
	paginationReactive.page = 1
	state.noMore = false
	listLength.value = 10
	onLoad()
	filterShow.value = false
}

const fetchConvertCoinList = async () => {
	const res = await getConvertCurrency()
	let list
	const uniqueSymbols = new Set()
	;[...res.baseList, ...res.quoteList].forEach((item) => {
		uniqueSymbols.add(item.symbol)
	})
	list = Array.from(uniqueSymbols).map((symbol) => ({
		value: symbol,
		label: symbol
	}))

	list.unshift({
		value: 'ALL',
		label: t('spot.text40')
	})

	coinOptions.value = list
}

const coinOptions = ref<any[]>([])
const filterCoinOptions = ref<any[]>([])

watch(
	() => showCoinDrawer.value,
	() => {
		if (showCoinDrawer.value) {
			filterCoinOptions.value = coinOptions.value
		}
	}
)
const selectCoin = (item: any) => {
	state.coin = item.value
	showCoinDrawer.value = false
}
const searchInput = (val: any) => {
	filterCoinOptions.value = coinOptions.value.filter((item: any) => {
		return item.value.includes(val.toUpperCase())
	})
}
const getList = async () => {
	if (state.loading) return
	state.loading = true
	const params = {
		page: paginationReactive.page,
		pageSize: paginationReactive.pageSize,
		startTime: state.startTime,
		endTime: state.endTime,
		symbol: state.coin === 'ALL' ? undefined : state.coin
	}
	try {
		const res = await getConvertOrderList(params)
		const orderList = res?.orderList || []
		state.data = orderList
		paginationReactive.itemCount = res.total
		const lengthFlag = listLength.value === orderList.length
		if (orderList.length < paginationReactive.pageSize && lengthFlag) {
			state.noMore = true
		} else if (orderList.length < paginationReactive.pageSize && !lengthFlag) {
			if (state.phList.length % paginationReactive.pageSize) {
				const newList = state.phList.splice(0, state.phList.length - paginationReactive.pageSize)
				state.phList = newList.concat(orderList)
			} else {
				state.phList = state.phList.concat(orderList)
			}
			listLength.value = orderList.length
			state.noMore = true
		} else {
			state.phList = state.phList.concat(orderList)
			state.currentPage++
		}
	} catch (err) {
		console.log(err)
	}
	state.loading = false
	isReset.value = false
}
const search = () => {
	filterShow.value = false
	paginationReactive.pageSize = 10
	paginationReactive.page = 1
	getList()
}
const isReset = ref(false)
const resetList = () => {
	state.dateType = 'threeMonth'
	const option = options.value.find((item) => item.value === state.dateType)
	state.startTime = option.time[0]
	state.endTime = option.time[1]
	state.coin = 'ALL'
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	isReset.value = true
	listLength.value = 10
	getList()
	filterShow.value = false
}
const onLoad = () => {
	if (state.loading) return
	paginationReactive.onChange(state.currentPage)
}

onMounted(() => {
	fetchConvertCoinList()
	onLoad()
})
</script>

<style scoped lang="scss">
:deep(.n-drawer-body-content-wrapper) {
	padding: 0 !important;
}
.custom-select-height {
	:deep(.n-base-selection) {
		--n-height: 40px !important;
		.n-base-selection-label {
			background-color: var(--color-background-primary) !important;
		}
		.n-base-selection__border {
			border: 1px solid var(--color-border-strong) !important;
		}
	}
}
.scroll {
	scrollbar-width: thin;
}
.scroll::-webkit-scrollbar {
	width: 4px !important;
}
</style>
