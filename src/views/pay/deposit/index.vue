<template>
	<AccountSelect v-if="appStore.mq !== 'web'" />
	<div class="w-full pb-[50px] pt-[24px] web:pt-6">
		<h3
			class="mb-[16px] web:mb-[40px] text-text-primary"
			:class="[isWeb ? 'text-style-h-3-700' : 'text-style-h-4-500 px-[16px]']">
			{{ t('pay.text129') }}
		</h3>
		<div class="w-full flex items-start justify-between" :class="[isWeb ? '' : 'px-[16px]']">
			<div :class="[isWeb ? 'flex-1' : 'w-full']">
				<BaseStep :total="3" :value="depositStep">
					<BaseStepItem
						:title="t(`pay.text15`)"
						:value="1"
						:step="depositStep"
						:isChecked="state.symbol !== ''">
						<template #formData>
							<symbolSelect
								v-model:model-value="state.symbol"
								:width="selectWidth"
								:size="isWeb ? 'large' : ''"
								optionClass="!px-[8px]"
								class="pt-[16px] hover:cursor-pointer"
								@select="handleSymbolSelect" />
							<div class="flex items-center flex-wrap">
								<div
									v-for="item in hotCoinList"
									:key="item.name"
									class="flex hover:opacity-[0.8] items-center border-solid border-[1px] border-border-strong rounded-full py-[6px] px-[8px] mt-[12px] mr-[12px] cursor-pointer"
									@click="handleSelectCoin(item)">
									<img
										v-if="item.icon"
										:src="item.icon"
										alt=""
										class="w-[20px] h-[20px] mr-[8px]" />
									<div class="text-style-medium-500 text-text-primary">{{ item.name }}</div>
								</div>
							</div>
						</template>
						<template #content>
							<symbolSelect
								v-model:model-value="state.symbol"
								:width="selectWidth"
								:size="isWeb ? 'large' : ''"
								class="pt-[16px] hover:cursor-pointer"
								@select="handleSymbolSelect" />
						</template>
					</BaseStepItem>
					<BaseStepItem
						:title="t(`pay.text49`)"
						:value="2"
						:step="depositStep"
						:isChecked="state.mainnet !== ''">
						<template #alwayItem v-if="depositStep !== 1">
							<NetWorkSelect
								v-model:model-value="state.mainnet"
								:options="netWorkList"
								:size="isWeb ? 'large' : ''"
								class="pt-[16px] hover:cursor-pointer"
								@select="handleNetworkSelect"
								:width="selectWidth" />
						</template>
					</BaseStepItem>
					<BaseStepItem :title="t(`pay.text50`)" :value="3" :step="depositStep">
						<template #formData>
							<div class="pt-[16px]">
								<div
									v-if="state.coinRechargeInfo.memo"
									:class="[selectWidthClass]"
									class="p-[16px] bg-text-brand/20 rounded flex items-center mb-[16px]">
									<base-icon
										name="pay/pay-deposit-memo"
										:fill-class="'text-text-primary'"
										:size="16"></base-icon>
									<p class="text-style-small-400 text-text-primary ml-[4px]">
										{{ t(`pay.text51`) }}
									</p>
								</div>
								<div
									:class="selectWidthClass"
									class="p-[16px] border-solid border-[1px] border-border-strong rounded flex items-center mb-[16px]">
									<img
										:src="state.coinRechargeInfo.addressQRCode"
										alt=""
										class="w-[110px] h-[110px] rounded" />
									<div class="ml-[24px] flex flex-col items-center justify-between h-full">
										<p class="mb-[8px] w-full text-style-medium-400 text-text-secondary">
											{{ t(`pay.text17`) }}
										</p>
										<div class="flex items-center">
											<p class="flex-1 text-style-medium-400 text-text-primary text-wrap break-all">
												{{ state.coinRechargeInfo?.addressStr }}
											</p>
											<base-icon
												v-if="isWeb"
												name="copy"
												:size="16"
												class="ml-[16px] mr-[8px]"
												@click="handleCopyAddress"></base-icon>
										</div>
										<base-icon
											v-if="!isWeb"
											name="copy"
											:size="16"
											class="self-start"
											@click="handleCopyAddress"></base-icon>
									</div>
								</div>
								<div
									v-if="state.coinRechargeInfo.memo"
									:class="selectWidthClass"
									class="p-[16px] border-solid border-[1px] border-border-strong rounded flex items-center">
									<img
										:src="state.coinRechargeInfo.addressQRCode"
										alt=""
										class="w-[80px] h-[80px] rounded" />
									<div class="ml-[24px] flex flex-col items-center justify-between h-full">
										<p class="mb-[8px] w-full text-style-medium-400 text-text-secondary">Memo</p>
										<div class="flex items-center">
											<p class="flex-1 text-style-medium-400 text-text-primary text-wrap break-all">
												{{ state.coinRechargeInfo.memo }}
											</p>
											<base-icon
												name="copy"
												:size="16"
												class="ml-[16px] mr-[8px]"
												@click="handleCopyMemo"></base-icon>
										</div>
									</div>
								</div>
							</div>
							<div class="w-full">
								<div class="flex items-center justify-between mt-[16px]">
									<div class="text-style-medium-400 text-text-tertiary">{{ t(`pay.text52`) }}</div>
									<div class="flex items-center text-style-medium-400 text-text-primary">
										<!-- <p class="mr-[4px]">{{ selectSymbols.depositMin}}</p> -->
										<p class="mr-[4px]">{{ formattedDepositMin }}</p>
										<p>{{ selectSymbols.coinSymbol }}</p>
									</div>
								</div>
								<div
									v-if="state.checkDetail || !isWeb"
									class="flex items-center justify-between mt-[16px]">
									<div class="text-style-medium-400 text-text-tertiary flex items-center">
										{{ t(`pay.text53`) }}
										<base-icon
											name="pay/warnMark"
											:size="16"
											class="mr-[4px] text-text-tertiary"></base-icon>
									</div>
									<div class="flex items-center text-style-medium-400 text-text-primary">
										<p>{{ t(`my.text331`) }}</p>
									</div>
								</div>
								<!-- <div v-if="state.checkDetail" class="flex items-center justify-between mt-[16px]">
									<div class="text-style-medium-400 text-text-tertiary">{{ t(`pay.text44`) }}</div>
									<div class="flex items-center text-style-medium-400 text-text-primary">
										<p class="mr-[4px]">0.01</p>
										<p>&lt; 1{{ t(`pay.text54`) }}</p>
									</div>
								</div> -->
								<div
									class="hidden web:flex items-center justify-center text-style-medium-500 text-text-secondary cursor-pointer"
									@click="state.checkDetail = !state.checkDetail">
									{{ state.checkDetail ? t(`pay.text55`) : t(`pay.text56`) }}
									<base-icon
										name="down-arrow"
										:size="16"
										:class="state.checkDetail ? 'rotate-180' : ''"></base-icon>
								</div>
							</div>
						</template>
					</BaseStepItem>
				</BaseStep>
			</div>
			<div class="ml-[80px] w-[420px] ph:hidden pd:hidden">
				<div class="p-[24px] w-full rounded-lg mb-[24px] tipBackground">
					<div class="flex items-center">
						<base-icon name="pay/pay-tips" :size="32" class="text-text-brand"></base-icon>
						<h4 class="text-style-h-4-500 text-text-primary ml-[12px]">{{ t(`pay.text57`) }}</h4>
					</div>
					<div class="mt-[24px]">
						<!-- <p class="text-style-medium-400 text-text-secondary">
							{{ t(`pay.text58`) }}
						</p> -->
						<p class="text-style-medium-2-400 text-text-secondary my-[16px]">
							{{ t(`pay.text59`) }}
						</p>
						<p class="text-style-medium-400 text-text-secondary">
							{{ t(`pay.text60`) }}
						</p>
					</div>
				</div>
				<div class="w-full h-[230px] p-[24px] rounded-lg border border-border-strong overflow-auto">
					<h4 class="text-style-h-4-500 text-text-secondary mb-[24px]">{{ t(`pay.text27`) }}</h4>
					<n-popover
						trigger="click"
						:style="{ width: isWeb ? '500px' : '100%' }"
						placement="left"
						:class="[
							theme.value === 'dark'
								? '!bg-text-inverse-primary border border-solid border-text-primary'
								: '!bg-always-white border border-solid border-text-secondary'
						]">
						<template #trigger>
							<p
								class="text-style-body-2-500 text-text-secondary my-[16px] flex items-center justify-between cursor-pointer hover:text-link-default">
								{{ t(`pay.text68`) }}
							</p>
						</template>
						<div>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text69') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text70') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text71') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text72') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text73') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text74') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text75') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text76') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text77') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text78') }}
							</p>
						</div>
					</n-popover>
					<n-popover
						trigger="click"
						style="width: 500px"
						placement="left"
						:class="[
							theme.value === 'dark'
								? '!bg-text-inverse-primary border border-solid border-text-primary'
								: '!bg-always-white border border-solid border-text-secondary'
						]">
						<template #trigger>
							<p
								class="text-style-body-2-500 text-text-secondary my-[16px] flex items-center justify-between cursor-pointer hover:text-link-default">
								{{ t(`pay.text79`) }}
							</p>
						</template>
						<div>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text80') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text81') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text82') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text83') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text84') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text85') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text86') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text87') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text88') }}
							</p>
						</div>
					</n-popover>
					<n-popover
						trigger="click"
						style="width: 500px"
						placement="left"
						:class="[
							theme.value === 'dark'
								? '!bg-text-inverse-primary border border-solid border-text-primary'
								: '!bg-always-white border border-solid border-text-secondary'
						]">
						<template #trigger>
							<p
								class="text-style-body-2-500 text-text-secondary my-[16px] flex items-center justify-between cursor-pointer hover:text-link-default">
								{{ t(`pay.text89`) }}
							</p>
						</template>
						<div>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text90') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text91') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text92') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text93') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text94') }}
							</p>
						</div>
					</n-popover>
				</div>
			</div>
		</div>
		<div class="mt-[40px] w-full">
			<div class="flex items-center justify-between mb-[24px]" :class="[isWeb ? '' : 'px-[16px]']">
				<h5 class="text-style-h-5-700 text-text-primary">{{ t(`pay.text63`) }}</h5>
				<div @click="linkToDepositHistory" class="flex items-center cursor-pointer">
					<span
						:class="[
							isWeb
								? 'text-style-small-400 text-text-secondary'
								: 'text-style-medium-400 text-text-primary'
						]">
						{{ t(`pay.text34`) }}
					</span>
					<base-icon
						v-if="isWeb"
						name="right-arrow-icon"
						:size="16"
						class="ml-[4px] text-text-secondary"></base-icon>
					<base-icon v-else name="arrow" :size="16" class="ml-[4px] text-text-tertiary"></base-icon>
				</div>
			</div>
			<base-table
				v-if="isWeb && tableInfo.data.length"
				:options="options"
				:data="tableInfo.data"
				rowClass="!h-[64px] !border-0 !border-b "
				:total="tableInfo.total">
				<template #Assets="{ data }">
					<div class="flex items-center">
						<img :src="data.icon" class="w-[40px] h-[40px] mr-[16px]" />
						<div>
							<div class="flex items-center mb-[2px]">
								<p class="text-style-medium-700 text-text-primary">
									{{ data.symbol }}
								</p>
								<div
									:class="getStatusClass(data.status)"
									class="px-[6px] py-[4px] rounded text-style-small-500 ml-[14px]">
									{{ data.status_text }}
								</div>
							</div>
							<p class="text-style-small-400 text-text-secondary">
								{{ formatDate(data.createdAtTime) }}
							</p>
						</div>
					</div>
				</template>
				<template #amount="{ data }">
					<div class="text-style-medium-500 text-text-primary flex items-center">
						{{ data.amount }}
					</div>
				</template>
				<template #mainnet="{ data }">
					<div class="text-style-medium-500 text-text-primary flex items-center">
						{{ data.mainnet }}
					</div>
				</template>
				<template #address="{ data }">
					<div class="text-style-medium-500 text-text-primary flex items-center">
						<div class="truncate">{{ truncateString(data.addressTo, 10) }}</div>
						<base-icon
							name="copy"
							:size="16"
							class="ml-[6px]"
							@click="handleCopy(data.addressTo)"></base-icon>
					</div>
				</template>
				<template #id="{ data }">
					<div class="text-style-medium-500 text-text-primary flex items-center">
						<div class="truncate">{{ truncateString(data.txid, 15) || '-' }}</div>
						<base-icon
							v-if="data.txid"
							name="copy"
							:size="16"
							class="ml-[6px] min-w-[16px]"
							@click="handleCopy(data.txid)"></base-icon>
					</div>
				</template>
				<template #account="{ data }">
					<div class="text-style-medium-500 text-text-primary flex items-center justify-end">
						{{ data.account }}
					</div>
				</template>
			</base-table>
			<div v-if="isWeb && !tableInfo.data.length" class="pt-[50px]">
				<Empty />
			</div>
			<div v-show="!isWeb">
				<div v-if="tableInfo.data?.length">
					<div
						class="deposit-item p-[16px] border-b border-solid border-border-gutter"
						v-for="item in tableInfo.data"
						:key="item.txid">
						<img :src="item.icon" class="w-[24px] rounded-circle mb-[12px]" />
						<!-- 状态 -->
						<div class="flex items-center justify-between mb-[8px]">
							<div class="text-style-medium-400 text-text-tertiary">
								{{ t('sfutures.text103') }}
							</div>
							<div class="text-style-medium-500" :class="getStatusClass(item.status)">
								{{ item.status_text }}
							</div>
						</div>
						<!-- 时间 -->
						<div class="flex items-center justify-between mb-[8px]">
							<div class="text-style-medium-400 text-text-tertiary">{{ t('futures.txt71') }}</div>
							<div class="text-style-medium-500 text-text-primary">{{ item.createTime }}</div>
						</div>
						<!-- 数量 -->
						<div class="flex items-center justify-between mb-[8px]">
							<div class="text-style-medium-400 text-text-tertiary">{{ t('futures.txt54') }}</div>
							<div class="text-style-medium-500 text-text-primary">{{ item.amount }}</div>
						</div>
						<!-- 网络 -->
						<div class="flex items-center justify-between mb-[8px]">
							<div class="text-style-medium-400 text-text-tertiary">{{ t('pay.text18') }}</div>
							<div class="text-style-medium-500 text-text-primary">{{ item.mainnet }}</div>
						</div>
						<!-- 地址 -->
						<div class="flex items-center justify-between mb-[8px]">
							<div class="text-style-medium-400 text-text-tertiary">{{ t('pay.text17') }}</div>
							<div class="text-style-medium-500 text-text-primary flex">
								<div>{{ truncateString(item.addressTo, 10) }}</div>
								<div>
									<base-icon
										name="copy"
										:size="16"
										class="ml-[6px] text-text-tertiary"
										@click="handleCopy(item.addressTo)"></base-icon>
								</div>
							</div>
						</div>
						<!-- txID -->
						<div class="flex items-center justify-between mb-[8px]">
							<div class="text-style-medium-400 text-text-tertiary">{{ 'TxID' }}</div>
							<div class="text-style-medium-500 text-text-primary flex">
								<div class="truncate">{{ truncateString(item.txid, 12) }}</div>
								<base-icon
									name="copy"
									:size="16"
									class="ml-[6px] min-w-[16px] text-text-tertiary"
									@click="handleCopy(item.txid)"></base-icon>
							</div>
						</div>
						<!-- 充值账户 -->
						<div class="flex items-center justify-between">
							<div class="text-style-medium-400 text-text-tertiary">{{ t('my.text198') }}</div>
							<div class="text-style-medium-500 text-text-primary">{{ item.account }}</div>
						</div>
					</div>
				</div>
				<div v-else class="pt-[80px]">
					<Empty />
				</div>
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import BaseStep from '@/components/base/steps/index.vue'
import BaseStepItem from '@/components/base/step-item/index.vue'
import symbolSelect from '@/components/common/symbol-select.vue'
import NetWorkSelect from '../components/network-select.vue'
import BaseTable from '@/components/base/table/index.vue'
import AccountSelect from '@/views/my/assets/components/accountSelect.vue'
import { getRechargeNetWork, getChargeAddress, depositOrWithdrwoSymbolList } from '@/api/pay'
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { truncateString } from '@/utils/stringUtils.ts'
import { copyTextToClipboard, formatDate } from '@/utils/index'
import notice from '@/components/base/notice'
import { getHistoryRecordList } from '@/api/assets'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import Empty from '@/components/base/empty/index.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useThemeStore } from '@/store/modules/theme'
import Big from 'big.js'
const { isWeb } = useWindowResize()
const theme = useThemeStore()
const selectWidthClass = computed(() => {
	return isWeb.value ? 'w-full' : 'w-full'
})
const selectWidth = computed(() => {
	return isWeb.value ? '100%' : '100%'
})

const { t, locale } = useI18n()

const router = useRouter()
const route = useRoute()
const appStore = useAppStore()
const depositStep = ref(1)
const state = reactive({
	checkDetail: false,
	symbol: '',
	symbolList: [],
	mainnet: '',
	coinRechargeInfo: {},
	faqSecondShow: false
})
const tableInfo = ref({
	data: [],
	total: 2
})
const options = computed(() => {
	return [
		{
			label: t('pay.text126'),
			prop: 'symbol',
			width: '20%',
			slot: 'Assets'
		},
		{
			label: t('futures.txt54'),
			prop: 'amount',
			width: '20%',
			slot: 'amount'
		},
		{
			label: t('pay.text18'),
			prop: 'mainnet',
			width: '15%',
			slot: 'mainnet'
		},
		{
			label: t('pay.text17'),
			prop: 'address',
			width: '15%',
			slot: 'address'
		},
		{
			label: t('pay.text127'),
			prop: 'id',
			width: '15%',
			slot: 'id'
		},
		{
			label: t('my.text198'),
			prop: 'account',
			width: '15%',
			headerClass: 'text-right',
			contentClass: 'text-right',
			slot: 'account'
		}
	]
})
// 监听币种选择，清空网络
watch(
	() => state.symbol,
	(newVal) => {
		state.mainnet = ''
	}
)
const hotCoinList = computed(() => {
	const sublist = ['BTC', 'USDT', 'ETH', 'USDC']
	const coinList = appStore.publicInfo.market?.coinList || {}
	return Object.values(coinList).filter((item: any) => sublist.includes(item.name))
})
// const netWorkList = ref([])
const selectSymbols = ref({})
const handleSelectCoin = (item: any) => {
	state.symbol = item.name
	getNetWork(item.name)
	selectSymbols.value = state.symbolList.find((k) => k.coinSymbol === item.name) || {}
	depositStep.value = 2
}
const handleSymbolSelect = (symbols: any) => {
	getNetWork(symbols.coinSymbol)
	selectSymbols.value = state.symbolList.find((k) => k.coinSymbol === symbols.coinSymbol) || {}
	depositStep.value = 2
}
// const getNetWork = async (symbol: string) => {
// 	const networkResult = await getRechargeNetWork({ symbol: symbol || 'USDT' })
// 	netWorkList.value = networkResult
// }
interface NetWorkItem {
	name: string // 网络
	newSymbol: string // 币对
	// defaultFee: string // 手续费
}

const netWorkList = ref<NetWorkItem[]>([])
const getNetWork = async (symbol: string) => {
	const networkResult = await getRechargeNetWork({ symbol: symbol || 'USDT' })
	const resultList: NetWorkItem[] = []

	const newSymbol = symbol || 'USDT'

	for (const name of networkResult) {
		// const feeInfo = await handleNetworkSelect(name)
		resultList.push({
			name,
			newSymbol
			// ...feeInfo
		})
	}

	netWorkList.value = resultList
}
const handleNetworkSelect = async (network: any) => {
	const result = await getChargeAddress({
		symbol: state.symbol || 'USDT',
		mainnet: network
	})
	if (result) {
		state.coinRechargeInfo = result
		depositStep.value = 3
	}
	// return result
}
const handleCopyAddress = () => {
	copyTextToClipboard(state.coinRechargeInfo?.addressStr, {
		cb: () => {
			notice.success(t(`home.text134`))
		}
	})
}
const handleCopyMemo = () => {
	copyTextToClipboard(state.coinRechargeInfo?.memo, {
		cb: () => {
			notice.success(t(`home.text134`))
		}
	})
}
const handleCopy = (data: any) => {
	copyTextToClipboard(data, {
		cb: () => {
			notice.success(t(`home.text134`))
		}
	})
}
const getDepositHistory = async () => {
	const list = await getHistoryRecordList({
		coinSymbol: '',
		transactionScene: 'deposit',
		status: '',
		page: 1,
		pageSize: 20
	})
	tableInfo.value.data = list.financeList
}
const getStatusClass = (status: number) => {
	// 值状态: 0 未确认，1 已完成，2 异常
	if (status === 0) {
		return 'text-text-brand web:bg-function-brand-light1-background'
	} else if (status === 1) {
		return 'text-text-success web:bg-function-buy-light-background'
	} else if (status === 2) {
		return 'text-text-error web:bg-function-sell-light-background'
	} else {
		return 'text-text-primary'
	}
}
const linkToDepositHistory = () => {
	router.push('/my/my-order/wallet-history-record')
}
watch(
	() => route.query,
	() => {
		if (route.query.coinName) {
			handleSymbolSelect({ coinSymbol: route.query.coinName })
		}
	}
)
watch(
	() => locale.value,
	() => getDepositHistory()
)
const getList = async () => {
	const result = await depositOrWithdrwoSymbolList()
	const list: any | never[] = []
	Object.values(result).forEach((item: any) => {
		if (item.depositOpen) {
			list.push(item)
		}
	})
	state.symbolList = list
}
onMounted(async () => {
	await getDepositHistory()
	await getList()
	if (route.query.coinName) {
		state.symbol = String(route.query?.coinName)
		handleSymbolSelect({ coinSymbol: route.query.coinName })
	}
})

// 格式化函数：处理科学计数法并去除无效的尾部 0
function formatBigNumber(value) {
	if (value === null || value === undefined || value === '') return ''
	try {
		return new Big(value).toFixed().replace(/\.?0+$/, '')
	} catch (e) {
		return value
	}
}
// 计算属性：格式化 depositMin
const formattedDepositMin = computed(() => {
	return formatBigNumber(selectSymbols.value?.depositMin)
})
</script>
<style lang="scss" scoped>
.tipBackground {
	background: linear-gradient(180deg, rgba(255, 206, 31, 0.05) 0%, rgba(255, 255, 255, 0.05) 100%);
}
</style>
