<script setup lang="ts">
import { reactive, ref, onMounted, computed } from 'vue'
import { TransitionPresets, useTransition } from '@vueuse/core'
import { NTabs } from 'naive-ui'
import { useAssetsStore } from '@/store/modules/assets'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { fixRateUSDT, roundToNDecimalPlaces } from '@/utils'
import { useRouter } from 'vue-router'
import { routeTo } from '@/utils/routeTo'
import Current from '@/views/copy-trade/trader-detail/components/current.vue'
import phCurrent from '@/views/copy-trade/trader-detail/components/ph-current.vue'
import History from '@/views/copy-trade/trader-detail/components/history.vue'
import phHistory from '@/views/copy-trade/trader-detail/components/ph-history.vue'
import Follower from '@/views/copy-trade/trader-detail/components/follower.vue'
import phFollower from '@/views/copy-trade/trader-detail/components/ph-follower.vue'
import BaseIcon from '@/components/base/icon/index.vue'
import BaseDropdown from '@/components/base/dropdown/index.vue'
import TransferPop from '@/components/transfer/index.vue'
import { setClass, setPnlClass } from '@/utils/format.ts'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const router = useRouter()
const appStore = useAppStore()
const assetsStore = useAssetsStore()

const state = reactive({
	active: 'current',
	transferPopShow: false,
	hidden0Assets: false
})
const followInfo = computed(() => assetsStore.followAccountInfo)
const amountTotal = computed(() => {
	return fixRateUSDT(output.value, 'USDT', appStore.globalCurrencyInfo, false, 2)
})
const pnlAmount = computed(() => {
	return fixRateUSDT(followInfo.value.today_pnl, 'USDT', appStore.globalCurrencyInfo, true, 2)
})
const waitProfit = computed(() => {
	return fixRateUSDT(followInfo.value.waitProfit, 'USDT', appStore.globalCurrencyInfo, true, 2)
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
const changeActive = (value: string) => {
	state.active = value
}
const linkToTransfer = () => {
	state.transferPopShow = true
}
const linkToFollow = () => {
	router.push('/futures/:symbol')
}
const transferSuccess = async () => {
	await assetsStore.GetFollowAccountInfo()
	tansit_total.value = Number(assetsStore.followAccountInfo.followTotal)
}
onMounted(async () => {
	await assetsStore.GetFollowAccountInfo()
	tansit_total.value = Number(assetsStore.followAccountInfo.followTotal)
})
const expand = ref(false)
</script>

<template>
	<div class="ph:hidden pd:hidden w-full pt-6">
		<div class="flex justify-between items-center">
			<div class="">
				<div class="text-style-h-3-700">{{ t(`my.text133`) }}</div>
			</div>
			<div class="flex flex-wrap flex-col">
				<div class="flex w-full justify-end">
					<div
						@click="linkToFollow"
						class="ml-3 rounded-full h-[34px] flex items-center justify-center text-style-medium-500 border border-border-strong px-4 py-[7px] text-text-primary cursor-pointer hover:bg-background-secondary">
						<div class="min-w-10 h-auto text-center">
							{{ t(`my.text134`) }}
						</div>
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
				<div class="w-full mt-2 text-text-primary text-style-h-2-700 flex items-baseline flex-wrap">
					<div class="max-w-full mr-2 text-wrap break-words">
						{{ assetsStore.isShowAssets ? amountTotal : '******' }}
					</div>
					<div class="flex items-center mb-1">
						<span class="text-style-medium-500 text-text-primary">{{ currentCurrency }}</span>
						<base-dropdown
							v-model="currentCurrency"
							:options="currencyList"
							popoverContainerClass="!-bottom-[5px] -right-[10px]"
							width="70px"
							v-model:show="expand"
							@select="selectCurrency">
							<base-icon
								:class="[expand ? 'rotate-180' : '']"
								:size="16"
								:fill-class="'text-text-tertiary'"
								name="header/header-down-icon"></base-icon>
						</base-dropdown>
					</div>
				</div>
				<div class="text-text-secondary flex items-center flex-wrap">
					<n-popover
						trigger="hover"
						class="!p-[10px] !bg-background-tooltip"
						arrow-class="!bg-background-tooltip">
						<template #trigger>
							<div
								class="text-text-secondary text-style-medium-400 mr-2 underline decoration-dashed decoration-text-tertiary underline-offset-4 cursor-help mr-1">
								{{ t(`my.text175`) }}
							</div>
						</template>
						<p class="text-style-small-400 text-always-white max-w-[300px]">
							{{ t(`my.text440`) }}
						</p>
					</n-popover>
					<div
						:class="setPnlClass(pnlAmount, 'text-text-secondary')"
						class="text-style-medium-400 text-wrap break-words">
						{{ assetsStore.isShowAssets ? pnlAmount : '****' }}
					</div>
				</div>
			</div>
			<div class="min-w-[290px] h-[108px] pr-[60px]">
				<span class="text-style-body-400 text-text-secondary">{{ t(`my.text144`) }}(USDT)</span>
				<div class="text-style-h-2-700 text-text-primary mt-2 text-wrap break-words">
					{{
						assetsStore.isShowAssets
							? roundToNDecimalPlaces(followInfo.followBalance, 'USDT', 2)
							: '****'
					}}
				</div>
				<div class="text-text-secondary text-style-medium-400 text-wrap break-words">
					{{ assetsStore.isShowAssets ? '≈' + followBalance : '****' }}
				</div>
			</div>
			<div class="min-w-[290px] h-[108px] pr-[60px]">
				<n-popover
					trigger="hover"
					class="!p-[10px] !bg-background-tooltip"
					arrow-class="!bg-background-tooltip">
					<template #trigger>
						<div
							class="underline decoration-dashed decoration-text-tertiary underline-offset-4 cursor-help">
							<span class="text-style-body-400 text-text-secondary">
								{{ t(`my.txt293`) }}(USDT)
							</span>
						</div>
					</template>
					<p class="text-style-small-400 text-always-white max-w-[300px]">
						{{ t(`my.text437`) }}
					</p>
				</n-popover>
				<div class="text-style-h-2-700 text-text-primary mt-3 text-wrap break-words">
					{{
						assetsStore.isShowAssets
							? roundToNDecimalPlaces(followInfo.waitProfit, 'USDT', 2)
							: '****'
					}}
				</div>
				<div class="text-text-secondary text-style-medium-400 text-wrap break-words">
					{{ assetsStore.isShowAssets ? '≈' + waitProfit : '****' }}
				</div>
			</div>
			<!-- 体验金 -->
			<!-- <div class="min-w-[290px] h-[108px] pr-[60px]">
				<span class="text-style-body-400 text-text-secondary">{{ t(`trial.text1`) }}(USDT)</span>
				<div class="text-style-h-2-700 text-text-primary mt-2 text-wrap break-words">
					{{
						assetsStore.isShowAssets
							? roundToNDecimalPlaces(followInfo.followGold, 'USDT', 2)
							: '****'
					}}
				</div>
				<div class="text-text-secondary text-style-medium-400 text-wrap break-words">
					{{ assetsStore.isShowAssets ? '≈' + followGold : '****' }}
				</div>
			</div> -->
			<div v-if="false" class="ml-[60px]">
				<div class="text-style-medium-500 text-text-secondary">{{ t(`my.text136`) }}</div>
				<div class="text-style-h-4-700 text-text-tertiary flex items-center mt-3">
					<div class="text-text-primary">{{ followInfo.currentFollowCount }}</div>
					<div>/{{ followInfo.maxFollowCount }}</div>
				</div>
			</div>
		</div>
		<div class="mt-10">
			<n-tabs type="line" animated size="large" :value="state.active" @update:value="changeActive">
				<n-tab-pane :tab="t(`my.text137`)" name="current">
					<current />
				</n-tab-pane>
				<n-tab-pane :tab="t(`copy.txt269`)" name="history">
					<history />
				</n-tab-pane>
				<n-tab-pane :tab="t(`my.text139`)" name="follower">
					<follower :isTrader="true" :isKol="true" :isOwn="true" />
				</n-tab-pane>
			</n-tabs>
		</div>
	</div>
	<!-- 手机视窗 -->
	<div class="web:hidden w-[100vw] overflow-hidden">
		<!-- px-[16px] -->
		<div class="py-[24px] px-[16px]">
			<div class="text-style-medium-400 text-text-secondary flex items-center">
				{{ t(`my.text141`) }}
				<div class="ml-[4px]" @click="() => assetsStore.setIsShowAssets(!assetsStore.isShowAssets)">
					<base-icon
						v-if="assetsStore.isShowAssets"
						:size="16"
						name="my/overview/my-show-assets-icon"></base-icon>
					<base-icon v-else :size="16" name="my/overview/my-hidden-assets-icon"></base-icon>
				</div>
			</div>
			<div class="text-text-primary text-style-h-3-700 flex items-baseline flex-wrap">
				<div class="max-w-full text-wrap break-words mr-2">
					{{ assetsStore.isShowAssets ? amountTotal : '******' }}
				</div>
				<div class="flex items-center mb-1">
					<span class="text-style-medium-500 text-text-primary">{{ currentCurrency }}</span>
					<base-dropdown
						v-model="currentCurrency"
						:options="currencyList"
						v-model:show="expand"
						width="70px"
						@select="selectCurrency">
						<base-icon
							:size="16"
							:fill-class="'text-text-tertiary'"
							:class="[expand ? 'rotate-180' : '']"
							name="header/header-down-icon"></base-icon>
					</base-dropdown>
				</div>
			</div>
			<div class="text-text-secondary text-style-medium-400 flex items-center flex-wrap">
				<n-popover
					trigger="hover"
					class="!p-[10px] !bg-background-tooltip"
					arrow-class="!bg-background-tooltip">
					<template #trigger>
						<div
							class="text-text-secondary text-style-medium-400 mr-1 underline decoration-dashed decoration-text-tertiary underline-offset-4 cursor-help mr-1">
							{{ t(`my.text175`) }}
						</div>
					</template>
					<p class="text-style-small-400 text-always-white max-w-[300px]">
						{{ t(`my.text440`) }}
					</p>
				</n-popover>
				<div
					class="max-w-full text-style-medium-500 text-wrap break-words"
					:class="setPnlClass(pnlAmount, 'text-text-tertiary')">
					{{ assetsStore.isShowAssets ? pnlAmount : '****' }}
				</div>
			</div>
		</div>
		<div class="flex flex-wrap px-[16px]">
			<div class="flex-1 max-w-full">
				<div class="text-style-small-400 text-text-secondary">{{ t(`my.text144`) }}(USDT)</div>
				<div class="text-style-h-6-700 text-text-primary max-w-full text-wrap break-words">
					{{
						assetsStore.isShowAssets
							? roundToNDecimalPlaces(followInfo.followBalance, 'USDT', 2)
							: '****'
					}}
				</div>
			</div>
			<div class="flex-1 max-w-full">
				<n-popover
					trigger="hover"
					class="!p-[10px] !bg-background-tooltip"
					arrow-class="!bg-background-tooltip">
					<template #trigger>
						<div
							class="text-text-secondary text-style-small-400 mr-1 underline decoration-dashed decoration-text-tertiary underline-offset-4 cursor-help">
							{{ t(`my.txt293`) }}(USDT)
						</div>
					</template>
					<p class="text-style-small-400 text-always-white max-w-[300px]">
						{{ t(`my.text437`) }}
					</p>
				</n-popover>
				<div class="text-style-h-6-700 text-text-primary max-w-full text-wrap break-words">
					{{
						assetsStore.isShowAssets
							? roundToNDecimalPlaces(followInfo.waitProfit, 'USDT', 2)
							: '****'
					}}
				</div>
			</div>
			<div class="flex-1 max-w-full">
				<div class="text-style-small-400 text-text-secondary">{{ t(`trial.text1`) }}(USDT)</div>
				<div class="text-style-h-6-700 text-text-primary max-w-full text-wrap break-words">
					{{
						assetsStore.isShowAssets
							? roundToNDecimalPlaces(followInfo.followGold, 'USDT', 2)
							: '****'
					}}
				</div>
			</div>
		</div>
		<div class="flex flex-wrap gap-3 items-center py-[24px] px-[16px]">
			<div
				class="h-6 bg-background-inverse-primary flex items-center rounded-full text-style-small-500 px-[8px] py-[4px] text-text-inverse-primary cursor-pointer">
				<div @click="linkToTransfer" class="min-w-10 h-auto text-center whitespace-nowrap">
					{{ t(`pay.text1`) }}
				</div>
			</div>
			<div
				class="h-6 rounded-full flex items-center text-style-small-500 border border-border-strong px-[8px] py-[4px] text-text-primary cursor-pointer">
				<div @click="linkToFollow" class="min-w-10 h-auto text-center whitespace-nowrap">
					{{ t(`my.text134`) }}
				</div>
			</div>
			<div
				v-if="state.active === 'follower'"
				class="h-6 rounded-full flex items-center text-style-small-500 border border-border-strong px-[8px] py-[4px] text-text-primary cursor-pointer">
				<div
					@click="routeTo('hold-position')"
					class="min-w-10 h-auto text-center whitespace-nowrap">
					{{ t(`my.text334`) }}
				</div>
			</div>
		</div>
		<n-tabs
			:tabs-padding="16"
			:value="state.active"
			@update:value="changeActive"
			type="line"
			animated
			class="text-style-medium-500"
			:style="{ '--n-tab-gap': '16px' }">
			<n-tab-pane :tab="t(`my.text137`)" name="current" class="!px-4 !pt-4">
				<phCurrent />
			</n-tab-pane>
			<n-tab-pane :tab="t(`my.text138`)" name="history" class="!px-4 !pt-4">
				<phHistory />
			</n-tab-pane>
			<n-tab-pane :tab="t(`my.text139`)" name="follower" class="!px-4 !pt-0">
				<phFollower :isTrader="true" :isKol="true" :isOwn="true" />
			</n-tab-pane>
		</n-tabs>
	</div>
	<TransferPop v-model:show="state.transferPopShow" @confirm="transferSuccess"></TransferPop>
</template>

<style scoped lang="scss"></style>
