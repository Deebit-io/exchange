<template>
	<div @click="openDrawer" class="w-full flex justify-between items-center py-[12px]">
		<div class="flex items-center">
			<img v-if="!isWallet" class="w-[24px] h-[24px] mr-[8px]" :src="getCoin(coinName)" />
			<div>
				<div class="text-text-primary text-style-medium-700">{{ isWallet ? name : coinName }}</div>
				<div v-show="!isWallet" class="text-text-tertiary text-style-small-400">
					{{ coinSymbol }}
				</div>
			</div>
		</div>
		<div class="flex items-center">
			<div class="text-text-primary text-style-medium-500 text-right">
				<div>
					{{
						assetsStore.isShowAssets
							? isWallet
								? roundToNDecimalPlaces(amount, 'USDT')
								: roundToNDecimalPlaces(amount, coinName)
							: '****'
					}}
				</div>
				<div class="text-text-tertiary">
					{{
						assetsStore.isShowAssets
							? isWallet
								? fiat
								: fixRateUSDT(amount, coinName, appStore.globalCurrencyInfo, true, 2, true)
							: '****'
					}}
				</div>
			</div>
			<div class="w-[16px] ml-[12px] flex justify-center">
				<BaseIcon name="my/vector" :size="16" class="text-text-primary" />
			</div>
		</div>
	</div>
	<n-drawer
		v-if="!isWeb"
		v-model:show="active"
		width="100%"
		placement="bottom"
		:height="drawerHeight"
		class="border-t border-border-subtle !rounded-t-[8px] bg-background-primary">
		<n-drawer-content class="py-0 px-0">
			<template #header>
				<div class="flex justify-between items-center">
					<div class="flex items-center">
						<img v-if="!isWallet" class="w-[24px] h-[24px] mr-[8px]" :src="getCoin(coinName)" />
						<h5 class="text-text-primary text-style-h-5-700">
							<div>{{ isWallet ? name : coinName }}</div>
						</h5>
					</div>
					<base-icon
						@click="active = false"
						class="text-text-tertiary"
						:size="24"
						name="header/close-drawer-icon"></base-icon>
				</div>
			</template>
			<div class="text-text-primary text-style-medium-500">
				<div class="mt-[26px] flex justify-between">
					<div class="text-style-medium-400 text-text-primary">{{ t('pay.text4') }}</div>
					<div class="text-text-primary text-style-medium-500 text-right">
						<div>
							{{
								isWallet
									? roundToNDecimalPlaces(amount, 'USDT')
									: roundToNDecimalPlaces(amount, coinName)
							}}
						</div>
						<div class="text-text-tertiary">
							{{ isWallet ? fiat : fixRateUSDT(amount, coinName, appStore.globalCurrencyInfo) }}
						</div>
					</div>
				</div>
				<div v-if="isOtc">
					<div class="flex items-center justify-between my-[8px] text-text-primary">
						<div class="text-style-medium-400">{{ t('pay.text6') }}</div>
						<div class="text-style-medium-500">
							{{ roundToNDecimalPlaces(available, coinName) }}
						</div>
					</div>
					<div class="flex items-center justify-between text-text-primary">
						<div class="text-style-medium-400">{{ t('my.text332') }}</div>
						<div class="text-style-medium-500">
							{{ roundToNDecimalPlaces(unAvailable, coinName) }}
						</div>
					</div>
				</div>
				<!-- <div v-if="isSpot">
					<div class="flex items-center justify-between my-[8px] text-text-primary">
						<div class="text-style-medium-400">{{ t('pay.text6') }}</div>
						<div class="text-style-medium-500">
							{{ roundToNDecimalPlaces(available, coinName) }}
						</div>
					</div>
					<div class="flex items-center justify-between my-[8px] text-text-primary">
						<div class="text-style-medium-400">{{ t(`my.text332`) }}</div>
						<div class="text-style-medium-500">
							{{ roundToNDecimalPlaces(riskFreezeBalance, coinName) }}
						</div>
					</div>
				</div> -->
				<div v-if="isSpot">
					<div>
						<div class="flex items-center justify-between mb-[12px]">
							<p class="text-style-medium-500 text-text-secondary">{{ t(`my.text144`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ roundToNDecimalPlaces(available, coinName) }}
							</p>
						</div>
						<div class="flex items-center justify-between mb-[12px]">
							<p class="text-style-medium-500 text-text-secondary">{{ t(`my.text161`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ roundToNDecimalPlaces(risk_freeze_balance, coinName) }}
							</p>
						</div>
						<div class="flex items-center justify-between mb-[12px]">
							<p class="text-style-medium-500 text-text-secondary">{{ t(`my.text332`) }}</p>
							<p class="text-style-medium-500 text-text-primary">
								{{ roundToNDecimalPlaces(riskFreezeBalance, coinName) }}
							</p>
						</div>
					</div>
					<!-- <div class="flex justify-between mt-2">
						<div>{{ t('my.text144') }}</div>
						<div class="text-text-primary text-style-medium-500 text-right">
							<div>{{ roundToNDecimalPlaces(available, coinName) }}</div>
						</div>
					</div>
					<div class="flex justify-between mt-2">
						<div>{{ t('my.text161') }}</div>
						<div class="text-text-primary text-style-medium-500 text-right">
							<div>{{ roundToNDecimalPlaces(unAvailable, coinName) }}</div>
						</div>
					</div> -->
					<!-- <div class="flex justify-between mt-[24px]">
						<div
							v-for="spot in coinList"
							:key="spot.symbol"
							class="min-w-[170px] px-[16px] py-[10px] border border-solid border-border-strong rounded-[8px] text-style-medium-500">
							<div class="text-text-tertiary text-style-small-400 mb-[12px]">
								{{ t('home.text3') }}
							</div>
							<div class="text-text-primary">{{ spot.name }}</div>
							<div class="flex">
								<span class="mr-[10px] text-text-primary">{{ spot.price }}</span>
								<span :class="setClass(spot.quoteFeeRate, 'text-text-tertiary')">
									{{ spot.quoteFeeRate * 100 }}%
								</span>
							</div>
						</div>
					</div> -->
					<div
						class="py-[24px] flex justify-between gap-[12px] border-0 border-t border-solid border-border-gutter text-text-primary">
						<div
							@click="
								router.push({
									path: '/deposit',
									query: {
										coinName: props.coinName,
										key: props.walletType
									}
								})
							"
							class="flex text-style-medium-500 justify-center flex-grow px-[10px] py-[6px] bg-background-tertiary rounded-full">
							{{ t(`home.text144`) }}
						</div>
						<div
							@click="router.push('/convert')"
							class="flex text-style-medium-500 justify-center flex-grow px-[10px] py-[6px] bg-background-tertiary rounded-full">
							{{ t(`convert.text1`) }}
						</div>
						<div
							@click="
								router.push({
									path: '/withdraw',
									query: {
										coinName: props.coinName,
										key: props.walletType
									}
								})
							"
							class="flex text-style-medium-500 justify-center flex-grow px-[10px] py-[6px] bg-background-tertiary rounded-full">
							{{ t(`my.text158`) }}
						</div>
					</div>
					<!-- <div class="mt-[24px] text-style-body-700">
						{{ t('my.text162') }}
					</div> -->
					<div class="flex items-center justify-between mb-[12px]">
						<p>{{ t(`my.text162`) }}</p>
						<div class="">
							<n-select
								v-model:value="state.historyType"
								:options="recordoptions"
								:consistent-menu-width="false"
								class="historySelect" />
						</div>
					</div>
					<!-- <div class="flex flex-wrap my-[16px]">
						<div
							v-for="(item, index) in recordoptions"
							:key="index"
							@click="handleSelect(item)"
							:class="
								item.key === selectedOpt.key
									? 'text-text-primary border-text-primary'
									: 'text-text-secondary border-border-strong'
							"
							class="min-w-[60px] text-center px-2 py-[4px] mr-2 border border-solid rounded-[4px] text-style-small-500">
							{{ item.label }}
						</div>
					</div> -->
					<div
						class="overflow-y-auto"
						style="height: calc(100vh - 450px)"
						@scroll.passive="handleScroll">
						<!-- <div
							v-for="(item, index) in historyList"
							:key="index"
							class="flex justify-between text-style-medium-700 text-text-primary mb-[10px]">
							<div class="min-h-[40px] max-w-[220px]">
								<p>
									{{
										selectedOpt.key === historyTabEnum.spotTrading
											? item.side
											: recordoptions.find((j) => j.key === selectedOpt.key)?.label
									}}
								</p>
								<p v-if="selectedOpt.key === historyTabEnum.transfer" class="text-style-small-400">
									{{ item.transferType }}
								</p>
								<p
									v-if="selectedOpt.key === historyTabEnum.transfer"
									class="text-text-tertiary text-style-small-500 mt-1">
									{{ getLabel(item.status_text) }}
								</p>
								<p class="text-style-small-400">
									
									{{ dateTimeFormat(item.createdAtTime) }}{{selectedOpt.key}}{{ historyTabEnum.spotTrading }}
								</p>
							</div>
							<div v-if="selectedOpt.key !== historyTabEnum.spotTrading">
								<div
									v-if="
										selectedOpt.key === 'deposit' ||
										selectedOpt.key === 'present_coin' ||
										selectedOpt.key === 'invite' ||
										selectedOpt.key === 'co_follow_profit_settle_in'
									">
									<span style="color: var(--color-function-buy)">
										+{{ formatAmount(item.amount) }} {{ item.coinSymbol }}
									</span>
								</div>
								<div v-else-if="selectedOpt.key === 'withdraw'">
									<span style="color: var(--color-function-sell)">
										-{{ formatAmount(item.amount) }} {{ item.coinSymbol }}
									</span>
								</div>
								<div v-else>{{ formatAmount(item.amount) }} {{ item.coinSymbol }}</div>
							</div>
							<div v-else>{{ item.deal_price }} {{ item.feeCoin.toUpperCase() }}</div>
						</div> -->
						<div
							class="py-[12px] flex justify-between border-b-[1px] border-b-solid border-b-border-strong"
							v-for="(item, index) in historyList"
							:key="index">
							<div>
								<p class="text-text-primary text-style-medium-500">
									{{ recordoptions.find((j) => j.value === state.historyType)?.label }}
								</p>
								<p
									v-if="state.historyType === 'spotTrading'"
									class="text-text-tertiary text-style-small-500 mt-1">
									<span>
										{{ item.trendSide == 'BUY' ? $t('sfutures.text17') : $t('sfutures.text18')
										}}{{ item.baseCoin }}
									</span>
								</p>
								<p
									v-if="
										[historyTabEnum.deposit, historyTabEnum.withdraw].includes(state.historyType)
									"
									class="text-text-tertiary text-style-small-500 mt-1">
									{{ item.account }}
								</p>
								<p
									v-if="state.historyType === historyTabEnum.transfer"
									class="text-text-tertiary text-style-small-500 mt-1">
									{{ item.transferType }}
								</p>
								<p
									v-if="state.historyType === historyTabEnum.transfer"
									class="text-text-tertiary text-style-small-500 mt-1">
									{{ getLabel(item.status_text) }}
								</p>
								<p
									v-if="state.historyType === 'invite'"
									class="text-text-tertiary text-style-small-500 mt-1">
									{{ dateTimeFormat(item.time) }}
								</p>
								<p
									v-else-if="state.historyType === 'spotTrading'"
									class="text-text-tertiary text-style-small-500 mt-1">
									{{ dateTimeFormat(item.ctime) }}
								</p>

								<p v-else class="text-text-tertiary text-style-small-500 mt-1">
									{{ dateTimeFormat(item.createdAtTime) }}
								</p>
							</div>
							<div class="text-text-primary text-style-medium-500">
								<div
									v-if="
										state.historyType === 'deposit' ||
										state.historyType === 'present_coin' ||
										state.historyType === 'invite' ||
										state.historyType === 'co_follow_profit_settle_in'
									">
									<span style="color: var(--color-function-buy)">
										+{{ formatAmount(item.amount) }} {{ item.coinSymbol }}
									</span>
								</div>
								<div v-else-if="state.historyType === 'withdraw'">
									<span style="color: var(--color-function-sell)">
										-{{ formatAmount(item.amount) }} {{ item.coinSymbol }}
									</span>
								</div>
								<div v-else-if="state.historyType === 'spotTrading'">
									<template v-if="name === item.quoteCoin">
										<span style="color: var(--color-function-buy)" v-if="item.trendSide == 'SELL'">
											+{{ formatAmount(item.usdtTotal) }} {{ item.quoteCoin }}
										</span>
										<span style="color: var(--color-function-sell)" v-else>
											-{{ formatAmount(item.usdtTotal) }} {{ item.quoteCoin }}
										</span>
									</template>
									<template v-else>
										<span style="color: var(--color-function-buy)" v-if="item.trendSide == 'BUY'">
											+{{ formatAmount(item.volume) }} {{ item.baseCoin }}
										</span>
										<span style="color: var(--color-function-sell)" v-else>
											-{{ formatAmount(item.volume) }} {{ item.baseCoin }}
										</span>
									</template>
								</div>
								<div v-else>{{ formatAmount(item.amount) }} {{ item.coinSymbol }}</div>
							</div>
						</div>
						<div class="text-center py-2 text-text-tertiary text-style-small-500">
							<span v-if="loading">{{ $t('home.text142') }}</span>
							<span v-else-if="finished">{{ $t('home.text143') }}</span>
						</div>
					</div>
				</div>
				<!-- 资金账户按钮 -->
				<div
					v-else-if="isOtc"
					class="py-[24px] px-4 flex justify-between gap-[12px] fixed bottom-0 left-0 w-[100vw] border-0 border-t border-solid border-border-gutter text-text-primary">
					<div
						@click="router.push('/buy-coin/quick/buy')"
						class="flex text-style-medium-500 w-[46px] justify-center flex-grow px-[10px] py-[6px] bg-background-tertiary rounded-full">
						{{ t('buycoin.txt1') }}
					</div>
					<div
						@click="router.push('/buy-coin/optional')"
						class="flex text-style-medium-500 w-[46px] justify-center flex-grow px-[10px] py-[6px] bg-background-tertiary rounded-full">
						{{ 'C2C' }}
					</div>
				</div>
				<!-- 现货按钮 -->
				<!-- <div
					v-else-if="isSpot"
					class="py-[24px] px-4 flex justify-between gap-[12px] fixed bottom-0 left-0 w-[100vw] border-0 border-t border-solid border-border-gutter text-text-primary">
					<div
						@click="
							router.push({
								path: '/deposit',
								query: {
									coinName: props.coinName,
									key: props.walletType
								}
							})
						"
						class="flex text-style-medium-500 justify-center flex-grow px-[10px] py-[6px] bg-background-tertiary rounded-full">
						{{ t(`home.text144`) }}
					</div>
					<div
						@click="router.push('/convert')"
						class="flex text-style-medium-500 justify-center flex-grow px-[10px] py-[6px] bg-background-tertiary rounded-full">
						{{ t(`convert.text1`) }}
					</div>
					<div
						@click="
							router.push({
								path: '/withdraw',
								query: {
									coinName: props.coinName,
									key: props.walletType
								}
							})
						"
						class="flex text-style-medium-500 justify-center flex-grow px-[10px] py-[6px] bg-background-tertiary rounded-full">
						{{ t(`my.text158`) }}
					</div>
				</div> -->
				<!-- 其他账号按钮 -->
				<div
					v-else
					class="py-[24px] flex justify-center fixed bottom-0 left-0 w-[100vw] border-0 border-t border-solid border-border-subtle text-text-primary">
					<div
						@click="goDepositNtransfer"
						class="flex text-style-medium-500 justify-center min-w-[88px] px-[10px] py-[6px] bg-background-tertiary rounded-[4px] mr-3">
						{{ isWallet ? t(`pay.text1`) : t('home.text144') }}
					</div>
					<div
						@click="goTtade"
						class="flex text-style-medium-500 justify-center min-w-[88px] px-[10px] py-[6px] bg-background-tertiary rounded-[4px]">
						{{ t(`my.text7`) }}
					</div>
				</div>
			</div>
		</n-drawer-content>
	</n-drawer>
</template>

<script setup>
import BaseIcon from '@/components/base/icon/index.vue'
import { fixRateUSDT, roundToNDecimalPlaces, getCoin } from '@/utils/index'
import { getHistoryRecordList, getHistoryTradeList } from '@/api/assets'
import { getTradeHistoryList } from '@/api/order'
import { historyTabEnum, accountTypeEnum } from '@/enums/assetsEnum'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useAssetsStore } from '@/store/modules/assets'
import { computed, ref, watch, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { assetsTabEnum } from '@/enums/assetsEnum'
import { setClass } from '@/utils/format.ts'
import { useWindowResize } from '@/hooks/useWindowResize'
import { getBonusRecordDetail } from '@/api/rebate.ts'
import Big from 'big.js'
import { dateTimeFormat } from '@/utils/date'
const { isWeb } = useWindowResize()
const router = useRouter()
const { t } = useI18n()
const appStore = useAppStore()
const assetsStore = useAssetsStore()
const props = defineProps({
	risk_freeze_balance: {
		type: String,
		default: ''
	},
	coinName: {
		type: String,
		default: ''
	},
	coinSymbol: {
		typeof: String,
		default: ''
	},
	amount: {
		type: String,
		default: ''
	},
	available: {
		type: String,
		default: ''
	},
	unAvailable: {
		type: String,
		default: ''
	},
	isSpot: {
		type: Boolean,
		default: false
	},
	isWallet: {
		type: Boolean,
		default: false
	},
	isOtc: {
		type: Boolean,
		default: false
	},
	name: {
		type: String,
		default: ''
	},
	walletType: {
		type: String,
		default: ''
	},
	fiat: {
		type: String,
		default: ''
	},
	riskFreezeBalance: {
		type: String,
		default: ''
	}
})
const active = ref(false)
const spotdrawerHeight = ref('0px')
const drawerHeight = computed(() => {
	if (props.isSpot) {
		return spotdrawerHeight.value
	} else if (props.isOtc) {
		return '280px'
	} else {
		return '227px'
	}
})

const emits = defineEmits(['updateTrnsferTo'])
const recordoptions = computed(() => {
	return [
		{
			key: 'deposit',
			value: 'deposit',
			label: t('home.text144')
		},
		{
			key: 'withdraw',
			value: 'withdraw',
			label: t('pay.text12')
		},
		{
			key: 'spotTrading',
			value: 'spotTrading',
			label: t('my.text7')
		},
		{
			key: 'transfer',
			value: 'transfer',
			label: t('pay.text1')
		},
		{
			label: t('router.txt38'),
			key: 'invite',
			value: 'invite'
		},
		{
			label: t('my.text356'),
			value: 'present_coin',
			key: 'present_coin'
		},
		{
			label: t('my.text357'),
			value: 'co_follow_profit_settle_in',
			key: 'co_follow_profit_settle_in'
		}
	]
})
const coinList = ref([])

onMounted(() => {
	spotdrawerHeight.value = 'calc(100vh - 84px)'
	// spotdrawerHeight.value = '262px'
	// spotdrawerHeight.value = window.innerHeight - 48 + 'px'
	// window.addEventListener('resize', () => {
	// 	spotdrawerHeight.value = window.innerHeight - 48 + 'px'
	// })
})

onUnmounted(() => {
	window.removeEventListener('resize', () => {
		spotdrawerHeight.value = window.innerHeight - 48 + 'px'
	})
})

const getSymbolList = () => {
	const listObject = appStore.publicInfo.market.market
	let list = []
	Object.values(listObject).forEach((childList) => {
		list = list.concat(Object.values(childList))
	})
	const symbolList = []
	list.forEach((item) => {
		if (item.longName === props.coinName) {
			symbolList.push(item)
		}
	})
	coinList.value = symbolList.length ? symbolList : list.slice(0, 2)
}
const historyList = ref([])
const page = ref(1)
const pageSize = 10
const loading = ref(false)
const finished = ref(false)
const handleScroll = (e) => {
	const el = e.target
	const bottom = el.scrollHeight - el.scrollTop - el.clientHeight < 10
	if (bottom) {
		getHistoryList()
	}
}
const getHistoryList = async () => {
	if (selectedOpt.value.key === historyTabEnum.spotTrading) {
		// const result = await getHistoryTradeList({
		// 	symbol: 'btcusdt',
		// 	isShowCanceled: '1',
		// 	page: 1,
		// 	pageSize: 10
		// })
		// return result.trade_list
		if (loading.value || finished.value) return
		loading.value = true
		const result = await getTradeHistoryList({
			// symbol: 'BTCUSDT',
			coin: props.name,
			page: page.value,
			pageSize
		})
		const records = result?.orderList || []
		historyList.value.push(...records)
		if (records.length < pageSize) {
			finished.value = true
		} else {
			page.value++
		}
		loading.value = false
		return historyList.value
	} else if (state.historyType === 'invite') {
		// const result = await getBonusRecordDetail({
		// 	page: 1,
		// 	pageSize: 10
		// })
		// return result.list
		if (loading.value || finished.value) return
		loading.value = true
		const result = await getBonusRecordDetail({
			page: page.value,
			pageSize
		})
		const records = result?.list || []
		historyList.value.push(...records)
		if (records.length < pageSize) {
			finished.value = true
		} else {
			page.value++
		}

		loading.value = false
		return historyList.value
	} else {
		// const result = await getHistoryRecordList({
		// 	transactionScene: selectedOpt.value.key,
		// 	coinSymbol: props.name,
		// 	page: 1,
		// 	pageSize: 10
		// })
		// return result.financeList
		if (loading.value || finished.value) return
		loading.value = true
		const res = await getHistoryRecordList({
			transactionScene: selectedOpt.value.key,
			coinSymbol: props.name,
			page: page.value,
			pageSize
		})
		const records = res?.financeList || []

		historyList.value.push(...records)
		if (records.length < pageSize) {
			finished.value = true
		} else {
			page.value++
		}

		loading.value = false
		return historyList.value
	}
}

const selectedOpt = ref(recordoptions.value[0])
const handleSelect = (item) => {
	selectedOpt.value = item
}

const openDrawer = () => {
	active.value = !active.value
	getSymbolList()
}
watch([() => selectedOpt.value, () => active.value], async () => {
	historyList.value = [] // 历史记录-切换历史记录类型时清空数组
	finished.value = false // 历史记录-上拉加载更多
	page.value = 1 // 历史记录-第几页
	historyList.value = await getHistoryList()
})

const goDepositNtransfer = () => {
	if (!props.isWallet) {
		router.push({
			path: '/deposit',
			query: {
				coinName: props.coinName,
				key: props.walletType
			}
		})
	} else {
		if (props.walletType === assetsTabEnum.follow) {
			emits('updateTrnsferTo', 'follow')
		} else if (props.walletType === assetsTabEnum.funds) {
			emits('updateTrnsferTo', 'follow')
		} else if (props.walletType === assetsTabEnum.contranct) {
			emits('updateTrnsferTo', 'contract')
		} else if (props.walletType === assetsTabEnum.standard) {
			emits('updateTrnsferTo', 'standard')
		} else if (props.walletType === assetsTabEnum.otc) {
			emits('updateTrnsferTo', 'otc')
		}
	}
}

const goTtade = () => {
	if (!props.isWallet) {
		router.push(`/spot${props.coinName}-USDT`)
	} else {
		if (props.walletType === assetsTabEnum.follow) {
			router.push('/copy-trade')
		} else if (props.walletType === assetsTabEnum.funds) {
			router.push(`/spot${props.coinName}-USDT`)
		} else if (props.walletType === assetsTabEnum.contranct) {
			router.push('/futures/BTC-USDT')
		} else if (props.walletType === assetsTabEnum.standard) {
			router.push('/stFuture/BTC-USDT')
		} else if (props.walletType === assetsTabEnum.otc) {
			router.push('/buy-coin/quick/buy')
		}
	}
}
// 历史记录
const state = reactive({
	historyType: 'deposit'
})

watch(
	() => state.historyType,
	(val, oldVal) => {
		selectedOpt.value = recordoptions.value.find((opt) => opt.key === val) || null
	},
	{ immediate: true }
)
const formatAmount = (amount) => {
	const bigAmount = new Big(amount)
	if (bigAmount.eq(bigAmount.round(0))) {
		return bigAmount.toFixed(2)
	} else {
		return bigAmount.toFixed(8).replace(/\.?0+$/, '')
	}
}
const normalAccountList = [
	{
		label: 'my.text331',
		value: accountTypeEnum.wallet
	},
	{
		label: 'my.text355',
		value: accountTypeEnum.contract
	},
	{
		label: 'my.text133',
		value: accountTypeEnum.follow
	},
	{
		label: 'buycoin.txt55',
		value: accountTypeEnum.otc
	}
]
const getLabel = computed(() => {
	return (text) => {
		if (!text) return ''
		const texts = text.split('_')
		if (texts.length === 3) {
			return (
				t(normalAccountList.find((item) => item.value === texts[0])?.label) +
				' > ' +
				t(normalAccountList.find((item) => item.value === texts[2])?.label)
			)
		}
	}
})
</script>

<style lang="scss" scoped>
:deep(.n-drawer-body-content-wrapper) {
	padding: 0 16px !important;
}
.historySelect {
	:deep(.n-base-selection-label) {
		background: transparent;
	}
}
</style>
