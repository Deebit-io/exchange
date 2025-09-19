<script setup lang="ts">
import SelectSymbols from '@/views/my/order/components/select-symbols/index.vue'
import SelectFundType from '@/views/my/order/components/select-fund-type/index.vue'
import { computed, h, onMounted, reactive, ref } from 'vue'
import SelectDateInterval from '@/views/my/order/components/select-date-interval/index.vue'
import { getTransactionList } from '@/api/stfutures'
import { dateFormat, timeFormat } from '@/utils/date'
import { fixD } from '@/utils/MathUtils'
import Filter from '@/views/my/order/components/filter/index.vue'
import { quotationTabSubEnum } from '@/enums/quotation-enum'
import { useI18n } from 'vue-i18n'
import BaseIcon from 'base/icon/index.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import { routeTo } from '@/utils/routeTo'
import { formatDate } from '@/utils'
import { contractOrderStore } from '@/store/modules/contract-order'
import BaseEmpty from '@/components/common/empty.vue'
const orderStore = contractOrderStore()
const { t } = useI18n()

const state = reactive({
	column: [],
	data: [],
	startTime: '',
	endTime: '',
	side: '',
	phList: [],
	noMore: false,
	loading: false,
	currentPage: 1,
	type: ''
})
const handleSymbolClick = (contractName: any) => {
	if (contractName) {
		const { symbol } = orderStore.findCuContractInfo(
			contractName,
			quotationTabSubEnum.standard,
			'contractName'
		)
		routeTo('/stFuture/' + symbol)
	}
}
const t_column = computed(() => {
	return [
		{
			title: t(`sfutures.text69`),
			width: '22%',
			render(rowData) {
				return h('div', { class: 'flex flex-wrap items-center' }, [
					h(
						'div',
						{ class: 'text-text-primary text-style-small-400 w-full' },
						formatDate(rowData.timeLong)
					)
				])
			}
		},

		{
			title: t(`sfutures.text130`),
			width: '22%',
			render(row) {
				const symbol = 'USDT' // 目前只有USDT
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, symbol)
			}
		},
		{
			title: t(`sfutures.text97`),
			width: '22%',
			render(rowData: { scene: string }) {
				return h(
					'div',
					{
						class: ` text-style-small-400 mr-0.5`
					},
					rowData.type
				)
			}
		},
		{
			title: t(`sfutures.text129`),
			width: '24%',
			render(rowData) {
				return h(
					'div',
					{
						class: ` text-style-small-400 mr-0.5`
					},
					fixD(rowData.amount, 8)
				)
			}
		},

		{
			title: t(`home.text4`),
			width: '22%',
			align: 'left',
			render(rowData) {
				return h('div', { class: 'flex items-center justify-start cursor-pointer' }, [
					h(
						'div',
						{
							class: 'text-text-primary text-style-small-400 mr-0.5 hover:text-link-default',
							onClick: () => {
								handleSymbolClick(rowData.contractName)
							}
						},
						getName(rowData, quotationTabSubEnum.standard, 'contractName') + t(`sfutures.text94`)
					),
					h(BaseIcon, {
						name: 'symbol-share-icon',
						class: 'text-text-tertiary'
					})
				])
			}
		}
	]
})
const getName = (row: any, type: any, name: any) => {
	return orderStore.formatContractName(row, type, name)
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
const handleDateSelection = (value) => {
	state.startTime = value[0]
	state.endTime = new Date(dateFormat(value[1]) + ' 23:59:59').getTime() + ''
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	getList()
}
const handleFundTypeSelectAll = () => {
	state.type = ''
	getList()
}
const handleFundTypeSelection = (value: string) => {
	state.type = value
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	getList()
}
const isReset = ref(false)
const handleReset = () => {
	state.startTime = ''
	state.endTime = ''
	state.type = ''
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	listLength.value = 10
	isReset.value = true
	getList()
}
const listLength = ref(10)
const getList = async () => {
	if (state.loading) return
	state.loading = true
	const params = {
		limit: paginationReactive.pageSize,
		page: paginationReactive.page,
		beginTime: state.startTime,
		endTime: state.endTime,
		type: ''
	}
	if (state.type) {
		params.type = state.type
	}
	try {
		const listData = await getTransactionList(params)
		const transList = listData.transList || []
		state.data = transList
		paginationReactive.itemCount = listData.count
		state.phList = state.phList.concat(transList)
		const lengthFlag = listLength.value === transList.length
		if (transList.length < paginationReactive.pageSize && lengthFlag) {
			state.noMore = true
		} else if (transList.length < paginationReactive.pageSize && !lengthFlag) {
			if (state.phList.length % paginationReactive.pageSize) {
				const newList = state.phList.splice(0, state.phList.length - paginationReactive.pageSize)
				state.phList = newList.concat(transList)
			} else {
				state.phList = state.phList.concat(transList)
			}
			listLength.value = transList.length
			state.noMore = true
		} else {
			state.phList = state.phList.concat(transList)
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
	state.side = params.tradeType
	state.type = params.fundType
	onLoad()
}
const filterShow = ref(false)
onMounted(() => {
	onLoad()
})
</script>

<template>
	<div class="web:mt-2">
		<div class="flex items-center flex-wrap ph:hidden pd:hidden">
			<select-date-interval
				:search="true"
				:clear="isReset"
				:placeholder="t(`sfutures.text69`)"
				@update:select-option="handleDateSelection"></select-date-interval>
			<div class="ml-4">
				<SelectFundType
					:search="false"
					:clear="isReset"
					:placeholder="t(`sfutures.text97`)"
					@update:select-option="handleFundTypeSelection"
					@update:select-all="handleFundTypeSelectAll"></SelectFundType>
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
		<div class="web:hidden">
			<div
				class="flex items-center justify-end text-style-medium-400 px-4 pb-3 border-b border-border-subtle"
				@click="filterShow = !filterShow">
				<div class="flex items-center cursor-pointer">
					<base-icon name="trade/screen" class="text-text-primary mr-1" :size="16" />
					{{ t('futures.txt117') }}
				</div>
			</div>
			<Filter
				v-model:show="filterShow"
				:height="`80%`"
				:showFundType="true"
				:currency-pair="false"
				:fast-date="true"
				:showTradeType="false"
				@reset="onReset"
				@search="onSearch"></Filter>
		</div>
		<div class="web:hidden">
			<n-infinite-scroll class="h-full pb-5" :distance="50" @load="onLoad">
				<div class="w-full">
					<div
						:key="i"
						v-for="(item, i) in state.phList"
						class="py-4 px-4 border-b border-border-subtle">
						<div class="flex items-center justify-between">
							<div>
								<p class="text-style-medium-700 text-text-primary">
									{{ item.symbol }}
								</p>
							</div>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text120`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ formatDate(item.timeLong) }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text97`) }}</p>
							<p class="text-style-medium-500 text-text-primary">{{ item.type }}</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text129`) }}</p>
							<p class="text-style-medium-500 text-text-primary">{{ fixD(item.amount, 8) }}</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`home.text4`) }}</p>
							<div class="text-style-medium-500 text-text-primary flex items-center">
								{{
									getName(item, quotationTabSubEnum.standard, 'contractName') + t(`sfutures.text94`)
								}}
								<base-icon
									name="arrow"
									:size="16"
									class="flex text-text-priamry ml-[4px]"></base-icon>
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
	</div>
</template>

<style scoped lang="scss"></style>
