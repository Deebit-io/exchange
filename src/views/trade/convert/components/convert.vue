<template>
	<div v-if="state.fromSymbol" class="w-full flex flex-col justify-center items-center">
		<div class="relative w-full">
			<!-- 消耗 -->
			<div
				class="p-[16px] bg-background-primary rounded-[16px] mb-[16px]"
				:class="[
					state.fromAmountError ? 'border border-text-error' : 'border border-border-gutter',
					isWeb ? 'w-[560px]' : 'w-full'
				]">
				<div class="flex justify-between items-center">
					<div class="text-style-medium-400 text-text-primary mb-[8px]">{{ t('pay.text2') }}</div>
					<div v-if="userStore.isLogin" class="flex items-center">
						<span class="text-style-medium-400 text-text-primary">{{ t('convert.text11') }}:</span>
						<span class="mx-[4px] text-style-medium-500 text-text-primary">
							{{ fromAvailable }} {{ state.fromSymbol }}
						</span>
						<span @click="allInBase" class="text-style-medium-400 text-link-default cursor-pointer">
							{{ t('spot.text40') }}
						</span>
					</div>
				</div>
				<div class="flex justify-between items-center py-[14px]">
					<div
						@click="openCoinList(state.fromType, 'from')"
						class="flex items-center cursor-pointer mr-[16px]">
						<img
							v-if="state.fromSymbol"
							:src="getCoin(state.fromSymbol)"
							class="w-[32px] h-[32px] rounded-full"
							alt="" />
						<h5 class="text-style-h-5-700 text-text-primary ml-[8px] mr-[4px]">
							{{ state.fromSymbol || '-' }}
						</h5>
						<baseIcon class="text-text-primary" :size="24" name="trade/arrowDown"></baseIcon>
					</div>
					<div class="flex-1">
						<input
							v-model="state.fromAmount"
							@input="getBaseChange"
							:placeholder="fromLimit"
							class="h-8 text-style-h-4-700 w-full text-right" />
					</div>
				</div>
				<div class="text-style-small-400 text-text-error w-full text-right">
					{{ state.fromAmountError }}
				</div>
			</div>
			<!-- 转换 -->
			<div
				@click="exchange"
				:class="isWeb ? 'top-[104px] left-[256px]' : 'top-[102px] left-[calc(50%-24px)]'"
				class="absolute p-[10px] w-[48px] h-[48px] rounded-[8px] bg-border-subtle cursor-pointer">
				<baseIcon
					class="text-text-primary"
					:size="28"
					:name="
						theme.value === 'dark' ? 'trade/convertLogo-dark' : 'trade/convertLogo-light'
					"></baseIcon>
			</div>
			<!-- 获得 -->
			<div
				class="p-[16px] bg-background-primary rounded-[16px]"
				:class="[
					state.toAmountError ? 'border border-text-error' : 'border border-border-gutter',
					isWeb ? 'w-[560px]' : 'w-full'
				]">
				<div class="flex justify-between items-center">
					<div class="text-style-medium-400 text-text-primary mb-[8px]">{{ t('pay.text3') }}</div>
					<div v-if="userStore.isLogin" class="flex items-center">
						<span class="text-style-medium-400 text-text-primary">{{ t('convert.text11') }}:</span>
						<span class="mx-[4px] text-style-medium-500 text-text-primary">
							{{ toAvailable }} {{ state.toSymbol }}
						</span>
						<!-- <span
							@click="allInQuote"
							class="text-style-medium-400 text-link-default cursor-pointer">
							{{ t('spot.text40') }}
						</span> -->
					</div>
				</div>
				<div class="flex justify-between items-center py-[14px]">
					<div
						@click="openCoinList(state.toType, 'to')"
						class="flex items-center cursor-pointer mr-[16px]">
						<img
							v-if="state.toSymbol"
							:src="getCoin(state.toSymbol)"
							class="w-[32px] h-[32px] rounded-full"
							alt="" />
						<h5 class="text-style-h-5-700 text-text-primary ml-[8px] mr-[4px]">
							{{ state.toSymbol || '-' }}
						</h5>
						<baseIcon class="text-text-primary" :size="24" name="trade/arrowDown"></baseIcon>
					</div>
					<div class="flex-1">
						<input
							v-model="state.toAmount"
							@input="getQuoteChange"
							:placeholder="toLimit"
							class="h-8 text-style-h-4-700 w-full text-right" />
					</div>
				</div>
				<div class="text-style-small-400 text-text-error w-full text-right">
					{{ state.toAmountError }}
				</div>
			</div>
		</div>
		<!-- 兑换率 -->
		<div
			v-if="state.fromAmount || state.toAmount"
			class="w-full flex justify-between items-center mt-[24px]">
			<div v-if="isWeb" class="flex items-center text-style-medium-400 text-text-primary">
				{{ t('convert.text12') }}
				<n-popover
					trigger="hover"
					placement="bottom"
					class="!p-[10px] !bg-background-tooltip"
					arrow-class="!bg-background-tooltip">
					<template #trigger>
						<baseIcon
							class="text-text-tertiary ml-[4px]"
							:size="16"
							name="trade/warnMark"></baseIcon>
					</template>
					<div class="text-style-small-400 text-always-white">{{ t('convert.text14') }}</div>
				</n-popover>
			</div>
			<div
				v-else
				@click="showRateNote = true"
				class="flex items-center text-style-medium-400 text-text-primary">
				{{ t('convert.text12') }}
				<baseIcon class="text-text-tertiary ml-[4px]" :size="16" name="trade/warnMark"></baseIcon>
			</div>
			<div class="text-style-medium-500 text-text-primary">
				1 {{ state.fromSymbol }} ≈ {{ fixD(alterRate, state.toPrecision) }} {{ state.toSymbol }}
			</div>
		</div>
		<!-- 按钮 -->
		<div
			@click="showConfirm"
			class="relative w-full mt-[24px] cursor-pointer overflow-hidden"
			:class="[btnDisabled ? 'opacity-30 hover:opacity-100' : 'hover:opacity-80']">
			<div
				class="absolute -left-[1px] -top-[1px] pr-[12px] pl-[13px] pt-[2px] pb-[1px] text-style-small-700 text-always-black bg-text-brand rounded-br-[8px] rounded-tl-[12px]">
				0 {{ t('pay.text45') }}
			</div>
			<div
				class="py-[16px] px-[24px] rounded-[12px] bg-background-inverse-primary text-style-body-700 text-text-inverse-primary text-center">
				{{ t('convert.text13') }}
			</div>
		</div>
	</div>
	<div v-else class="flex items-center w-full h-[340px] justify-center">
		<LottieIcon />
	</div>
	<CoinOptions
		v-model:isShow="showCoinDialog"
		:list="
			userStore.isLogin
				? coinType === 1
					? baseListWithValue
					: quoteListWithValue
				: coinType === 1
					? baseList
					: quoteList
		"
		@updateCoin="updateCoin"
		@getBaseChange="getBaseChange" />
	<Confirm
		v-model:isShow="isShowConfirm"
		:convertInfo="state"
		:isBeyond="isBeyond"
		:alterRate="alterRate"
		:toPrecision="state.toPrecision"
		@showRateNote="showRateNote = true"
		@success="handleSuccess" />
	<Success
		ref="successRef"
		:convertInfo="successInfo"
		@showRateNote="showRateNote = true"
		@close="handleClose" />
	<goLoginPopUp ref="goLoginRef" />
	<rateNote v-model="showRateNote" />
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, watch } from 'vue'
import baseIcon from '@/components/base/icon/index.vue'
import Confirm from '@/views/trade/convert/components/confirm.vue'
import Success from '@/views/trade/convert/components/success.vue'
import CoinOptions from '@/views/trade/convert/components/coinOptions.vue'
import goLoginPopUp from '@/views/trade/convert/components/goLoginPopUp.vue'
import rateNote from '@/views/trade/convert/components/rateNote.vue'
import { getConvertCurrency, getConvertRate } from '@/api/convert'
import { getCoin } from '@/utils'
import { inputNum } from '@/utils/format'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useUserStore } from '@/store/modules/user'
import { useAssetsStore } from '@/store/modules/assets'
import { fixD, nul, division } from '@/utils/MathUtils'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useRoute } from 'vue-router'
import { useThemeStore } from '@/store/modules/theme'
import LottieIcon from '@/components/common/lottie-icon.vue'
import Big from 'big.js'
const theme = useThemeStore()
const route = useRoute()
const { isWeb } = useWindowResize()
const { t } = useI18n()
const userStore = useUserStore()
const assetsStore = useAssetsStore()
const appStore = useAppStore()
const showRateNote = ref(false)
const rateRef = ref(null)
const focusInput = ref(null)
const isShowConfirm = ref(false)
const showCoinDialog = ref(false)
const successRef = ref(null)
const goLoginRef = ref(null)
const coinType = ref('')
const coinPosition = ref('')
const state = reactive({
	fromSymbol: '',
	fromAmount: '',
	fromType: '',
	fromMin: '',
	fromMax: '',
	fromPrecision: 0,
	fromAmountError: '',

	toSymbol: '',
	toAmount: '',
	toType: '',
	toMin: '',
	toMax: '',
	toPrecision: 0,
	toAmountError: '',
	sellrate: 0, // 兑换率
	buyrate: 0 // 兑换率
})

const baseList = ref([])
const quoteList = ref([])
const baseListWithValue = computed(() => {
	return baseList.value.map((item) => {
		const num = assetsStore.spotCoinsList.find(
			(spot) => spot.coinName === item.symbol
		)?.normal_balance
		return {
			...item,
			value: num
		}
	})
})
const quoteListWithValue = computed(() => {
	return quoteList.value.map((item) => {
		const num = assetsStore.spotCoinsList.find(
			(spot) => spot.coinName === item.symbol
		)?.normal_balance
		return {
			...item,
			value: num
		}
	})
})

const successInfo = ref()
const alterRate = computed(() => {
	if (state.fromType === 1) {
		return state.buyrate
	} else {
		return 1 / state.sellrate
	}
})
const btnDisabled = computed(() => {
	if (state.fromAmount && state.toAmount && !state.fromAmountError && !state.toAmountError) {
		return false
	} else {
		return true
	}
})

const fromAvailable = computed(() => {
	// const { toPrecision = 2 } = appStore.coinAll['USDT']
	// const num = Number(
	// 	assetsStore.spotCoinsList.find((item) => item.coinName === state.fromSymbol)?.normal_balance
	// )
	// return fixD(num, toPrecision)

	// 需求修改：
	const num =
		assetsStore.spotCoinsList.find((item) => item.coinName === state.fromSymbol)?.normal_balance ||
		'0' // 确保是字符串
	// 过滤保存的货币数组中的指定币种
	const precision = appStore.coinList.find((i) => i.name === state.fromSymbol)?.showPrecision || 2
	// 精度处理(精度取自于货币对中showPrecision字段)
	const sum = new Big(num).round(precision, Big.roundDown)
	return sum.toFixed(precision)
})
const isBeyond = computed(() => {
	return state.fromAmount && Number(state.fromAmount) > Number(fromAvailable.value)
})

const fromLimit = computed(() => {
	return `${state.fromMin} - ${state.fromMax}`
})

const toAvailable = computed(() => {
	const { toPrecision = 2 } = appStore.coinAll['USDT']
	const num = Number(
		assetsStore.spotCoinsList.find((item) => item.coinName === state.toSymbol)?.normal_balance
	)
	return fixD(num, Number(toPrecision))
})

const toLimit = computed(() => {
	return `${state.toMin} - ${state.toMax}`
})

const allInBase = () => {
	state.fromAmount = fromAvailable.value
	focusInput.value = 'base'
	state.toAmount = fixD(nul(state.fromAmount, alterRate.value), state.toPrecision)
}

const openCoinList = (type, position) => {
	coinType.value = type
	coinPosition.value = position
	showCoinDialog.value = true
}

const updateCoin = (item) => {
	if (coinPosition.value === 'from') {
		state.fromSymbol = item.symbol
		state.fromMin = item.min
		state.fromMax = item.max
		state.fromType = item.type
	} else {
		state.toSymbol = item.symbol
		state.toMin = item.min
		state.toMax = item.max
		state.toType = item.type
	}
}
const exchange = () => {
	;[state.fromSymbol, state.toSymbol] = [state.toSymbol, state.fromSymbol]
	;[state.fromAmount, state.toAmount] = [state.toAmount, state.fromAmount]
	;[state.fromType, state.toType] = [state.toType, state.fromType]
	;[state.fromMin, state.toMin] = [state.toMin, state.fromMin]
	;[state.fromMax, state.toMax] = [state.toMax, state.fromMax]
	;[state.fromPrecision, state.toPrecision] = [state.toPrecision, state.fromPrecision]
	if (focusInput.value === 'base') {
		focusInput.value = 'quote'
	} else {
		focusInput.value = 'base'
	}
}

// 校验
const getBaseChange = (event) => {
	// 这里不使用event.target.value，是因为下拉选择币对的时候也需要校验，直接使用输入框的值
	focusInput.value = 'base'
	state.fromAmount = inputNum(state.fromAmount, 8)
	if (
		state.fromAmount &&
		(Number(state.fromAmount) > Number(state.fromMax) ||
			Number(state.fromAmount) < Number(state.fromMin))
	) {
		state.fromAmountError = t('convert.text15') + ` (${state.fromMin} - ${state.fromMax})`
	} else {
		state.fromAmountError = ''
	}
	state.toAmount =
		Number(state.fromAmount) && alterRate.value
			? fixD(nul(state.fromAmount, alterRate.value), state.toPrecision)
			: ''
	// focusInput.value = 'base'
	// state.fromAmount = inputNum(event.target.value, 8)
	// if (
	// 	event.target.value &&
	// 	(Number(event.target.value) > Number(state.fromMax) ||
	// 		Number(event.target.value) < Number(state.fromMin))
	// ) {
	// 	state.fromAmountError = t('convert.text15')
	// } else {
	// 	state.fromAmountError = ''
	// }
	// state.toAmount =
	// 	Number(state.fromAmount) && alterRate.value
	// 		? fixD(nul(state.fromAmount, alterRate.value), state.toPrecision)
	// 		: ''
}
watch(
	() => state.fromAmount,
	() => {
		if (
			state.fromAmount &&
			(Number(state.fromAmount) > Number(state.fromMax) ||
				Number(state.fromAmount) < Number(state.fromMin))
		) {
			state.fromAmountError = t('convert.text15')
		} else {
			state.fromAmountError = ''
		}
	}
)

const getQuoteChange = (event) => {
	focusInput.value = 'quote'
	state.toAmount = inputNum(event.target.value, 8)
	if (
		event.target.value &&
		(Number(event.target.value) > Number(state.toMax) ||
			Number(event.target.value) < Number(state.toMin))
	) {
		state.toAmountError = t('convert.text15')
	} else {
		state.toAmountError = ''
	}
	state.fromAmount =
		Number(state.toAmount) && alterRate.value
			? fixD(division(state.toAmount, alterRate.value), state.fromPrecision)
			: ''
}

const showConfirm = () => {
	if (btnDisabled.value) return
	if (!userStore.isLogin) {
		return (goLoginRef.value.isShow = true)
	}
	isShowConfirm.value = true
}

const handleSuccess = async (info) => {
	isShowConfirm.value = false
	successRef.value.isShow = true
	successInfo.value = info
	await assetsStore.GetSpot()
}

const handleClose = () => {
	state.fromAmount = ''
	state.toAmount = ''
}

//获取闪兑币种
const fetchConvertCoinList = async () => {
	const res = await getConvertCurrency()
	baseList.value = res.baseList
	quoteList.value = res.quoteList
	state.fromSymbol = quoteList.value[0].symbol
	state.fromMin = quoteList.value[0].min
	state.fromMax = quoteList.value[0].max
	state.fromType = quoteList.value[0].type
	state.fromPrecision = quoteList.value[0].precision
	state.toSymbol = baseList.value[0].symbol
	state.toMin = baseList.value[0].min
	state.toMax = baseList.value[0].max
	state.toType = baseList.value[0].type
	state.toPrecision = baseList.value[0].precision
	getRealtimeRate()
}

// 获取兑换率变动
const getRealtimeRate = async () => {
	if (isShowConfirm.value || !state.toSymbol || !state.fromSymbol) return
	let params
	if (state.fromType === 2) {
		params = {
			base: state.toSymbol,
			quote: state.fromSymbol
		}
	} else {
		params = {
			base: state.fromSymbol,
			quote: state.toSymbol
		}
	}
	const res = await getConvertRate(params)
	state.sellrate = Number(res.sellPrice)
	state.buyrate = Number(res.buyPrice)
}
let timer = ref(null)
const startTimer = () => {
	if (timer.value) {
		clearInterval(timer.value)
	}
	timer.value = setInterval(getRealtimeRate, 8000)
}

watch([() => state.fromSymbol, () => state.toSymbol], () => {
	getRealtimeRate()
	startTimer()
})
watch(
	() => alterRate.value,
	() => {
		if (state.fromAmount && focusInput.value === 'base') {
			state.toAmount = fixD(nul(state.fromAmount, alterRate.value), state.toPrecision)
		} else if (state.toAmount && focusInput.value === 'quote') {
			state.fromAmount = fixD(division(state.toAmount, alterRate.value), state.fromPrecision)
		}
	}
)
watch(
	() => isShowConfirm.value,
	(val) => {
		if (val) {
			clearInterval(timer.value)
			timer.value = null
		} else {
			getRealtimeRate()
			startTimer()
		}
	}
)

onMounted(async () => {
	if (userStore.isLogin) await assetsStore.GetSpot()
	await fetchConvertCoinList()
	startTimer()

	const coinParam = route.query.coinName // 获取路由中的货币参数
	if (
		coinParam &&
		coinParam !== 'USDT' &&
		baseList.value.some((item) => item.symbol === coinParam)
	) {
		state.fromSymbol = coinParam
		state.fromType = baseList.value.find((item) => item.symbol === coinParam).type
		state.fromMin = baseList.value.find((item) => item.symbol === coinParam).min
		state.fromMax = baseList.value.find((item) => item.symbol === coinParam).max
		state.fromPrecision = baseList.value.find((item) => item.symbol === coinParam).precision

		state.toSymbol = 'USDT'
		state.toType = quoteList.value.find((item) => item.symbol === 'USDT').type
		state.toMin = quoteList.value.find((item) => item.symbol === 'USDT').min
		state.toMax = quoteList.value.find((item) => item.symbol === 'USDT').max
		state.toPrecision = quoteList.value.find((item) => item.symbol === 'USDT').precision
	}
})
onUnmounted(() => {
	if (timer.value) {
		clearInterval(timer.value)
		timer.value = null
	}
})
</script>

<style lang="scss" scoped>
input {
	border: none;
	outline: none;
	background: none;
}
input::placeholder {
	color: var(--color-text-disabled);
}
</style>
