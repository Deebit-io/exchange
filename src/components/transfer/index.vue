<template>
	<n-modal v-if="isWeb" class="text-t-1" :show="show" :on-mask-click="onClose">
		<div
			class="bg-background-primary rounded flex flex-col border border-border-subtle h-full"
			:class="{ 'w-[400px]': !isWeb, 'w-[600px]': isWeb }">
			<div class="p-[24px] flex justify-between items-center text-text-primary">
				<h5 class="text-style-h-5-700">{{ t(`pay.text1`) }}</h5>
				<base-icon name="close" class="text-text-tertiary" :size="24" @click="onClose" />
			</div>
			<div class="mb-[24px] px-[24px]">
				<p class="text-style-medium-400 text-text-primary mb-1">{{ t(`home.text22`) }}</p>
				<n-select
					v-model:value="state.currency"
					clearable
					remote
					disabled
					class="custom-select rounded"
					label-field="coinName"
					value-field="coinName"
					:options="currencyList"
					:render-label="renderLabel"
					@update:value="handleCurrencySelect">
					<template #arrow>
						<base-icon name="down-arrow" class="text-text-tertiary" :size="16"></base-icon>
					</template>
				</n-select>
			</div>
			<div class="flex items-end justify-between mb-[24px] px-[24px]">
				<div>
					<p class="text-style-medium-400 text-text-primary mb-1">{{ t(`pay.text2`) }}</p>
					<n-select
						class="custom-select rounded"
						v-model:value="state.transferFrom"
						:class="{
							'w-[160px]': !isWeb,
							'w-[260px]': isWeb,
							'custom-select-border': showFromSelect
						}"
						:options="accountList1"
						:show-checkmark="false"
						:render-label="renderAccountLabel"
						@update:show="
							(show: boolean) => {
								showFromSelect = show
							}
						"
						@update:value="handleTransFromSelect">
						<template #arrow>
							<base-icon name="down-arrow" class="text-text-tertiary" :size="16"></base-icon>
						</template>
					</n-select>
				</div>
				<div class="mb-[11px]">
					<base-icon
						name="my/my-transfer-reverse"
						:size="18"
						:fill-class="'text-text-primary'"
						@click="handleReverseClick"></base-icon>
				</div>
				<div>
					<p class="text-style-medium-400 text-text-primary mb-1">{{ t(`pay.text3`) }}</p>
					<n-select
						class="custom-select rounded"
						v-model:value="state.transferTo"
						:class="{
							'w-[160px]': !isWeb,
							'w-[260px]': isWeb,
							'custom-select-border': showToSelect
						}"
						:options="accountList2"
						:show-checkmark="false"
						:render-label="renderAccountLabel"
						@update:show="
							(show: boolean) => {
								showToSelect = show
							}
						"
						@update:value="handleTransToSelect">
						<template #arrow>
							<base-icon name="down-arrow" class="text-text-tertiary" :size="16"></base-icon>
						</template>
					</n-select>
				</div>
			</div>
			<div class="mb-[24px] px-[24px]">
				<p class="text-style-medium-400 text-text-primary mb-1">{{ t(`pay.text4`) }}</p>
				<base-input-amount
					class="bg-background-input rounded"
					v-model="state.amount"
					v-model:currency="state.currency"
					:adecimalFix="8"
					:max="currencyInfo.normal_balance"
					@update:right-click="handleAmountMax"
					@update:model-value="onAmountInput"
					:error="state.amountError"
					:width="isWeb ? '552px' : '360px'"
					textAlign="left"
					title=""
					:rigth-btn="t(`pay.text5`)" />
				<p class="text-style-small-400 text-text-primary mt-1">
					<span class="mr-[8px]">{{ t(`pay.text6`) }}</span>
					{{ currencyInfo.normal_balance }} USDT
				</p>
			</div>
			<div
				v-if="state.transferFrom === accountTypeEnum.contract"
				class="mb-6 mx-6 flex items-start text-style-medium-400 text-text-warning">
				<base-icon name="my/warning-fill" :size="20" class="mr-1"></base-icon>
				<p
					v-html="formattedNotice(t('hint_001'))"
					style="white-space: normal !important; display: block !important"></p>
			</div>

			<div
				class="h-[64px] px-[24px] flex items-center justify-end gap-[12px] border-t border-border-subtle">
				<base-button size="large" class="w-[88px]" @click="onClose">
					{{ t(`pay.text7`) }}
				</base-button>
				<base-button
					size="large"
					class="w-[88px]"
					type="secondary"
					:disabled="comfirmDisabled"
					@click="onConfirm">
					{{ t(`pay.text8`) }}
				</base-button>
			</div>
		</div>
	</n-modal>
	<n-drawer
		v-else
		:show="show"
		width="100%"
		placement="right"
		:style="`--n-color: var(--color-background-primary);${isWeb ? '' : '--n-body-padding: 16px 0;'}`">
		<n-drawer-content body-classa="p-0">
			<div class="flex items-center justify-between px-[16px]">
				<h5 class="text-style-h-5-700 text-text-primary">{{ t(`pay.text1`) }}</h5>
				<base-icon name="close" class="text-text-tertiary" :size="24" @click="onClose" />
			</div>
			<div class="mb-4 mt-4 web:mt-8 px-[16px]">
				<p class="text-style-medium-400 text-text-primary mb-[4px]">{{ t(`home.text22`) }}</p>
				<n-select
					v-model:value="state.currency"
					clearable
					remote
					disabled
					class="active:border-none custom-select"
					label-field="coinName"
					value-field="coinName"
					:options="currencyList"
					:render-label="renderLabel"
					@update:value="handleCurrencySelect">
					<template #arrow>
						<base-icon name="down-arrow" class="text-text-tertiary" :size="16"></base-icon>
					</template>
				</n-select>
			</div>
			<div class="flex items-end justify-between mb-6 web:mb-6 px-[16px]">
				<div class="flex-1">
					<p class="text-style-medium-400 text-text-primary mb-[4px]">{{ t(`pay.text2`) }}</p>
					<n-select
						v-model:value="state.transferFrom"
						:options="accountList1"
						:show-checkmark="false"
						class="active:border-none custom-select"
						:render-label="renderAccountLabel"
						@update:value="handleTransFromSelect">
						<template #arrow>
							<base-icon name="down-arrow" class="text-text-tertiary" :size="16"></base-icon>
						</template>
					</n-select>
				</div>
				<div class="mb-[9px] px-2">
					<base-icon
						name="my/my-transfer-reverse"
						:size="18"
						:fill-class="'text-text-primary'"
						@click="handleReverseClick"></base-icon>
				</div>
				<div class="flex-1">
					<p class="text-style-medium-400 text-text-primary mb-[4px]">{{ t(`pay.text3`) }}</p>
					<n-select
						v-model:value="state.transferTo"
						:options="accountList2"
						:show-checkmark="false"
						class="active:border-none custom-select"
						:render-label="renderAccountLabel"
						@update:value="handleTransToSelect">
						<template #arrow>
							<base-icon name="down-arrow" class="text-text-tertiary" :size="16"></base-icon>
						</template>
					</n-select>
				</div>
			</div>
			<div class="mb-4 web:mb-6 px-[16px]">
				<p class="text-style-medium-400 text-text-primary mb-[4px]">{{ t(`pay.text4`) }}</p>
				<base-input-amount
					v-model="state.amount"
					v-model:currency="state.currency"
					:adecimalFix="8"
					:max="currencyInfo.normal_balance"
					@update:right-click="handleAmountMax"
					@update:model-value="onAmountInput"
					:error="state.amountError"
					width="100%"
					textAlign="left"
					title=""
					:rigth-btn="t(`pay.text5`)" />
				<p class="text-style-small-400 text-text-primary pt-[4px]">
					<span class="mr-[8px]">{{ t(`pay.text6`) }}</span>
					{{ currencyInfo.normal_balance }} USDT
				</p>
			</div>
			<div
				class="flex items-center justify-between gap-3 border-t border-border-subtle pt-3 px-[16px]">
				<base-button size="large" type="strong" class="w-[168px]" @click="onClose">
					{{ t(`pay.text7`) }}
				</base-button>
				<base-button
					size="large"
					class="w-[168px]"
					type="secondary"
					:disabled="comfirmDisabled"
					@click="onConfirm">
					{{ t(`pay.text8`) }}
				</base-button>
			</div>
		</n-drawer-content>
	</n-drawer>
</template>
<script setup lang="ts">
import BaseIcon from '@/components/base/icon/index.vue'
import BaseButton from '@/components/base/button/index.vue'
import BaseInputAmount from '@/components/base/input-amount/index.vue'
import { computed, h, reactive, ref, watch, onMounted } from 'vue'
import { accountTypeEnum } from '@/enums/assetsEnum'
import { useAssetsStore } from '@/store/modules/assets'
import { NAvatar, SelectRenderLabel } from 'naive-ui'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { transferWalletFuture, transferOtherFuture, transferOtc } from '@/api/assets'
import { b2cAccount } from '@/api/b2c'
import { roundToNDecimalPlaces, getCoin, formatDate, IEventBusName } from '@/utils/index'
import notice from '../base/notice'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
import { fixFn } from '@/utils/MathUtils'
import { cloneDeep } from 'lodash-es'
import { useUserStore } from '@/store/modules/user'
import bus from '@/utils/event-bus'
import Big from 'big.js'
const { t } = useI18n()
const appStore = useAppStore()
const assetStore = useAssetsStore()
const userStore = useUserStore()
const props = defineProps({
	show: {
		type: Boolean,
		default: true
	},
	from: {
		type: String,
		default: ''
	},
	to: {
		type: String,
		default: ''
	}
})
const showFromSelect = ref(false)
const showToSelect = ref(false)
const { isWeb } = useWindowResize()
const state = reactive({
	amountError: '',
	currency: 'USDT',
	amount: '',
	transferFrom: '' as accountTypeEnum,
	transferTo: '' as accountTypeEnum,
	currencyInfo: {}
})
const resetFormData = () => {
	state.amount = ''
	state.transferFrom = '' as accountTypeEnum
	state.transferTo = '' as accountTypeEnum
	state.currencyInfo = {}
}
const renderLabel: SelectRenderLabel = (option: any) => {
	return h(
		'div',
		{
			style: {
				display: 'flex',
				alignItems: 'center'
			}
		},
		[
			h(NAvatar, {
				src: getCoin(option.coinName),
				round: true,
				size: 20
			}),
			h(
				'div',
				{
					style: {
						marginLeft: '12px',
						lineHeight: '20px'
					}
				},
				[h('div', { class: 'text-text-primary' }, [option.coinName as string])]
			)
		]
	)
}
const renderAccountLabel: SelectRenderLabel = (option: any, selected: boolean) => {
	return h(
		'div',
		{
			// class: `text-style-medium-500 ${selected ? 'text-link-default' : 'text-text-primary'}`
			class: `text-style-medium-500 text-text-primary active:border-none`,
			title: ''
		},
		t(option.label)
	)
}
const comfirmDisabled = computed(
	() =>
		!Number(state.amount) ||
		!state.transferFrom ||
		!state.transferTo ||
		!!state.amountError ||
		transferring.value
)
const currencyList = computed(() =>
	assetStore.spotCoinsList.map((item) => {
		return {
			...item,
			class: 'text-style-medium-500 text-link-default'
		}
	})
)
const currencyInfo = computed(() => {
	return state.currencyInfo
})
const handleCurrencySelect = (value: any) => {
	console.log(value)
}
const handleTransFromSelect = async (value: any) => {
	state.amount = ''
	accountListB.value = normalAccountList.filter((item) => item.value !== value)
	state.currencyInfo = await resetCurreny(value)
	onAmountInput()
}
const handleTransToSelect = (value: any) => {
	accountListA.value = normalAccountList.filter((item) => item.value !== value)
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
	{
		label: 'my.text174',
		value: accountTypeEnum.standard
	},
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
const accountListA = ref(normalAccountList)
const accountListB = ref(normalAccountList)
const accountList1 = computed(() => {
	let baseList = []

	if (state.transferTo == accountTypeEnum.contract) {
		if (!walletList.find((k) => k.value === state.transferFrom)) {
			state.transferFrom = walletList[0].value
		}
		baseList = walletList.filter((i) => i.value != accountTypeEnum.contract)
	} else if (state.transferTo === accountTypeEnum.follow) {
		if (!state.transferFrom) {
			let otcList = walletList.filter((i) => i.value == accountTypeEnum.wallet)
			state.transferFrom = otcList[0].value
		}
		baseList = walletList.filter((i) => {
			return (
				i.value === accountTypeEnum.wallet ||
				i.value === accountTypeEnum.otc ||
				i.value === accountTypeEnum.contract
			)
		})
	} else if (state.transferTo === accountTypeEnum.wallet) {
		if (!walletList.find((k) => k.value === state.transferFrom)) {
			state.transferFrom = walletList[0].value
		}
		baseList = walletList.filter((i) => i.value != accountTypeEnum.wallet)
	} else {
		if (!walletList.find((k) => k.value === state.transferFrom)) {
			state.transferFrom = walletList[0].value
		}
		baseList = walletList.filter((i) => i.value != accountTypeEnum.otc)
	}

	// 过滤掉第二个选择框已选择的值
	return baseList.filter((item) => item.value !== state.transferTo)
})
const accountList2 = computed(() => {
	let baseList = []

	if (state.transferFrom == accountTypeEnum.contract) {
		// 如果是合约账户，则不能划转到跟单账户
		baseList = accountListB.value
		// return accountListB.value.filter((x) => x.value !== accountTypeEnum.follow)
	} else if (state.transferFrom === accountTypeEnum.wallet) {
		if (!walletList.find((k) => k.value === state.transferTo)) {
			state.transferTo = walletList[0].value
		}
		// 如果是现货账户，则不能划转到现货账户
		baseList = walletList.filter((i) => i.value != accountTypeEnum.wallet)
	} else if (state.transferFrom === accountTypeEnum.follow) {
		// 如果是跟单账户
		if (!state.transferTo) {
			let otcList = walletList.filter((i) => i.value == accountTypeEnum.wallet)
			state.transferTo = otcList[0].value
		}
		baseList = walletList.filter((i) => {
			return (
				i.value === accountTypeEnum.wallet ||
				i.value === accountTypeEnum.otc ||
				i.value === accountTypeEnum.contract
			)
		})
	} else {
		// 如果是资金账户，则不能划转到资金账户和跟单账户
		baseList = walletList.filter((i) => i.value != accountTypeEnum.otc)
	}

	// 过滤掉第一个选择框已选择的值
	return baseList.filter((item) => item.value !== state.transferFrom)
})

const resetCurreny = async (accountType: accountTypeEnum) => {
	let currenyInfo = {
		coinName: ''
	} as any
	let result = {}
	if (accountType === accountTypeEnum.contract) {
		result = await assetStore.GetContranctList()
	} else if (accountType === accountTypeEnum.follow) {
		result = await assetStore.GetFollowAccountInfo()
	} else if (accountType === accountTypeEnum.standard) {
		result = await assetStore.GetStandardList()
	} else if (accountType === accountTypeEnum.otc) {
		result = await getB2cAccount()
	} else {
		await assetStore.GetSpot()
	}
	if (accountType !== state.transferFrom) {
		return state.currencyInfo
	}
	switch (accountType) {
		case accountTypeEnum.contract:
			//
			currenyInfo = result?.accountList.find((item: any) => item.symbol === 'USDT') || {}
			currenyInfo.coinName = currenyInfo?.symbol
			currenyInfo.allBalance = roundToNDecimalPlaces(currenyInfo?.canTransferAmount, 'USDT')
			currenyInfo.exchange_symbol = currenyInfo?.originalCoin
			currenyInfo.normal_balance = roundToNDecimalPlaces(currenyInfo?.canTransferAmount, 'USDT')
			break
		case accountTypeEnum.follow:
			const balance = assetStore.isTrader ? result?.followBalance : result?.transferfollowBalance

			currenyInfo = {
				coinName: 'USDT',
				allBalance: roundToNDecimalPlaces(balance, 'USDT'),
				exchange_symbol: 'USDT',
				normal_balance: roundToNDecimalPlaces(balance, 'USDT')
			}
			break
		case accountTypeEnum.standard:
			currenyInfo = result?.accountList.find((item: any) => item.symbol === 'USDT') || {}
			currenyInfo.coinName = currenyInfo?.symbol
			currenyInfo.allBalance = roundToNDecimalPlaces(currenyInfo?.canTransferAmount, 'USDT')
			currenyInfo.exchange_symbol = currenyInfo?.originalCoin
			currenyInfo.normal_balance = roundToNDecimalPlaces(currenyInfo?.canTransferAmount, 'USDT')
			break
		case accountTypeEnum.otc:
			currenyInfo = {
				coinName: 'USDT',
				allBalance: roundToNDecimalPlaces(result, 'USDT'),
				normal_balance: roundToNDecimalPlaces(result, 'USDT')
			}
			break
		default:
			currenyInfo = cloneDeep(
				assetStore?.spotCoinsList.find((item: any) => item.coinName === 'USDT') || {}
			)
			currenyInfo.allBalance = roundToNDecimalPlaces(currenyInfo?.normal_balance, 'USDT')
			currenyInfo.normal_balance = roundToNDecimalPlaces(currenyInfo?.normal_balance, 'USDT')
			break
	}
	return currenyInfo
}
const handleReverseClick = async () => {
	state.amount = ''
	accountListB.value = normalAccountList.filter((item) => item.value !== state.transferTo)
	accountListA.value = normalAccountList.filter((item) => item.value !== state.transferFrom)
	;[state.transferFrom, state.transferTo] = [state.transferTo, state.transferFrom]
	state.currencyInfo = await resetCurreny(state.transferFrom as accountTypeEnum)
	onAmountInput()
}

const handleAmountMax = () => {
	if (!currencyInfo.value) return
	// 获取精度
	const precision = appStore.coinList.find((i) => i.name === 'USDT')?.showPrecision || 2
	// 先移除千分位的逗号
	const balance = currencyInfo.value.allBalance?.replace(/,/g, '') || '0'
	// 使用 Big.js 向下舍入，然后转换为字符串
	let amountStr = new Big(balance).round(precision, Big.roundDown).toFixed(precision)
	// 去掉末尾多余的0和小数点（如果是整数）
	amountStr = amountStr.replace(/\.?0+$/, '')
	state.amount = amountStr
	onAmountInput()
}

// const handleAmountMax = () => {
// 	if (!currencyInfo.value) return

// 	const raw = currencyInfo.value.allBalance || '0'
// 	const balance = raw.replace(/,/g, '')

// 	// 去除无效小数后做精度限制（最多保留8位，不四舍五入）
// 	const sum = new Big(balance)
// 	const str = sum.toFixed(20, Big.roundDown) // 保留20位先截断所有非必要位
// 	const limited = str.includes('.')
// 		? str.replace(/(\.\d{0,8}).*$/, '$1') // 仅保留最多8位小数
// 		: str

// 	state.amount = limited
// 	onAmountInput()
// }
const onAmountInput = () => {
	if (!currencyInfo.value.allBalance) return
	if (Number(state.amount) > Number(currencyInfo.value.allBalance.replace(/,/g, ''))) {
		state.amountError = t('pay.text46')
	} else {
		state.amountError = ''
	}
}
const getB2cAccount = async () => {
	const res = await b2cAccount()
	if (res) {
		return res.balance
	} else {
		return 0
	}
}
const emits = defineEmits(['update:show', 'close', 'confirm'])

const onClose = () => {
	resetFormData()
	emits('update:show', false)
	emits('close')
}

watch(
	() => props.show,
	(flag) => {
		if (flag) {
			console.log(flag)

			state.transferFrom = props.from as accountTypeEnum
			state.transferTo = props.to as accountTypeEnum
			handleTransFromSelect(props.from)
			handleTransToSelect(props.to)
		}
	},
	{
		immediate: true
	}
)
const transferring = ref(false)
const onConfirm = async () => {
	transferring.value = true
	try {
		const trasnferType = state.transferFrom + '_to_' + state.transferTo
		const params = {
			coinSymbol: state.currency,
			amount: state.amount.replace(/,/g, ''),
			transferType: trasnferType
		}
		// 资金到合约，合约到资金
		if (
			trasnferType === 'otc_to_contract' ||
			trasnferType === 'contract_to_otc' ||
			trasnferType === 'follow_to_otc' ||
			trasnferType === 'otc_to_follow' ||
			trasnferType === 'contract_to_follow' ||
			trasnferType === 'follow_to_contract'
		) {
			await transferWalletFuture(params).then(() => {
				bus.emit(IEventBusName.reRenderCapitalChart)
				notice.success(t(`pay.text9`))
			})
		} else if (trasnferType.includes(accountTypeEnum.otc)) {
			await transferOtc({
				fromAccount: state.transferFrom === accountTypeEnum.otc ? 2 : 1,
				toAccount: state.transferTo === accountTypeEnum.otc ? 2 : 1,
				coinSymbol: state.currency,
				amount: state.amount.replace(/,/g, ''),
				uaTime: formatDate(Date.now(), 'YYYY-MM-DD HH:mm:ss')
			}).then(() => {
				bus.emit(IEventBusName.reRenderCapitalChart)
				notice.success(t(`pay.text9`))
			})
		} else if (trasnferType.includes(accountTypeEnum.wallet)) {
			await transferWalletFuture(params).then(() => {
				bus.emit(IEventBusName.reRenderCapitalChart)
				notice.success(t(`pay.text9`))
			})
		} else {
			await transferOtherFuture(params).then(() => {
				bus.emit(IEventBusName.reRenderCapitalChart)
				notice.success(t(`pay.text9`))
			})
		}
		resetFormData()
		emits('update:show', false)
		emits('confirm')
	} catch (error) {
		console.log('trasnfer', error)
	} finally {
		transferring.value = false
	}
}
const formattedNotice = (rawText) => {
	const text = rawText
		.replace(/\\n/g, '<br>') // 处理转义的 \\n
		.replace(/\n/g, '<br>') // 处理普通 \n
		.replace(/&#10;|&NewLine;/g, '<br>') // 处理 HTML 编码
	return text
}

onMounted(() => {
	if (userStore.isLogin) assetStore.GetIsTrader()
})
</script>
<style lang="scss">
// :deep(.n-base-selection-label) {
// 	background: #f3f3f5;
// }
.custom-select {
	.n-base-selection {
		border-radius: 9999px !important;
	}
	.n-base-selection-label {
		height: 40px;
		background-color: var(--color-background-input) !important;
	}
}
.custom-select-border {
	.n-base-selection__state-border {
		border: 1px solid var(--color-border-input) !important;
	}
}
</style>
