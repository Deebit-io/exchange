<script setup lang="ts">
import { TransitionPresets, useTransition } from '@vueuse/core'
import ListItem from '../components/listItem.vue'
import BaseIcon from '@/components/base/icon/index.vue'
import TableHeaderSort from '@/components/common/table-header-sort/index.vue'
import Empty from '@/components/common/empty.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import { reactive, h, onMounted, computed, ref } from 'vue'
import BaseDropdown from '@/components/base/dropdown/index.vue'
import { useAssetsStore } from '@/store/modules/assets'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useRouter } from 'vue-router'
import { fixRateUSDT } from '@/utils/index'
import BaseInput from 'base/input/index.vue'
import TransferPop from '@/components/transfer/index.vue'
import { roundToNDecimalPlaces, getCoin } from '@/utils/index'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useUserStore } from '@/store/modules/user'
import withdrawPopup from '@/views/pay/withdraw/components/withdraw-popup.vue'
const userStore = useUserStore()
const { isWeb } = useWindowResize()

const { t } = useI18n()
const appStore = useAppStore()
const assetsStore: any = useAssetsStore()
const router = useRouter()
const state = reactive({
	transferPopShow: false,
	hidden0Assets: false,
	searchText: ''
})
const currentCurrency = computed(() => appStore.globalCurrencyInfo.lang_coin)
const amountTotal = computed(() => {
	return fixRateUSDT(
		output.value,
		assetsStore.otcInfo.totalBalanceSymbol,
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
			title: t('spot.text30'),
			width: '20%',
			render(item: any) {
				return h('div', { class: 'flex items-center' }, [
					h('div', { class: '' }, h('img', { src: getCoin(item.coinSymbol), class: 'w-6 h-6' })),
					h('div', { class: 'ml-2' }, [
						h('div', { class: 'text-style-body-700 text-text-primary' }, item.coinSymbol),
						h('div', { class: 'text-style-small-400 text-text-tertiary' }, item.showName)
					])
				])
			}
		},
		{
			title: t(`pay.text4`),
			width: '20%',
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
							? roundToNDecimalPlaces(rowData.total_balance, rowData.coinSymbol)
							: '****'
					),
					h(
						'div',
						{ class: 'text-style-small-400 text-text-tertiary' },
						assetsStore.isShowAssets
							? fixRateUSDT(
									rowData.total_balance,
									rowData.coinSymbol,
									appStore.globalCurrencyInfo,
									true,
									2,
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
			sorter: (row1, row2) => row1.normal - row2.normal,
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
							? roundToNDecimalPlaces(rowData.normal, rowData.coinSymbol)
							: '****'
					)
				])
			}
		},
		{
			title: t(`my.text332`),
			width: '20%',
			sorter: (row1, row2) => row1.lock - row2.lock,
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
							? roundToNDecimalPlaces(rowData.lock, rowData.coinSymbol)
							: '****'
					)
				])
			}
		},
		{
			title: t(`my.text151`),
			width: '20%',
			render(item: any) {
				return h(
					'div',
					{
						class: 'flex justify-end'
					},
					[
						h(
							'div',
							{
								class: `hover:text-link-default break-normal text-left text-text-primary text-style-medium-400-underline ml-4 cursor-pointer ${item.coinSymbol != 'USDT' ? '!text-text-disabled !cursor-not-allowed' : ''}`,
								onClick: (e) => {
									// 只开放USDT
									if (item.coinSymbol != 'USDT') return
									router.push({
										path: '/buy-coin/quick/buy'
									})
									e.preventDefault()
									e.stopPropagation()
								}
							},
							t(`my.text333`)
						),
						h(
							'div',
							{
								class: `hover:text-link-default break-normal text-left text-text-primary text-style-medium-400-underline ml-4 cursor-pointer ${item.coinSymbol != 'USDT' ? '!text-text-disabled !cursor-not-allowed' : ''}`,
								onClick: (e) => {
									// 只开放USDT
									if (item.coinSymbol != 'USDT') return
									router.push({
										path: '/buy-coin/optional'
									})
									e.preventDefault()
									e.stopPropagation()
								}
							},
							'C2C'
						)
					]
				)
			}
		}
	]
})
const otcCoinsList = computed(() => {
	return assetsStore.otcCoinsList.filter((item: typeof assetsStore.otcCoinsList) => {
		if (state.searchText && item.coinSymbol) {
			if (state.hidden0Assets) {
				return (
					item.total_balance > 0 &&
					item?.coinSymbol.toLocaleLowerCase().includes(state?.searchText.toLocaleLowerCase())
				)
			} else {
				return item?.coinSymbol.toLocaleLowerCase().includes(state?.searchText.toLocaleLowerCase())
			}
		} else if (item.coinSymbol) {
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
const linkToTransfer = () => {
	state.transferPopShow = true
}
const transferSuccess = async () => {
	await assetsStore.GetOtc()
	tansit_total.value = Number(assetsStore.otcInfo.totalBalance)
}
const linkToDeposit = () => {
	isWeb.value ? router.push('/deposit') : router.push('/deposit?key=funding')
}
let isModel = ref(false)
const linkToWithdraw = () => {
	const { email, mobileNumber, googleStatus } = userStore.traderInfo
	const trueCount = [email, mobileNumber, googleStatus].filter(Boolean).length
	if (trueCount < 2) {
		// 至少需要绑定两种方式才能进入提币页面
		isModel.value = true
	} else {
		isWeb.value ? router.push('/withdraw') : router.push('/withdraw?key=funding')
	}
}

const expand = ref(false)
onMounted(async () => {
	await assetsStore.GetOtc()
	tansit_total.value = Number(assetsStore.otcInfo.totalBalance)
})
</script>

<template>
	<div class="ph:hidden pd:hidden w-full pt-6">
		<div class="flex justify-between mb-10">
			<h3 class="text-style-h-3-700 text-text-primary">
				{{ t(`pay.text38`) }}
			</h3>
			<div class="flex items-center justify-end">
				<div
					@click="router.push('/buy-coin/quick/buy')"
					class="ml-3 rounded-full flex items-center text-style-medium-500 px-4 py-[7px] text-text-inverse-primary bg-background-inverse-primary cursor-pointer hover:bg-background-inverse-disabled">
					<div class="min-w-10 h-auto text-center">
						{{ t(`home.text1`) }}
					</div>
				</div>
				<div
					@click="linkToDeposit"
					class="ml-3 rounded-full flex items-center text-style-medium-500 border border-border-strong px-4 py-[7px] text-text-primary cursor-pointer hover:bg-background-secondary">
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
			<div class="mt-2 flex items-end mb-6">
				<h2 class="text-text-primary text-style-h-2-700">
					{{ assetsStore.isShowAssets ? amountTotal : '******' }}
				</h2>
				<div class="ml-2 flex items-center pb-1 cursor-pointer">
					<span class="text-style-medium-500 text-text-primary">{{ currentCurrency }}</span>
					<base-dropdown
						v-model="currentCurrency"
						v-model:show="expand"
						:options="currencyList"
						popoverContainerClass="!-bottom-[5px] -right-[10px]"
						width="70px"
						@select="selectCurrency">
						<base-icon
							:size="16"
							:class="[expand ? 'rotate-180' : '']"
							:fill-class="'text-text-tertiary'"
							name="header/header-down-icon"></base-icon>
					</base-dropdown>
				</div>
			</div>
		</div>
		<div class="border-border-subtle border p-[24px] rounded-[16px]">
			<div class="items-center mb-[16px]">
				<h5 class="text-style-h-5-500 text-text-primary">
					{{ t(`sfutures.text147`) }}
				</h5>
				<div class="flex items-center mt-[32px]">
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
							class="custom-checkbox-16px mr-1"></n-checkbox>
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
					:columns="assetsColumn"
					:data="otcCoinsList"
					:loading="assetsStore.isOtcFecting"
					:pagination="false">
					<template #loading><LottieIcon /></template>
					<template #empty><Empty /></template>
				</n-data-table>
			</div>
		</div>
	</div>
	<div class="web:hidden w-full px-[16px]">
		<div class="py-4 mb-8">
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
			<div class="flex items-end mb-6 flex-wrap">
				<h3 class="text-text-primary text-style-h-3-700 max-w-full text-wrap break-words mr-2">
					{{ assetsStore.isShowAssets ? amountTotal : '******' }}
				</h3>
				<div class="flex items-center pb-1">
					<span class="text-style-medium-500 text-text-primary">{{ currentCurrency }}</span>
					<base-dropdown
						v-model="currentCurrency"
						popoverContainerClass="!-bottom-[5px] -right-[10px]"
						v-model:show="expand"
						:options="currencyList"
						width="70px"
						@select="selectCurrency">
						<base-icon
							:size="16"
							:class="[expand ? 'rotate-180' : '']"
							:fill-class="'text-text-tertiary'"
							name="header/header-down-icon"></base-icon>
					</base-dropdown>
				</div>
			</div>
			<!-- 按钮 -->
			<div class="flex flex-wrap gap-3 w-full items-center">
				<div
					@click="router.push('/buy-coin/quick/buy')"
					class="h-6 rounded-full bg-background-inverse-primary flex items-center text-style-small-500 px-[8px] py-[4px] text-text-inverse-primary cursor-pointer">
					<div class="min-w-10 h-auto text-center whitespace-nowrap">
						{{ t(`home.text1`) }}
					</div>
				</div>
				<div
					@click="linkToDeposit"
					class="h-6 rounded-full bg-background-primary border border-border-strong flex items-center text-style-small-500 px-[8px] py-[4px] text-text-primary cursor-pointer">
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
			</div>
		</div>
		<!--  search input -->
		<div>
			<h5 class="text-style-h-5-700 text-text-primary mb-4">
				{{ t(`sfutures.text147`) }}
			</h5>
			<div class="flex py-1 justify-between">
				<div class="w-[10.5rem]">
					<base-input
						iconClass="!text-text-primary"
						input-class="w-[10.5rem] border-0"
						v-model="state.searchText"
						size="small"
						:placeholder="t(`sfutures.text154`)"></base-input>
				</div>
				<div class="flex items-center">
					<n-checkbox
						v-model:checked="state.hidden0Assets"
						class="custom-checkbox-16px mr-1"></n-checkbox>
					<div
						@click="state.hidden0Assets = !state.hidden0Assets"
						class="text-style-medium-400 text-text-primary">
						{{ t(`my.text160`) }}
					</div>
				</div>
			</div>
		</div>
		<div v-if="assetsStore.isOtcFecting" class="flex justify-center pt-[80px]"><LottieIcon /></div>
		<div v-else>
			<div v-if="!otcCoinsList.length"><Empty /></div>
			<ListItem
				v-for="(item, index) in otcCoinsList"
				isOtc
				:name="item.coinSymbol"
				:key="index"
				:coinSymbol="item.showName"
				:available="item.normal"
				:unAvailable="item.lock"
				:coinName="item.coinSymbol"
				:amount="item.total_balance" />
		</div>
	</div>
	<TransferPop
		v-model:show="state.transferPopShow"
		@confirm="transferSuccess"
		:from="'contract'"
		:to="'otc'"></TransferPop>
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
	border-bottom: none !important;
}
</style>
