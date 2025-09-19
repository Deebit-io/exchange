<script setup lang="ts">
import SelectOpenType from '../../components/select-open-type/index.vue'
import SelectSymbols from '@/views/my/order/components/select-symbols/index.vue'
import { computed, h, onMounted, reactive, ref } from 'vue'
import { dateFormat, timeFormat } from '@/utils/date'
import BaseIcon from 'base/icon/index.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import { currentAllOrderList, triggerAllOrderList, orderCommisionCancel } from '@/api/futures'
import notice from '@/components/base/notice'
import { useI18n } from 'vue-i18n'
import { quotationTabSubEnum } from '@/enums/quotation-enum'
import { routeTo } from '@/utils/routeTo'
import { thousandsComma } from '@/utils/MathUtils'
const { t } = useI18n()
import { contractOrderStore } from '@/store/modules/contract-order'
import { sideClass, sideText } from '@/utils/futures'
import BaseButton from '@/components/base/button/index.vue'
import CommonDropdown from '@/components/common/dropdown/index.vue'
import BaseEmpty from '@/components/common/empty.vue'
import { useMarketStore } from '@/store/modules/market'
const marketStore = useMarketStore()
const orderStore = contractOrderStore()
import { useWindowResize } from '@/hooks/useWindowResize'
const { width } = useWindowResize()
const state = reactive({
	column: [],
	data: [],
	orderType: 0,
	phList: [],
	noMore: false,
	loading: false,
	currentPage: 1,
	openTypeActive: 1,
	isReset: false,
	contractId: '',
	showDrawer: false
})
// 订单类型
const typeOptions = computed(() => {
	return [
		{ value: 0, label: t('futures.txt93') },
		{ value: 1, label: t('my.text185') },
		{ value: 5, label: t('sfutures.text191') },
		{ value: 2, label: t('my.text186') },
		{ value: 3, label: t('sfutures.text14') },
		{ value: 7, label: t('sfutures.text194', '市价反手') }
	]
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
						dateFormat(rowData.mtime)
					),
					h('div', { class: 'text-text-primary text-style-small-400' }, timeFormat(rowData.mtime))
				])
			}
		},
		{
			title: t(`home.text4`),
			render(row) {
				const name = orderStore.formatContractName(row, quotationTabSubEnum.perpetual, 'symbol')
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
					? t('sfutures.text14')
					: row.type === 5
						? t('my.text185')
						: findRow?.label
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, typeText)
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
			title: t(`pay.text4`),
			render(row) {
				const volume = orderStore.cuTransferVol(row, quotationTabSubEnum.perpetual, true)
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, volume)
			}
		},
		{
			title: t(`spot.text37`),
			render(item) {
				const makeRate = orderStore.completionRate(item)
				return h(
					'div',
					{
						class: `text-text-primary text-style-small-400 ${makeRate > 0 ? 'text-function-buy' : 'text-function-sell'}`
					},
					makeRate + '%'
				)
			}
		},
		{
			title: t(`sfutures.text100`),
			render(item) {
				return h(
					'div',
					{ class: 'text-text-primary text-style-small-400 ' },
					item.triggerPrice
						? item.gt
							? `${t(`my.text194`)}≥${thousandsComma(item.triggerPrice)}`
							: `${t(`my.text194`)}≤${thousandsComma(item.triggerPrice)}`
						: '--'
				)
			}
		},
		{
			title() {
				return h(
					'div',
					{
						hidden: !state.data.length,
						class:
							'text-link-default text-style-small-400 hover:text-text-brand px-3 py-1.5 cursor-pointer',
						onClick: () => {
							handleCancelOrder()
						}
					},
					t(`spot.text39`)
				)
			},
			render(row) {
				return h(
					'div',
					{
						class:
							'text-link-default text-style-small-400 hover:text-text-brand px-3 py-1.5 cursor-pointer',
						onClick: () => {
							handleCancelOrder(row)
						}
					},
					t(`sfutures.text102`)
				)
			}
		}
	]
})
const handleSymbolClick = (symbol) => {
	if (symbol) {
		routeTo('/futures/' + symbol)
	}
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
const handleOrderTypeSelection = (value: number) => {
	state.orderType = value
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	getList()
}
const listLength = ref(10)
const getList = async () => {
	if (state.loading) return
	state.loading = true
	const params = {
		pageSize: paginationReactive.pageSize,
		pageNum: paginationReactive.page,
		sortType: 'CREATE_TIME'
	}
	if (state.contractId) {
		params.contractId = state.contractId
	}
	let listData = {}
	try {
		if (state.orderType === 3) {
			params.status = '[0]'
			listData = await triggerAllOrderList(params)
		} else {
			params.type = state.orderType
			params.status = '[0,1,3,5]'
			listData = await currentAllOrderList(params)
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
	state.isReset = false
}
const handleCancelOrder = async (item?: any) => {
	await orderCommisionCancel({ orderId: item?.id, contractId: item?.contractId })
	notice.success(t(`my.text195`))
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
	onLoad()
}
const handleSelectTradeType = (item: any) => {
	state.openTypeActive = item.value
	state.orderType = item.value
}
const handleSymbolSelection = (value: any) => {
	state.contractId = value.id
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	getList()
}
const handleSymblSelectAll = () => {
	state.contractId = ''
	paginationReactive.page = 1
	getList()
}
const handleReset = () => {
	state.orderType = 0
	state.contractId = ''
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	listLength.value = 10
	state.isReset = true
	getList()
}
const symbolOptions = computed(() => {
	let arr = <any>[]
	marketStore.perpetualContractList.forEach((item: any) => {
		arr.push({ id: item.id, text: item.contractOtherName })
	})
	arr.unshift({ id: '', text: t('futures.txt93') })
	return arr
})
onMounted(() => {
	onLoad()
})
</script>

<template>
	<div class="web:mt-2">
		<div class="flex items-center ph:hidden pd:hidden">
			<select-symbols
				:search="true"
				:need-all="true"
				:symbol-type="quotationTabSubEnum.perpetual"
				:clear="state.isReset"
				:placeholder="t(`copy.txt149`)"
				@update:select-option="handleSymbolSelection"
				@update:select-all="handleSymblSelectAll"></select-symbols>

			<div class="ml-4">
				<select-open-type
					:typeOptions="typeOptions"
					:clear="state.isReset"
					:placeholder="t(`sfutures.text116`)"
					@update:select-option="handleOrderTypeSelection"></select-open-type>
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
				class="flex items-center justify-between text-style-medium-400 pb-3 border-b border-border-subtle px-4">
				<div v-if="state.phList.length" class="text-link-default" @click="handleCancelOrder()">
					{{ t('spot.text39') }}
				</div>
				<div v-else></div>
				<div class="flex justify-end">
					<div class="flex items-center cursor-pointer" @click="state.showDrawer = true">
						<base-icon name="trade/screen" class="text-text-primary mr-1" :size="16" />
						{{ t('futures.txt117') }}
					</div>
				</div>
			</div>
		</div>
		<div class="web:hidden">
			<n-infinite-scroll class="h-full pb-5" :distance="50" @load="onLoad">
				<div class="w-full pr-3">
					<div
						:key="i"
						v-for="(item, i) in state.phList"
						class="py-4 border-b border-border-subtle px-4">
						<div class="flex items-center justify-between">
							<div>
								<p class="text-style-medium-700 text-text-primary flex items-center">
									{{
										`${orderStore.formatContractName(item, quotationTabSubEnum.perpetual, 'symbol')} ${t(`sfutures.text31`)}`
									}}
									<base-icon name="arrow" :size="16" class="text-text-priamry ml-[4px]"></base-icon>
								</p>
								<p class="text-style-medium-400" :class="sideClass(item)">
									<span>
										{{ t(sideText(item)) }}
									</span>
									<span class="ml-1">
										{{ typeOptions.find((item) => state.orderType === item.value)?.label }}
									</span>
								</p>
							</div>
							<div class="text-style-medium-400 text-link-default" @click="handleCancelOrder(item)">
								{{ t(`sfutures.text102`) }}
							</div>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text69`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ dateFormat(item.mtime) + ' ' + timeFormat(item.mtime) }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text98`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ item.type === 2 ? t('sfutures.text13') : orderStore.formatPrice(item, 'price') }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`pay.text4`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ orderStore.cuTransferVol(item, quotationTabSubEnum.perpetual, true) }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`spot.text37`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ orderStore.completionRate(item) + '%' }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text191`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ item.type == 5 ? t('askak13') : t('askak14') }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text100`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{
									item.triggerPrice
										? item.gt
											? `${t(`my.text194`)}≥${thousandsComma(item.triggerPrice)}`
											: `${t(`my.text194`)}≤${thousandsComma(item.triggerPrice)}`
										: '-'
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
		<n-drawer
			v-model:show="state.showDrawer"
			height="60%"
			placement="bottom"
			class="drawer-rounded">
			<n-drawer-content
				body-class="bg-background-primary border-t border-border-subtle rounded-t-[16px] reletive"
				body-content-class="!p-4">
				<div class="flex items-center justify-between">
					<h5 class="text-text-primary text-style-h-5-700">{{ t('futures.txt117') }}</h5>
					<base-icon
						name="close"
						class="text-text-tertiary"
						:size="20"
						@click="state.showDrawer = false" />
				</div>
				<div class="py-6">
					<div class="mt-4">
						<div class="text-style-small-400 text-text-primary mb-1">{{ t('home.text4') }}</div>
						<CommonDropdown
							:search="true"
							v-model="state.contractId"
							:options="symbolOptions"
							width="100%"></CommonDropdown>
					</div>
				</div>
				<div class="">
					<div
						v-for="(item, index) in typeOptions"
						:key="index"
						@click="handleSelectTradeType(item)"
						class="px-4 py-[10px] rounded-full inline-flex items-center justify-center text-text-primary border text-style-medium-500 mr-2 mb-2 border-border-strong"
						:class="`${state.openTypeActive === item.value && 'border-text-primary'} ${index % 2 && 'mx-2'}`">
						{{ item.label }}
					</div>
				</div>
				<div
					class="absolute bottom-4 right-0 left-0 w-full px-4 border-t border-border-subtle pt-3">
					<div class="border-t border-border-gutter flex">
						<base-button
							size="large"
							class="flex-1"
							@click="(state.showDrawer = false), handleReset()">
							{{ t('sfutures.text128') }}
						</base-button>
						<base-button
							size="large"
							type="secondary"
							class="flex-1 ml-3"
							@click="(state.showDrawer = false), onReset()">
							{{ t('sfutures.text127') }}
						</base-button>
					</div>
				</div>
			</n-drawer-content>
		</n-drawer>
	</div>
</template>

<style scoped lang="scss"></style>
