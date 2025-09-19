<template>
	<n-drawer :show="show" :width="400" placement="right" @mask-click="onClose">
		<n-drawer-content :native-scrollbar="false">
			<template #header>
				<div class="flex items-start justify-between w-[350px]">
					<div class="flex items-center">
						<img :src="getCoin(data.coinName)" class="w-[40px] h-[40px] rounded-full mr-3" />
						<div>
							<p class="text-style-body-700 text-text-primary">{{ data.coinName }}</p>
							<p class="text-style-medium-400 text-text-tertiary">{{ data.showName }}</p>
						</div>
					</div>
					<base-icon name="close" class="text-text-tertiary" :size="20" @click="onClose" />
				</div>
			</template>
			<div>
				<div>
					<div>
						{{ roundToNDecimalPlaces(coinInfo?.allBalance, data.coinName) }} {{ data.coinName }}
					</div>
					<div>{{ amountToFiat }}</div>
				</div>
				<div class="flex w-full my-[30px]">
					<div
						class="bg-background-inverse-primary flex items-center rounded text-style-medium-500 px-2.5 py-1.5 text-text-inverse-primary cursor-pointer">
						<div
							@click="linkToDeposit"
							class="min-w-10 h-auto text-center"
							:class="isDeposit ? '!cursor-not-allowed' : ''">
							{{ t(`home.text144`) }}
						</div>
					</div>
					<div
						class="ml-4 rounded flex items-center text-style-medium-500 border border-border-strong px-2.5 py-1.5 text-text-primary cursor-pointer">
						<div
							@click="linkToWithdraw"
							class="min-w-10 h-auto text-center"
							:class="isWithdraw ? '!cursor-not-allowed' : ''">
							{{ t(`my.text158`) }}
						</div>
					</div>
				</div>
				<div>
					<div class="flex items-center justify-between mb-[12px]">
						<p class="text-style-medium-500 text-text-secondary">{{ t(`my.text144`) }}</p>
						<p class="text-style-medium-500 text-text-primary">
							{{ roundToNDecimalPlaces(coinInfo?.normal_balance, data.coinName) }}
						</p>
					</div>
					<div class="flex items-center justify-between mb-[12px]">
						<p class="text-style-medium-500 text-text-secondary">{{ t(`my.text161`) }}</p>
						<p class="text-style-medium-500 text-text-primary">
							{{ roundToNDecimalPlaces(coinInfo?.risk_freeze_balance, data.coinName) }}
						</p>
					</div>
					<div class="flex items-center justify-between mb-[12px]">
						<p class="text-style-medium-500 text-text-secondary">{{ t(`my.text332`) }}</p>
						<p class="text-style-medium-500 text-text-primary">
							{{ roundToNDecimalPlaces(coinInfo?.lock_balance, data.coinName) }}
						</p>
					</div>
				</div>
				<!-- <div class="flex items-center justify-between">
					<template v-for="spot in coinList" :key="spot.symbol">
						<div
							class="w-[170px] px-[16px] py-[20px] border border-solid border-border-strong rounded-xl"
							@click="linkToTrade(spot.name)">
							<p class="text-style-medium-500 text-text-secondary">{{ t(`home.text3`) }}</p>
							<p class="mt-[16px]">
								<span class="text-style-body-500 text-text-primary">{{ spot.name }}</span>
							</p>
							<p class="text-style-medium2-500 text-text-primary">
								{{ spot.price }}
								<span class="text-function-buy">{{ spot.quoteFeeRate }}</span>
							</p>
						</div>
					</template>
				</div> -->
				<div class="mt-[30px]">
					<div class="flex items-center justify-between mb-[12px]">
						<p>{{ t(`my.text162`) }}</p>
						<div class="w-[240px]">
							<n-select
								v-model:value="state.historyType"
								class="bg-transparent"
								:options="options"
								:render-label="renderLabel" />
						</div>
					</div>
					<div
						class="overflow-y-auto"
						style="height: calc(100vh - 410px)"
						@scroll.passive="handleScroll">
						<div
							class="py-[12px] flex justify-between border-b-[1px] border-b-solid border-b-border-strong"
							v-for="(item, index) in historyList"
							:key="index">
							<div>
								<p class="text-text-primary text-style-medium-500">
									{{ options.find((j) => j.value === state.historyType)?.label }}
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
									<template v-if="data.coinName === item.quoteCoin">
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
			</div>
			<AuthDialog v-model="showAuth" />
		</n-drawer-content>
	</n-drawer>
</template>
<script setup lang="ts">
import { useAppStore } from '@/store/modules/app/myPagesStore'
import BaseIcon from '@/components/base/icon/index.vue'
import { useAssetsStore } from '@/store/modules/assets'
import { reactive, computed, onMounted, ref, watch, h } from 'vue'
import { useRouter } from 'vue-router'
import { fixRateUSDT } from '@/utils'
import { accountTypeEnum, historyTabEnum } from '@/enums/assetsEnum'
import { getHistoryRecordList } from '@/api/assets'
import { getTradeHistoryList } from '@/api/order'
import { roundToNDecimalPlaces, getCoin } from '@/utils/index'
import { useI18n } from 'vue-i18n'
import Big from 'big.js'
import AuthDialog from '@/components/verify/AuthDialog.vue'
import { IdentityAuditStatus_Enum } from '@/enums/setting'
import { useUserStore } from '@/store/modules/user'
import { dateTimeFormat } from '@/utils/date'
import { getBonusRecordDetail } from '@/api/rebate.ts'
import { fixD } from '@/utils/MathUtils'
import { isSlotEmpty } from 'naive-ui/es/_utils'
const userStore = useUserStore()
const showAuth = ref(false)

const { t } = useI18n()
const assetsStore = useAssetsStore()
const appStore = useAppStore()
const router = useRouter()
const props = defineProps({
	show: {
		type: Boolean,
		default: true
	},
	data: {
		type: Object,
		default: () => ({
			coinName: 'USDT'
		})
	},
	des: {
		type: String,
		default: 'Ethereum'
	}
})
const emits = defineEmits(['update:show', 'close', 'comfirm'])
const onClose = () => {
	emits('update:show', false)
	emits('close')
}
let isDeposit = ref(false)
let isWithdraw = ref(false)
watch(
	() => props.show,
	(newVal) => {
		if (newVal) {
			// 充值
			if (!props.data.depositOpen) {
				isDeposit.value = true
			} else {
				isDeposit.value = false
			}
			// 提币
			if (!props.data.withdrawOpen) {
				isWithdraw.value = true
			} else {
				isWithdraw.value = false
			}
		}
	}
)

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
const state = reactive({
	historyType: 'deposit'
})
const coinInfo = computed(() => {
	return assetsStore.spotCoinsList.find((item) => item.coinName === props.data.coinName)
})
const amountToFiat = computed(() => {
	return fixRateUSDT(
		coinInfo.value.allBalance,
		props.data.coinName,
		appStore.globalCurrencyInfo,
		true,
		2,
		true
	)
})
const linkToDeposit = () => {
	// 没有开放充值，不允许点击
	if (isDeposit.value) return
	router.push('/deposit?coinName=' + props.data.coinName)
}
const linkToWithdraw = () => {
	// 没有开放提币，不允许点击
	if (isWithdraw.value) return
	// console.log('vison  userStore.traderInfo.authStatus :', userStore.traderInfo.authStatus)
	// if (userStore.traderInfo.authStatus !== IdentityAuditStatus_Enum.REVIEWING) {
	// 	showAuth.value = true
	// } else {
	// 	router.push('/withdraw?coinName=' + props.data.coinName)
	// }
	router.push('/withdraw?coinName=' + props.data.coinName)
}
// const spotGoodsList = computed(() => currencyStore.spotGoodsList)
// const forMatItem = (name) => {
// 	return computed(() => {
// 		let obj = {}
// 		Object.values(spotGoodsList.value).find((child) => {
// 			console.log(name, child)
// 			debugger
// 		})
// 		return obj
// 	})
// }
const coinList = ref([])
const getSymbolList = () => {
	const listObject = appStore.publicInfo?.market?.market
	let list = [] as any
	Object.values(listObject).forEach((childList) => {
		list = list.concat(Object.values(childList))
	})
	const symbolList = [] as any
	list.forEach((item) => {
		if (item.longName === props.data.coinName) {
			symbolList.push(item)
		}
	})
	coinList.value = symbolList.length ? symbolList : list.slice(0, 2)
}
const linkToTrade = (item) => {
	router.push({
		path: '/trade',
		query: {
			coinName: item.symbol
		}
	})
}
watch(
	() => props.data,
	() => {
		getSymbolList()
	}
)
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
const options = computed(() => {
	return [
		// {
		// 	label: '全部',
		// 	value: 'all'
		// },
		{
			label: t(`home.text144`),
			value: 'deposit'
		},
		{
			label: t(`pay.text12`),
			value: 'withdraw'
		},
		{
			label: t(`my.text7`),
			value: 'spotTrading'
		},
		{
			label: t(`pay.text1`),
			value: 'transfer'
		},
		{
			label: t('router.txt38'),
			value: 'invite'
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
const historyList = ref([])
const page = ref(1)
const pageSize = 10
const loading = ref(false)
const finished = ref(false)
const handleScroll = (e: Event) => {
	const el = e.target as HTMLElement
	const bottom = el.scrollHeight - el.scrollTop - el.clientHeight < 10
	if (bottom) {
		getHistoryList()
	}
}

const getHistoryList = async () => {
	if (state.historyType === historyTabEnum.spotTrading) {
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
			coin: props.data.coinName,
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
		if (loading.value || finished.value) return
		loading.value = true
		const res = await getHistoryRecordList({
			transactionScene: state.historyType,
			coinSymbol: props.data.coinName,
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
watch([() => state.historyType, () => props.show], async () => {
	historyList.value = [] // 历史记录-切换历史记录类型时清空数组
	finished.value = false // 历史记录-上拉加载更多
	page.value = 1 // 历史记录-第几页
	historyList.value = await getHistoryList()
})
onMounted(async () => {
	watch(
		() => appStore.publicInfo?.market?.market,
		(val) => {
			if (val) {
				getSymbolList()
			}
		},
		{ immediate: true }
	)
})

const formatAmount = (amount: number) => {
	if (!amount && amount !== 0) return '--'
	const bigAmount = new Big(Number(amount))
	if (bigAmount.eq(bigAmount.round(0))) {
		return bigAmount.toFixed(2)
	} else {
		return bigAmount.toFixed(8).replace(/\.?0+$/, '')
	}
}
let renderLabel = (option) => {
	return h(
		'span',
		{
			style: {
				color: 'var(--color-text-primary)'
			}
		},
		option.label
	)
}
</script>
<style lang="scss" scoped>
.n-drawer {
	:deep(.n-drawer-header__main) {
		width: 100%;
	}
}

:deep(.n-base-selection-label) {
	background: transparent;
}
</style>
