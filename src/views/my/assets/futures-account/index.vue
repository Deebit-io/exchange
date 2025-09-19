<script setup lang="ts">
import { reactive, h, onMounted, computed, ref, watch } from 'vue'
import { TransitionPresets, useTransition } from '@vueuse/core'
import { NTabs } from 'naive-ui'
import { setClass, setPnlClass } from '@/utils/format.ts'
import Empty from '@/components/common/empty.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import { useAssetsStore } from '@/store/modules/assets'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { fixRateUSDT } from '@/utils'
import BaseCheckbox from '@/components/base/checkbox/index.vue'
import Button from 'base/button/index.vue'
import BaseIcon from '@/components/base/icon/index.vue'
import BaseDropdown from '@/components/base/dropdown/index.vue'
import { useRouter, useRoute } from 'vue-router'
import TransferPop from '@/components/transfer/index.vue'
import { roundToNDecimalPlaces, getCoin } from '@/utils/index'
import notice from '@/components/base/notice'
import { useI18n } from 'vue-i18n'
import { fixD, nul } from '@/utils/MathUtils'
import { useWindowResize } from '@/hooks/useWindowResize'
import { contractNameSymbol } from '@/utils/futures'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const appStore = useAppStore()
const assetsStore = useAssetsStore()
const { isWeb } = useWindowResize()

const symbolMultiplier = computed(() => {
	return function (symbol: any) {
		return appStore.contractsByName(symbol)
	}
})
const state = reactive({
	transferPopShow: false,
	active: 'futures'
})
const isAgree = ref(false)
const currencyList = computed(() =>
	appStore.fiatCurrencyList.map((item) => {
		return {
			id: item,
			text: item
		}
	})
)

watch(
	() => route.query,
	() => {
		if (route.query.type) {
			state.active = route.query.type
		}
	},
	{
		immediate: true
	}
)
const assetsColumn = computed(() => {
	return [
		{
			title: t(`home.text22`),
			render(row) {
				return h('div', { class: 'flex items-center' }, [
					h('div', { class: '' }, h('img', { src: getCoin(row.symbol), class: 'w-10 h-10' })),
					h('div', { class: 'ml-4' }, [
						h('div', { class: 'text-style-medium-500 text-text-secondary' }, row.symbol)
					])
				])
			}
		},
		{
			title: t(`sfutures.text1`),
			key: 'totalAmount',
			render(rowData) {
				return h(
					'div',
					{},
					assetsStore.isShowAssets
						? roundToNDecimalPlaces(rowData.accountBalance, rowData.symbol)
						: '****'
				)
			}
		},
		{
			title: t(`sfutures.text2`),
			key: 'unRealizedAmount',
			render(rowData) {
				return h(
					'div',
					{},
					assetsStore.isShowAssets
						? roundToNDecimalPlaces(rowData.unRealizedAmount, rowData.symbol)
						: '****'
				)
			}
		},
		{
			title: t(`sfutures.text3`),
			key: 'totalMargin',
			render(rowData) {
				return h(
					'div',
					{},
					assetsStore.isShowAssets
						? roundToNDecimalPlaces(rowData.marginAmount, rowData.symbol)
						: '****'
				)
			}
		},
		{
			title: t(`my.text152`),
			key: 'canUseAmount',
			render(rowData) {
				return h(
					'div',
					{},
					assetsStore.isShowAssets
						? roundToNDecimalPlaces(rowData.canTransferAmount, rowData.symbol)
						: '****'
				)
			}
		},
		{
			title: t(`trial.text1`),
			key: 'trialAmount',
			render(rowData) {
				return h(
					'div',
					{},
					assetsStore.isShowAssets
						? roundToNDecimalPlaces(rowData.trialAmount, rowData.symbol)
						: '****'
				)
			}
		},
		{
			title: t(`my.text151`),
			render() {
				return h(
					'div',
					{
						class: 'flex justify-end'
					},
					[
						h(
							'div',
							{
								class:
									'hover:text-link-default text-text-primary text-style-medium-400-underline ml-4 cursor-pointer',
								onclick: () => {
									state.transferPopShow = true
								}
							},
							t(`pay.text1`)
						),
						h(
							'div',
							{
								class:
									'hover:text-link-default text-text-primary text-style-medium-400-underline ml-4 cursor-pointer',
								onClick: () => {
									if (state.active === 'futures') {
										router.push('/futures/' + 'BTC-USDT')
									} else {
										router.push('/stFuture/' + 'BTC-USDT')
									}
								}
							},
							t(`my.text7`)
						)
					]
				)
			}
		}
	]
})
const positionsColumn = computed(() => {
	return [
		{
			title: t(`spot.text34`),
			render(rowData: { orderSide: string; symbol: string; leverageLevel: string }) {
				return h('div', { class: 'flex items-center' }, [
					h(
						'div',
						{
							class: `w-[2px] h-[56px] ${rowData.orderSide === 'BUY' ? 'bg-function-buy' : 'bg-function-sell'}`
						},
						''
					),
					h('div', { class: 'mx-1.5 ' }, [
						h(
							'div',
							{ class: 'text-style-small-700  text-text-secondary' },
							contractNameSymbol(rowData.contractName)
						),
						h(
							'div',
							{ class: 'text-style-small-700 text-text-secondary' },
							state.active === 'futures' ? t(`sfutures.text31`) : t(`sfutures.text94`)
						)
					]),
					h(
						'div',
						{
							class: `text-style-small-500 px-1 py-0.5 rounded bg-background-secondary ${rowData.orderSide === 'BUY' ? 'text-function-buy' : 'text-function-sell'}`
						},
						rowData.leverageLevel + 'x'
					)
				])
			}
		},
		{
			title: t(`my.text154`),
			render(item) {
				return h(
					'div',
					{ class: `${item.orderSide === 'BUY' ? 'text-function-buy' : 'text-function-sell'}` },
					assetsStore.isShowAssets
						? [
								fixD(
									nul(symbolMultiplier.value(item.contractName).multiplier, item.positionVolume),
									symbolMultiplier.value(item.contractName).precision
								),
								h('span', { class: 'ml-1' }, item.contractName.split('-')[1])
							]
						: '****'
				)
			}
		},
		{
			title: t(`sfutures.text124`),
			key: 'openAvgPrice',
			render(item) {
				return h('div', {}, assetsStore.isShowAssets ? item.openAvgPrice : '****')
			}
		},
		{
			title: t(`sfutures.text34`),
			key: 'indexPrice',
			render(item) {
				return h('div', {}, assetsStore.isShowAssets ? item.indexPrice : '****')
			}
		},
		{
			title: t(`sfutures.text2`),
			render(rowData) {
				return h(
					'div',
					{
						class: `text-style-medium-500 ${rowData.unRealizedAmount > 0 ? 'text-function-buy' : 'text-function-sell'}`
					},
					assetsStore.isShowAssets
						? `${roundToNDecimalPlaces(rowData.unRealizedAmount, 'USDT')} USDT`
						: '****'
				)
			}
		},
		{
			title: t(`my.text151`),
			render(rowData) {
				return h(
					'div',
					{
						class: 'flex justify-end'
					},
					[
						h(
							'div',
							{
								class:
									'hover:text-link-default text-text-primary text-style-medium-400-underline ml-4 cursor-pointer',
								onClick: () => {
									if (state.active === 'futures') {
										router.push('/futures/' + rowData.symbol)
									} else {
										router.push('/stFuture/' + rowData.symbol)
									}
								}
							},
							t(`my.text7`)
						)
					]
				)
			}
		}
	]
})
const currentCurrency = computed(() => appStore.globalCurrencyInfo.lang_coin)
const selectCurrency = (currency: any) => {
	for (const key in appStore.publicInfo.market.rate) {
		if (Object.prototype.hasOwnProperty.call(appStore.publicInfo.market.rate, key)) {
			const item = appStore.publicInfo.market.rate[key]
			if (item.lang_coin === currency.text) {
				appStore.setGlobalCurrencyInfo(item)
			}
		}
	}
}
const perpetualInfo = computed(() => assetsStore.perpalFutureInfo)
const standardInfo = computed(() => assetsStore.standardFutureInfo)
const perAssetsData = computed(() => perpetualInfo.value.accountList)
const standardAssetsData = computed(() => standardInfo.value.accountList)
const perPositionsData = computed(() => perpetualInfo.value.positionList)
const stPositionsData = computed(() => standardInfo.value.positionList)
const contractTotal = computed(() => {
	return roundToNDecimalPlaces(perpetualInfo.value.marginAmountUsd, 'USDT', 2)
})
const standardTotal = computed(() => {
	return roundToNDecimalPlaces(standardInfo.value.marginAmountUsd, 'USDT', 2)
})
const amountTotal = computed(() => {
	return fixRateUSDT(output.value, 'USDT', appStore.globalCurrencyInfo, false, 2)
})

const tansit_total = ref(0)
const output = useTransition(tansit_total, {
	duration: 1200,
	transition: TransitionPresets.easeInOutQuad
})
const perUnRealized = computed(() => {
	// 未实现盈亏
	return fixRateUSDT(
		perpetualInfo.value.unRealizedAmountUsd,
		perpetualInfo.value.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		true,
		2
	)
})
const perWalletBalance = computed(() => {
	// 钱包余额
	return fixRateUSDT(
		perpetualInfo.value.accountBalanceUsd,
		perpetualInfo.value.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		true,
		2
	)
})
const stUnRealized = computed(() => {
	// 未实现盈亏
	return fixRateUSDT(
		standardInfo.value.unRealizedAmountUsd,
		standardInfo.value.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		true,
		2
	)
})
const stWalletBalance = computed(() => {
	// 钱包余额
	return fixRateUSDT(
		standardInfo.value.accountBalanceUsd,
		standardInfo.value.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		true,
		2
	)
})
const perpalPnlAmount = computed(() => {
	return fixRateUSDT(
		perpetualInfo.value.pnlAmount,
		perpetualInfo.value.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		true,
		2
	)
})
const standardPnlAmount = computed(() => {
	return fixRateUSDT(
		standardInfo.value.pnlAmount,
		standardInfo.value.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		true,
		2
	)
})
const handleActiveChange = (value: string) => {
	state.active = value
}
const linkToDeposit = () => {
	isWeb.value ? router.push('/deposit') : router.push('/deposit?key=contract')
}
const linkToTransfer = () => {
	state.transferPopShow = true
}
const linkToHistory = () => {
	router.push(`/my/my-order/${state.active}?type=flow`)
}
const linkToTrade = (symbol) => {
	if (state.active === 'futures') {
		router.push('/futures/' + symbol)
	} else {
		router.push('/stFuture/' + symbol)
	}
}
const transferSuccess = async () => {
	await assetsStore.GetContranctList()
	await assetsStore.GetStandardList()

	tansit_total.value =
		Number(perpetualInfo.value?.marginAmountUsd || 0) +
		Number(standardInfo.value?.marginAmountUsd || 0)
}
const isOpenContract = computed(() => assetsStore.isOpenContract)
// 弹出协议
const openTerm = () => {
	//
}
const openContract = async () => {
	await assetsStore.UpdateAccountContract()
	notice.success(t(`my.text132`))
}
const isFutureLoading = ref(true)
const isStandardLoading = ref(true)
watch(
	() => isOpenContract.value,
	(flag) => {
		if (flag) {
			assetsStore.GetContranctList()
			isFutureLoading.value = false
			assetsStore.GetStandardList()
			isStandardLoading.value = false
		}
	}
)
onMounted(async () => {
	await appStore.getContractLists()
	await assetsStore.GetContranctList()
	isFutureLoading.value = false
	await assetsStore.GetStandardList()
	isStandardLoading.value = false
	tansit_total.value =
		Number(perpetualInfo.value?.marginAmountUsd || 0) +
		Number(standardInfo.value?.marginAmountUsd || 0)
})
const expand = ref(false)
</script>

<template>
	<div v-if="isOpenContract" class="web:w-full web:pt-[24px]">
		<div class="flex justify-between items-center ph:hidden pd:hidden">
			<div>
				<h3 class="text-style-h-3-700 text-text-primary">{{ t(`home.text25`) }}</h3>
			</div>
			<div class="flex flex-wrap flex-col">
				<div class="flex w-full justify-end">
					<div
						@click="linkToTransfer"
						class="bg-background-inverse-primary h-[34px] flex items-center justify-center rounded-full text-style-medium-500 px-4 py-[7px] text-text-inverse-primary cursor-pointer hover:bg-background-inverse-disabled">
						{{ t(`pay.text1`) }}
					</div>
					<div
						@click="linkToDeposit"
						class="ml-3 rounded-full h-[34px] flex items-center justify-center text-style-medium-500 border border-border-strong px-4 py-[7px] text-text-primary cursor-pointer hover:bg-background-secondary">
						{{ t(`my.text155`) }}
					</div>
					<div
						@click="linkToHistory"
						class="ml-3 rounded-full h-[34px] flex items-center justify-center text-style-medium-500 border border-border-strong px-4 py-[7px] text-text-primary cursor-pointer hover:bg-background-secondary">
						{{ t(`futures.txt157`) }}
					</div>
				</div>
			</div>
		</div>
		<div :class="isWeb ? 'mt-10' : 'p-4'">
			<div class="text-text-secondary flex items-center">
				<span class="text-style-body-400">{{ t(`my.text141`) }}</span>
				<div class="ml-1" @click="() => assetsStore.setIsShowAssets(!assetsStore.isShowAssets)">
					<base-icon
						v-if="assetsStore.isShowAssets"
						:size="16"
						name="my/overview/my-show-assets-icon"></base-icon>
					<base-icon v-else :size="16" name="my/overview/my-hidden-assets-icon"></base-icon>
				</div>
			</div>
			<div class="mt-2 flex items-end flex-wrap">
				<div
					v-if="!amountTotal?.includes('-')"
					class="text-text-primary text-style-h-2-700 max-w-full text-wrap break-words mr-2">
					{{ assetsStore.isShowAssets ? amountTotal : '******' }}
				</div>
				<n-popover
					v-if="amountTotal?.includes('-')"
					trigger="hover"
					class="!p-[10px] !bg-background-tooltip"
					arrow-class="!bg-background-tooltip">
					<template #trigger>
						<div
							class="text-text-secondary text-style-medium-400 mr-2 underline decoration-dashed decoration-text-tertiary underline-offset-4 cursor-help">
							<div class="text-text-primary text-style-h-2-700">
								{{ assetsStore.isShowAssets ? amountTotal : '******' }}
							</div>
						</div>
					</template>
					<p class="text-style-small-400 text-always-white max-w-[300px]">
						{{ t(`sfutures.text195`) }}
					</p>
				</n-popover>
				<div class="flex pb-1">
					<base-dropdown
						v-model="currentCurrency"
						popoverContainerClass="!-bottom-[5px] -right-[10px]"
						v-model:show="expand"
						:options="currencyList"
						width="70px"
						@select="selectCurrency">
						<div class="flex items-center cursor-pointer">
							<span class="text-style-medium-500 text-text-primary">{{ currentCurrency }}</span>
							<base-icon
								:class="[expand ? 'rotate-180' : '']"
								:size="16"
								:fill-class="'text-text-tertiary'"
								name="header/header-down-icon"></base-icon>
						</div>
					</base-dropdown>
				</div>
			</div>
			<div class="web:hidden flex flex-wrap gap-3 w-full items-center mt-6">
				<div
					class="h-6 bg-background-inverse-primary flex items-center rounded-full text-style-small-500 px-4 py-1 text-text-inverse-primary cursor-pointer">
					<div @click="linkToTransfer" class="min-w-10 h-auto text-center whitespace-nowrap">
						{{ t(`pay.text1`) }}
					</div>
				</div>
				<div
					class="h-6 rounded-full flex items-center text-style-small-500 border border-border-strong px-4 py-1 text-text-primary cursor-pointer">
					<div @click="linkToDeposit" class="min-w-10 h-auto text-center whitespace-nowrap">
						{{ t(`my.text155`) }}
					</div>
				</div>
				<div
					class="h-6 rounded-full flex items-center text-style-small-500 border border-border-strong px-4 py-1 text-text-primary cursor-pointer">
					<div @click="linkToHistory" class="min-w-10 h-auto text-center whitespace-nowrap">
						{{ t(`futures.txt157`) }}
					</div>
				</div>
			</div>
		</div>
		<div class="web:mt-[16PX]">
			<n-tabs
				class="contract"
				:class="[isWeb ? 'tabClass' : 'ph-tabs']"
				type="line"
				animated
				size="large"
				:value="state.active"
				@update:value="handleActiveChange">
				<n-tab-pane :tab="t(`my.text5`)" name="futures" :class="isWeb ? '!pt-6' : '!pt-4'">
					<div :class="isWeb ? 'flex' : 'px-4 '">
						<div :class="isWeb ? 'flex-grow' : ''">
							<div class="w-fit">
								<n-popover
									trigger="hover"
									class="!p-[10px] !bg-background-tooltip"
									arrow-class="!bg-background-tooltip">
									<template #trigger>
										<div
											class="underline decoration-dashed decoration-text-tertiary underline-offset-4">
											<span class="text-style-medium-400 text-text-secondary cursor-help">
												{{ t(`sfutures.text3`) }}
											</span>
										</div>
									</template>
									<p class="text-style-small-400 text-always-white max-w-[300px]">
										{{ t(`my.text435`) }}
									</p>
								</n-popover>
							</div>
							<h4
								:class="isWeb ? 'text-style-h-4-700' : 'text-style-h-5-700'"
								class="text-text-primary my-1">
								{{ assetsStore.isShowAssets ? contractTotal : '******' }}
								USDT
							</h4>
							<div class="flex items-center flex-wrap">
								<n-popover
									trigger="hover"
									class="!p-[10px] !bg-background-tooltip"
									arrow-class="!bg-background-tooltip">
									<template #trigger>
										<div
											class="text-text-secondary text-style-medium-400 mr-2 underline decoration-dashed decoration-text-tertiary underline-offset-4 cursor-help">
											{{ t(`my.text175`) }}
										</div>
									</template>
									<p class="text-style-small-400 text-always-white max-w-[300px]">
										{{ t(`my.text438`) }}
									</p>
								</n-popover>
								<div
									class="text-style-medium-400"
									:class="setPnlClass(perpalPnlAmount, 'text-text-secondary')">
									{{ assetsStore.isShowAssets ? perpalPnlAmount : '****' }} ({{
										assetsStore.isShowAssets ? perpetualInfo.pnlRate : '**'
									}})
								</div>
							</div>
						</div>
						<div :class="isWeb ? 'flex-grow mx-4' : 'my-4'">
							<div class="w-fit">
								<n-popover
									trigger="hover"
									class="!p-[10px] !bg-background-tooltip"
									arrow-class="!bg-background-tooltip">
									<template #trigger>
										<div
											class="underline decoration-dashed decoration-text-tertiary underline-offset-4">
											<span class="text-style-medium-400 text-text-secondary cursor-help">
												{{ t(`sfutures.text1`) }}
											</span>
										</div>
									</template>
									<p class="text-style-small-400 text-always-white max-w-[300px]">
										{{ t(`my.text436`) }}
									</p>
								</n-popover>
							</div>
							<h4
								:class="isWeb ? 'text-style-h-4-700' : 'text-style-h-5-700'"
								class="text-text-primary my-1">
								{{
									assetsStore.isShowAssets
										? roundToNDecimalPlaces(perpetualInfo.accountBalanceUsd, 'USDT', 2)
										: '****'
								}}
								USDT
							</h4>
							<div class="text-text-secondary text-style-medium-400">
								{{ assetsStore.isShowAssets ? '≈' + perWalletBalance : '****' }}
							</div>
						</div>
						<div :class="isWeb ? 'flex-grow' : ''">
							<div class="w-fit">
								<n-popover
									trigger="hover"
									class="!p-[10px] !bg-background-tooltip"
									arrow-class="!bg-background-tooltip">
									<template #trigger>
										<div
											class="underline decoration-dashed decoration-text-tertiary underline-offset-4">
											<span class="text-style-medium-400 text-text-secondary cursor-help">
												{{ t(`sfutures.text2`) }}
											</span>
										</div>
									</template>
									<p class="text-style-small-400 text-always-white max-w-[300px]">
										{{ t(`my.text434`) }}
									</p>
								</n-popover>
							</div>
							<h4
								:class="[
									isWeb ? 'text-style-h-4-700' : 'text-style-h-5-700',
									setPnlClass(
										roundToNDecimalPlaces(perpetualInfo.unRealizedAmountUsd, 'USDT', 2),
										'text-text-primary'
									)
								]"
								class="my-1 text-function-buy">
								{{
									assetsStore.isShowAssets
										? roundToNDecimalPlaces(perpetualInfo.unRealizedAmountUsd, 'USDT', 2)
										: '****'
								}}
								USDT
							</h4>
							<div class="text-text-secondary text-style-medium-400">
								{{ assetsStore.isShowAssets ? '≈' + perUnRealized : '****' }}
							</div>
						</div>
					</div>
					<div
						:class="
							isWeb ? 'mt-6 border border-border-subtle rounded-[16px] p-6 !pt-3' : 'px-4 mt-6'
						">
						<n-tabs type="line" animated size="large" :class="[isWeb ? '' : 'ph-child-tabs']">
							<n-tab-pane :tab="t(`home.text22`)" name="a" class="web:!pt-[12px] ph:!pt-0 pd:!pt-0">
								<n-data-table
									class="custom-data-table-class custom-data-table-class-px-16 mb-10 ph:hidden pd:hidden"
									:bordered="false"
									:columns="assetsColumn"
									:data="perAssetsData"
									:loading="isFutureLoading"
									:pagination="false">
									<template #loading><LottieIcon /></template>
									<template #empty><Empty /></template>
								</n-data-table>
								<div
									v-if="isFutureLoading"
									class="web:hidden w-full h-full flex justify-center items-center pt-[80px]">
									<LottieIcon />
								</div>
								<div v-else class="web:hidden">
									<div class="py-4" v-for="(item, index) in perAssetsData" :key="index">
										<div class="flex items-center justify-between">
											<div class="flex items-center">
												<img :src="getCoin(item.symbol)" class="w-6 h-6" alt="" />
												<p class="text-style-medium-700 text-text-primary ml-2">
													{{ item.symbol }}
												</p>
											</div>
											<div class="flex items-center justify-end">
												<div
													class="bg-background-tertiary flex items-center rounded-full px-2 py-1 cursor-pointer">
													<div
														@click="linkToTransfer"
														class="min-w-10 h-auto text-center text-style-small-500 text-text-primary">
														{{ t(`pay.text1`) }}
													</div>
												</div>
												<div
													class="bg-background-tertiary flex items-center rounded-full px-2 py-1 cursor-pointer ml-[10px]">
													<div
														@click="
															() => {
																if (state.active === 'futures') {
																	router.push('/futures/' + 'BTC-USDT')
																} else {
																	router.push('/stFuture/' + 'BTC-USDT')
																}
															}
														"
														class="min-w-10 h-auto text-center text-style-small-500 text-text-primary">
														{{ t(`my.text7`) }}
													</div>
												</div>
											</div>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">
												{{ t('sfutures.text1') }}
											</p>
											<p class="text-style-medium-400 text-text-primary">
												{{
													assetsStore.isShowAssets
														? roundToNDecimalPlaces(item.accountBalance, item.symbol)
														: '****'
												}}
											</p>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">
												{{ t(`sfutures.text2`) }}
											</p>
											<p class="text-style-medium-400 text-text-primary">
												{{
													assetsStore.isShowAssets
														? roundToNDecimalPlaces(item.unRealizedAmount, item.symbol)
														: '****'
												}}
											</p>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">
												{{ t(`sfutures.text3`) }}
											</p>
											<p class="text-style-medium-400 text-text-primary">
												{{
													assetsStore.isShowAssets
														? roundToNDecimalPlaces(item.marginAmount, item.symbol)
														: '****'
												}}
											</p>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">{{ t(`my.text152`) }}</p>
											<p class="text-style-medium-400 text-text-primary">
												{{
													assetsStore.isShowAssets
														? roundToNDecimalPlaces(item.canTransferAmount, item.symbol)
														: '****'
												}}
											</p>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">{{ t(`trial.text1`) }}</p>
											<p class="text-style-medium-400 text-text-primary">
												{{
													assetsStore.isShowAssets
														? roundToNDecimalPlaces(item.trialAmount, item.symbol)
														: '****'
												}}
											</p>
										</div>
									</div>
									<div
										class="web:hidden text-center mt-[80px] mb-[60px]"
										v-if="!perAssetsData?.length">
										<Empty :text="t(`pay.text11`)" />
									</div>
								</div>
							</n-tab-pane>
							<n-tab-pane :tab="t(`my.text157`)" name="b" class="web:!pt-[12px] ph:!pt-0 pd:!pt-0">
								<n-data-table
									class="custom-data-table-class custom-table-padding mb-[13px] ph:hidden pd:hidden"
									:bordered="false"
									:columns="positionsColumn"
									:data="perPositionsData"
									:loading="isFutureLoading"
									:pagination="false">
									<template #loading><LottieIcon /></template>
									<template #empty><Empty /></template>
								</n-data-table>
								<div
									v-if="isFutureLoading"
									class="web:hidden w-full h-full flex justify-center items-center pt-[80px]">
									<LottieIcon />
								</div>
								<div v-else class="web:hidden">
									<div class="py-4" v-for="(item, index) in perPositionsData" :key="index">
										<div class="flex items-center justify-between">
											<div class="flex items-center">
												<div
													:class="`w-[4px] h-[14px] rounded-[11px] ${item.orderSide === 'BUY' ? 'bg-function-buy' : 'bg-function-sell'}`"></div>
												<p class="text-style-medium-700 text-text-primary mx-[4px]">
													{{ item.symbol }}
												</p>
												<div class="text-style-small-400 text-text-tertiary">
													{{
														state.active === 'futures' ? t(`sfutures.text31`) : t(`sfutures.text94`)
													}}
												</div>
												<p
													:class="
														item.orderSide === 'BUY'
															? 'text-function-buy bg-function-buy-light-background'
															: 'text-function-sell bg-function-sell-light-background'
													"
													class="ml-[4px] py-[1px] px-[4px] rounded-[2px] text-style-small-500">
													{{ item.leverageLevel + 'x' }}
												</p>
											</div>
											<div
												class="bg-background-tertiary flex items-center rounded-full px-2 py-1 cursor-pointer">
												<div
													@click="linkToTrade(item.symbol)"
													class="min-w-10 h-auto text-center text-style-small-500 text-text-primary">
													{{ t(`my.text7`) }}
												</div>
											</div>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">
												{{ t(`my.text154`) }}
											</p>
											<p class="text-style-medium-400 text-text-primary">
												{{
													assetsStore.isShowAssets
														? fixD(
																nul(
																	symbolMultiplier(item.contractName).multiplier,
																	item.positionVolume
																),
																symbolMultiplier(item.contractName).precision
															) + item.contractName.split('-')[1]
														: '****'
												}}
											</p>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">
												{{ t(`sfutures.text2`) }}
											</p>
											<p class="text-style-medium-400 text-text-primary">
												{{
													assetsStore.isShowAssets
														? roundToNDecimalPlaces(item.unRealizedAmount, item.symbol)
														: '****'
												}}
											</p>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">
												{{ t(`sfutures.text124`) }}
											</p>
											<p class="text-style-medium-400 text-text-primary">
												{{ assetsStore.isShowAssets ? item.openAvgPrice : '****' }}
											</p>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">
												{{ t(`sfutures.text34`) }}
											</p>
											<p class="text-style-medium-400 text-text-primary">
												{{ assetsStore.isShowAssets ? item.indexPrice : '****' }}
											</p>
										</div>
									</div>
									<div
										class="web:hidden text-center mt-[80px] mb-[60px]"
										v-if="!perPositionsData?.length">
										<Empty :text="t(`pay.text11`)" />
									</div>
								</div>
							</n-tab-pane>
						</n-tabs>
					</div>
				</n-tab-pane>
				<!-- 先屏蔽标准合约 -->
				<n-tab-pane :tab="t(`home.text5`)" name="st-futures" :class="isWeb ? '!pt-6' : '!pt-4'">
					<div :class="isWeb ? 'flex' : 'px-4 '">
						<div :class="isWeb ? 'flex-grow' : ''">
							<div class="w-fit">
								<n-popover
									trigger="hover"
									class="!p-[10px] !bg-background-tooltip"
									arrow-class="!bg-background-tooltip">
									<template #trigger>
										<div
											class="underline decoration-dashed decoration-text-tertiary underline-offset-4">
											<span class="text-style-medium-400 text-text-secondary cursor-help">
												{{ t(`sfutures.text3`) }}
											</span>
										</div>
									</template>
									<p class="text-style-small-400 text-always-white max-w-[300px]">
										{{ t(`my.text435`) }}
									</p>
								</n-popover>
							</div>
							<h4
								:class="isWeb ? 'text-style-h-4-700' : 'text-style-h-5-700'"
								class="text-text-primary my-1">
								{{ assetsStore.isShowAssets ? standardTotal : '******' }}
								USDT
							</h4>
							<div class="flex items-center">
								<n-popover
									trigger="hover"
									class="!p-[10px] !bg-background-tooltip"
									arrow-class="!bg-background-tooltip">
									<template #trigger>
										<div
											class="text-text-secondary text-style-medium-400 mr-2 underline decoration-dashed decoration-text-tertiary underline-offset-4 cursor-help">
											{{ t(`my.text175`) }}
										</div>
									</template>
									<p class="text-style-small-400 text-always-white max-w-[300px]">
										{{ t(`my.text438`) }}
									</p>
								</n-popover>
								<div
									class="text-style-medium-400"
									:class="setPnlClass(standardPnlAmount, 'text-text-secondary')">
									{{ assetsStore.isShowAssets ? standardPnlAmount : '****' }} ({{
										assetsStore.isShowAssets ? standardInfo.pnlRate : '**'
									}})
								</div>
							</div>
						</div>
						<div :class="isWeb ? 'flex-grow mx-4' : 'my-4'">
							<div class="w-fit">
								<n-popover
									trigger="hover"
									class="!p-[10px] !bg-background-tooltip"
									arrow-class="!bg-background-tooltip">
									<template #trigger>
										<div
											class="underline decoration-dashed decoration-text-tertiary underline-offset-4">
											<span class="text-style-medium-400 text-text-secondary cursor-help">
												{{ t(`sfutures.text1`) }}
											</span>
										</div>
									</template>
									<p class="text-style-small-400 text-always-white max-w-[300px]">
										{{ t(`my.text436`) }}
									</p>
								</n-popover>
							</div>
							<h4
								:class="isWeb ? 'text-style-h-4-700' : 'text-style-h-5-700'"
								class="text-text-primary my-1">
								{{
									assetsStore.isShowAssets
										? roundToNDecimalPlaces(standardInfo.accountBalanceUsd, 'USDT', 2)
										: '****'
								}}
								USDT
							</h4>
							<div class="text-text-secondary text-style-medium-400">
								{{ assetsStore.isShowAssets ? '≈' + stWalletBalance : '****' }}
							</div>
						</div>
						<div :class="isWeb ? 'flex-grow' : ''">
							<div class="w-fit">
								<n-popover
									trigger="hover"
									class="!p-[10px] !bg-background-tooltip"
									arrow-class="!bg-background-tooltip">
									<template #trigger>
										<div
											class="underline decoration-dashed decoration-text-tertiary underline-offset-4">
											<span class="text-style-medium-400 text-text-secondary cursor-help">
												{{ t(`sfutures.text2`) }}
											</span>
										</div>
									</template>
									<p class="text-style-small-400 text-always-white max-w-[300px]">
										{{ t(`my.text434`) }}
									</p>
								</n-popover>
							</div>
							<h4
								:class="[
									isWeb ? 'text-style-h-4-700' : 'text-style-h-5-700',
									setPnlClass(
										roundToNDecimalPlaces(standardInfo.unRealizedAmountUsd, 'USDT', 2),
										'text-text-primary'
									)
								]"
								class="text-function-buy my-1">
								{{
									assetsStore.isShowAssets
										? roundToNDecimalPlaces(standardInfo.unRealizedAmountUsd, 'USDT', 2)
										: '****'
								}}
								USDT
							</h4>
							<div
								:class="isWeb ? 'text-style-medium-400' : 'text-style-small-400'"
								class="text-text-primary">
								{{ assetsStore.isShowAssets ? '≈' + stUnRealized : '****' }}
							</div>
						</div>
					</div>
					<div
						:class="
							isWeb ? 'mt-6 border border-border-subtle rounded-[16px] p-6 !pt-3' : 'px-4 mt-6'
						">
						<n-tabs type="line" animated size="large" :class="[isWeb ? '' : 'ph-child-tabs']">
							<n-tab-pane :tab="t(`home.text22`)" name="a" class="web:!pt-[12px] ph:!pt-0 pd:!pt-0">
								<n-data-table
									class="custom-data-table-class custom-data-table-class-px-16 mb-10 ph:hidden pd:hidden"
									:bordered="false"
									:columns="assetsColumn"
									:data="standardAssetsData"
									:loading="isStandardLoading"
									:pagination="false">
									<template #loading><LottieIcon /></template>
									<template #empty><Empty /></template>
								</n-data-table>
								<div
									v-if="isStandardLoading"
									class="web:hidden w-full h-full flex justify-center items-center pt-[80px]">
									<LottieIcon />
								</div>
								<div v-else class="web:hidden">
									<div class="py-4" v-for="(item, index) in standardAssetsData" :key="index">
										<div class="flex items-center justify-between">
											<div class="flex items-center">
												<img :src="getCoin(item.symbol)" class="w-6 h-6" alt="" />
												<p class="text-style-medium-700 text-text-primary ml-2">
													{{ item.symbol }}
												</p>
											</div>
											<div class="flex items-center justify-end">
												<div
													class="bg-background-tertiary flex items-center rounded-full px-2 py-1 cursor-pointer">
													<div
														@click="linkToTransfer"
														class="min-w-10 h-auto text-center text-style-small-500 text-text-primary">
														{{ t(`pay.text1`) }}
													</div>
												</div>
												<div
													class="bg-background-tertiary flex items-center rounded-full px-2 py-1 cursor-pointer ml-[10px]">
													<div
														@click="
															() => {
																if (state.active === 'futures') {
																	router.push('/futures/' + 'BTC-USDT')
																} else {
																	router.push('/stFuture/' + 'BTC-USDT')
																}
															}
														"
														class="min-w-10 h-auto text-center text-style-small-500 text-text-primary">
														{{ t(`my.text7`) }}
													</div>
												</div>
											</div>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">
												{{ t('sfutures.text1') }}
											</p>
											<p class="text-style-medium-400 text-text-primary">
												{{
													assetsStore.isShowAssets
														? roundToNDecimalPlaces(item.accountBalance, item.symbol)
														: '****'
												}}
											</p>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">
												{{ t(`sfutures.text2`) }}
											</p>
											<p class="text-style-medium-400 text-text-primary">
												{{
													assetsStore.isShowAssets
														? roundToNDecimalPlaces(item.unRealizedAmount, item.symbol)
														: '****'
												}}
											</p>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">
												{{ t(`sfutures.text3`) }}
											</p>
											<p class="text-style-medium-400 text-text-primary">
												{{
													assetsStore.isShowAssets
														? roundToNDecimalPlaces(item.marginAmount, item.symbol)
														: '****'
												}}
											</p>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">{{ t(`my.text152`) }}</p>
											<p class="text-style-medium-400 text-text-primary">
												{{
													assetsStore.isShowAssets
														? roundToNDecimalPlaces(item.canTransferAmount, item.symbol)
														: '****'
												}}
											</p>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">{{ t(`trial.text1`) }}</p>
											<p class="text-style-medium-400 text-text-primary">
												{{
													assetsStore.isShowAssets
														? roundToNDecimalPlaces(item.trialAmount, item.symbol)
														: '****'
												}}
											</p>
										</div>
									</div>
									<div class="web:hidden text-center mt-[80px]" v-if="!standardAssetsData?.length">
										<Empty />
									</div>
								</div>
							</n-tab-pane>
							<n-tab-pane :tab="t(`my.text157`)" name="b" class="web:!pt-[12px] ph:!pt-0 pd:!pt-0">
								<n-data-table
									class="custom-data-table-class custom-data-table-class-px-16 mb-[13px] ph:hidden pd:hidden"
									:bordered="false"
									:columns="positionsColumn"
									:data="stPositionsData"
									:loading="isStandardLoading"
									:pagination="false">
									<template #loading><LottieIcon /></template>
									<template #empty><Empty /></template>
								</n-data-table>
								<div
									v-if="isStandardLoading"
									class="web:hidden w-full h-full flex justify-center items-center pt-[80px]">
									<LottieIcon />
								</div>
								<div v-else class="web:hidden">
									<div class="py-4" v-for="(item, index) in stPositionsData" :key="index">
										<div class="flex items-center justify-between">
											<div class="flex items-center">
												<div
													:class="`w-[4px] h-[14px] rounded-[11px] ${item.orderSide === 'BUY' ? 'bg-function-buy' : 'bg-function-sell'}`"></div>
												<p class="text-style-medium-700 text-text-primary mx-[4px]">
													{{ item.symbol }}
												</p>
												<div class="text-style-small-400 text-text-tertiary">
													{{
														state.active === 'futures' ? t(`sfutures.text31`) : t(`sfutures.text94`)
													}}
												</div>
												<p
													:class="
														item.orderSide === 'BUY'
															? 'text-function-buy bg-function-buy-light-background'
															: 'text-function-sell bg-function-sell-light-background'
													"
													class="ml-[4px] py-[1px] px-[4px] rounded-[2px] text-style-small-500">
													{{ item.leverageLevel + 'x' }}
												</p>
											</div>
											<div
												class="bg-background-tertiary flex items-center rounded-full px-2 py-1 cursor-pointer">
												<div
													@click="linkToTrade(item.symbol)"
													class="min-w-10 h-auto text-center text-style-small-500 text-text-primary">
													{{ t(`my.text7`) }}
												</div>
											</div>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">
												{{ t(`my.text154`) }}
											</p>
											<p class="text-style-medium-400 text-text-primary">
												{{
													assetsStore.isShowAssets
														? fixD(
																nul(
																	symbolMultiplier(item.contractName).multiplier,
																	item.positionVolume
																),
																symbolMultiplier(item.contractName).precision
															) + item.contractName.split('-')[1]
														: '****'
												}}
											</p>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">
												{{ t(`sfutures.text2`) }}
											</p>
											<p class="text-style-medium-400 text-text-primary">
												{{
													assetsStore.isShowAssets
														? roundToNDecimalPlaces(item.unRealizedAmount, item.symbol)
														: '****'
												}}
											</p>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">
												{{ t(`sfutures.text124`) }}
											</p>
											<p class="text-style-medium-400 text-text-primary">
												{{ assetsStore.isShowAssets ? item.openAvgPrice : '****' }}
											</p>
										</div>
										<div class="flex items-center justify-between mt-2">
											<p class="text-style-medium-400 text-text-tertiary">
												{{ t(`sfutures.text34`) }}
											</p>
											<p class="text-style-medium-400 text-text-primary">
												{{ assetsStore.isShowAssets ? item.indexPrice : '****' }}
											</p>
										</div>
									</div>
									<div class="web:hidden text-center mt-[80px]" v-if="!stPositionsData?.length">
										<Empty />
									</div>
								</div>
							</n-tab-pane>
						</n-tabs>
					</div>
				</n-tab-pane>
			</n-tabs>
		</div>
	</div>
	<div v-else class="web:w-full web:pt-[50px] flex items-center justify-center ph:px-4">
		<div class="w-[420px] h-[300px] rounded px-[40px] py-[32px]">
			<h4 class="text-style-h-4-700 text-text-primary">{{ t(`sfutures.text45`) }}</h4>
			<p class="my-[24px] text-style-medium-400 text-text-secondary">
				{{ t(`sfutures.text46`) }}
			</p>
			<p>
				<base-checkbox v-model:checked="isAgree" class="text-style-small-400">
					{{ t(`sfutures.text47`) }}
					<span class="text-link-default" @click="openTerm">{{ t(`sfutures.text48`) }}</span>
				</base-checkbox>
			</p>
			<Button
				class="w-[240px] bg-function-brand mt-[12px]"
				:disabled="!isAgree"
				@click="openContract">
				<div class="text-style-medium-400 text-always-black">{{ t(`my.text115`) }}</div>
			</Button>
		</div>
	</div>
	<TransferPop
		v-model:show="state.transferPopShow"
		@confirm="transferSuccess"
		:from="'wallet'"
		:to="'contract'"></TransferPop>
	<!-- <TransferPop
		v-model:show="state.transferPopShow"
		@confirm="transferSuccess"
		:from="'wallet'"
		:to="state.active === 'futures' ? 'contract' : 'standard'"></TransferPop> -->
</template>

<style scoped lang="scss">
.tabClass {
	:deep(.n-tabs-tab-pad) {
		width: 32px;
	}
}

.contract {
	:deep(.n-tabs-nav--line-type) {
		.n-tabs-tab {
			.n-tabs-tab__label {
				font-size: 16px;
				font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
				font-style: normal;
				line-height: 24px;
			}
		}
	}
}

.ph-tabs::v-deep {
	.n-tabs-nav--line-type {
		.n-tabs-nav-scroll-wrapper {
			padding: 0 16px;
		}
	}
}

.ph-child-tabs::v-deep {
	.n-tabs-nav-scroll-wrapper {
		padding: 0 !important;
	}
}

.custom-table-padding::v-deep {
	.n-data-table-tbody {
		.n-data-table-tr {
			.n-data-table-td {
				background: transparent;
				padding-top: 5px;
				padding-bottom: 4px;
				border-color: var(--color-border-gutter);
			}
		}
	}
}
</style>
