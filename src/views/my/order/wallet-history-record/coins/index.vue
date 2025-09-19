<script setup lang="ts">
import SelectSymbols from '@/views/my/order/components/select-symbols/index.vue'
import SelectAssetType from '@/views/my/order/components/select-asset-type/index.vue'
import SelectDateFast from '@/views/my/order/components/select-date-fast/index.vue'
import SelectDepositStatus from '@/views/my/order/components/select-deposit-status/index.vue'
import SelectWithdrawStatus from '@/views/my/order/components/select-withdraw-status/index.vue'
import { computed, h, onMounted, reactive, ref } from 'vue'
import { truncateString } from '@/utils/stringUtils.ts'
import { getHistoryRecordList, getC2CHistory } from '@/api/assets'
import BaseIcon from 'base/icon/index.vue'
import BaseEmpty from '@/components/common/empty.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import { copyTextToClipboard } from '@/utils'
import notice from '@/components/base/notice'
import Filter from '@/views/my/order/components/filter/index.vue'
import { useI18n } from 'vue-i18n'
import { dateFormat } from '@/utils/date'
import { formatDate } from '@/utils'
import { useRoute } from 'vue-router'
import Big from 'big.js'
const route = useRoute()

const { t } = useI18n()

const state = reactive({
	column: [],
	data: [],
	symbol: '',
	assetType: 'deposit',
	startTime: '',
	endTime: '',
	depositStatus: '',
	withdrawStatus: '',
	phList: [],
	noMore: false,
	loading: false,
	currentPage: 1
})
let typeTitle = (type: string | number) => {
	const tType = Number(type)
	switch (tType) {
		case 1:
			return t(`home.text144`)
		case 2:
			return t(`pay.text12`)
		case 3:
			return t(`pay.text132`)
		case 4:
			return t('my.text356')
		case 5:
			return t('my.text357')
		default:
			return t(`home.text144`)
	}
}
let tableTitle = computed(() => {
	switch (state.assetType) {
		case 'deposit':
			// 充值账户
			return 'my.text198'
		case 'withdraw':
			// 提币账户
			return 'pay.text37'
		default:
			// 账户
			return 'home.text27'
	}
})
let amount = (val: any) => {
	const amount = new Big(val || 0)

	// 最多保留8位，但去除无效尾0
	let formattedAmount = amount.toFixed(8, 0).replace(/\.?0+$/, '')

	// 如果没有小数点或小数位太短，可以补到2位（可选）
	if (!formattedAmount.includes('.')) {
		formattedAmount += '.00'
	} else {
		const decimalLength = formattedAmount.split('.')[1].length
		if (decimalLength === 1) {
			formattedAmount += '0'
		}
	}
	return formattedAmount
}
const t_column = computed(() => {
	let arr = [
		{
			title: t(`sfutures.text69`),
			// width: '15%',
			render(row) {
				return h('div', { class: 'flex flex-wrap items-center' }, [
					h(
						'div',
						{ class: 'text-text-primary text-style-small-400 w-full' },
						formatDate(row.createdAtTime).split(' ')[0]
					),
					h(
						'div',
						{ class: 'text-text-primary text-style-small-400' },
						formatDate(row.createdAtTime).split(' ')[1]
					)
				])
			}
		},
		{
			title: t(`sfutures.text97`),
			// width: '8%',
			render(row) {
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, typeTitle(row.type))
			}
		},
		{
			title: t(tableTitle.value),
			// width: '8%',
			render(row) {
				return h(
					'div',
					{ class: 'text-text-primary text-style-small-400 ' },
					row.accountType || t(`my.text331`)
				)
			}
		},
		{
			title: t(`spot.text30`),
			// width: '8%',
			render(item) {
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, item.coinSymbol)
			}
		},
		{
			title: t(`pay.text4`),
			render(item) {
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, item.amount)
			}
		},
		{
			title: t(`pay.text17`),
			key: 'txid',
			render(row) {
				return h('div', { class: 'flex items-center' }, [
					h(
						'div',
						{ class: 'text-text-primary text-style-small-400 mr-1' },
						truncateString(row.addressTo, 10)
					),
					row.addressTo
						? h(BaseIcon, {
								name: 'copy-address-icon',
								size: 16,
								class: 'text-text-tertiary',
								onClick: () => {
									copyTextToClipboard(row.addressTo, {
										cb: () => {
											notice.success(t(`home.text134`))
										}
									})
								}
							})
						: '--'
				])
			}
		},
		{
			title: t(`my.text199`),
			key: 'txid',
			render(row) {
				return h('div', { class: 'flex items-center' }, [
					h(
						'div',
						{ class: 'text-text-primary text-style-small-400 mr-1' },
						truncateString(row.txid, 10)
					),
					row.txid
						? h(BaseIcon, {
								name: 'copy-address-icon',
								size: 16,
								class: 'text-text-tertiary',
								onClick: () => {
									copyTextToClipboard(row.txid, {
										cb: () => {
											notice.success(t(`home.text134`))
										}
									})
								}
							})
						: '--'
				])
			}
		},
		{
			title: t(`sfutures.text103`),
			key: 'status_text'
		}
	]
	if (
		state.assetType == 'co_branch_bonus' ||
		state.assetType == 'present_coin' ||
		state.assetType == 'co_follow_profit_settle_in'
	) {
		// 如果是返佣、赠币，不显示地址和交易ID
		return arr.filter((item) => item.key != 'txid')
	} else {
		return arr
	}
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
const isReset = ref(false)

// 重置操作
const resetList = () => {
	state.symbol = ''
	state.assetType = 'deposit'
	state.startTime = ''
	state.endTime = ''
	state.depositStatus = ''
	state.withdrawStatus = ''
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	listLength.value = 10
	isReset.value = true
	getList()
}
const handleDateSelect = (value: object) => {
	state.startTime = value.value[0]
	state.endTime = new Date(dateFormat(value.value[1]) + ' 23:59:59').getTime() + ''
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	getList()
}
const handleSymbolSelectAll = () => {
	state.symbol = ''
	getList()
}
const handleSymbolSelection = (value: object) => {
	state.symbol = value?.name
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	getList()
}
const handleAssetTypeSelect = (value: string) => {
	state.assetType = value
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	getList()
}
const handleDepositStatusSelection = (value: number) => {
	state.depositStatus = value
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	getList()
}
const handleDepositStatusSelectAll = (value: number) => {
	state.depositStatus = ''
	getList()
}
const handleWithdrawStatusSelection = (value: number) => {
	state.withdrawStatus = value
	getList()
}
const handleWithdrawStatusSelectAll = (value: number) => {
	state.withdrawStatus = ''
	getList()
}
const listLength = ref(10)
const initType = () => {
	const type = route.query.tab
	if (type === 'deposit' || type === 'withdraw') {
		state.assetType = type
	}
}
initType()
const getList = async () => {
	if (state.loading) return
	state.loading = true
	try {
		const params = {
			transactionScene: state.assetType,
			pageSize: paginationReactive.pageSize,
			page: paginationReactive.page,
			coinSymbol: state.symbol,
			startTime: state.startTime,
			endTime: state.endTime,
			status: state.assetType === 'deposit' ? state.depositStatus : state.withdrawStatus
		}
		let listData = {}
		if (state.assetType === 'C2C') {
			listData = await getC2CHistory({
				pageSize: paginationReactive.pageSize,
				page: paginationReactive.page,
				coinSymbol: 'USDT',
				startTime: state.startTime,
				endTime: state.endTime
			})
		} else {
			listData = await getHistoryRecordList(params)
		}
		const financeList = listData?.financeList || []
		state.data = financeList.map((item: any) => {
			const amount = new Big(item.amount || 0)

			// 最多保留8位，但去除无效尾0
			let formattedAmount = amount.toFixed(8, 0).replace(/\.?0+$/, '')

			// 如果没有小数点或小数位太短，可以补到2位（可选）
			if (!formattedAmount.includes('.')) {
				formattedAmount += '.00'
			} else {
				const decimalLength = formattedAmount.split('.')[1].length
				if (decimalLength === 1) {
					formattedAmount += '0'
				}
			}
			return {
				...item,
				amount: formattedAmount
			}
		})

		paginationReactive.itemCount = listData.count
		const lengthFlag = listLength.value === financeList.length
		if (financeList.length < paginationReactive.pageSize && lengthFlag) {
			state.noMore = true
		} else if (financeList.length < paginationReactive.pageSize && !lengthFlag) {
			if (state.phList.length % paginationReactive.pageSize) {
				const newList = state.phList.splice(0, state.phList.length - paginationReactive.pageSize)
				state.phList = newList.concat(financeList)
			} else {
				state.phList = state.phList.concat(financeList)
			}
			listLength.value = financeList.length
			state.noMore = true
		} else {
			state.phList = state.phList.concat(financeList)
			state.currentPage++
		}
	} catch (error) {
		state.data = []
		state.phList = []
		state.noMore = true
	} finally {
		state.loading = false
		isReset.value = false
	}
}

const options = computed(() => {
	return [
		{
			label: t(`home.text144`),
			value: 'deposit'
		},
		{
			label: t(`pay.text12`),
			value: 'withdraw'
		},
		{
			label: t('my.text289'),
			value: 'co_branch_bonus'
		},
		{
			label: t('my.text356'),
			value: 'present_coin'
		},
		{
			label: t('my.text357'),
			value: 'co_follow_profit_settle_in'
		}
	]
})
const handleSelectPayType = (item: any) => {
	state.assetType = item.value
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
	paginationReactive.page = 1
	listLength.value = 10
	state.startTime = ''
	state.endTime = ''
	state.symbol = ''
	state.depositStatus = ''
	state.withdrawStatus = ''
	state.noMore = false
	onLoad()
}
const onSearch = (params: any) => {
	state.currentPage = 1
	paginationReactive.page = 1
	listLength.value = paginationReactive.pageSize
	state.phList = []
	state.startTime = params.fastDate[0]
	state.endTime = params.fastDate[1]
	state.symbol = params.symbol
	state.depositStatus = params.depositStatus
	state.withdrawStatus = params.withdrawStatus
	state.noMore = false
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
			<select-asset-type
				:type="state.assetType"
				:search="false"
				:clear="true"
				:placeholder="t(`sfutures.text97`)"
				:isCTC="true"
				:isRebate="true"
				@update:select-option="handleAssetTypeSelect"></select-asset-type>
			<div class="ml-4">
				<select-date-fast
					:search="false"
					:clear="isReset"
					:placeholder="t(`futures.txt71`)"
					@update:select-option="handleDateSelect"></select-date-fast>
			</div>
			<div class="ml-4">
				<select-symbols
					:search="false"
					:clear="isReset"
					:placeholder="t(`spot.text30`)"
					@update:select-option="handleSymbolSelection"
					@update:select-all="handleSymbolSelectAll"></select-symbols>
			</div>
			<div class="ml-4" v-if="state.assetType === 'deposit'">
				<select-deposit-status
					:search="false"
					:clear="isReset"
					:placeholder="t(`sfutures.text103`)"
					@update:select-option="handleDepositStatusSelection"
					@update:select-all="handleDepositStatusSelectAll"></select-deposit-status>
			</div>
			<div class="ml-4" v-if="state.assetType === 'withdraw'">
				<select-withdraw-status
					:search="false"
					:clear="isReset"
					:placeholder="t(`sfutures.text103`)"
					@update:select-option="handleWithdrawStatusSelection"
					@update:select-all="handleWithdrawStatusSelectAll"></select-withdraw-status>
			</div>
			<div
				@click="resetList"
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
		<div class="web:hidden pt-[16px]">
			<div class="flex items-center px-[16px]">
				<div
					v-for="(item, index) in options"
					:key="index"
					@click="handleSelectPayType(item)"
					class="px-2 py-1 border border-border-strong rounded-full text-style-small-500 text-text-tertiary text-center"
					:class="`${state.assetType === item.value && 'border-text-primary !text-text-primary'} ${index % 2 && 'mx-2'}`">
					{{ item.label }}
				</div>
			</div>
			<div
				class="flex items-center justify-between px-[16px] py-[12px] border-b border-border-gutter">
				<div></div>
				<div
					class="flex items-center justify-end text-text-primary"
					@click="filterShow = !filterShow">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="16"
						height="16"
						viewBox="0 0 16 16"
						fill="none">
						<g clip-path="url(#clip0_17177_201584)">
							<path
								d="M2.12995 3.83625C2.06489 3.76465 2.022 3.67571 2.00648 3.58022C1.99096 3.48473 2.00347 3.38678 2.0425 3.29826C2.08154 3.20974 2.14541 3.13445 2.22639 3.0815C2.30736 3.02856 2.40196 3.00025 2.4987 3H13.4987C13.5956 3.00001 13.6903 3.02815 13.7715 3.08099C13.8526 3.13384 13.9167 3.20912 13.9559 3.29769C13.9951 3.38626 14.0077 3.48431 13.9922 3.57991C13.9767 3.67552 13.9338 3.76457 13.8687 3.83625L9.63495 8.35563C9.54818 8.44831 9.49992 8.57053 9.49995 8.6975V12.1656C9.50001 12.248 9.47973 12.329 9.44091 12.4017C9.40209 12.4743 9.34595 12.5362 9.27745 12.5819L7.27745 13.915C7.20221 13.9655 7.11465 13.9947 7.02413 13.9993C6.93361 14.0039 6.84354 13.9838 6.76356 13.9412C6.68357 13.8985 6.61667 13.835 6.57002 13.7573C6.52337 13.6796 6.49872 13.5906 6.4987 13.5V8.6975C6.49874 8.57053 6.45048 8.44831 6.3637 8.35563L2.12995 3.83625Z"
								stroke="currentColor"
								stroke-width="1.33333"
								stroke-linecap="round"
								stroke-linejoin="round" />
						</g>
						<defs>
							<clipPath id="clip0_17177_201584">
								<rect width="16" height="16" fill="white" />
							</clipPath>
						</defs>
					</svg>
					<p class="text-style-medium-400 text-text-primary ml-1">{{ t('futures.txt117') }}</p>
				</div>
			</div>
			<Filter
				v-model:show="filterShow"
				height="60%"
				:show-symbol="true"
				:symbol-search="false"
				:fast-date="true"
				:deposit="state.assetType === 'deposit'"
				:withdraw="state.assetType === 'withdraw'"
				@reset="onReset"
				@search="onSearch"></Filter>
		</div>
		<div class="web:hidden px-[16px]">
			<n-infinite-scroll class="h-full pb-5" :distance="50" @load="onLoad">
				<div class="w-full">
					<div
						:key="i"
						v-for="(item, i) in state.phList"
						class="py-[16px] border-b border-border-gutter">
						<div class="flex items-center justify-between">
							<div>
								<p class="text-style-medium-700 text-text-primary">
									{{ item.coinSymbol }}
								</p>
							</div>
						</div>
						<div class="flex items-center justify-between mt-[12px]">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text120`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								<!-- {{ item.createTime }} -->
								{{ formatDate(item.createdAtTime) }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text97`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ typeTitle(item.type) }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(tableTitle) }}</p>
							<p class="text-style-medium-500 text-text-primary">{{ t(`my.text331`) }}</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`pay.text4`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								<!-- {{ item.amount }} -->
								{{ amount(item.amount) }}
							</p>
						</div>
						<div
							class="flex items-center justify-between mt-2"
							v-if="item.type == 1 || item.type == 2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`pay.text17`) }}</p>
							<p class="text-style-medium-500 text-text-primary flex items-center">
								{{ item.addressTo && truncateString(item.addressTo, 10) }}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="16"
									height="16"
									viewBox="0 0 16 16"
									@click="
										() => {
											copyTextToClipboard(item.addressTo, {
												cb: () => {
													notice.success(t(`home.text134`))
												}
											})
										}
									"
									fill="none">
									<g clip-path="url(#clip0_18250_4100)">
										<path
											d="M13.5 2H5.5C5.36739 2 5.24021 2.05268 5.14645 2.14645C5.05268 2.24021 5 2.36739 5 2.5V5H2.5C2.36739 5 2.24021 5.05268 2.14645 5.14645C2.05268 5.24021 2 5.36739 2 5.5V13.5C2 13.6326 2.05268 13.7598 2.14645 13.8536C2.24021 13.9473 2.36739 14 2.5 14H10.5C10.6326 14 10.7598 13.9473 10.8536 13.8536C10.9473 13.7598 11 13.6326 11 13.5V11H13.5C13.6326 11 13.7598 10.9473 13.8536 10.8536C13.9473 10.7598 14 10.6326 14 10.5V2.5C14 2.36739 13.9473 2.24021 13.8536 2.14645C13.7598 2.05268 13.6326 2 13.5 2ZM13 10H11V5.5C11 5.36739 10.9473 5.24021 10.8536 5.14645C10.7598 5.05268 10.6326 5 10.5 5H6V3H13V10Z"
											fill="#8E8E92" />
									</g>
									<defs>
										<clipPath id="clip0_18250_4100">
											<rect width="16" height="16" fill="white" />
										</clipPath>
									</defs>
								</svg>
							</p>
						</div>
						<div
							class="flex items-center justify-between mt-2"
							v-if="item.type == 1 || item.type == 2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`my.text199`) }}</p>
							<p class="text-style-medium-500 text-text-primary flex items-center">
								{{ truncateString(item.txid, 10) }}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="16"
									height="16"
									viewBox="0 0 16 16"
									@click="
										() => {
											copyTextToClipboard(item.txid, {
												cb: () => {
													notice.success(t(`home.text134`))
												}
											})
										}
									"
									fill="none">
									<g clip-path="url(#clip0_18250_4100)">
										<path
											d="M13.5 2H5.5C5.36739 2 5.24021 2.05268 5.14645 2.14645C5.05268 2.24021 5 2.36739 5 2.5V5H2.5C2.36739 5 2.24021 5.05268 2.14645 5.14645C2.05268 5.24021 2 5.36739 2 5.5V13.5C2 13.6326 2.05268 13.7598 2.14645 13.8536C2.24021 13.9473 2.36739 14 2.5 14H10.5C10.6326 14 10.7598 13.9473 10.8536 13.8536C10.9473 13.7598 11 13.6326 11 13.5V11H13.5C13.6326 11 13.7598 10.9473 13.8536 10.8536C13.9473 10.7598 14 10.6326 14 10.5V2.5C14 2.36739 13.9473 2.24021 13.8536 2.14645C13.7598 2.05268 13.6326 2 13.5 2ZM13 10H11V5.5C11 5.36739 10.9473 5.24021 10.8536 5.14645C10.7598 5.05268 10.6326 5 10.5 5H6V3H13V10Z"
											fill="#8E8E92" />
									</g>
									<defs>
										<clipPath id="clip0_18250_4100">
											<rect width="16" height="16" fill="white" />
										</clipPath>
									</defs>
								</svg>
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text103`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ item.status_text }}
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
