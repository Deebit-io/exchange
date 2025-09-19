<script setup lang="ts">
import BaseIcon from '@/components/base/icon/index.vue'
import { useUserStore } from '@/store/modules/user'
import { computed, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { copyTextToClipboard, fixRateUSDT } from '@/utils'
import { setClass } from '@/utils/format'
import BaseInput from '@/components/base/input/index.vue'
import { useRouter } from 'vue-router'
import BasePopup from '@/components/base/popup/index.vue'
import BaseButton from '@/components/base/button/index.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import notice from '@/components/base/notice'
import { IdentityAuditStatus_Enum } from '@/enums/setting'
import { useAssetsStore } from '@/store/modules/assets'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import BaseDropdown from '@/components/base/dropdown/index.vue'
import TransferPop from '@/components/transfer/index.vue'
import { lineTotalAssetsCount } from '@/api/assets'
import Avatar from '@/components/common/avatar.vue'
import defaultAvatar from '@/assets/img/copy-trade/avatar.svg'
import { updateNickName } from '@/api/settings'
import * as echarts from 'echarts'
import { useI18n } from 'vue-i18n'
import AuthDialog from '@/components/verify/AuthDialog.vue'
import { dateTimeFormat } from '@/utils/date'

const { t } = useI18n()

const appStore = useAppStore()
const assetsStore = useAssetsStore()
const userStore = useUserStore()
const router = useRouter()
const showAuth = ref(false)

const state = reactive({
	nickNameShow: false,
	nickName: userStore.traderInfo.nickName || '',
	transferPopShow: false,
	lineType: 'day'
})

const handleCopyUid = () => {
	copyTextToClipboard(userStore.traderInfo?.id, {
		cb: () => {
			notice.success(t(`home.text134`))
		}
	})
}

const currentCurrency = computed(() => appStore.globalCurrencyInfo.lang_coin)

const handleToAuthentication = () => {
	router.push('/my/account/authentication')
}
const linkToEdit = () => {
	router.push('/my/account-settings')
}
const linkToAccount = () => {
	router.push('/my/account/security-settings')
}
const linkToIdentity = () => {
	router.push('/my/account/authentication')
}
const nickName = computed(() =>
	userStore?.traderInfo?.nickName
		? userStore?.traderInfo?.nickName
		: userStore?.traderInfo?.userAccount
)
const isIdenityAuth = computed(() => userStore.hasKyc)
const amountTotal = computed(() => {
	return fixRateUSDT(
		assetsStore.overViewInfo.totalBalance,
		assetsStore.overViewInfo.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		false
	)
})
const pnlAmount = computed(() => {
	return fixRateUSDT(
		assetsStore.overViewInfo.pnlAmount,
		assetsStore.overViewInfo.totalBalanceSymbol,
		appStore.globalCurrencyInfo
	)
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
const linkToDeposit = () => {
	router.push('/deposit')
}
const linkToWithdraw = () => {
	// console.log('vison  userStore.traderInfo.authStatus :', userStore.traderInfo.authStatus)
	// if (userStore.traderInfo.authStatus !== IdentityAuditStatus_Enum.REVIEWING) {
	// 	showAuth.value = true
	// } else {
	// 	router.push('/withdraw')
	// }
	router.push('/withdraw')
}
const linkToOverview = () => {
	router.push('/my/assets/overview')
}
const linkToTransfer = () => {
	state.transferPopShow = true
}
const isTrader = computed(() => assetsStore.isTrader)
const chart = ref<HTMLElement | null>(null)
const chartPh = ref<HTMLElement | null>(null)
const lineXValue = ref([])
const lineData = ref([])
const dateType = computed(() => {
	return [
		{
			value: 'day',
			label: t(`my.text201`)
		},
		{
			value: 'week',
			label: t(`my.text202`)
		},
		{
			value: 'month',
			label: t(`my.text203`)
		},
		{
			value: 'halfYear',
			label: t(`my.text204`)
		}
	]
})
const hanldeLineType = (value: string) => {
	state.lineType = value
	getLineData()
}
const isChartLoading = ref(true)
const getLineData = async () => {
	isChartLoading.value = true
	const params = {
		statsTime: state.lineType
	}
	try {
		const result = await lineTotalAssetsCount(params)
		let itemKey = [] as any
		let itemValue = [] as any
		result.forEach((item) => {
			itemKey.push(item.time)
			itemValue.push(item.balance)
		})
		lineXValue.value = itemKey
		lineData.value = itemValue
		lineInit()
	} catch (error) {}
	isChartLoading.value = false
}
const lineInit = () => {
	if (chart.value) {
		const myChart = echarts.init(chart.value)
		myChart.setOption({
			xAxis: {
				type: 'category',
				data: lineXValue.value,
				axisTick: false,
				axisLabel: {
					show: true,
					formatter: (value: Date) => {
						return dateTimeFormat(value, 'MM-DD HH:mm')
					}
				}
			},
			yAxis: {
				type: 'value',
				show: false
			},
			series: [
				{
					data: lineData.value,
					type: 'line',
					smooth: true,
					symbol: 'none',
					lineStyle: {
						color: '#ffce1f'
					},
					areaStyle: {
						color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
							{
								offset: 0,
								color: 'rgba(255, 206, 31, 1)'
							},
							{
								offset: 0,
								color: 'rgba(255, 206, 31, 0.2)'
							},
							{
								offset: 1,
								color: 'rgba(255, 206, 31, 0)'
							}
						])
					}
				}
			]
		})
	}
	if (chartPh.value) {
		const myChart = echarts.init(chartPh.value)
		myChart.setOption({
			xAxis: {
				type: 'category',
				data: lineXValue.value,
				axisTick: false,
				axisLabel: {
					show: true,
					formatter: (value: Date) => {
						return dateTimeFormat(value, 'MM-DD HH:mm')
					}
				}
			},
			yAxis: {
				type: 'value',
				show: false
			},
			series: [
				{
					data: lineData.value,
					type: 'line',
					smooth: true,
					symbol: 'none',
					lineStyle: {
						color: '#2EBD85'
					}
				}
			],
			grid: {
				bottom: 20
			}
		})
	}
}
const transferSuccess = () => {
	assetsStore.GetAssetInfo()
}
const setNickname = async () => {
	await updateNickName({ nickname: state.nickName })
	userStore.updateUserInfo()
	notice.success(t(`my.text205`))
}
onMounted(async () => {
	await assetsStore.GetAssetInfo()
	await getLineData()
})

onBeforeUnmount(() => {
	if (chart.value) {
		const myChart = echarts.init(chart.value)
		myChart.dispose()
	}
})
</script>

<template>
	<div class="ph:hidden pd:hidden w-full mt-6">
		<div class="w-full p-6 border border-border-gutter rounded-2xl flex">
			<div class="mr-6">
				<Avatar
					:avatar="userStore.traderInfo?.profilePictureUrl || defaultAvatar"
					:avatar-size="80"
					@click="linkToEdit"
					:level-type="userStore.traderInfo?.levelType"
					:level-size="24"></Avatar>
				<!-- <img
					v-if="userStore.traderInfo?.profilePictureUrl"
					:src="userStore.traderInfo?.profilePictureUrl"
					class="w-20 h-20 rounded-full"
					alt="" />
				<base-icon
					v-else
					:size="80"
					name="header/trader-placeholder-avatar-icon"
					@click="linkToEdit"></base-icon> -->
			</div>
			<div class="flex-1">
				<div class="w-full items-center flex">
					<div class="text-style-medium-400 text-text-tertiary">{{ t(`my.text206`) }}</div>
					<div class="ml-1">
						<base-icon
							:size="16"
							:fill-class="'text-text-tertiary'"
							name="my/overview/my-nickname-edit-icon"
							@click="state.nickNameShow = true"></base-icon>
					</div>
				</div>
				<div class="w-full items-center flex mt-2 text-text-primary">
					{{ nickName }}
				</div>
				<div class="w-full items-center mt-5 flex">
					<div class="flex-1">
						<div class="flex items-center" @click="handleCopyUid">
							<div class="text-text-tertiary text-style-medium-400">{{ t(`my.text207`) }}</div>
							<div class="ml-1">
								<base-icon
									:fill-class="'text-text-tertiary'"
									:size="16"
									name="my/overview/my-copy-icon"></base-icon>
							</div>
						</div>
						<div class="mt-1 text-style-medium-400 text-text-primary">
							{{ userStore.traderInfo?.id }}
						</div>
					</div>
					<div class="flex-1">
						<div class="flex items-center" @click="handleCopyUid">
							<div class="text-text-tertiary text-style-medium-400">{{ t(`login.text61`) }}</div>
						</div>
						<div
							class="mt-1 text-style-medium-400"
							:class="
								userStore.traderInfo?.email
									? 'text-text-primary'
									: 'text-link-default cursor-pointer'
							"
							@click="linkToAccount">
							{{ userStore.traderInfo?.email || t(`my.text208`) }}
						</div>
					</div>
					<div class="flex-1">
						<div class="flex items-center">
							<div class="text-text-tertiary text-style-medium-400">{{ t(`my.text209`) }}</div>
						</div>
						<div
							@click="linkToAccount"
							class="mt-1 text-style-medium-400"
							:class="
								userStore.traderInfo?.mobileNumber
									? 'text-text-primary'
									: 'text-link-default hover:text-link-hover cursor-pointer'
							">
							{{ userStore.traderInfo?.mobileNumber || t(`my.text208`) }}
						</div>
					</div>
				</div>
				<div class="w-full items-center mt-5 flex">
					<div class="flex-1">
						<div class="flex items-center" @click="handleToAuthentication">
							<div class="text-text-tertiary text-style-medium-400">{{ t(`my.text48`) }}</div>
							<div class="ml-1">
								<base-icon
									:size="16"
									:fill-class="'text-text-tertiary'"
									name="my/overview/my-nickname-edit-icon"></base-icon>
							</div>
						</div>
						<div
							@click="linkToIdentity"
							class="text-style-medium-400"
							:class="
								isIdenityAuth
									? 'text-text-primary'
									: 'text-link-default hover:text-link-hover cursor-pointer'
							">
							{{ isIdenityAuth ? t(`my.text9`) : t(`my.text210`) }}
						</div>
					</div>
					<div class="flex-1">
						<div class="text-text-tertiary text-style-medium-400">{{ t(`my.text211`) }}</div>
						<div class="mt-1 text-style-medium-400 text-text-primary">
							{{ isTrader ? t(`my.text212`) : t(`my.text213`) }}
						</div>
					</div>
					<div class="flex-1"></div>
				</div>
			</div>
		</div>
		<div class="mt-6 p-6 border border-border-gutter rounded-2xl">
			<div class="flex">
				<div class="flex-1">
					<div class="flex items-center">
						<h6 class="text-style-h-6-700 text-text-primary">{{ t(`my.text141`) }}</h6>
						<div class="ml-1" @click="() => assetsStore.setIsShowAssets(!assetsStore.isShowAssets)">
							<base-icon
								v-if="assetsStore.isShowAssets"
								:size="16"
								name="my/overview/my-show-assets-icon"></base-icon>
							<base-icon v-else :size="16" name="my/overview/my-hidden-assets-icon"></base-icon>
						</div>
					</div>
					<div class="mt-2 flex items-end">
						<h3 class="text-style-h-3-700 mr-2 text-text-primary">
							{{ assetsStore.isShowAssets ? amountTotal : '******' }}
						</h3>
						<div class="ml-2 flex items-center pb-1">
							<span class="text-style-medium-500 text-text-primary">{{ currentCurrency }}</span>
							<base-dropdown
								v-model="currentCurrency"
								:options="currencyList"
								width="70px"
								popoverContainerClass="-right-[10px]"
								@select="selectCurrency">
								<base-icon
									:size="16"
									:fill-class="'text-text-tertiary'"
									name="header/header-down-icon"></base-icon>
							</base-dropdown>
						</div>
					</div>
					<div class="mt-2 flex items-center">
						<div
							class="text-style-medium-400 mr-1"
							:class="setClass(assetsStore.overViewInfo.pnlAmount, 'text-text-tertiary')">
							{{
								assetsStore.isShowAssets
									? `${pnlAmount} (${assetsStore.overViewInfo.pnlRate || '--'})`
									: '******'
							}}
						</div>
						<div class="text-text-tertiary text-style-medium-400">{{ t(`my.text214`) }}</div>
					</div>
				</div>
				<base-button type="strong" size="large" @click="linkToOverview">
					{{ t(`my.text215`) }}
				</base-button>
			</div>
			<div class="mt-6 flex">
				<base-button type="secondary" @click="linkToDeposit">
					{{ t(`home.text144`) }}
				</base-button>
				<base-button class="mx-4" type="strong" @click="linkToWithdraw">
					{{ t(`my.text158`) }}
				</base-button>
				<base-button type="strong" @click="linkToTransfer">
					{{ t(`pay.text1`) }}
				</base-button>
			</div>
			<div class="mt-6"></div>
			<div class="w-full h-[300px] mt-6 relative">
				<div
					v-if="!isChartLoading"
					class="absolute right-[10px] top-[10px] p-0.5 bg-background-secondary rounded flex items-center justify-end z-[9]">
					<div
						@click="hanldeLineType(item.value)"
						v-for="item in dateType"
						:key="item.value"
						class="px-[10px] py-[4px] text-style-small-500 cursor-pointer rounded"
						:class="
							state.lineType === item.value
								? 'bg-background-inverse-primary text-text-inverse-primary'
								: 'text-text-primary'
						">
						{{ item.label }}
					</div>
				</div>
				<div
					v-if="isChartLoading"
					class="w-full h-[300px] flex items-center justify-center absolute">
					<LottieIcon />
				</div>
				<div ref="chart" class="w-full h-full"></div>
			</div>
		</div>
	</div>
	<!-- 手机视窗 -->
	<div class="web:hidden bg-background-primary">
		<div class="text-text-primary pb-[24px] px-[16px] mt-[24px] border-b border-border-gutter">
			<div class="flex justify-between items-center mb-[16px]">
				<img
					v-if="userStore.traderInfo?.profilePictureUrl"
					:src="userStore.traderInfo?.profilePictureUrl"
					class="w-20 h-20 rounded-full"
					alt="" />
				<base-icon
					v-else
					:size="80"
					name="header/trader-placeholder-avatar-icon"
					@click="linkToEdit"></base-icon>
				<base-icon
					:size="16"
					:fill-class="'text-text-tertiary'"
					name="my/overview/my-nickname-edit-icon"
					@click="linkToEdit"></base-icon>
			</div>
			<div class="flex justify-between items-center mb-[16px]">
				<div class="text-style-medium-400 text-text-tertiary">{{ t(`my.text206`) }}</div>
				<div class="flex">
					<div class="text-style-medium-500 text-text-primary mr-[8px]">{{ nickName }}</div>
					<base-icon
						:size="16"
						:fill-class="'text-text-tertiary'"
						name="my/overview/my-nickname-edit-icon"
						@click="state.nickNameShow = true"></base-icon>
				</div>
			</div>
			<div class="flex justify-between items-center mb-[16px]">
				<div class="text-style-medium-400 text-text-tertiary">{{ t(`my.text207`) }}</div>
				<div class="flex" @click="handleCopyUid">
					<div class="text-style-medium-500 text-text-primary mr-[8px]">
						{{ userStore.traderInfo?.id }}
					</div>
					<base-icon
						:size="16"
						:fill-class="'text-text-tertiary'"
						name="my/overview/my-copy-icon"></base-icon>
				</div>
			</div>
			<div class="flex justify-between items-center mb-[16px]">
				<div class="text-style-medium-400 text-text-tertiary">{{ t(`my.text48`) }}</div>
				<div>
					<div v-if="isIdenityAuth" class="text-style-medium-400 text-text-primary mr-[8px]">
						{{ t(`my.text9`) }}
					</div>
					<div v-else @click="linkToIdentity" class="text-style-medium-400 text-link-default">
						{{ t(`my.text210`) }}
					</div>
				</div>
			</div>
			<div class="flex justify-between items-center mb-[16px]">
				<div class="text-style-medium-400 text-text-tertiary">{{ t(`my.text211`) }}</div>
				<div>
					<div class="text-style-medium-500 text-text-primary mr-[8px]">
						{{ isTrader ? t(`my.text212`) : t(`my.text213`) }}
					</div>
				</div>
			</div>
			<div class="flex justify-between items-center mb-[16px]">
				<div class="text-style-medium-400 text-text-tertiary">{{ t(`login.text61`) }}</div>
				<div>
					<div
						v-if="userStore.traderInfo?.email"
						class="text-style-medium-500 text-text-primary mr-[8px]">
						{{ userStore.traderInfo?.email }}
					</div>
					<div v-else @click="linkToAccount" class="text-link-default">{{ t(`my.text208`) }}</div>
				</div>
			</div>
			<div class="flex justify-between items-center">
				<div class="text-style-medium-400 text-text-tertiary">{{ t(`my.text209`) }}</div>
				<div>
					<div
						v-if="userStore.traderInfo?.mobileNumber"
						class="text-style-medium-500 text-text-primary mr-[8px]">
						{{ userStore.traderInfo?.mobileNumber }}
					</div>
					<div v-else @click="linkToAccount" class="text-link-default">{{ t(`my.text208`) }}</div>
				</div>
			</div>
		</div>
		<div class="py-[16px] px-[16px]">
			<div class="flex items-center">
				<div class="text-style-medium-400 text-text-secondary">{{ t(`my.text141`) }}</div>
				<div class="ml-1" @click="() => assetsStore.setIsShowAssets(!assetsStore.isShowAssets)">
					<base-icon
						v-if="assetsStore.isShowAssets"
						:size="16"
						name="my/overview/my-show-assets-icon"></base-icon>
					<base-icon v-else :size="16" name="my/overview/my-hidden-assets-icon"></base-icon>
				</div>
			</div>
			<div class="mt-[8px] flex items-end">
				<h3 class="text-style-h-3-700 mr-2 text-text-primary">
					{{ assetsStore.isShowAssets ? amountTotal : '******' }}
				</h3>
				<div class="ml-2 flex mb-1">
					<span class="text-style-medium-500 text-text-primary">{{ currentCurrency }}</span>
					<base-dropdown
						v-model="currentCurrency"
						:options="currencyList"
						width="70px"
						@select="selectCurrency">
						<base-icon
							:size="20"
							:fill-class="'text-text-tertiary'"
							name="header/header-down-icon"></base-icon>
					</base-dropdown>
				</div>
			</div>
			<div class="mt-[8px] flex items-center">
				<div
					class="text-style-medium-400 mr-1"
					:class="setClass(assetsStore.overViewInfo.pnlAmount, 'text-text-tertiary')">
					{{
						assetsStore.isShowAssets
							? `${pnlAmount} (${assetsStore.overViewInfo.pnlRate})`
							: '******'
					}}
				</div>
				<div class="text-text-primary text-style-medium-400">{{ t(`my.text214`) }}</div>
			</div>
			<div class="mt-[24px] flex">
				<div
					@click="linkToDeposit"
					class="text-style-small-500 text-text-primary py-[4px] px-[18px] bg-background-tertiary rounded-[4px] cursor-pointer">
					{{ t(`home.text144`) }}
				</div>
				<div
					class="text-style-small-500 text-text-primary py-[4px] px-[18px] bg-background-tertiary rounded-[4px] mx-[12px] cursor-pointer"
					@click="linkToWithdraw">
					{{ t(`my.text158`) }}
				</div>
				<div
					@click="linkToTransfer"
					class="text-style-small-500 text-text-primary py-[4px] px-[18px] bg-background-tertiary rounded-[4px] cursor-pointer">
					{{ t(`pay.text1`) }}
				</div>
			</div>
		</div>
		<div class="w-full h-[282px] relative">
			<div v-if="isChartLoading" class="w-full h-[282px] absolute flex justify-center items-center">
				<LottieIcon />
			</div>
			<div ref="chartPh" class="w-full h-[282px] py-[16px]"></div>
		</div>
		<div
			v-if="!isChartLoading"
			class="bg-background-secondary rounded-[4px] mx-[16px] mb-[16px] flex justify-between items-center">
			<div
				@click="hanldeLineType(item.value)"
				v-for="item in dateType"
				:key="item.value"
				class="w-1/4 px-[10px] py-[4px] text-center text-style-small-500 rounded-[4px]"
				:class="
					state.lineType === item.value
						? 'bg-background-inverse-primary text-text-inverse-primary'
						: 'text-text-primary'
				">
				{{ item.label }}
			</div>
		</div>
		<div class="flex justify-center p-[16px]">
			<div @click="linkToOverview">{{ t(`my.text215`) }}</div>
			<base-icon class="-rotate-90" :size="20" name="header/header-down-icon"></base-icon>
		</div>
	</div>
	<TransferPop
		v-model:show="state.transferPopShow"
		from="wallet"
		to="follow"
		@confirm="transferSuccess"></TransferPop>
	<base-popup
		:title="t('utils.txt15') + ' ' + t(`my.text206`)"
		width="100%"
		class="web:!w-[400px] pd:!w-[400px] pd:mx-auto"
		v-model="state.nickNameShow"
		:comfirmDisabled="!state.nickName"
		:comfirmText="t(`pay.text8`)"
		:left-footer="true"
		@comfirm="setNickname"
		comfirmType="secondary">
		<div class="web:px-6 pb-6 ph:px-[16px] pd:px-[16px]">
			<base-input
				v-model="state.nickName"
				type="text"
				maxlength="20"
				:style="{ width: '100%' }"
				:title="t(`my.text206`)"
				:search="false"
				title-class="text-style-medium-400"
				subtitle=""
				:tip="t(`my.text216`)"></base-input>
		</div>
	</base-popup>
	<AuthDialog v-model="showAuth" />
</template>

<style scoped lang="scss"></style>
