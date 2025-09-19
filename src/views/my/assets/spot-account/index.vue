<script setup lang="ts">
import Empty from '@/components/common/empty.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import { TransitionPresets, useTransition } from '@vueuse/core'
import BaseIcon from '@/components/base/icon/index.vue'
import ListItem from '../components/listItem.vue'
import { reactive, h, onMounted, computed, ref } from 'vue'
import BaseDropdown from '@/components/base/dropdown/index.vue'
import { useAssetsStore } from '@/store/modules/assets'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useRouter } from 'vue-router'
import { fixRateUSDT } from '@/utils/index'
import BaseInput from 'base/input/index.vue'
import TransferPop from '@/components/transfer/index.vue'
import SymbolDetail from './components/symbol-detail.vue'
import TableHeaderSort from '@/components/common/table-header-sort/index.vue'
import { roundToNDecimalPlaces, getCoin } from '@/utils/index'
import { setClass, setPnlClass } from '@/utils/format.ts'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useUserStore } from '@/store/modules/user'
import withdrawPopup from '@/views/pay/withdraw/components/withdraw-popup.vue'
import Big from 'big.js'
const userStore = useUserStore()
const { isWeb } = useWindowResize()

const { t } = useI18n()
const appStore = useAppStore()
const assetsStore: any = useAssetsStore()

const router = useRouter()
const state = reactive({
	transferPopShow: false,
	symbolDetailShow: false,
	hidden0Assets: false,
	searchText: ''
})
const currentCurrency = computed(() => appStore.globalCurrencyInfo.lang_coin)
const coinDetailInfo = ref({})
const amountTotal = computed(() => {
	return fixRateUSDT(
		output.value,
		assetsStore.spotInfo.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		false,
		2
	)
})
const tansit_total = ref(0)
const output = useTransition(tansit_total, {
	duration: 1200,
	transition: TransitionPresets.easeInOutQuad
})
const assetsColumn = computed(() => {
	return [
		{
			title: t(`spot.text30`),
			width: '20%',
			key: 'currency',
			render(item: any) {
				return h('div', { class: 'flex items-center' }, [
					h(
						'div',
						{ class: '' },
						h('img', { src: getCoin(item.coinName), class: 'w-6 h-6 rounded-full' })
					),
					h('div', { class: 'ml-2' }, [
						h('div', { class: 'text-style-body-700 text-text-primary' }, item.coinName),
						h('div', { class: 'text-style-small-400 text-text-tertiary' }, item.showName)
					])
				])
			}
		},
		{
			title: t(`pay.text4`),
			width: '20%',
			key: 'amount',
			sorter: (row1, row2) => row1.total_balance - row2.total_balance,
			renderSorterIcon: ({ order }) => {
				const style = 'transform: translateY(-3px);'
				if (order === false) return h(TableHeaderSort, { sort: '' })
				if (order === 'ascend') return h(TableHeaderSort, { sort: 'asc' })
				if (order === 'descend') return h(TableHeaderSort, { sort: 'desc' })
			},
			render: (rowData: any) => {
				return h('div', null, [
					h(
						'div',
						{ class: 'text-style-body-400 text-text-primary' },
						assetsStore.isShowAssets
							? roundToNDecimalPlaces(rowData.total_balance, rowData.coinName)
							: '****'
					),
					h(
						'div',
						{ class: 'text-style-small-400 text-text-tertiary' },
						assetsStore.isShowAssets
							? fixRateUSDT(
									rowData.total_balance,
									rowData.coinName,
									appStore.globalCurrencyInfo,
									true,
									2,
									true,
									true
								)
							: '****'
					)
				])
			}
		},
		{
			title: t(`pay.text6`),
			width: '20%',
			key: 'available',
			sorter: (row1, row2) => row1.normal_balance - row2.normal_balance,
			renderSorterIcon: ({ order }) => {
				const style = 'transform: translateY(-3px);'
				if (order === false) return h(TableHeaderSort, { sort: '' })
				if (order === 'ascend') return h(TableHeaderSort, { sort: 'asc' })
				if (order === 'descend') return h(TableHeaderSort, { sort: 'desc' })
			},
			render: (rowData: any) => {
				return h('div', null, [
					h(
						'div',
						{ class: 'text-style-body-400 text-text-primary' },
						assetsStore.isShowAssets
							? roundToNDecimalPlaces(rowData.normal_balance, rowData.coinName)
							: '****'
					)
				])
			}
		},
		{
			title: t(`my.text332`),
			width: '20%',
			sorter: (row1, row2) => row1.risk_freeze_balance - row2.risk_freeze_balance,
			renderSorterIcon: ({ order }) => {
				const style = 'transform: translateY(-3px);'
				if (order === false) return h(TableHeaderSort, { sort: '' })
				if (order === 'ascend') return h(TableHeaderSort, { sort: 'asc' })
				if (order === 'descend') return h(TableHeaderSort, { sort: 'desc' })
			},
			render: (rowData: any) => {
				// 风险冻结
				let num1 = new Big(rowData.risk_freeze_balance || 0)
				// 提现冻结
				let num2 = new Big(rowData.lock_balance || 0)
				let sum = num1.plus(num2).toString()
				return h('div', null, [
					h(
						'div',
						{ class: 'text-style-body-400 text-text-primary' },
						assetsStore.isShowAssets ? roundToNDecimalPlaces(sum, rowData.coinName) : '****'
						// assetsStore.isShowAssets? roundToNDecimalPlaces(rowData.risk_freeze_balance, rowData.coinName): '****'
					)
				])
			}
		},
		{
			title: t(`my.text151`),
			width: '20%',
			render(rowData: any) {
				return h(
					'div',
					{
						class: 'flex justify-end'
					},
					[
						h(
							'div',
							{
								class: `hover:text-link-default break-normal text-left text-text-primary text-style-medium-400-underline ml-4 cursor-pointer ${!rowData.depositOpen ? '!text-text-disabled !cursor-not-allowed' : ''}`,
								onClick: (e) => {
									// 没开启充值不允许点击
									if (!rowData.depositOpen) return
									linkToDeposit(rowData.coinName)
									e.preventDefault()
									e.stopPropagation()
								}
							},
							t(`home.text144`)
						),
						h(
							'div',
							{
								class:
									'hover:text-link-default break-normal text-left text-text-primary text-style-medium-400-underline ml-4 cursor-pointer',
								onClick: (e) => {
									router.push({
										path: '/convert',
										query: {
											coinName: rowData.coinName
										}
									})
									e.preventDefault()
									e.stopPropagation()
								}
							},
							t('convert.text1')
						),
						h(
							'div',
							{
								class: `hover:text-link-default break-normal text-left text-text-primary text-style-medium-400-underline ml-4 cursor-pointer ${!rowData.withdrawOpen ? '!text-text-disabled !cursor-not-allowed' : ''}`,
								onClick: (e) => {
									// 没开启提币不允许点击
									if (!rowData.withdrawOpen) return
									linkToWithdraw()
									e.preventDefault()
									e.stopPropagation()
								}
							},
							t(`my.text158`)
						)
					]
				)
			}
		}
	]
})
const pnlAmount = computed(() => {
	return fixRateUSDT(
		assetsStore.spotInfo.pnlAmount,
		assetsStore.spotInfo.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		true,
		2
	)
})
const spotCoinsList = computed(() => {
	return assetsStore.spotCoinsList.filter((item: typeof assetsStore.spotCoinsList) => {
		if (state.searchText && item.coinName) {
			if (state.hidden0Assets) {
				return (
					item.total_balance > 0 &&
					item?.coinName.toLocaleLowerCase().includes(state?.searchText.toLocaleLowerCase())
				)
			} else {
				return item?.coinName.toLocaleLowerCase().includes(state?.searchText.toLocaleLowerCase())
			}
		} else if (item.coinName) {
			return state.hidden0Assets ? item.total_balance > 0 : item
		}
	})
})
const currencyList = computed(() =>
	appStore.fiatCurrencyList.map((item) => {
		return {
			id: item,
			text: item
		}
	})
)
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
const linkToDeposit = (symbol?: string) => {
	isWeb.value
		? router.push('/deposit' + (symbol ? '?coinName=' + symbol : ''))
		: router.push('/deposit?key=spot' + (symbol ? '?coinName=' + symbol : ''))
}
let isModel = ref(false)
const linkToWithdraw = () => {
	const { email, mobileNumber, googleStatus } = userStore.traderInfo
	const trueCount = [email, mobileNumber, googleStatus].filter(Boolean).length
	if (trueCount < 2) {
		// 至少需要绑定两种方式才能进入提币页面
		isModel.value = true
	} else {
		isWeb.value ? router.push('/withdraw') : router.push('/withdraw?key=spot')
	}
}
const linkToTransfer = () => {
	state.transferPopShow = true
}
const linkToFlash = () => {
	router.push('/convert')
}
const transferSuccess = async () => {
	await assetsStore.GetSpot()
	tansit_total.value = Number(assetsStore.spotInfo.totalBalance)
}
onMounted(async () => {
	await assetsStore.GetSpot()
	tansit_total.value = Number(assetsStore.spotInfo.totalBalance)
})
const expand = ref(false)
</script>

<template>
	<div class="ph:hidden pd:hidden w-full pt-[24px]">
		<div>
			<div class="flex justify-between items-center mb-10">
				<h3 class="text-style-h-3-700 text-text-primary">
					{{ t('my.text331') }}
				</h3>
				<div class="flex justify-end">
					<div
						@click="linkToDeposit()"
						class="ml-3 rounded-full flex items-center text-style-medium-500 px-4 py-[7px] text-text-inverse-primary bg-background-inverse-primary cursor-pointer hover:bg-background-inverse-disabled">
						<div class="min-w-10 h-auto text-center">
							{{ t(`home.text144`) }}
						</div>
					</div>
					<div
						@click="linkToWithdraw"
						class="ml-3 rounded-full flex items-center text-style-medium-500 border border-border-strong px-4 py-[7px] text-text-primary cursor-pointer hover:bg-background-secondary">
						<div class="min-w-10 h-auto text-center">
							{{ t(`my.text158`) }}
						</div>
					</div>
					<div
						@click="linkToTransfer"
						class="ml-3 rounded-full flex items-center text-style-medium-500 border border-border-strong px-4 py-[7px] text-text-primary cursor-pointer hover:bg-background-secondary">
						<div class="min-w-10 h-auto text-center">
							{{ t(`pay.text1`) }}
						</div>
					</div>
					<div
						@click="linkToFlash"
						class="ml-3 rounded-full flex items-center text-style-medium-500 border border-border-strong px-4 py-[7px] text-text-primary cursor-pointer hover:bg-background-secondary">
						<div class="min-w-10 h-auto text-center">
							{{ t('convert.text1') }}
						</div>
					</div>
				</div>
			</div>
			<div>
				<div class="flex items-center">
					<span class="text-style-body-400 text-text-secondary">{{ t(`my.text141`) }}</span>
					<div class="ml-1" @click="() => assetsStore.setIsShowAssets(!assetsStore.isShowAssets)">
						<base-icon
							v-if="assetsStore.isShowAssets"
							:size="16"
							name="my/overview/my-show-assets-icon"></base-icon>
						<base-icon v-else :size="16" name="my/overview/my-hidden-assets-icon"></base-icon>
					</div>
				</div>
				<div class="my-2 flex items-end">
					<h2 class="text-text-primary text-style-h-2-700">
						{{ assetsStore.isShowAssets ? amountTotal : '******' }}
					</h2>
					<div class="ml-2 flex pb-1">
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
				<div class="flex items-center">
					<n-popover
						trigger="hover"
						class="!p-[10px] !bg-background-tooltip"
						arrow-class="!bg-background-tooltip">
						<template #trigger>
							<div
								class="underline decoration-text-tertiary decoration-dashed underline-offset-4 mr-2">
								<span class="text-style-medium-400 text-text-secondary cursor-help">
									{{ t(`my.text175`) }}
								</span>
							</div>
						</template>
						<p class="text-style-small-400 text-always-white max-w-[300px]">
							{{ t(`my.text439`) }}
						</p>
					</n-popover>
					<div class="text-style-medium-500" :class="setPnlClass(pnlAmount, 'text-text-secondary')">
						{{ assetsStore.isShowAssets ? pnlAmount : '****' }} ({{
							assetsStore.isShowAssets ? assetsStore.spotInfo.pnlRate : '**'
						}})
					</div>
				</div>
			</div>
		</div>
		<div class="border-border-subtle border p-[24px] rounded-[16px] mt-6">
			<div>
				<h5 class="text-style-h-5-500 text-text-primary mb-4">
					{{ t(`sfutures.text147`) }}
				</h5>
				<div class="flex items-center py-4">
					<div class="mr-6">
						<base-input
							input-class="rounded-full"
							v-model="state.searchText"
							size="small"
							:placeholder="t(`sfutures.text154`)"></base-input>
					</div>
					<div class="flex items-center cursor-pointer">
						<n-checkbox
							v-model:checked="state.hidden0Assets"
							class="custom-checkbox mr-1"></n-checkbox>
						<div
							@click="state.hidden0Assets = !state.hidden0Assets"
							class="text-style-medium-400 text-text-primary">
							{{ t(`my.text160`) }}
						</div>
					</div>
				</div>
			</div>
			<div>
				<n-data-table
					class="custom-data-table-class custom-data-table-class-px-16"
					:bordered="false"
					:row-props="
						(row: any) => {
							return {
								style: 'cursor:pointer',
								onClick: () => {
									// 如果没有开启充值或提币，则不显示弹窗
									// if (!row.depositOpen || !row.withdrawOpen) return
									coinDetailInfo = row
									state.symbolDetailShow = true
								}
							}
						}
					"
					:columns="assetsColumn"
					:data="spotCoinsList"
					:loading="assetsStore.isSpotFetching"
					:pagination="false">
					<template #loading><LottieIcon /></template>
					<template #empty><Empty /></template>
				</n-data-table>
			</div>
		</div>
	</div>
	<!-- 手机视窗 -->
	<div class="web:hidden px-[16px]">
		<div class="pt-4 pb-6">
			<div class="flex items-center">
				<span class="text-style-medium-400 text-text-secondary">{{ t(`my.text141`) }}</span>
				<div class="ml-1" @click="() => assetsStore.setIsShowAssets(!assetsStore.isShowAssets)">
					<base-icon
						v-if="assetsStore.isShowAssets"
						:size="16"
						name="my/overview/my-show-assets-icon"></base-icon>
					<base-icon v-else :size="16" name="my/overview/my-hidden-assets-icon"></base-icon>
				</div>
			</div>
			<div class="flex items-end flex-wrap">
				<h3 class="text-text-primary text-style-h-3-700 max-w-full text-wrap !break-words mr-2">
					{{ assetsStore.isShowAssets ? amountTotal : '******' }}
				</h3>
				<div class="flex pb-1">
					<base-dropdown
						v-model="currentCurrency"
						popoverContainerClass="!-bottom-[5px] -right-[10px]"
						v-model:show="expand"
						:options="currencyList"
						width="70px"
						@select="selectCurrency">
						<div class="flex items-center">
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
			<div class="flex items-center flex-wrap">
				<n-popover
					trigger="hover"
					class="!p-[10px] !bg-background-tooltip"
					arrow-class="!bg-background-tooltip">
					<template #trigger>
						<div
							class="text-text-secondary text-style-medium-400 mr-1 underline decoration-dashed decoration-text-tertiary underline-offset-4 cursor-pointer">
							{{ t(`my.text175`) }}
						</div>
					</template>
					<p class="text-style-small-400 text-always-white max-w-[300px]">
						{{ t(`my.text439`) }}
					</p>
				</n-popover>
				<div
					class="text-style-medium-400 max-w-full text-wrap break-words"
					:class="setPnlClass(pnlAmount, 'text-text-secondary')">
					{{ assetsStore.isShowAssets ? pnlAmount : '****' }} ({{
						assetsStore.isShowAssets ? assetsStore.spotInfo.pnlRate : '**'
					}})
				</div>
			</div>
		</div>
		<!-- 按钮 -->
		<div class="flex flex-wrap gap-3 w-full items-center pb-4">
			<div
				@click="linkToDeposit()"
				class="h-6 rounded-full bg-background-inverse-primary flex items-center text-style-small-500 px-[8px] py-[4px] text-text-inverse-primary cursor-pointer">
				<div class="min-w-10 h-auto text-center whitespace-nowrap">
					{{ t(`home.text144`) }}
				</div>
			</div>
			<div
				@click="linkToWithdraw"
				class="h-6 rounded-full bg-background-primary border border-border-strong flex items-center text-style-small-500 px-[8px] py-[4px] text-text-primary cursor-pointer">
				<div class="min-w-10 h-auto text-center whitespace-nowrap">
					{{ t(`my.text158`) }}
				</div>
			</div>
			<div
				@click="linkToTransfer"
				class="h-6 rounded-full bg-background-primary border border-border-strong flex items-center text-style-small-500 px-[8px] py-[4px] text-text-primary cursor-pointer">
				<div class="min-w-10 h-auto text-center whitespace-nowrap">
					{{ t(`pay.text1`) }}
				</div>
			</div>
			<div
				@click="linkToFlash"
				class="h-6 rounded-full bg-background-primary border border-border-strong flex items-center text-style-small-500 px-[8px] py-[4px] text-text-primary cursor-pointer">
				<div class="min-w-10 h-auto text-center whitespace-nowrap">
					{{ t(`convert.text1`) }}
				</div>
			</div>
		</div>
		<h5 class="text-style-h-5-500 text-text-primary mt-8 mb-4">
			{{ t(`sfutures.text147`) }}
		</h5>
		<div class="py-1 flex justify-between">
			<div class="w-[11rem]">
				<base-input
					input-class="w-[11rem] border-0"
					v-model="state.searchText"
					iconClass="text-text-primary"
					size="small"
					:placeholder="t(`sfutures.text154`)"></base-input>
			</div>
			<div class="flex items-center">
				<n-checkbox v-model:checked="state.hidden0Assets"></n-checkbox>
				<div
					@click="state.hidden0Assets = !state.hidden0Assets"
					class="ml-1 text-style-medium-400 text-text-primary">
					{{ t(`my.text160`) }}
				</div>
			</div>
		</div>
		<div v-if="assetsStore.isSpotFetching" class="flex justify-center pt-[80px]">
			<LottieIcon />
		</div>
		<div v-else>
			<div v-if="!spotCoinsList.length"><Empty /></div>
			<ListItem
				v-for="(item, index) in spotCoinsList"
				isSpot
				walletType="spot"
				:key="index"
				:coinSymbol="item.showName"
				:risk_freeze_balance="item.risk_freeze_balance"
				:available="item.normal_balance"
				:unAvailable="item.lock_balance"
				:coinName="item.coinName"
				:name="item.coinName"
				:riskFreezeBalance="item.lock_balance"
				:amount="item.total_balance" />
		</div>
	</div>
	<SymbolDetail v-model:show="state.symbolDetailShow" :data="coinDetailInfo"></SymbolDetail>
	<TransferPop
		v-model:show="state.transferPopShow"
		@confirm="transferSuccess"
		:from="'contract'"
		:to="'wallet'"></TransferPop>
	<withdrawPopup
		ref="withdrawPopupRef"
		v-model="isModel"
		:error-text="t('my.text467')"
		@resetErrTxt="''"></withdrawPopup>
</template>

<style scoped lang="scss">
.custom-checkbox16px {
	.n-checkbox-box {
		--n-size: 20px !important;
		.n-checkbox-box__border {
			--n-border: 1px solid var(--color-text-secondary) !important;
			--n-border-focus: 1px solid var(--color-text-primary) !important;
			--n-border-checked: 1px solid var(--color-text-primary) !important;
		}
	}
}

.custom-data-table-class {
	:deep(.n-data-table-expand-trigger) {
		display: none;
		border-bottom: none;
	}
	:deep(.n-data-table-td) {
		border-bottom: none;
	}
}
::v-deep .n-data-table-td--last-row {
	border-bottom: none !important; /* Force removal of the bottom border */
}
</style>
