<script setup lang="ts">
import type { SelectRenderLabel, SelectRenderTag } from 'naive-ui'

import { computed, h, onMounted, reactive, ref, watch, watchEffect } from 'vue'
import BaseEmpty from '@/components/common/empty.vue'
import { getHistoryRecordList, getOtherHistoryRecordList } from '@/api/assets'
import { useI18n } from 'vue-i18n'
import BaseIcon from '@/components/base/icon/index.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import { accountTypeEnum } from '@/enums/assetsEnum'
import { useWindowResize } from '@/hooks/useWindowResize'
import { formatDate } from '@/utils'

const { isWeb } = useWindowResize()

const { t } = useI18n()

const normalAccountList = [
	{
		label: 'my.text331',
		value: accountTypeEnum.wallet
	},
	{
		label: 'my.text355',
		value: accountTypeEnum.contract
	},
	// {
	// 	label: 'my.text174',
	// 	value: accountTypeEnum.standard
	// },
	// {
	// 	label: 'my.text133',
	// 	value: accountTypeEnum.follow
	// },
	{
		label: 'buycoin.txt55',
		value: accountTypeEnum.otc
	}
]
const walletList = [
	{
		label: 'my.text355',
		value: accountTypeEnum.contract
	},
	// {
	// 	label: 'my.text174',
	// 	value: accountTypeEnum.standard
	// },
	// {
	// 	label: 'my.text133',
	// 	value: accountTypeEnum.follow
	// },
	{
		label: 'buycoin.txt55',
		value: accountTypeEnum.otc
	},
	{
		label: 'my.text331',
		value: accountTypeEnum.wallet
	}
]
// const otcList = [
// 	{
// 		label: 'my.text331',
// 		value: accountTypeEnum.wallet
// 	}
// ]
const accountListA = ref(normalAccountList)
const accountListB = ref(normalAccountList)
// const accountList1 = computed(() => {
// 	if (state.transferTo == accountTypeEnum.contract) {
// 		if (!walletList.find((k) => k.value === state.transferFrom)) {
// 			state.transferFrom = walletList[0].value
// 		}
// 		return walletList.filter((i) => i.value != accountTypeEnum.contract)
// 	} else if (state.transferTo === accountTypeEnum.follow) {
// 		if (!state.transferFrom) {
// 			let otcList = walletList.filter((i) => i.value == accountTypeEnum.wallet)
// 			state.transferFrom = otcList[0].value
// 		}
// 		return walletList.filter((i) => {
// 			return (
// 				i.value === accountTypeEnum.wallet ||
// 				i.value === accountTypeEnum.otc ||
// 				i.value === accountTypeEnum.contract
// 			)
// 		})
// 	} else if (state.transferTo === accountTypeEnum.wallet) {
// 		if (!walletList.find((k) => k.value === state.transferFrom)) {
// 			state.transferFrom = walletList[0].value
// 		}
// 		return walletList.filter((i) => i.value != accountTypeEnum.wallet)
// 	} else {
// 		if (!walletList.find((k) => k.value === state.transferFrom)) {
// 			state.transferFrom = walletList[0].value
// 		}
// 		return walletList.filter((i) => i.value != accountTypeEnum.otc)
// 	}
// })
// const accountList2 = computed(() => {
// 	if (state.transferFrom == accountTypeEnum.contract) {
// 		// 如果是合约账户，则不能划转到跟单账户
// 		return accountListB.value
// 		// return accountListB.value.filter((x) => x.value !== accountTypeEnum.follow)
// 	} else if (state.transferFrom === accountTypeEnum.wallet) {
// 		if (!walletList.find((k) => k.value === state.transferTo)) {
// 			state.transferTo = walletList[0].value
// 		}
// 		// 如果是现货账户，则不能划转到现货账户
// 		return walletList.filter((i) => i.value != accountTypeEnum.wallet)
// 	} else if (state.transferFrom === accountTypeEnum.follow) {
// 		// 如果是跟单账户
// 		if (!state.transferTo) {
// 			let otcList = walletList.filter((i) => i.value == accountTypeEnum.wallet)
// 			state.transferTo = otcList[0].value
// 		}
// 		return walletList.filter((i) => {
// 			return (
// 				i.value === accountTypeEnum.wallet ||
// 				i.value === accountTypeEnum.otc ||
// 				i.value === accountTypeEnum.contract
// 			)
// 		})
// 	} else {
// 		// 如果是资金账户，则不能划转到资金账户和跟单账户
// 		return walletList.filter((i) => i.value != accountTypeEnum.otc)
// 	}
// })
const accountList1 = computed(() => {
	// 需求：从XXX账户划转到XXX账户，两遍不能一样，其它都可以相互划转
	return walletList.filter((i) => i.value !== state.transferTo)
})

const accountList2 = computed(() => {
	// 需求：从XXX账户划转到XXX账户，两遍不能一样，其它都可以相互划转
	return walletList.filter((i) => i.value !== state.transferFrom)
})
watchEffect(() => {
	// 处理 transferFrom 合法性
	const listFrom = walletList.filter((i) => i.value !== state.transferTo)
	if (!listFrom.find((i) => i.value === state.transferFrom)) {
		state.transferFrom = listFrom[0]?.value || null
	}

	// 处理 transferTo 合法性
	const listTo = walletList.filter((i) => i.value !== state.transferFrom)
	if (!listTo.find((i) => i.value === state.transferTo)) {
		state.transferTo = listTo[0]?.value || null
	}

	// // 补充：跟单账户默认选择现货账户（两方向都做一次判断）
	// if (
	// 	(state.transferTo === accountTypeEnum.follow && !state.transferFrom) ||
	// 	(state.transferFrom === accountTypeEnum.follow && !state.transferTo)
	// ) {
	// 	const wallet = walletList.find(i => i.value === accountTypeEnum.wallet)
	// 	if (state.transferTo === accountTypeEnum.follow && !state.transferFrom) {
	// 		state.transferFrom = wallet?.value || null
	// 	}
	// 	if (state.transferFrom === accountTypeEnum.follow && !state.transferTo) {
	// 		state.transferTo = wallet?.value || null
	// 	}
	// }
})

const handleTransFromSelect = async (value: any) => {
	accountListB.value = normalAccountList.filter((item) => item.value !== value)
}
const handleTransToSelect = (value: any) => {
	accountListA.value = normalAccountList.filter((item) => item.value !== value)
}
// const handleReverseClick = () => {
// 	;[state.transferFrom, state.transferTo] = [state.transferTo, state.transferFrom]
// }
const handleReverseClick = async () => {
	accountListB.value = normalAccountList.filter((item) => item.value !== state.transferTo)
	accountListA.value = normalAccountList.filter((item) => item.value !== state.transferFrom)
	;[state.transferFrom, state.transferTo] = [state.transferTo, state.transferFrom]
}

const renderLabel: SelectRenderLabel = (option: any, selected: boolean) => {
	return h(
		'div',
		{
			class: `text-style-medium-400 text-text-primary active:border-none`
		},
		t(option.label)
	)
}

const renderFromTag: SelectRenderTag = ({ option, handleClose }) => {
	return h(
		'div',
		{
			class: `text-style-medium-400 text-text-primary active:border-none flex items-center justify-between`
		},
		[h('div', { class: 'text-text-tertiary' }, t(`pay.text2`)), h('div', t(option.label))]
	)
}

const renderToTag: SelectRenderTag = ({ option, handleClose }) => {
	return h(
		'div',
		{
			class: `text-style-medium-400 text-text-primary active:border-none flex items-center justify-between`
		},
		[h('div', { class: 'text-text-tertiary' }, t(`pay.text3`)), h('div', t(option.label))]
	)
}

const renderTimeTag: SelectRenderTag = ({ option, handleClose }) => {
	return h(
		'div',
		{
			class: `text-style-medium-400 text-text-primary active:border-none flex items-center justify-between`
		},
		[h('div', { class: 'text-text-tertiary' }, t(`sfutures.text69`)), h('div', option.label)]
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
	transferFrom: accountTypeEnum.wallet as accountTypeEnum,
	transferTo: accountTypeEnum.contract as accountTypeEnum
})
const filterShow = ref(false)
const accountShow = ref(false)

const accDrawerType = ref('from')
const openAccDrawer = (type: string) => {
	accDrawerType.value = type
	accountShow.value = true
}
const chooseAccPh = (item: any) => {
	if (accDrawerType.value === 'from') {
		state.transferFrom = item.value
		handleTransFromSelect(item.value)
	} else {
		state.transferTo = item.value
		handleTransToSelect(item.value)
	}
	accountShow.value = false
}
const resetPhAcc = () => {
	state.transferFrom = accountTypeEnum.wallet
	state.transferTo = accountTypeEnum.follow
}
const t_column = computed(() => {
	return [
		{
			title: t(`sfutures.text69`),
			width: '16%',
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
			title: t(`spot.text30`),
			width: '16%',
			render(row) {
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, row.coinSymbol)
			}
		},
		{
			title: t(`pay.text4`),
			width: '16%',
			render(row) {
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, row.amount)
			}
		},
		{
			title: t(`pay.text2`),
			width: '16%',
			render(row) {
				return h(
					'div',
					{ class: 'text-text-primary text-style-small-400 ' },
					getAccountText(row?.status_text?.split('_to_')[0])
				)
			}
		},
		{
			title: t(`pay.text3`),
			width: '16%',
			render(row) {
				return h(
					'div',
					{ class: 'text-text-primary text-style-small-400 ' },
					getAccountText(row?.status_text?.split('_to_')[1])
				)
			}
		},
		{
			title: '',
			width: 0,
			key: ''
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
const getAccountText = (type) => {
	switch (type) {
		case 'wallet':
			return t('my.text331')
		case 'contract':
			return t('my.text355')
		case 'follow':
			return t('my.text133')
		case 'standard':
			return t('my.text174')
		case 'otc':
			return t('buycoin.txt55')
		default:
			break
	}
}

const isReset = ref(false)
const resetList = () => {
	state.dateType = 'threeMonth'
	const option = options.value.find((item) => item.value === state.dateType)
	state.startTime = option.time[0]
	state.endTime = option.time[1]
	state.transferFrom = accountTypeEnum.wallet
	state.transferTo = accountTypeEnum.contract
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	isReset.value = true
	listLength.value = 10
	getList()
}
const transferTypeStr = computed(() => {
	return state.transferFrom + '_to_' + state.transferTo
})
const listLength = ref(10)
watch(
	transferTypeStr,
	() => {
		state.data = []
		state.phList = []
		listLength.value = 10
	},
	{
		immediate: true
	}
)
const getList = async () => {
	if (state.loading) return
	state.loading = true
	const params = {
		transactionScene: transferTypeStr.value.includes(accountTypeEnum.otc)
			? 'otc_transfer'
			: 'transfer',
		transferType: transferTypeStr.value,
		page: paginationReactive.page,
		pageSize: paginationReactive.pageSize,
		startTime: state.startTime,
		endTime: state.endTime
	}
	try {
		let listData
		if (
			['otc_to_follow', 'follow_to_otc', 'contract_to_follow', 'follow_to_contract'].includes(
				transferTypeStr.value
			)
		) {
			params.transactionScene = 'transfer'
			listData = await getHistoryRecordList(params)
		} else if (transferTypeStr.value.includes(accountTypeEnum.wallet)) {
			listData = await getHistoryRecordList(params)
		} else {
			listData = await getOtherHistoryRecordList(params)
		}
		const financeList = listData?.financeList || []
		state.data = financeList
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
	} catch (err) {
		console.log(err)
	}
	state.loading = false
	isReset.value = false
}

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
	state.noMore = false
	listLength.value = 10
	onLoad()
}

const search = () => {
	filterShow.value = false
	paginationReactive.pageSize = 10
	paginationReactive.page = 1
	getList()
}
onMounted(() => {
	onLoad()
})
</script>

<template>
	<div class="web:mt-2">
		<div class="flex items-center ph:hidden pd:hidden">
			<div class="flex items-center justify-between mr-[16px]">
				<n-select
					class="rounded-full w-[180px] custom-select-height"
					v-model:value="state.transferFrom"
					:options="accountList1"
					:show-checkmark="false"
					:render-tag="renderFromTag"
					@update:value="handleTransFromSelect"
					:render-label="renderLabel">
					<template #arrow>
						<base-icon name="down-arrow" class="text-text-primary" :size="16"></base-icon>
					</template>
				</n-select>
				<BaseIcon
					name="order/accout_reverse"
					class="mx-[16px]"
					:fillClass="'text-text-tertiary'"
					:size="18"
					@click="handleReverseClick"></BaseIcon>
				<n-select
					class="rounded-full w-[180px] custom-select-height"
					v-model:value="state.transferTo"
					:options="accountList2"
					:show-checkmark="false"
					:render-tag="renderToTag"
					@update:value="handleTransToSelect"
					:render-label="renderLabel">
					<template #arrow>
						<base-icon name="down-arrow" class="text-text-primary" :size="16"></base-icon>
					</template>
				</n-select>
			</div>
			<n-select
				class="rounded-full w-[180px] custom-select-height"
				v-model:value="state.dateType"
				:options="options"
				:show-checkmark="false"
				:render-tag="renderTimeTag"
				:render-label="renderTimeLabel">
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
		<div class="web:hidden px-[16px] pt-[16px]">
			<div class="flex items-center">
				<div
					v-for="(item, index) in options"
					:key="index"
					@click="handleSelectDateType(item)"
					class="px-2 py-1 border border-border-strong rounded-full text-style-small-500 text-text-tertiary text-center"
					:class="`${state.dateType === item.value && 'border-text-primary !text-text-primary'} ${index % 2 && 'mx-2'}`">
					{{ item.label }}
				</div>
			</div>
			<div class="w-full flex items-center justify-end py-[12px] border-b border-border-gutter">
				<div
					class="flex items-center justify-end text-text-primary"
					@click="filterShow = !filterShow">
					<BaseIcon name="order/filter" class="text-text-primary" :size="16"></BaseIcon>
					<p class="text-style-medium-400 text-text-primary ml-1">{{ t('futures.txt117') }}</p>
				</div>
			</div>
		</div>
		<div class="web:hidden px-[16px]">
			<n-infinite-scroll class="h-full pb-5" :distance="10" @load="onLoad">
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
								{{ formatDate(item.createdAtTime) }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`pay.text4`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ item.amount }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`pay.text2`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ getAccountText(item?.status_text?.split('_to_')[0]) }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`pay.text3`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ getAccountText(item?.status_text?.split('_to_')[1]) }}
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
					class="text-text-tertiary text-center my-3 mb-[30px]">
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
					<div class="flex flex-col h-[calc(100%-56px)] justify-between">
						<div class="flex items-center justify-between">
							<div>
								<p class="text-style-medium-400 text-text-secondary mb-1">{{ t(`pay.text2`) }}</p>
								<div
									@click="openAccDrawer('from')"
									class="w-[180px] h-[40px] border border-border-strong rounded-full text-style-medium-400 text-text-primary flex items-center justify-between pl-[12px] pr-[4px] py-[10px]">
									<p>
										{{
											t(normalAccountList.find((item) => item.value === state.transferFrom).label)
										}}
									</p>
									<base-icon name="down-arrow" class="text-text-primary" :size="16"></base-icon>
								</div>
							</div>
							<BaseIcon
								name="order/accout_reverse"
								class="mx-[16px]"
								:fillClass="'text-text-tertiary'"
								:size="18"
								@click="handleReverseClick"></BaseIcon>
							<div>
								<p class="text-style-medium-400 text-text-secondary mb-1">{{ t(`pay.text3`) }}</p>
								<div
									@click="openAccDrawer('to')"
									class="w-[180px] h-[40px] border border-border-strong rounded-full text-style-medium-400 text-text-primary flex items-center justify-between pl-[12px] pr-[4px] py-[10px]">
									<p>
										{{ t(normalAccountList.find((item) => item.value === state.transferTo).label) }}
									</p>
									<base-icon name="down-arrow" class="text-text-primary" :size="16"></base-icon>
								</div>
							</div>
						</div>
						<!-- 按钮 -->
						<div
							class="flex items-center bottom-0 justify-between border-t-[1px] py-[12px] border-border-gutter w-full">
							<div
								class="flex-1 bg-background-tertiary text-style-medium-500 text-text-primary text-center py-[10px] rounded"
								@click="resetPhAcc">
								{{ t(`sfutures.text128`) }}
							</div>
							<div class="mx-[12px]"></div>
							<div
								class="flex-1 bg-background-inverse-primary text-style-medium-500 text-text-inverse-primary text-center py-[10px] rounded"
								@click="search">
								{{ t(`sfutures.text154`) }}
							</div>
						</div>
					</div>
				</div>
			</n-drawer-content>
		</n-drawer>
		<!-- 账户弹框 -->
		<n-drawer
			v-if="!isWeb"
			v-model:show="accountShow"
			placement="bottom"
			height="60%"
			class="border-t border-border-subtle !rounded-t-[8px] bg-background-primary">
			<n-drawer-content>
				<div class="h-full px-[16px]">
					<div class="w-full flex items-center justify-between py-4">
						<h5 class="text-style-h-5-700 text-text-primary">{{ t('home.text27') }}</h5>
						<base-icon
							name="close"
							class="text-text-tertiary"
							:size="24"
							@click="accountShow = false" />
					</div>
					<div class="flex flex-col h-[calc(100%-56px)] justify-between">
						<div v-if="accDrawerType === 'from'">
							<div
								@click="chooseAccPh(item)"
								v-for="(item, index) in accountList1"
								:key="index"
								class="flex items-center justify-between py-[10px] text-style-body-400 text-text-primary">
								<span>{{ t(item.label) }}</span>
								<base-icon
									v-if="state.transferFrom === item.value"
									name="buy-coin/checked"
									class="text-text-primary"
									:size="18"
									@click="accountShow = false" />
							</div>
						</div>
						<div v-else>
							<div
								@click="chooseAccPh(item)"
								v-for="(item, index) in accountList2"
								:key="index"
								class="flex items-center justify-between py-[10px] text-style-body-400 text-text-primary">
								<span>{{ t(item.label) }}</span>
								<base-icon
									v-if="state.transferTo === item.value"
									name="buy-coin/checked"
									class="text-text-primary"
									:size="18"
									@click="accountShow = false" />
							</div>
						</div>
						<!-- 按钮 -->
						<div
							class="flex items-center bottom-0 justify-between border-t-[1px] py-[12px] border-border-gutter w-full">
							<div
								class="flex-1 bg-background-tertiary text-style-medium-500 text-text-primary text-center py-[10px] rounded"
								@click="accountShow = false">
								{{ t(`pay.text7`) }}
							</div>
						</div>
					</div>
				</div>
			</n-drawer-content>
		</n-drawer>
	</div>
</template>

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
</style>
