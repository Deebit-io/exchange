<script setup lang="ts">
import { reactive, ref, onMounted, computed } from 'vue'
import { TransitionPresets, useTransition } from '@vueuse/core'
import { NTabs } from 'naive-ui'
import { useAssetsStore } from '@/store/modules/assets'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { fixRateUSDT, roundToNDecimalPlaces } from '@/utils'
import { useRouter } from 'vue-router'
import TransferPop from '@/components/transfer/index.vue'
import trader from '@/views/copy-trade/my-follow/components/trader.vue'
import phTrader from '@/views/copy-trade/my-follow/components/ph-trader.vue'
import phCurrent from '@/views/copy-trade/my-follow/components/ph-current.vue'
import phHistory from '@/views/copy-trade/my-follow/components/ph-history.vue'
import BaseIcon from '@/components/base/icon/index.vue'
import BaseDropdown from '@/components/base/dropdown/index.vue'
import topUpBalance from '../components/topUpBalance.vue'
import { setClass, setPnlClass } from '@/utils/format.ts'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()
const router = useRouter()
const appStore = useAppStore()
const assetsStore = useAssetsStore()
const state = reactive({
	transferPopShow: false
})
const showTopUp = ref(false)
const followInfo = computed(() => assetsStore.followAccountInfo)
const amountTotal = computed(() => {
	return fixRateUSDT(output.value, 'USDT', appStore.globalCurrencyInfo, false, 2)
})
const pnlAmount = computed(() => {
	return fixRateUSDT(followInfo.value.unPnl, 'USDT', appStore.globalCurrencyInfo, true, 2)
})
const followAmount = computed(() => {
	return fixRateUSDT(
		followInfo.value.follow_sub_amount,
		'USDT',
		appStore.globalCurrencyInfo,
		true,
		2
	)
})
const followBalance = computed(() => {
	return fixRateUSDT(followInfo.value.followBalance, 'USDT', appStore.globalCurrencyInfo, true, 2)
})
const followGold = computed(() => {
	return fixRateUSDT(followInfo.value.followGold, 'USDT', appStore.globalCurrencyInfo, true, 2)
})
const tansit_total = ref(0)
const output = useTransition(tansit_total, {
	duration: 1200,
	transition: TransitionPresets.easeInOutQuad
})

const hasBalance = computed(() => {
	const assetNum = followInfo.value.followTotal
	if (!assetNum) return false
	const amount = String(assetNum).split('.')[0]
	let fullNumstr
	if (String(assetNum).split('.')[1]) {
		const decimalCount = String(assetNum).split('.')[1].substring(0, 4)
		fullNumstr = `${amount}.${decimalCount}`
	} else {
		fullNumstr = amount
	}
	return Number(fullNumstr) > 0
})

const currencyList = computed(() =>
	appStore.fiatCurrencyList.map((item) => {
		return {
			id: item,
			text: item
		}
	})
)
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
const linkToTransfer = () => {
	state.transferPopShow = true
}
const linkToFollow = () => {
	router.push('/my-follow')
}
const transferSuccess = async () => {
	await assetsStore.GetFollowAccountInfo()
	tansit_total.value = Number(assetsStore.followAccountInfo.followTotal)
}
const linkToHelp = () => {
	const howToCopyTrade = appStore.links?.helpCenter?.howToCopyTrade || {}
	const url = howToCopyTrade[locale.value] || howToCopyTrade['en_US']
	url && window.open(url, '_blank')
}

onMounted(async () => {
	await assetsStore.GetFollowAccountInfo()
	tansit_total.value = Number(assetsStore.followAccountInfo.followTotal)
})
const expand = ref(false)
</script>

<template>
	<div class="ph:hidden pd:hidden w-full pt-[24px]">
		<div class="flex justify-between items-center">
			<div class="">
				<h3 class="text-style-h-3-700 text-text-primary">{{ t(`my.text133`) }}</h3>
			</div>
			<div class="flex flex-wrap flex-col">
				<div class="flex w-full justify-end">
					<div
						@click="router.push('/copy-trade')"
						class="bg-background-inverse-primary h-[34px] flex items-center justify-center rounded-full text-style-medium-500 px-4 py-[7px] text-text-inverse-primary cursor-pointer hover:bg-background-inverse-disabled">
						{{ t(`copy.txt120`) }}
					</div>
					<div
						@click="linkToTransfer"
						class="ml-3 rounded-full h-[34px] flex items-center justify-center text-style-medium-500 border border-border-strong px-4 py-[7px] text-text-primary cursor-pointer hover:bg-background-secondary">
						{{ t(`pay.text1`) }}
					</div>
					<div
						@click="linkToFollow"
						class="ml-3 rounded-full h-[34px] flex items-center justify-center text-style-medium-500 border border-border-strong px-4 py-[7px] text-text-primary cursor-pointer hover:bg-background-secondary">
						{{ t(`my.text140`) }}
					</div>
				</div>
			</div>
		</div>
		<div class="flex mt-10 items-start">
			<div class="min-w-[290px] min-h-[108px] pr-[60px]">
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
				<h2 class="w-full my-2 text-text-primary text-style-h-2-700 flex items-baseline flex-wrap">
					<div class="max-w-full text-wrap break-words mr-2">
						{{ assetsStore.isShowAssets ? amountTotal : '******' }}
					</div>
					<div class="flex pb-1">
						<base-dropdown
							v-model="currentCurrency"
							:options="currencyList"
							popoverContainerClass="!-bottom-[5px] -right-[10px]"
							width="70px"
							v-model:show="expand"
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
				</h2>
				<div class="text-text-secondary flex items-center flex-wrap">
					<n-popover
						trigger="hover"
						class="!p-[10px] !bg-background-tooltip"
						arrow-class="!bg-background-tooltip">
						<template #trigger>
							<div class="underline decoration-dashed decoration-text-tertiary underline-offset-4">
								<span class="text-style-medium-400 text-text-secondary cursor-help mr-1">
									{{ t(`my.text142`) }}
								</span>
							</div>
						</template>
						<p class="text-style-small-400 text-always-white max-w-[300px]">
							{{ t(`my.text434`) }}
						</p>
					</n-popover>
					<div
						class="max-w-full text-style-medium-400 text-wrap break-words"
						:class="setPnlClass(pnlAmount, 'text-text-secondary')">
						{{ assetsStore.isShowAssets ? pnlAmount : '****' }}
					</div>
				</div>
			</div>
			<div class="min-w-[290px] h-[108px] pr-[60px]">
				<n-popover
					trigger="hover"
					class="!p-[10px] !bg-background-tooltip"
					arrow-class="!bg-background-tooltip">
					<template #trigger>
						<div class="underline decoration-dashed decoration-text-tertiary underline-offset-4">
							<span class="text-style-body-400 text-text-secondary cursor-help">
								{{ t(`my.text143`) }}(USDT)
							</span>
						</div>
					</template>
					<p class="text-style-small-400 text-always-white max-w-[300px]">
						{{ t(`my.text433`) }}
					</p>
				</n-popover>
				<h2 class="text-style-h-2-700 text-text-primary my-2 text-wrap break-words">
					{{
						assetsStore.isShowAssets
							? roundToNDecimalPlaces(followInfo.follow_sub_amount, 'USDT', 2)
							: '****'
					}}
				</h2>
				<div class="text-text-secondary text-style-medium-400 text-wrap break-words">
					{{ assetsStore.isShowAssets ? '≈' + followAmount : '****' }}
				</div>
			</div>
			<div class="min-w-[290px] h-[108px] pr-[60px]">
				<span class="text-style-body-400 text-text-secondary">{{ t(`my.text144`) }}(USDT)</span>
				<h2 class="text-style-h-2-700 text-text-primary mt-2 text-wrap break-words">
					{{
						assetsStore.isShowAssets
							? roundToNDecimalPlaces(followInfo.followBalance, 'USDT', 2)
							: '****'
					}}
				</h2>
				<div class="text-text-secondary text-style-medium-400 text-wrap break-words">
					{{ assetsStore.isShowAssets ? '≈' + followBalance : '****' }}
				</div>
			</div>
			<div class="min-w-[290px] h-[108px] pr-[60px]">
				<span class="text-style-body-400 text-text-secondary">{{ t(`trial.text1`) }}(USDT)</span>
				<h2 class="text-style-h-2-700 text-text-primary mt-2 text-wrap break-words">
					{{
						assetsStore.isShowAssets
							? roundToNDecimalPlaces(followInfo.followGold, 'USDT', 2)
							: '****'
					}}
				</h2>
				<div class="text-text-secondary text-style-medium-400 text-wrap break-words">
					{{ assetsStore.isShowAssets ? '≈' + followGold : '****' }}
				</div>
			</div>
		</div>
		<div
			class="relative mt-[24px] pt-[8px] min-h-[445px] border border-border-gutter rounded-[16px]">
			<n-tabs
				type="line"
				:tabs-padding="16"
				animated
				class="text-style-medium-500"
				:style="{ '--n-tab-gap': '16px' }">
				<n-tab-pane :tab="t(`copy.txt168`)" name="a" class="!pt-[24px]">
					<trader class="px-[24px]" />
				</n-tab-pane>
			</n-tabs>
			<!-- 无可用余额 -->
			<div
				v-if="!hasBalance"
				class="absolute bottom-0 w-full h-[calc(100%-106px)] px-[24px] bg-background-primary flex flex-col justify-end items-center pb-[88px]">
				<div class="text-style-small-500 text-text-primary">
					{{ t(`my.text144`) }}:
					{{
						assetsStore.isShowAssets
							? (followInfo.followBalance !== undefined ? followInfo.followBalance : 0) + ' USDT'
							: '****'
					}}
				</div>
				<div class="text-style-small-400 text-text-tips mt-[8px] mb-[24px]">
					{{ t('my.text412') }}
				</div>
				<div class="flex">
					<div
						@click="showTopUp = true"
						class="w-[200px] flex items-center bg-background-secondary px-2 py-2 rounded-full cursor-pointer">
						<div class="h-[32px] w-[32px] p-[8px] bg-background-inverse-primary rounded-full">
							<BaseIcon name="my/copyPlus" :size="16" class="text-text-inverse-primary" />
						</div>
						<div class="text-style-medium-500 text-text-primary ml-[8px]">
							{{ t('my.text413') }}
						</div>
					</div>
					<div
						@click="linkToHelp"
						class="w-[200px] flex items-center bg-background-secondary px-2 py-2 rounded-full mx-[16px] cursor-pointer">
						<div class="h-[32px] w-[32px] p-[8px] bg-background-inverse-primary rounded-full">
							<BaseIcon name="my/copyLearn" :size="16" class="text-text-inverse-primary" />
						</div>
						<div class="text-style-medium-500 text-text-primary ml-[8px]">
							{{ t('my.text414') }}
						</div>
					</div>
					<div
						@click="router.push('/copy-trade')"
						class="w-[200px] flex items-center bg-background-secondary px-2 py-2 rounded-full cursor-pointer">
						<div class="h-[32px] w-[32px] p-[8px] bg-background-inverse-primary rounded-full">
							<BaseIcon name="my/copyNow" :size="16" class="text-text-inverse-primary" />
						</div>
						<div class="text-style-medium-500 text-text-primary ml-[8px]">
							{{ t('copy.txt120') }}
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
	<!-- 手机视窗 -->
	<div class="web:hidden w-[100vw]">
		<div class="pt-[16px] px-[16px]">
			<div
				class="text-style-medium-400 text-text-secondary flex items-center"
				:style="{ textDecorationColor: '#8e8e92' }">
				{{ t(`my.text141`) }}
				<div class="ml-[4px]" @click="() => assetsStore.setIsShowAssets(!assetsStore.isShowAssets)">
					<base-icon
						v-if="assetsStore.isShowAssets"
						:size="16"
						name="my/overview/my-show-assets-icon"></base-icon>
					<base-icon v-else :size="16" name="my/overview/my-hidden-assets-icon"></base-icon>
				</div>
			</div>
			<h3 class="w-full text-text-primary text-style-h-3-700 flex items-baseline flex-wrap">
				<div class="max-w-full text-wrap break-words">
					{{ assetsStore.isShowAssets ? amountTotal : '******' }}
				</div>
				<div class="ml-[8px] flex pb-1">
					<base-dropdown
						v-model="currentCurrency"
						popoverContainerClass="!-bottom-[5px] -right-[10px]"
						:options="currencyList"
						width="70px"
						v-model:show="expand"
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
			</h3>
			<div class="text-text-secondary text-style-medium-400 flex items-center flex-wrap">
				<n-popover
					trigger="hover"
					class="!p-[10px] !bg-background-tooltip"
					arrow-class="!bg-background-tooltip">
					<template #trigger>
						<div class="text-style-medium-400 text-text-secondary">
							<div
								class="underline decoration-dashed decoration-text-tertiary underline-offset-4 mr-1">
								{{ t(`my.text142`) }}
							</div>
						</div>
					</template>
					<p class="text-style-small-400 text-always-white max-w-[300px]">
						{{ t(`my.text434`) }}
					</p>
				</n-popover>
				<div
					class="max-w-full text-style-medium-400 text-wrap break-words"
					:class="setPnlClass(pnlAmount, 'text-text-secondary')">
					{{ assetsStore.isShowAssets ? pnlAmount : '****' }}
				</div>
			</div>
		</div>
		<div class="flex w-full justify-between px-[16px] my-[24px]">
			<div class="w-1/2">
				<n-popover
					trigger="hover"
					class="!p-[10px] !bg-background-tooltip"
					arrow-class="!bg-background-tooltip">
					<template #trigger>
						<div class="underline decoration-dashed decoration-text-tertiary underline-offset-4">
							<span class="text-style-small-400 text-text-secondary cursor-pointer">
								{{ t(`my.text143`) }}(USDT)
							</span>
						</div>
					</template>
					<p class="text-style-small-400 text-always-white max-w-[300px]">
						{{ t(`my.text433`) }}
					</p>
				</n-popover>
				<h6 class="text-style-h-6-700 text-text-primary text-wrap break-words">
					{{
						assetsStore.isShowAssets
							? roundToNDecimalPlaces(followInfo.follow_sub_amount, 'USDT', 2)
							: '****'
					}}
				</h6>
				<div class="text-text-secondary text-style-small-400 text-wrap break-words">
					{{ assetsStore.isShowAssets ? '≈' + followAmount : '****' }}
				</div>
			</div>
			<div class="w-1/2">
				<div class="text-style-small-400 text-text-secondary">{{ t(`my.text144`) }}(USDT)</div>
				<h6 class="text-style-h-6-700 text-text-primary text-wrap break-words">
					{{
						assetsStore.isShowAssets
							? roundToNDecimalPlaces(followInfo.followBalance, 'USDT', 2)
							: '****'
					}}
				</h6>
				<div class="text-text-secondary text-style-small-400 text-wrap break-words">
					{{ assetsStore.isShowAssets ? '≈' + followBalance : '****' }}
				</div>
			</div>
		</div>
		<div class="w-full my-6 px-4">
			<div class="text-style-small-400 text-text-secondary">{{ t(`trial.text1`) }}(USDT)</div>
			<h6 class="text-style-h-6-700 text-text-primary text-wrap break-words">
				{{
					assetsStore.isShowAssets
						? roundToNDecimalPlaces(followInfo.followGold, 'USDT', 2)
						: '****'
				}}
			</h6>
			<div class="text-text-secondary text-style-small-400 text-wrap break-words">
				{{ assetsStore.isShowAssets ? '≈' + followGold : '****' }}
			</div>
		</div>
		<div class="flex flex-wrap gap-3 items-center px-[16px] mb-[16px]">
			<div
				class="h-6 bg-background-inverse-primary flex items-center rounded-full text-style-small-500 px-[8px] py-[4px] text-text-inverse-primary cursor-pointer">
				<div @click="linkToTransfer" class="min-w-10 h-auto text-center whitespace-nowrap">
					{{ t(`pay.text1`) }}
				</div>
			</div>
			<div
				class="h-6 rounded-full flex items-center text-style-small-500 border border-border-strong px-[8px] py-[4px] text-text-primary cursor-pointer">
				<div @click="linkToFollow" class="min-w-10 h-auto text-center whitespace-nowrap">
					{{ t(`my.text140`) }}
				</div>
			</div>
		</div>
		<div class="relative w-full min-h-[50vh]">
			<n-tabs
				type="line"
				:tabs-padding="16"
				animated
				class="text-style-medium-500"
				:style="{ '--n-tab-gap': '16px' }">
				<n-tab-pane :tab="t(`copy.txt168`)" name="a" class="!pt-4 !px-[16px]">
					<phTrader />
				</n-tab-pane>
				<n-tab-pane :tab="t(`copy.txt169`)" name="b" class="!pt-0 !px-[16px]">
					<phCurrent />
				</n-tab-pane>
				<n-tab-pane :tab="t(`copy.txt170`)" name="c" class="!pt-0 !px-[16px]">
					<phHistory />
				</n-tab-pane>
			</n-tabs>
			<!-- 无可用余额 -->
			<div
				v-if="!hasBalance"
				class="absolute top-[82px] w-full pt-[40px] bg-background-primary flex flex-col justify-start items-center">
				<div class="text-style-small-500 text-text-primary">
					{{ t(`my.text144`) }}:
					{{ assetsStore.isShowAssets ? followInfo.followBalance + ' USDT' : '****' }}
				</div>
				<div class="text-style-small-400 text-text-tips mt-[8px] mb-[24px]">
					{{ t('my.text412') }}
				</div>
				<div
					@click="showTopUp = true"
					class="flex items-center bg-background-secondary p-2 pr-4 rounded-full cursor-pointer">
					<div class="h-[32px] w-[32px] p-[8px] bg-background-inverse-primary rounded-full">
						<BaseIcon name="my/copyPlus" :size="16" class="text-text-inverse-primary" />
					</div>
					<div class="text-style-medium-500 text-text-primary ml-[12px] min-w-[172px] text-center">
						{{ t('my.text413') }}
					</div>
				</div>
				<div
					@click="linkToHelp"
					class="flex items-center bg-background-secondary p-2 pr-4 rounded-full my-[16px] cursor-pointer">
					<div class="h-[32px] w-[32px] p-[8px] bg-background-inverse-primary rounded-full">
						<BaseIcon name="my/copyLearn" :size="16" class="text-text-inverse-primary" />
					</div>
					<div class="text-style-medium-500 text-text-primary ml-[12px] min-w-[172px] text-center">
						{{ t('my.text414') }}
					</div>
				</div>
				<div
					@click="router.push('/copy-trade')"
					class="flex items-center bg-background-secondary p-2 pr-4 rounded-full cursor-pointer">
					<div class="h-[32px] w-[32px] p-[8px] bg-background-inverse-primary rounded-full">
						<BaseIcon name="my/copyNow" :size="16" class="text-text-inverse-primary" />
					</div>
					<div class="text-style-medium-500 text-text-primary ml-[12px] min-w-[172px] text-center">
						{{ t('copy.txt120') }}
					</div>
				</div>
			</div>
		</div>
	</div>
	<TransferPop
		v-model:show="state.transferPopShow"
		@confirm="transferSuccess"
		:from="'contract'"
		:to="'follow'"></TransferPop>
	<topUpBalance v-model:isShow="showTopUp" @toTransfer="() => (state.transferPopShow = true)" />
</template>

<style scoped lang="scss"></style>
