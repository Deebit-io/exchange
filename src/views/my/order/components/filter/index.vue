<template>
	<n-drawer
		:show="show"
		placement="bottom"
		class="drawer-rounded"
		@mask-click="onClose"
		:height="height">
		<n-drawer-content
			body-class=" bg-background-primary border-t border-border-subtle rounded-t-[16px]"
			body-content-class="!p-4 flex flex-col">
			<div class="w-full flex items-center justify-between pb-4">
				<h5 class="text-style-h-5-700 text-text-primary">{{ t('futures.txt117') }}</h5>
				<base-icon name="close" class="text-text-tertiary" :size="20" @click="onClose" />
			</div>
			<div class="mt-4 flex-1">
				<div v-if="showSymbol">
					<p class="text-style-small-400 text-text-secondary">{{ t('spot.text34') }}</p>
					<div
						class="flex items-center justify-between border border-border-strong py-1 rounded-full px-1 mt-1"
						@click="state.symbolDrawerShow = !state.symbolDrawerShow">
						<p class="text-style-medium-400 text-text-primary">
							{{ state.symbol || t('spot.text40') }}
						</p>
						<base-icon
							class="mx-1"
							fill-class="text-text-primary"
							name="header/header-down-icon"
							:size="16"></base-icon>
					</div>
				</div>
				<div class="mt-4 flex-1" v-if="showContractId">
					<p class="text-style-small-400 text-text-secondary">{{ t('home.text4') }}</p>
					<CommonDropdown
						:search="true"
						v-model="state.contractId"
						:options="symbolOptions"
						width="100%"></CommonDropdown>
				</div>
				<div class="mt-4 flex-1 relative" v-if="showFundType">
					<p class="text-style-small-400 text-text-secondary">{{ t('sfutures.text97') }}</p>
					<SelectFundType
						:search="false"
						:clear="state.isReset"
						:placeholder="t(`sfutures.text97`)"
						@update:select-option="handleFundTypeSelection"
						@update:select-all="handleFundTypeSelectAll"></SelectFundType>
				</div>
				<div v-if="fastDate" class="mt-6">
					<p class="text-style-small-400 text-text-secondary">{{ t('sfutures.text69') }}</p>
					<div class="flex items-center justify-between">
						<div
							v-for="item in fastDateOptions"
							:key="item.label"
							@click="handleSelectFastDate(item)"
							class="px-4 py-2.5 border border-border-strong rounded-full text-style-medium-500 text-text-primary"
							:class="state.fastDateActive === item.label && 'border-text-primary'">
							{{ item.label }}
						</div>
					</div>
				</div>
				<div v-if="deposit" class="mt-6">
					<p class="text-style-medium-400 text-text-secondary">{{ t(`sfutures.text103`) }}</p>
					<div class="flex items-center justify-between">
						<div
							v-for="item in depositOptions"
							:key="item.label"
							@click="handleSelectDepositType(item)"
							class="px-4 py-2.5 border border-border-strong rounded-full text-style-medium-500 text-text-primary"
							:class="state.depositActive === item.label && 'border-text-primary'">
							{{ item.label }}
						</div>
					</div>
				</div>
				<div v-if="withdraw" class="mt-6">
					<p class="text-style-medium-400 text-text-secondary">{{ t(`sfutures.text103`) }}</p>
					<div class="flex items-center justify-between">
						<div
							v-for="item in withdrawOptions"
							:key="item.label"
							@click="handleSelectWithdrawType(item)"
							class="px-4 py-2.5 border border-border-strong rounded-full text-style-medium-500 text-text-primary"
							:class="state.withdrawActive === item.label && 'border-text-primary'">
							{{ item.label }}
						</div>
					</div>
				</div>
				<div v-if="showTradeType" class="mt-6">
					<p class="text-style-medium-400 text-text-secondary">{{ t('my.text7') }}</p>
					<div class="flex items-center justify-between">
						<div
							v-for="(item, index) in tradeType"
							:key="index"
							@click="handleSelectTradeType(item)"
							class="px-4 py-2.5 border border-border-strong rounded-full text-style-medium-500 text-text-primary flex-1 text-center"
							:class="`${state.tradeTypeActive === item.label && 'border-text-primary'} ${index % 2 && 'mx-2'}`">
							{{ item.label }}
						</div>
					</div>
				</div>
				<div v-if="isCoupon" class="mt-6">
					<p class="text-style-medium-400 text-text-secondary">{{ t('home.text27') }}</p>
					<div class="flex items-center justify-start flex-wrap">
						<div
							v-for="(item, index) in couponOptions"
							:key="index"
							@click="handleSelectCouponType(item)"
							class="px-4 py-2.5 border border-border-strong rounded-full text-style-medium-500 text-text-primary text-center mb-2"
							:class="`${state.couponTypeActive === item.label && 'border-text-primary'} ${index % 2 && 'mx-2'}`">
							{{ item.label }}
						</div>
					</div>
				</div>
				<div v-if="accountType" class="mt-6">
					<p class="text-style-medium-400 text-text-secondary">{{ t('coupon.text14') }}</p>
					<div class="flex items-center justify-start flex-wrap">
						<div
							v-for="(item, index) in accountOptions"
							:key="index"
							@click="handleSelectAccountType(item)"
							class="px-4 py-2.5 border border-border-strong rounded-full text-style-medium-500 text-text-primary text-center mb-2"
							:class="`${state.accountTypeActive === item.label && 'border-text-primary'} ${index % 2 && 'mx-2'}`">
							{{ item.label }}
						</div>
					</div>
				</div>
			</div>
			<div class="flex items-center justify-between border-t-[1px] border-border-gutter w-full">
				<div
					class="flex-1 bg-background-tertiary text-style-medium-500 text-text-primary text-center py-[10px] rounded-full"
					@click="onReset">
					{{ t(`sfutures.text128`) }}
				</div>
				<div class="w-[12px]"></div>
				<div
					class="flex-1 bg-background-inverse-primary text-style-medium-500 text-text-inverse-primary text-center py-[10px] rounded-full"
					@click="onSearch">
					{{ t(`sfutures.text154`) }}
				</div>
			</div>
		</n-drawer-content>
	</n-drawer>
	<n-drawer v-model:show="state.symbolDrawerShow" placement="bottom" :height="580">
		<n-drawer-content>
			<div class="p-2" v-if="symbolSearch">
				<base-input width="100%" v-model="state.searchText" />
			</div>
			<div class="max-h-[480px] overflow-y-auto cursor-pointer">
				<div
					v-if="props.needAll"
					@click="handleSelectAll()"
					class="px-2 py-2.5 text-style-medium-500 text-link-default">
					{{ t('spot.text40') }}
				</div>
				<div
					@click="handleSelectOption(item)"
					:key="i"
					v-for="(item, i) in filterOptions"
					class="p-2 hover:bg-background-tertiary text-style-medium-500 text-text-primary">
					<div>{{ item[state.labelField] }}</div>
				</div>
			</div>
		</n-drawer-content>
	</n-drawer>
</template>
<script lang="ts" setup>
import { getCommonPublicInfo } from '@/api/futures'
import { getSymbolList } from '@/api/assets'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import BaseInput from '@/components/base/input/index.vue'
import BaseIcon from '@/components/base/icon/index.vue'
import { computed, onMounted, watch } from 'vue'
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import CommonDropdown from '@/components/common/dropdown/index.vue'
import SelectFundType from '@/views/my/order/components/select-fund-type/index.vue'
const { t } = useI18n()
import { useMarketStore } from '@/store/modules/market'
import { quotationTabSubEnum } from '@/enums/quotation-enum'
import { standardShowSymbol, standardSymbol } from '@/utils/futures'
const marketStore = useMarketStore()
const appStore = useAppStore()
const props = defineProps({
	show: {
		type: Boolean,
		default: false
	},
	height: {
		type: [Number, String],
		default: 500
	},
	symbolSearch: {
		type: Boolean,
		default: true
	},
	showSymbol: {
		type: Boolean,
		default: false
	},
	showContractId: {
		// 是否显示搜索框合约
		type: Boolean,
		default: false
	},
	showFundType: {
		// 是否显示资金类型
		type: Boolean,
		default: false
	},
	// 搜索合约类型
	symbolType: {
		type: String,
		default: quotationTabSubEnum.perpetual
	},
	needAll: {
		type: Boolean,
		default: false
	},
	currencyPair: {
		type: Boolean,
		default: false
	},
	fastDate: {
		type: Boolean,
		default: false
	},
	accountType: {
		type: Boolean,
		default: false
	},
	deposit: {
		type: Boolean,
		default: false
	},
	withdraw: {
		type: Boolean,
		default: false
	},
	showTradeType: {
		type: Boolean,
		default: false
	},
	isCoupon: {
		type: Boolean,
		default: false
	},
	isSpot: {
		type: Boolean,
		default: false
	}
})
const state = reactive({
	symbol: '',
	spotSymbol: '',
	id: '',
	symbolDrawerShow: false,
	labelField: 'symbol',
	searchText: '',
	filterOptions: [],
	fastDateActive: '',
	dateValue: [],
	tradeType: '',
	tradeTypeActive: '',
	accountTypeActive: '',
	accountType: '',
	couponType: '',
	couponTypeActive: '',
	depositStatus: '',
	depositActive: '',
	withdrawStatus: '',
	withdrawActive: '',
	contractId: '',
	fundType: '', // 资金流水类型
	isReset: false
})
const emits = defineEmits(['update:show', 'reset', 'search'])

// 快捷日期
const genDaySeconds = (days: number) => {
	return 1000 * 60 * 60 * 24 * days
}

const currentTime = +new Date()
const fastDateOptions = computed(() => {
	return [
		{
			label: t(`my.text179`),
			value: [currentTime - genDaySeconds(1), currentTime]
		},
		{
			label: t(`my.text180`),
			value: [currentTime - genDaySeconds(7), currentTime]
		},
		{
			label: t(`my.text181`),
			value: [currentTime - genDaySeconds(30), currentTime]
		},
		{
			label: t(`my.text182`),
			value: [currentTime - genDaySeconds(90), currentTime]
		}
	]
})
const handleSelectFastDate = (item: { label: string; value: any }) => {
	state.dateValue = item.value
	state.fastDateActive = item.label
}

// 币对
const filterOptions = computed(() => {
	let filterArr = []
	if (state.searchText) {
		filterArr = state.filterOptions.filter((item) => {
			return `${item[state.labelField]}`.includes(state.searchText.toUpperCase())
		})
	} else {
		filterArr = [...state.filterOptions]
	}
	return filterArr
})
watch(
	() => appStore.publicInfo,
	() => {
		getOptions()
	}
)
const getOptions = async () => {
	let list = [] as any
	if (props.isSpot) {
		const coinList = appStore.publicInfo.market?.market?.USDT || []
		state.labelField = 'name'
		list = Object.values(coinList)
		list.unshift({ name: t('spot.text40'), symbol: '' })
	} else if (props.currencyPair) {
		const market = await getCommonPublicInfo()
		state.labelField = 'symbol'
		list = market.contractList
	} else {
		const coinList = await getSymbolList()
		state.labelField = 'coinSymbol'
		list = Object.values(coinList)
	}
	state.filterOptions = list
}
const handleSelectAll = () => {
	state.symbol = ''
	state.symbolDrawerShow = false
}
const handleSelectOption = (item: any) => {
	state.symbol = item[state.labelField]
	if (props.isSpot) {
		state.spotSymbol = item.symbol
	}
	state.symbolDrawerShow = false
}
const handleFundTypeSelection = (value: string) => {
	state.fundType = value
}
const handleFundTypeSelectAll = () => {
	state.fundType = ''
}

// 交易方向
const tradeType = computed(() => {
	return [
		{ label: t('spot.text40'), value: '' },
		{ label: t(`my.text187`), value: 'BUY' },
		{ label: t(`my.text188`), value: 'SELL' }
	]
})
const handleSelectTradeType = (item: { label: string; value: any }) => {
	state.tradeType = item.value
	state.tradeTypeActive = item.label
}
//卡券类型
const couponOptions = computed(() => {
	return [
		{
			label: t('spot.text40'),
			value: 'all'
		},
		{
			label: t(`trial.text17`),
			value: 1
		},
		{
			label: t(`trial.text18`),
			value: 2
		},
		{
			label: t(`trial.text16`),
			value: 0
		}
	]
})
// 账户
const accountOptions = computed(() => {
	return [
		{
			label: t('spot.text40'),
			value: 'all'
		},
		{
			label: t(`my.text133`),
			value: 2
		},
		{
			label: t(`my.text174`),
			value: 1
		},
		{
			label: t(`my.text173`),
			value: 0
		}
	]
})
const handleSelectAccountType = (item: { label: string; value: any }) => {
	state.accountType = item.value
	state.accountTypeActive = item.label
}
const handleSelectCouponType = (item: { label: string; value: any }) => {
	state.couponType = item.value
	state.couponTypeActive = item.label
}
const symbolOptions = computed(() => {
	let list: any = []
	if (props.symbolType === quotationTabSubEnum.perpetual) {
		list = marketStore.perpetualContractList.map((item: any) => {
			return {
				...item,
				text: item.symbol && item.symbol.replace('-', '')
			}
		})
	} else if (props.symbolType === quotationTabSubEnum.standard) {
		list = marketStore.standardContractList.map((item: any) => {
			return {
				...item,
				text: standardShowSymbol(item)
			}
		})
	}
	list.unshift({ id: '', text: t('futures.txt93') })
	return list
})

// 充值状态
const depositOptions = computed(() => {
	return [
		{
			label: t(`spot.text40`),
			value: ''
		},
		{
			label: t(`my.text183`),
			value: 0
		},
		{
			label: t(`my.text171`),
			value: 1
		},
		{
			label: t(`my.text184`),
			value: 2
		}
	]
})
const handleSelectDepositType = (item: { label: string; value: any }) => {
	state.depositStatus = item.value
	state.depositActive = item.label
}

// 提现状态
const withdrawOptions = computed(() => {
	return [
		{
			label: t(`spot.text40`),
			value: 0
		},
		{
			label: t(`my.text189`),
			value: 1
		},
		{
			label: t(`my.text171`),
			value: 2
		},
		{
			label: t(`my.text126`),
			value: 3
		}
	]
})
const handleSelectWithdrawType = (item: { label: string; value: any }) => {
	state.withdrawStatus = item.value
	state.withdrawActive = item.label
}

const onClose = () => {
	emits('update:show', false)
}
const onReset = () => {
	state.symbol = ''
	state.spotSymbol = ''
	state.fastDateActive = ''
	state.dateValue = []
	state.tradeType = ''
	state.tradeTypeActive = ''
	state.accountTypeActive = ''
	state.couponTypeActive = ''
	state.accountType = ''
	state.couponType = ''
	state.depositStatus = ''
	state.depositActive = ''
	state.withdrawStatus = ''
	state.withdrawActive = ''

	emits('reset')
}
const onSearch = () => {
	const params = {
		contractId: state.contractId,
		symbol: props.isSpot ? state.spotSymbol : state.symbol,
		fastDate: state.dateValue,
		tradeType: state.tradeType,
		accountType: state.accountType,
		couponType: state.couponType,
		depositStatus: state.depositStatus,
		withdrawStatus: state.withdrawStatus,
		fundType: state.fundType
	}
	emits('search', params)
	onClose()
}
onMounted(() => {
	getOptions()
})
</script>
