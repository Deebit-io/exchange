<script setup lang="ts">
import SelectSymbols from '@/views/my/order/components/select-symbols/index.vue'
import SelectTradeType from '@/views/my/order/components/select-trade-type/index.vue'
import SelectDateInterval from '@/views/my/order/components/select-date-interval/index.vue'
import SelectOpenType from '@/views/my/order/components/select-open-type/index.vue'
import { currentAllOrderList, triggerAllOrderList } from '@/api/futures'
import { dateFormat, timeFormat } from '@/utils/date'
import { computed, h, onMounted, reactive, ref } from 'vue'
import BaseIcon from 'base/icon/index.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import Filter from '@/views/my/order/components/filter/index.vue'
import { filterEmptyFields } from '@/utils'
import { useI18n } from 'vue-i18n'
import { quotationTabSubEnum } from '@/enums/quotation-enum'
import { contractOrderStore } from '@/store/modules/contract-order'
import BaseEmpty from '@/components/common/empty.vue'
import { routeTo } from '@/utils/routeTo'
import { sideClass, sideText, statusOrderClass } from '@/utils/futures'
const orderStore = contractOrderStore()
const { t } = useI18n()
// 订单类型
const typeOptions = computed(() => {
	return [
		{ value: 0, label: t('futures.txt93') },
		{ value: 1, label: t('my.text185') },
		{ value: 5, label: t('sfutures.text191') },
		{ value: 2, label: t('my.text186') },
		{ value: 6, label: t('futures.txt251') },
		{ value: 7, label: t('sfutures.text194', '市价反手') },
		{ value: 3, label: t('sfutures.text14') }
	]
})
const state = reactive({
	column: [],
	data: [],
	orderType: 0,
	contractId: '',
	startTime: '',
	endTime: '',
	side: '',
	phList: [],
	noMore: false,
	loading: false,
	currentPage: 1,
	openTypeActive: 0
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
				const name = getName(row, quotationTabSubEnum.perpetual, 'symbol')
				return h('div', { class: 'flex items-center cursor-pointer' }, [
					h(
						'div',
						{
							class: 'text-text-primary text-style-small-400 mr-0.5 hover:text-link-default',
							onClick: () => {
								handleSymbolClick(row.symbol)
							}
						},
						name + t(`sfutures.text31`)
					),
					h(BaseIcon, {
						name: 'symbol-share-icon',
						class: 'text-text-tertiary'
					})
				])
			}
		},
		{
			title: t(`sfutures.text191`),
			render(row) {
				return h(
					'div',
					{
						class: `text-style-small-400 text-text-primary  `
					},
					row.type == 5 ? t('askak13') : t('askak14')
				)
			}
		},
		{
			title: t(`sfutures.text97`),
			render(row) {
				const findRow = typeOptions.value.find((item) => item.value === row.type) || {}
				const typeText = row.triggerPrice
					? t('futures.txt110')
					: row.type === 5
						? t('my.text185')
						: findRow?.label
				return h(
					'div',
					{
						class: `text-style-small-400 text-text-primary  `
					},
					typeText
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
				return h(
					'div',
					{ class: 'text-text-primary text-style-small-400 ' },
					row.type === 2 ? t('sfutures.text13') : orderStore.formatPrice(row, 'price')
				)
			}
		},
		{
			title: t(`sfutures.text91`),
			render(row) {
				return h(
					'div',
					{ class: 'text-text-primary text-style-small-400 ' },
					orderStore.formatPrice(row, 'avgPrice')
				)
			}
		},
		{
			title: t(`sfutures.text99`),
			render(row) {
				const vol = getVolume(row, quotationTabSubEnum.perpetual, 'dealVolume')
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, vol)
			}
		},
		{
			title: t(`pay.text4`),
			render(row) {
				const vol = getVolume(row, quotationTabSubEnum.perpetual, 'volume')
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, vol)
			}
		},
		{
			title: t(`sfutures.text100`),
			render(item) {
				return h(
					'div',
					{ class: 'text-text-primary text-style-small-400' },
					item.triggerPrice
						? item.gt
							? `${t(`my.text194`)}≥${item.triggerPrice}`
							: `${t(`my.text194`)}≤${item.triggerPrice}`
						: '--'
				)
			}
		},
		{
			title: t(`sfutures.text103`),
			render(row) {
				return h(
					'div',
					{ class: `text-style-small-400 ${statusOrderClass(row)}` },
					row.triggerPrice ? triggerStatusList[row.status] : statusList[row.status]
				)
			}
		}
	]
})
const getName = (row: any, type: any, name: any) => {
	return orderStore.formatContractName(row, type, name)
}
const getVolume = (row: any, type: any, name: any) => {
	if (name === 'dealVolume') {
		return orderStore.transferVolume(row, type, name)
	} else {
		return orderStore.computeVolume(row, type, name)
	}
}
const statusList = {
	0: t('sfutures.txt168'),
	1: t('sfutures.txt168'),
	2: t('my.text192'),
	3: t('my.text193'),
	4: t('futures.txt115'),
	5: t('sfutures.txt169'),
	6: t('sfutures.txt170'),
	7: t('sfutures.txt171')
}
const triggerStatusList = {
	1: t('futures.txt111'),
	2: t('futures.txt112'),
	3: t('futures.txt113'),
	4: t('futures.txt115')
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
const handleSymbolClick = (symbol: any) => {
	routeTo('/futures/' + symbol)
}
const handleOrderTypeSelection = (value: number) => {
	state.orderType = value
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	getList()
}
const isReset = ref(false)
const handleReset = () => {
	state.orderType = 0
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
const handleDateSelection = (value) => {
	state.startTime = value[0]
	state.endTime = new Date(dateFormat(value[1]) + ' 23:59:59').getTime() + ''
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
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
const handleSymbolSelection = (value: any) => {
	state.contractId = value.id
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	getList()
}
const handleSymblSelectAll = () => {
	state.contractId = ''
	getList()
}

const listLength = ref(10)
const getList = async () => {
	if (state.loading) return
	state.loading = true

	let params: any = {
		pageSize: paginationReactive.pageSize,
		pageNum: paginationReactive.page
	}

	if (state.side) {
		params.side = state.side
	}
	if (state.startTime && state.endTime) {
		params.createTimeStart = Math.floor(Number(state.startTime) / 1000)
		params.createTimeEnd = Math.floor(Number(state.endTime) / 1000)
	}
	if (state.contractId) {
		params.contractId = state.contractId
	}
	let listData = {}
	const parasmData = filterEmptyFields(params)
	try {
		// 条件单
		if (state.orderType === 3) {
			parasmData.status = '[1,2,3,4]'
			listData = await triggerAllOrderList(parasmData)
		} else {
			parasmData.status = '[2,4,6]'
			parasmData.type = state.orderType
			listData = await currentAllOrderList(parasmData)
		}
		const dataList = listData?.data || []
		state.data = dataList
		paginationReactive.itemCount = listData.total
		const lengthFlag = listLength.value === dataList.length
		if (dataList.length < paginationReactive.pageSize && lengthFlag) {
			state.noMore = true
		} else if (dataList.length < paginationReactive.pageSize && !lengthFlag) {
			if (state.phList.length % paginationReactive.pageSize) {
				const newList = state.phList.splice(0, state.phList.length - paginationReactive.pageSize)
				state.phList = newList.concat(dataList)
			} else {
				state.phList = state.phList.concat(dataList)
			}
			listLength.value = dataList.length
			state.noMore = true
		} else {
			state.phList = state.phList.concat(dataList)
			state.currentPage++
		}
	} catch (error) {
		console.log(error)
	}
	state.loading = false
	isReset.value = false
}
const handleSelectTradeType = (item: any) => {
	state.openTypeActive = item.value
	state.orderType = item.value
	onReset()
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
	listLength.value = 10
	paginationReactive.page = 1
	state.side = ''
	state.startTime = ''
	state.endTime = ''
	onLoad()
}
const onSearch = (params: any) => {
	state.currentPage = 1
	paginationReactive.page = 1
	state.phList = []
	state.contractId = params.contractId
	state.startTime = params.fastDate[0]
	state.endTime = params.fastDate[1]
	state.side = params.tradeType
	onLoad()
}
const filterShow = ref(false)
onMounted(() => {
	onLoad()
})
</script>

<template>
	<div class="web:mt-2">
		<div class="flex items-center ph:hidden pd:hidden">
			<div class="mr-4">
				<select-symbols
					:search="true"
					:need-all="true"
					:symbol-type="quotationTabSubEnum.perpetual"
					:clear="isReset"
					:placeholder="t(`copy.txt149`)"
					@update:select-option="handleSymbolSelection"
					@update:select-all="handleSymblSelectAll"></select-symbols>
			</div>
			<select-date-interval
				:search="true"
				:clear="isReset"
				:placeholder="t(`sfutures.text69`)"
				@update:select-option="handleDateSelection"></select-date-interval>
			<div class="ml-4">
				<select-open-type
					:typeOptions="typeOptions"
					:clear="isReset"
					:placeholder="t(`sfutures.text116`)"
					@update:select-option="handleOrderTypeSelection"></select-open-type>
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
				@click="getList"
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
		<div class="web:hidden px-4 border-b border-border-subtle pb-3">
			<div class="">
				<div
					v-for="(item, index) in typeOptions"
					:key="index"
					@click="handleSelectTradeType(item)"
					class="px-2 py-1 border inline-flex border-border-strong rounded-full text-style-small-500 text-text-primary text-center"
					:class="`${state.orderType === item.value && 'border-text-primary'} ${index % 2 && 'mx-2'}`">
					{{ item.label }}
				</div>
			</div>
			<div class="flex items-center justify-end mt-3 text-style-medium-400">
				<div class="flex items-center justify-end" @click="filterShow = !filterShow">
					<div class="flex items-center cursor-pointer">
						<base-icon name="trade/screen" class="text-text-primary mr-1" :size="16" />
						{{ t('futures.txt117') }}
					</div>
				</div>
			</div>
			<Filter
				v-model:show="filterShow"
				:showContractId="true"
				:symbolType="quotationTabSubEnum.perpetual"
				height="60%"
				:fast-date="true"
				:showTradeType="true"
				@reset="onReset"
				@search="onSearch"></Filter>
		</div>
		<div class="web:hidden">
			<n-infinite-scroll class="h-full pb-5" :distance="50" @load="onLoad">
				<div class="w-full" v-if="state.phList.length">
					<div
						:key="i"
						v-for="(item, i) in state.phList"
						class="py-4 border-b border-border-subtle px-4">
						<div class="flex items-center justify-between">
							<div>
								<div class="text-style-medium-700 flex items-center text-text-primary">
									{{
										getName(item, quotationTabSubEnum.perpetual, 'symbol') + t(`sfutures.text31`)
									}}
									<base-icon name="arrow" :size="16" class="text-text-priamry ml-[4px]"></base-icon>
								</div>
								<p class="text-style-medium-400" :class="sideClass(item)">
									<span>
										{{ item?.side === 'BUY' ? t(`my.text187`) : t(`my.text188`) }}
									</span>
									<span class="ml-1">
										{{ t(sideText(item)) }}
									</span>
								</p>
							</div>
							<div class="text-style-medium-400" :class="statusOrderClass(item)">
								{{ item.triggerPrice ? triggerStatusList[item.status] : statusList[item.status] }}
							</div>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text120`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ dateFormat(item.ctime) + ' ' + timeFormat(item.ctime) }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text98`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ item.type === 2 ? t('sfutures.text13') : orderStore.formatPrice(item, 'price') }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text91`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ orderStore.formatPrice(item, 'avgPrice') }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text99`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ getVolume(item, quotationTabSubEnum.perpetual, 'dealVolume') }}
							</p>
						</div>
						<!-- <div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`spot.text38`) }}</p>
							<p class="text-style-medium-500 text-text-primary">{{ item.deal_money }}</p>
						</div> -->
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`pay.text4`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ getVolume(item, quotationTabSubEnum.perpetual, 'volume') }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text191`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ item.type === 5 ? t('askak13') : t('askak14') }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text100`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{
									item.triggerPrice
										? item.gt
											? `${t(`my.text194`)}≥${item.triggerPrice}`
											: `${t(`my.text194`)}≤${item.triggerPrice}`
										: '--'
								}}
							</p>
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
	</div>
</template>

<style scoped lang="scss"></style>
