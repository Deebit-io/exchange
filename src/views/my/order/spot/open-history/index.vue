<script setup lang="ts">
import SelectSymbols from '@/views/my/order/components/select-symbols/index.vue'
import SelectTradeType from '@/views/my/order/components/select-trade-type/index.vue'
import { computed, h, onMounted, reactive, ref } from 'vue'
import BaseIcon from 'base/icon/index.vue'
import BaseEmpty from '@/components/base/empty/index.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import { getOrderHistoryList } from '@/api/order'
import { quotationTabSubEnum } from '@/enums/quotation-enum'
import Filter from '@/views/my/order/components/filter/index.vue'
import { useRouter } from 'vue-router'
const router = useRouter()
import { useI18n } from 'vue-i18n'
import { dateFormat, timeFormat } from '@/utils/date'
const { t } = useI18n()

const state = reactive({
	column: [],
	data: [],
	symbol: '',
	tradeType: '',
	phList: [],
	noMore: false,
	loading: false,
	currentPage: 1
})
const t_column = computed(() => {
	return [
		{
			title: t(`sfutures.text120`),
			width: '15%',
			render(item) {
				return h('div', { class: 'flex flex-wrap items-center' }, [
					h(
						'div',
						{ class: 'text-text-primary text-style-small-400 w-full' },
						dateFormat(item.time_long)
					),
					h('div', { class: 'text-text-primary text-style-small-400' }, timeFormat(item.time_long))
				])
			}
		},
		{
			title: t(`spot.text34`),
			render(rowData) {
				return h(
					'div',
					{
						class: 'flex items-center text-text-primary cursor-pointer group',
						onClick: () => {
							router.push(`/spot/${rowData.baseCoin}-${rowData.countCoin}`)
						}
					},
					[
						h(
							'div',
							{ class: 'text-style-small-400 mr-0.5 group-hover:text-link-default' },
							`${rowData.baseCoin}/${rowData.countCoin}`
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
			title: t(`sfutures.text97`),
			render(item) {
				return h(
					'div',
					{ class: 'text-text-primary text-style-small-400 ' },
					item.type === 1 ? t(`my.text185`) : t(`my.text186`)
				)
			}
		},
		{
			title: t(`sfutures.text90`),
			render(rowData: { side }) {
				return h(
					'div',
					{
						class: ` text-style-small-400 mr-0.5 ${rowData.side === 'BUY' ? 'text-function-buy' : 'text-function-sell'}`
					},
					`${rowData.side === 'BUY' ? t(`my.text187`) : t(`my.text188`)}`
				)
			}
		},
		{
			title: t(`sfutures.text91`),
			render(item) {
				return h(
					'div',
					{ class: 'text-text-primary text-style-small-400 ' },
					`${item.avg_price} ${item.countCoin}`
				)
			}
		},
		{
			title: t(`sfutures.text32`),
			render(item) {
				return h(
					'div',
					{ class: 'text-text-primary text-style-small-400 ' },
					`${item.price} ${item.countCoin}`
				)
			}
		},
		{
			title: t(`sfutures.text99`),
			render(item) {
				return h(
					'div',
					{ class: 'text-text-primary text-style-small-400 ' },
					`${item.deal_volume} ${item.baseCoin}`
				)
			}
		},
		{
			title: t(`pay.text4`),
			render(item) {
				return h(
					'div',
					{ class: 'text-text-primary text-style-small-400 ' },
					`${item.volume} ${item.baseCoin}`
				)
			}
		},
		{
			title: t(`spot.text4`),
			render(item) {
				return h(
					'div',
					{ class: 'text-text-primary text-style-small-400 ' },
					`${item.deal_money} ${item.countCoin}`
				)
			}
		},
		{
			title: t(`sfutures.text103`),
			render(item) {
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, item.status_text)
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

const finished = computed(() => state.noMore)
const loading = computed(() => state.loading)
const handleTradeTypeSelectAll = () => {
	state.tradeType = ''
	getList()
}
const handleTradeTypeSelection = (value: string) => {
	state.tradeType = value
	getList()
}
const handleSymbolSelectAll = () => {
	state.symbol = ''
	getList()
}
const handleSymbolSelection = (value: Object) => {
	state.symbol = value?.symbol
	getList()
}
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
	state.tradeType = ''
	state.symbol = ''
	onLoad()
}
const onSearch = (params: any) => {
	state.currentPage = 1
	paginationReactive.page = 1
	listLength.value = paginationReactive.pageSize
	state.phList = []
	state.symbol = params.symbol
	state.tradeType = params.tradeType
	onLoad()
}
const listLength = ref(10)
const getList = async () => {
	if (state.loading) return
	state.loading = true
	const params = {
		isShowCanceled: 1,
		side: state.tradeType,
		pageSize: paginationReactive.pageSize,
		page: paginationReactive.page,
		symbol: state.symbol
	}
	try {
		const list = await getOrderHistoryList(params)
		state.data = list.orderList
		paginationReactive.itemCount = list.count
		const lengthFlag = listLength.value === list.orderList.length
		if (list.orderList.length < paginationReactive.pageSize && lengthFlag) {
			state.noMore = true
		} else if (list.orderList.length < paginationReactive.pageSize && !lengthFlag) {
			if (state.phList.length % paginationReactive.pageSize) {
				const newList = state.phList.splice(0, state.phList.length - paginationReactive.pageSize)
				state.phList = newList.concat(list.orderList)
			} else {
				state.phList = state.phList.concat(list.orderList)
			}
			listLength.value = list.orderList.length
			state.noMore = true
		} else {
			state.phList = state.phList.concat(list.orderList)
			state.currentPage++
		}
	} catch (e) {
		console.log(e)
	}
	state.loading = false
	isReset.value = false
}
const isReset = ref(false)
const handleSearchReset = () => {
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	listLength.value = 10
	state.tradeType = ''
	state.symbol = ''
	isReset.value = true
	getList()
}
const filterShow = ref(false)
onMounted(() => {
	onLoad()
})
</script>

<template>
	<div class="web:mt-2">
		<div class="flex items-center pdph:hidden">
			<select-symbols
				:search="true"
				:currency-pair="true"
				:symbol-type="quotationTabSubEnum.spotGoods"
				:clear="isReset"
				:placeholder="t(`spot.text34`)"
				@update:select-option="handleSymbolSelection"
				@update:select-all="handleSymbolSelectAll"></select-symbols>
			<div class="ml-4">
				<select-trade-type
					:search="false"
					:clear="isReset"
					:placeholder="t(`my.text191`)"
					@update:select-option="handleTradeTypeSelection"
					@update:select-all="handleTradeTypeSelectAll"></select-trade-type>
			</div>
			<div
				@click="getList"
				class="ml-4 px-4 rounded-full py-2.5 bg-background-inverse-primary text-text-inverse-primary text-style-medium-500 cursor-pointer">
				{{ t(`sfutures.text154`) }}
			</div>
			<div
				@click="handleSearchReset"
				class="ml-4 px-4 border border-border-strong rounded-full py-2.5 text-text-primary text-style-medium-500 cursor-pointer">
				{{ t(`sfutures.text128`) }}
			</div>
		</div>
		<div class="mt-6 pdph:hidden">
			<n-data-table
				class="custom-data-table-class mb-10 custom-data-table-class-px-16"
				:bordered="false"
				:columns="t_column"
				:data="state.data"
				remote
				:loading="loading"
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
				:height="300"
				:isSpot="true"
				:show-symbol="true"
				:showTradeType="true"
				@reset="onReset"
				@search="onSearch"></Filter>
		</div>
		<div class="web:hidden">
			<n-infinite-scroll class="h-full pb-5" :distance="50" @load="onLoad">
				<div class="w-full">
					<div :key="i" v-for="(item, i) in state.phList" class="p-4 border-b border-border-subtle">
						<div class="flex items-center justify-between">
							<div>
								<p class="text-style-medium-700 text-text-primary flex items-center">
									{{ item.baseCoin + '/' + item.countCoin }}
									<base-icon name="arrow" :size="16" class="text-text-priamry ml-[4px]"></base-icon>
								</p>
								<p
									class="text-style-medium-400"
									:class="item.side === 'BUY' ? 'text-function-buy' : 'text-function-sell'">
									<span>
										{{ item.side === 'BUY' ? t(`my.text187`) : t(`my.text188`) }}
									</span>
									<span class="ml-1">
										{{ item.type === 1 ? t(`spot.text5`) : t(`sfutures.text13`) }}
									</span>
								</p>
							</div>
							<div
								class="text-style-medium-400"
								:class="item.status === 2 ? 'text-function-buy' : 'text-text-disabled'">
								{{ item.status_text }}
							</div>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text120`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ dateFormat(item.time_long) + ' ' + timeFormat(item.time_long) }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text91`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ item.avg_price }} {{ item.countCoin }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text32`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ item.price }} {{ item.countCoin }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text99`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ item.deal_volume }} {{ item.baseCoin }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`pay.text4`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ item.volume }} {{ item.baseCoin }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`spot.text38`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ item.deal_money }} {{ item.countCoin }}
							</p>
						</div>
					</div>
				</div>
				<div v-if="loading" class="text-text-tertiary flex justify-center my-3">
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
