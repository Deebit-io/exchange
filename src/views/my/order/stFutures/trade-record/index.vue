<script setup lang="ts">
import SelectSymbols from '@/views/my/order/components/select-symbols/index.vue'
import SelectTradeType from '@/views/my/order/components/select-trade-type/index.vue'
import { computed, h, onMounted, reactive, ref } from 'vue'
import BaseIcon from 'base/icon/index.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import SelectDateInterval from '@/views/my/order/components/select-date-interval/index.vue'
import { getTransactionHistoryList } from '@/api/stfutures'
import { dateFormat, timeFormat } from '@/utils/date'
import { thousandsComma, fixD } from '@/utils/MathUtils'
import Filter from '@/views/my/order/components/filter/index.vue'
import { useI18n } from 'vue-i18n'
import { quotationTabSubEnum } from '@/enums/quotation-enum'
import { contractOrderStore } from '@/store/modules/contract-order'
const orderStore = contractOrderStore()
import { routeTo } from '@/utils/routeTo'
import BaseEmpty from '@/components/common/empty.vue'
import { sideClass, sideText, statusOrderClass, setPosAndNegColor } from '@/utils/futures'
const { t } = useI18n()
const state = reactive({
	column: [],
	data: [],
	contractId: '',
	startTime: '',
	endTime: '',
	side: '',
	phList: [],
	noMore: false,
	loading: false,
	currentPage: 1
})

const t_column = computed(() => {
	return [
		{
			title: t(`sfutures.text69`),
			width: '15%',
			render(rowData) {
				return h('div', { class: 'flex flex-wrap items-center' }, [
					h(
						'div',
						{ class: 'text-text-primary text-style-small-400 w-full' },
						dateFormat(rowData.ctime)
					),
					h('div', { class: 'text-text-primary text-style-small-400' }, timeFormat(rowData.ctime))
				])
			}
		},
		{
			title: t(`home.text4`),
			render(row) {
				const name = orderStore.formatContractName(
					row,
					quotationTabSubEnum.standard,
					'contractName'
				)
				return h(
					'div',
					{
						class: 'flex items-center hover:text-link-default',
						onClick: () => {
							handleSymbolClick(row.symbol)
						}
					},
					[
						h(
							'div',
							{ class: 'text-text-primary text-style-small-400 mr-0.5' },
							name + t(`sfutures.text94`)
						),
						h(BaseIcon, {
							name: 'symbol-share-icon',
							class: 'text-text-tertiary'
						})
					]
				)
			}
		},
		{
			title: t(`sfutures.text90`),
			render(rowData: { side }) {
				return h(
					'div',
					{
						class: ` text-style-small-400 mr-0.5 ${sideClass(rowData)}`
					},
					`${t(sideText(rowData))}`
				)
			}
		},
		{
			title: t(`sfutures.text98`),
			render(row) {
				const price = orderStore.formatPrice(row, 'price')
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, price)
			}
		},
		{
			title: t(`sfutures.text99`),
			render(row) {
				const vol = orderStore.transferVolume(row, quotationTabSubEnum.standard, 'volume')
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, vol)
			}
		},
		{
			title: t(`pay.text45`),
			render(row) {
				return h(
					'div',
					{ class: 'text-text-primary text-style-small-400 ' },
					thousandsComma(fixD(row.fee, row.feeCoinPrecision)) + ' ' + row.feeCoin
				)
			}
		},
		{
			title: t(`sfutures.text92`),
			render(row) {
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, row.role)
			}
		},
		{
			title: t(`sfutures.text93`),
			render(rowData) {
				return h(
					'div',
					{
						class: ` text-style-small-400 mr-0.5`
					},
					rowData.realizedAmount + ' ' + rowData.quote
				)
			}
		}
	]
})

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
const handleSymbolClick = (symbol: any) => {
	routeTo('/stFuture/' + symbol)
}
const handleSymbolSelection = (value) => {
	state.contractId = value.id
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	listLength.value = paginationReactive.pageSize
	getList()
}
const handleSymblSelectAll = () => {
	state.contractId = ''
	getList()
}

const handleDateSelection = (value) => {
	state.startTime = value[0]
	state.endTime = new Date(dateFormat(value[1]) + ' 23:59:59').getTime() + ''
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	listLength.value = paginationReactive.pageSize
	getList()
}
const handleBuySellTypeSelectAll = () => {
	state.side = ''
	getList()
}
const handleBuySellTypeSelection = (value: string) => {
	state.side = value
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	getList()
}
const isReset = ref(false)
const handleReset = () => {
	state.contractId = ''
	state.startTime = ''
	state.endTime = ''
	state.side = ''
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	listLength.value = 10
	isReset.value = true
	getList()
}
const listLength = ref(10)
const getList = async (type?: string) => {
	if (state.loading) return
	state.loading = true
	if (type === 'init') {
		paginationReactive.page = 1

		listLength.value = paginationReactive.pageSize
	}
	const params = {
		limit: paginationReactive.pageSize,
		page: paginationReactive.page,
		beginTime: state.startTime,
		endTime: state.endTime
	}
	if (state.contractId) {
		params.contractId = state.contractId
	}
	if (state.side) {
		params.side = state.side
	}
	try {
		const listData: any = await getTransactionHistoryList(params)
		paginationReactive.itemCount = listData.count
		const tradeHisList = listData?.tradeHisList || []
		state.data = tradeHisList
		const lengthFlag = listLength.value === tradeHisList.length
		if (tradeHisList.length < paginationReactive.pageSize && lengthFlag) {
			state.noMore = true
		} else if (tradeHisList.length < paginationReactive.pageSize && !lengthFlag) {
			if (state.phList.length % paginationReactive.pageSize) {
				const newList = state.phList.splice(0, state.phList.length - paginationReactive.pageSize)
				state.phList = newList.concat(tradeHisList)
			} else {
				state.phList = state.phList.concat(tradeHisList)
			}
			listLength.value = tradeHisList.length
			state.noMore = true
		} else {
			state.phList = state.phList.concat(tradeHisList)
			state.currentPage++
		}
	} catch (error) {
		console.log(error)
	}
	state.loading = false
	isReset.value = false
}
const finished = computed(() => state.noMore)
const loading = computed(() => state.loading)
const onLoad = () => {
	if (state.loading) return
	paginationReactive.onChange(state.currentPage)
}
const onReset = () => {
	state.phList = []
	state.currentPage = 1
	paginationReactive.pageSize = 10
	paginationReactive.page = 1
	listLength.value = 10
	state.side = ''
	state.startTime = ''
	state.endTime = ''
	onLoad()
}
const onSearch = (params: any) => {
	state.currentPage = 1
	paginationReactive.page = 1
	listLength.value = paginationReactive.pageSize
	state.phList = []
	state.startTime = params.fastDate[0]
	state.endTime = params.fastDate[1]
	state.contractId = params.contractId
	state.side = params.tradeType
	onLoad()
}
const filterShow = ref(false)
onMounted(() => {
	onLoad()
})
</script>

<template>
	<div class="mt-2">
		<div class="flex items-center ph:hidden pd:hidden">
			<select-symbols
				:search="true"
				:need-all="true"
				:clear="isReset"
				:symbol-type="quotationTabSubEnum.standard"
				:placeholder="t(`copy.txt149`)"
				@update:select-option="handleSymbolSelection"
				@update:select-all="handleSymblSelectAll"></select-symbols>
			<div class="ml-4">
				<select-date-interval
					:search="true"
					:clear="isReset"
					:placeholder="t(`sfutures.text69`)"
					@update:select-option="handleDateSelection"></select-date-interval>
			</div>
			<div class="ml-4">
				<select-trade-type
					:search="false"
					:clear="isReset"
					:placeholder="t(`my.text191`)"
					@update:select-option="handleBuySellTypeSelection"
					@update:select-all="handleBuySellTypeSelectAll"></select-trade-type>
			</div>
			<div
				@click="getList('init')"
				class="ml-4 px-4 rounded-full py-2.5 bg-background-inverse-primary text-text-inverse-primary text-style-medium-500 cursor-pointer">
				{{ t(`sfutures.text154`) }}
			</div>
			<div
				@click="handleReset"
				class="ml-4 px-4 border border-border-strong rounded-full py-2.5 text-text-primary text-style-medium-500 cursor-pointer">
				{{ t(`sfutures.text128`) }}
			</div>
		</div>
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
		<div class="web:hidden pb-3 px-4 border-b border-border-subtle">
			<div
				class="flex items-center justify-end text-style-medium-400"
				@click="filterShow = !filterShow">
				<div class="flex items-center cursor-pointer">
					<base-icon name="trade/screen" class="text-text-primary mr-1" :size="16" />
					{{ t('futures.txt117') }}
				</div>
			</div>
			<Filter
				v-model:show="filterShow"
				height="60%"
				:show-contract-id="true"
				:fast-date="true"
				:showTradeType="true"
				:symbolType="quotationTabSubEnum.standard"
				@reset="onReset"
				@search="onSearch"></Filter>
		</div>
		<div class="web:hidden">
			<n-infinite-scroll class="h-full pb-5" :distance="50" @load="onLoad">
				<div class="w-full pr-3" v-if="state.phList?.length > 0">
					<div
						:key="i"
						v-for="(item, i) in state.phList"
						class="py-4 px-4 border-b border-border-subtle">
						<div class="flex items-center justify-between">
							<div>
								<p class="flex items-center text-style-medium-700 text-text-primary">
									{{
										orderStore.formatContractName(
											item,
											quotationTabSubEnum.standard,
											'contractName'
										) +
										' ' +
										t(`sfutures.text94`)
									}}
									<base-icon name="arrow" :size="16" class="text-text-priamry ml-[4px]"></base-icon>
								</p>
								<p class="text-style-medium-400" :class="sideClass(item)">
									<span>
										{{ t(sideText(item)) }}
									</span>
								</p>
							</div>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text69`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ dateFormat(item.ctime) + '' + timeFormat(item.ctime) }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text98`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ orderStore.formatPrice(item, 'price') }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text99`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ orderStore.transferVolume(item, quotationTabSubEnum.standard, 'volume') }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`pay.text45`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ thousandsComma(fixD(item.fee, item.feeCoinPrecision)) + ' ' + item.feeCoin }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text92`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ item.role }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text93`) }}</p>
							<p class="text-style-medium-500">{{ item.realizedAmount + ' ' + item.quote }}</p>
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
					{{ $t(`home.text143`) }}233
				</div>
				<BaseEmpty v-if="!loading && !state.phList.length" class="my-[80px]" />
			</n-infinite-scroll>
		</div>
	</div>
</template>

<style scoped lang="scss"></style>
