<script setup lang="ts">
import SelectDateFast from '@/views/my/order/components/select-date-fast/index.vue'
import SelectAccount from '../../components/select-account-type/index.vue'
import BaseEmpty from '@/components/common/empty.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import { computed, h, onMounted, reactive, ref, watchEffect } from 'vue'
import { getHistoryRecordList } from '@/api/assets'
import { useI18n } from 'vue-i18n'
import { formatDate } from '@/utils'
import { dateFormat } from '@/utils/date'
import Filter from '@/views/my/order/components/filter/index.vue'

const { t } = useI18n()

const state = reactive({
	column: [],
	data: [],
	toolType: 'all',
	dateType: 'month',
	assetType: 'couponCard',
	startTime: '',
	endTime: '',
	withdrawStatus: '',
	account: 'all',
	phList: [],
	noMore: false,
	loading: false,
	currentPage: 1
})
const options = computed(() => {
	return [
		{
			label: t(`spot.text40`),
			value: 'all'
		},
		{
			label: t(`trial.text16`),
			value: '0'
		},
		{
			label: t(`trial.text17`),
			value: '1'
		},
		{
			label: t(`trial.text18`),
			value: '2'
		}
	]
})
const accOptions = computed(() => {
	return [
		{
			label: t(`spot.text40`),
			value: 'all'
		},
		{
			label: t(`my.text173`),
			value: '0'
		},
		{
			label: t(`my.text174`),
			value: '1'
		},
		{
			label: t(`my.text133`),
			value: '2'
		}
	]
})
const currentTime = +new Date()
const genDaySeconds = (days: number) => {
	return 1000 * 60 * 60 * 24 * days
}

const dateOptions = computed(() => {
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
const renderTag: SelectRenderTag = ({ option, handleClose }) => {
	return h(
		'div',
		{
			class: `text-style-medium-400 text-text-primary active:border-none flex items-center justify-between`
		},
		[h('div', { class: 'text-text-tertiary' }, t(`sfutures.text97`)), h('div', option.label)]
	)
}

const renderAccountTag: SelectRenderTag = ({ option, handleClose }) => {
	return h(
		'div',
		{
			class: `text-style-medium-400 text-text-primary active:border-none flex items-center justify-between`
		},
		[h('div', { class: 'text-text-tertiary' }, t(`home.text27`)), h('div', option.label)]
	)
}

const renderLabel: SelectRenderLabel = (option: any, selected: boolean) => {
	return h(
		'div',
		{
			class: `text-style-medium-400 text-text-primary active:border-none`
		},
		option.label
	)
}
const renderAccountLabel: SelectRenderLabel = (option: any, selected: boolean) => {
	return h(
		'div',
		{
			class: `text-style-medium-400 text-text-primary active:border-none`
		},
		option.label
	)
}
const t_column = computed(() => {
	return [
		{
			title: t(`coupon.text13`),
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
			render(row) {
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, getTypeStr(row.type))
			}
		},
		{
			title: t(`coupon.text14`),
			render(row) {
				return h(
					'div',
					{ class: 'text-text-primary text-style-small-400 ' },
					getAccountStr(row.accountType)
				)
			}
		},
		{
			title: t(`spot.text30`),
			render(item) {
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, item.coinSymbol)
			}
		},
		{
			title: t(`pay.text4`),
			render(item) {
				return h('div', { class: 'text-text-primary text-style-small-400 ' }, item.amount)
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
const isReset = ref(false)
const resetList = () => {
	state.assetType = 'couponCard'
	state.withdrawStatus = ''
	state.dateType = 'month'
	const option = dateOptions.value.find((item) => item.value === state.dateType)
	state.startTime = option.time[0]
	state.endTime = option.time[1]
	state.account = 'all'
	state.toolType = 'all'
	paginationReactive.page = 1
	paginationReactive.pageSize = 10
	listLength.value = 10
	isReset.value = true
	getList()
}
const search = () => {
	filterShow.value = false
	paginationReactive.pageSize = 10
	paginationReactive.page = 1
	getList()
}

const listLength = ref(10)
const getList = async () => {
	if (state.loading) return
	state.loading = true
	const params = {
		transactionScene: state.assetType,
		type: state.toolType === 'all' ? '' : state.toolType,
		accountType: state.account === 'all' ? '' : state.account,
		pageSize: paginationReactive.pageSize,
		page: paginationReactive.page,
		coinSymbol: 'USDT',
		startTime: state.startTime,
		endTime: state.endTime
	}

	const listData = await getHistoryRecordList(params)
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
	state.account = 'all'
	state.toolType = 'all'
	state.startTime = ''
	state.endTime = ''
	state.noMore = false
	onLoad()
}
const onSearch = (params: any) => {
	state.currentPage = 1
	paginationReactive.page = 1
	listLength.value = 10
	state.phList = []
	state.startTime = params.fastDate[0]
	state.endTime = params.fastDate[1]
	state.account = params.accountType
	state.toolType = params.couponType
	state.noMore = false
	onLoad()
}
const filterShow = ref(false)

const getTypeStr = (type: number) => {
	if (type === 0) {
		return t('trial.text16')
	} else if (type === 1) {
		return t('trial.text17')
	} else if (type === 2) {
		return t('trial.text18')
	}
}
const getAccountStr = (type: number) => {
	if (type === 0) {
		return t(`my.text173`)
	} else if (type === 1) {
		return t(`my.text174`)
	} else if (type === 2) {
		return t(`my.text133`)
	}
}
watchEffect(() => {
	const option = dateOptions.value.find((item) => item.value === state.dateType)
	state.startTime = option.time[0]
	state.endTime = option.time[1]
})
onMounted(() => {
	onLoad()
})
</script>

<template>
	<div class="web:mt-2">
		<div class="flex items-center ph:hidden pd:hidden">
			<n-select
				class="rounded-full w-[180px] custom-select-height"
				v-model:value="state.dateType"
				:options="dateOptions"
				:show-checkmark="false"
				:render-tag="renderTimeTag"
				:render-label="renderTimeLabel">
				<template #arrow>
					<base-icon name="down-arrow" class="text-text-primary" :size="16"></base-icon>
				</template>
			</n-select>
			<n-select
				class="rounded-full w-[180px] custom-select-height ml-4"
				v-model:value="state.toolType"
				:options="options"
				:show-checkmark="false"
				:render-tag="renderTag"
				:render-label="renderLabel">
				<template #arrow>
					<base-icon name="down-arrow" class="text-text-primary" :size="16"></base-icon>
				</template>
			</n-select>
			<n-select
				class="rounded-full w-[180px] custom-select-height ml-4"
				v-model:value="state.account"
				:options="accOptions"
				:show-checkmark="false"
				:render-tag="renderAccountTag"
				:render-label="renderAccountLabel">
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
		<div class="web:hidden">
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
				:fast-date="true"
				:account-type="true"
				:isCoupon="true"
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
								{{ item.createTime }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`pay.text4`) }}</p>
							<p class="text-style-medium-500 text-text-primary">{{ item.amount }}</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`home.text27`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ getTypeStr(item.type) }}
							</p>
						</div>
						<div class="flex items-center justify-between mt-2">
							<p class="text-style-medium-400 text-text-tertiary">{{ t(`coupon.text14`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ getAccountStr(item.accountType) }}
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

<style scoped lang="scss">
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
