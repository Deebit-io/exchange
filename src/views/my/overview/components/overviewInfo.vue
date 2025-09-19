<template>
	<div v-if="isWeb" class="p-6 w-full border border-border-subtle rounded-[12px]">
		<div class="flex items-center justify-between">
			<h3 class="text-style-h-3-700 text-text-primary">{{ t(`home.text26`) }}</h3>
			<div class="flex-1 flex w-full justify-end">
				<div
					@click="linkToDeposit"
					class="bg-background-inverse-primary h-[34px] flex items-center justify-center rounded-full text-style-medium-500 px-4 py-2.5 text-text-inverse-primary cursor-pointer hover:bg-background-inverse-disabled">
					{{ t(`home.text144`) }}
				</div>
				<div
					@click="router.push('/buy-coin/quick/buy')"
					class="ml-3 rounded-full h-[34px] flex items-center justify-center text-style-medium-500 border border-border-strong px-4 py-2.5 text-text-primary cursor-pointer hover:bg-background-secondary">
					{{ t(`home.text1`) }}
				</div>
				<div
					@click="linkToWithdraw"
					class="ml-3 rounded-full h-[34px] flex items-center justify-center text-style-medium-500 border border-border-strong px-4 py-2.5 text-text-primary cursor-pointer hover:bg-background-secondary">
					{{ t(`my.text158`) }}
				</div>
				<div
					@click="linkToTransfer"
					class="ml-3 rounded-full h-[34px] flex items-center justify-center text-style-medium-500 border border-border-strong px-4 py-2.5 text-text-primary cursor-pointer hover:bg-background-secondary">
					{{ t(`pay.text1`) }}
				</div>
			</div>
		</div>
		<div class="flex justify-between items-end pt-10 mb-6">
			<div>
				<div class="text-text-secondary flex items-center">
					<!-- <div class="underline decoration-dashed decoration-text-tertiary underline-offset-4"> -->
					<span class="text-style-body-400">{{ t(`my.text141`) }}</span>
					<!-- </div> -->
					<div class="ml-1" @click="() => assetsStore.setIsShowAssets(!assetsStore.isShowAssets)">
						<base-icon
							v-if="assetsStore.isShowAssets"
							:size="16"
							name="my/overview/my-show-assets-icon"></base-icon>
						<base-icon v-else :size="16" name="my/overview/my-hidden-assets-icon"></base-icon>
					</div>
				</div>
				<div class="mt-2 flex items-end">
					<div class="text-text-primary text-style-h-2-700">
						{{ assetsStore.isShowAssets ? amountTotal : '******' }}
					</div>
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
				<div class="mt-2 flex items-center">
					<n-popover
						trigger="hover"
						class="!p-[10px] !bg-background-tooltip"
						arrow-class="!bg-background-tooltip">
						<template #trigger>
							<div
								class="text-text-secondary text-style-medium-400 mr-2 underline decoration-dashed decoration-text-tertiary underline-offset-4 cursor-help">
								{{ t(`my.text175`) }}
							</div>
						</template>
						<p class="text-style-small-400 text-always-white max-w-[300px]">
							{{ t(`my.text432`) }}
						</p>
					</n-popover>
					<div class="text-style-medium-400" :class="setPnlClass(pnlAmount, 'text-text-secondary')">
						{{ assetsStore.isShowAssets ? pnlAmount : '****' }}
						({{ assetsStore.isShowAssets ? assetsStore.overViewInfo.pnlRate : '**' }})
					</div>
				</div>
			</div>
			<div v-if="!isLineLoading" class="flex p-[2px] bg-background-tertiary rounded-full">
				<div
					@click="hanldeLineType(item.value)"
					v-for="item in dateType"
					:key="item.value"
					class="py-[4px] px-[10.5px] text-style-small-500 rounded-full cursor-pointer"
					:class="
						lineType === item.value
							? 'bg-background-primary text-text-primary'
							: 'text-text-tertiary'
					">
					{{ item.label }}
				</div>
			</div>
		</div>
		<div class="relative w-full h-[184px]">
			<div ref="bigChart" class="w-full h-[184px]"></div>
			<div
				v-if="isLineLoading"
				class="absolute bottom-0 w-full h-[184px] flex items-center justify-center">
				<lottieIcon />
			</div>
		</div>
	</div>
	<div v-else class="pt-6">
		<h5 class="text-style-h-5-700 text-text-primary">{{ t(`home.text26`) }}</h5>
		<div class="my-5">
			<div class="text-text-secondary flex items-center">
				<span class="text-style-body-400">{{ t(`my.text141`) }}</span>
				<div class="ml-1" @click="() => assetsStore.setIsShowAssets(!assetsStore.isShowAssets)">
					<base-icon
						v-if="assetsStore.isShowAssets"
						:size="16"
						name="my/overview/my-show-assets-icon"></base-icon>
					<base-icon v-else :size="16" name="my/overview/my-hidden-assets-icon"></base-icon>
				</div>
			</div>
			<div class="mt-2 flex items-end flex-wrap">
				<h2 class="text-text-primary text-style-h-2-700 max-w-full text-wrap break-words mr-2">
					{{ assetsStore.isShowAssets ? amountTotal : '******' }}
				</h2>
				<div class="flex pb-1">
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
			<div class="mt-2 flex items-center flex-wrap">
				<n-popover
					trigger="hover"
					class="!p-[10px] !bg-background-tooltip"
					arrow-class="!bg-background-tooltip">
					<template #trigger>
						<div
							class="text-text-secondary text-style-medium-400 mr-2 underline decoration-dashed decoration-text-tertiary underline-offset-4 cursor-help">
							{{ t(`my.text175`) }}
						</div>
					</template>
					<p class="text-style-small-400 text-always-white max-w-[300px]">
						{{ t(`my.text432`) }}
					</p>
				</n-popover>
				<div
					class="text-style-medium-400 max-w-full text-wrap break-words"
					:class="setPnlClass(pnlAmount, 'text-text-secondary')">
					{{ assetsStore.isShowAssets ? pnlAmount : '****' }}
					({{ assetsStore.isShowAssets ? assetsStore.overViewInfo.pnlRate : '**' }})
				</div>
			</div>
		</div>
		<div class="relative w-full h-[208px]">
			<div v-if="!isLineLoading" class="flex items-center justify-end pb-5">
				<div class="flex p-[2px] bg-background-tertiary rounded-full">
					<div
						@click="hanldeLineType(item.value)"
						v-for="item in dateType"
						:key="item.value"
						class="py-[4px] px-[10.5px] text-style-small-500 rounded-full cursor-pointer"
						:class="
							lineType === item.value
								? 'bg-background-primary text-text-primary'
								: 'text-text-tertiary'
						">
						{{ item.label }}
					</div>
				</div>
			</div>
			<div ref="chartPh" class="w-full h-[160px] absolute bottom-0"></div>
			<div
				v-if="isLineLoading"
				class="absolute bottom-0 w-full h-full flex items-center justify-center">
				<lottieIcon />
			</div>
		</div>
		<div class="flex flex-wrap w-full gap-3 items-center pt-5">
			<div
				@click="linkToDeposit"
				class="bg-background-inverse-primary flex-1 h-[34px] flex items-center justify-center rounded-full text-style-medium-500 px-4 py-2.5 text-text-inverse-primary cursor-pointerhover:bg-background-inverse-disabled whitespace-nowrap">
				{{ t(`home.text144`) }}
			</div>
			<div
				@click="router.push('/buy-coin/quick/buy')"
				class="rounded-full h-[34px] flex-1 flex items-center justify-center text-style-medium-500 border border-border-strong px-4 py-2.5 text-text-primary cursor-pointer hover:bg-background-secondary whitespace-nowrap">
				{{ t(`home.text1`) }}
			</div>
			<div
				@click="linkToWithdraw"
				class="rounded-full flex-1 h-[34px] flex items-center justify-center text-style-medium-500 border border-border-strong px-4 py-2.5 text-text-primary cursor-pointer hover:bg-background-secondary whitespace-nowrap">
				{{ t(`my.text158`) }}
			</div>
			<div
				@click="linkToTransfer"
				class="rounded-full h-[34px] flex items-center justify-center text-style-medium-500 border border-border-strong px-4 py-2.5 text-text-primary cursor-pointer hover:bg-background-secondary whitespace-nowrap">
				{{ t(`pay.text1`) }}
			</div>
		</div>
	</div>
	<TransferPop
		v-model:show="transferPopShow"
		@confirm="transferSuccess"
		:from="'wallet'"
		:to="'contract'"></TransferPop>
	<AuthDialog v-model="showAuth" />
	<withdrawPopup
		ref="withdrawPopupRef"
		v-model="isModel"
		:error-text="t('my.text467')"
		@resetErrTxt="''"></withdrawPopup>
</template>

<script lang="ts" setup>
import * as echarts from 'echarts'
import { setPnlClass } from '@/utils/format.ts'
import { dateTimeFormat } from '@/utils/date'
import { onMounted, onBeforeUnmount, computed, ref } from 'vue'
import { lineTotalAssetsCount } from '@/api/assets'
import { TransitionPresets, useTransition } from '@vueuse/core'
import TransferPop from '@/components/transfer/index.vue'
import AuthDialog from '@/components/verify/AuthDialog.vue'
import BaseDropdown from '@/components/base/dropdown/index.vue'
import lottieIcon from '@/components/common/lottie-icon.vue'
import withdrawPopup from '@/views/pay/withdraw/components/withdraw-popup.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useRouter } from 'vue-router'
import { useAssetsStore } from '@/store/modules/assets'
import { useUserStore } from '@/store/modules/user'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { IdentityAuditStatus_Enum } from '@/enums/setting'
import { fixRateUSDT } from '@/utils/index'
import { useI18n } from 'vue-i18n'
const { isWeb } = useWindowResize()
const router = useRouter()
const userStore = useUserStore()
const assetsStore = useAssetsStore()
const appStore = useAppStore()
const { t } = useI18n()

const showAuth = ref(false)
const transferPopShow = ref(false)
const expand = ref(false)
const lineType = ref('day')
const currentCurrency = computed(() => appStore.globalCurrencyInfo.lang_coin)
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
	isWeb.value ? router.push('/deposit') : router.push('/deposit?key=overview')
}
let isModel = ref(false)
const linkToWithdraw = () => {
	// if (userStore.traderInfo.authStatus !== IdentityAuditStatus_Enum.REVIEWING) {
	// 	showAuth.value = true
	// } else {
	// 	isWeb.value ? router.push('/withdraw') : router.push('/withdraw?key=overview')
	// }
	const { email, mobileNumber, googleStatus } = userStore.traderInfo
	const trueCount = [email, mobileNumber, googleStatus].filter(Boolean).length
	if (trueCount < 2) {
		// 至少需要绑定两种方式才能进入提币页面
		isModel.value = true
	} else {
		isWeb.value ? router.push('/withdraw') : router.push('/withdraw?key=overview')
	}
}
const linkToTransfer = () => {
	transferPopShow.value = true
}
const transferSuccess = () => {
	assetsStore.GetAssetInfo()
	assetsStore.GetSpot()
}

const tansit_total = ref(0)
const output = useTransition(tansit_total, {
	duration: 1200,
	transition: TransitionPresets.easeInOutQuad
})
const amountTotal = computed(() => {
	return fixRateUSDT(
		output.value,
		assetsStore.overViewInfo.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		false,
		2
	)
})
const pnlAmount = computed(() => {
	return fixRateUSDT(
		assetsStore.overViewInfo.pnlAmount,
		assetsStore.overViewInfo.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		true,
		2
	)
})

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
	lineType.value = value
	lineXValue.value = sliceArray(halfYearKey.value, value)
	lineData.value = sliceArray(halfYearValue.value, value)
	lineInit()
}
// const getInterval = () => {
// 	switch (lineType.value) {
// 		case 'day':
// 			return 0
// 		case 'week':
// 			return Math.floor((lineXValue.value.length - 7) / 6)
// 		case 'month':
// 			return Math.floor((lineXValue.value.length - 10) / 9)
// 		case 'halfYear':
// 			return Math.floor((lineXValue.value.length - 14) / 13)
// 		default:
// 			return 0
// 	}
// }
const getShownIndexes = (dataLength: number, labelsToShow: number) => {
	const step = (dataLength - 1) / (labelsToShow - 1)
	return Array.from({ length: labelsToShow }, (_, i) => Math.round(i * step))
}
const shownIndexesFn = () => {
	switch (lineType.value) {
		case 'day':
			return getShownIndexes(lineXValue.value.length, 6)
		case 'week':
			return getShownIndexes(lineXValue.value.length, 7)
		case 'month':
			return getShownIndexes(lineXValue.value.length, 10)
		case 'halfYear':
			return getShownIndexes(lineXValue.value.length, 14)
		default:
			return getShownIndexes(lineXValue.value.length, 2)
	}
}
const bigChart = ref<HTMLElement | null>(null)
const chartPh = ref<HTMLElement | null>(null)
let bigChartInstance: any = null
let phChartInstance: any = null
const lineXValue = ref([])
const lineData = ref([])
const isLineLoading = ref(true)
const halfYearKey = ref([])
const halfYearValue = ref([])
const sliceArray = (arr: Array<string | number>, type: string) => {
	// 按每天6条数据截取数据
	switch (type) {
		case 'day':
			return arr.slice(-6)
		case 'week':
			return arr.slice(-42)
		case 'month':
			return arr.slice(-180)
		default:
			return arr
	}
}
const resizeHandler = () => {
	if (bigChartInstance) {
		bigChartInstance.resize()
	}
	if (phChartInstance) {
		phChartInstance.resize()
	}
}
const getLineData = async () => {
	const result = await lineTotalAssetsCount({ statsTime: 'halfYear' })

	result.forEach((item) => {
		halfYearKey.value.push(item.timestamp)
		halfYearValue.value.push(item.balance)
	})
	lineXValue.value = sliceArray(halfYearKey.value, lineType.value)
	lineData.value = sliceArray(halfYearValue.value, lineType.value)
	lineInit()
}
// 图表tooltip汇率计算
const bigChartTooltip = (val: number) => {
	return fixRateUSDT(
		val,
		assetsStore.overViewInfo.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		false,
		2
	)
}
const lineInit = () => {
	const shownIndexes = shownIndexesFn()

	// 将字符串数组转换为数字数组
	const numericLineData = lineData.value.map(Number)
	// 获取数据中的最小值
	const minYValue = Math.min(...numericLineData)
	if (bigChart.value) {
		bigChartInstance = echarts.init(bigChart.value)
		bigChartInstance.setOption({
			xAxis: {
				type: 'category',
				data: lineXValue.value,
				axisTick: false,
				axisLine: {
					show: false
				},
				axisLabel: {
					show: true,
					textStyle: {
						color: '#8E8E92'
					},
					interval: 0,
					margin: 15,
					formatter: (value: Date, index: number) => {
						if (shownIndexes.includes(index)) {
							if (lineType.value === 'day') {
								return dateTimeFormat(Number(value), 'MM/DD HH:mm')
							} else {
								return dateTimeFormat(Number(value), 'MM/DD')
							}
						} else {
							return ''
						}
					}
				}
			},
			yAxis: {
				type: 'value',
				show: false,
				min: minYValue - 10 // 可以设置为 0，或是手动设置为负数让图表有空间
			},
			tooltip: {
				trigger: 'axis',
				axisPointer: {
					type: 'line',
					lineStyle: {
						color: '#fff'
					}
				},
				backgroundColor: '#FF3F13',
				borderColor: '#FF3F13',
				borderWidth: 1,
				borderRadius: 8,
				padding: [4, 8],
				textStyle: {
					color: '#fff'
				},
				formatter: (params: any) => {
					const point = params[0]
					const dateStr = dateTimeFormat(
						Number(point.axisValue),
						lineType.value === 'day' ? 'MM/DD，HH:mm' : 'MM/DD'
					)
					// 计算汇率
					const formattedValue = bigChartTooltip(point.value)

					return `<div class='tooltipBox'>
								<div class='tooltipName'>${dateStr}</div>
								<div class='tooltipValue'>${appStore.currencyUnit}${formattedValue}</div>
							</div>`
				}
			},
			grid: {
				left: 20,
				right: 20,
				bottom: 30 // 增加底部空间，根据需要调整百分比或具体像素值
			},
			series: [
				{
					data: lineData.value,
					type: 'line',
					smooth: true,
					symbol: 'none',
					lineStyle: {
						color: '#FF3F13'
					},
					areaStyle: {
						origin: 'start',
						color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
							{
								offset: 0,
								color: 'rgba(255, 63, 19, 1)'
							},
							{
								offset: 0,
								color: 'rgba(255, 63, 19, 0.2)'
							},
							{
								offset: 1,
								color: 'rgba(255, 63, 19, 0)'
							}
						])
					}
				}
			]
		})
		bigChartInstance.on('finished', () => (isLineLoading.value = false))
		window.addEventListener('resize', resizeHandler)
	}
	if (chartPh.value) {
		phChartInstance = echarts.init(chartPh.value)
		phChartInstance.setOption({
			xAxis: {
				type: 'category',
				data: lineXValue.value,
				axisTick: false,
				axisLine: {
					show: false
				},
				axisLabel: {
					show: true,
					rotate: 25,
					fontSize: 10,
					textStyle: {
						color: '#8E8E92'
					},
					align: 'center',
					interval: 0,
					margin: 20,
					formatter: (value: Date, index: number) => {
						if (shownIndexes.includes(index)) {
							if (lineType.value === 'day') {
								return dateTimeFormat(value, 'MM/DD HH:mm')
							} else {
								return dateTimeFormat(value, 'MM/DD')
							}
						} else {
							return ''
						}
					}
				}
			},
			yAxis: {
				type: 'value',
				show: false,
				min: minYValue - 10 // 可以设置为 0，或是手动设置为负数让图表有空间
			},
			tooltip: {
				trigger: 'axis',
				axisPointer: {
					type: 'line',
					lineStyle: {
						color: '#fff'
					}
				},
				backgroundColor: '#FF3F13',
				borderColor: '#FF3F13',
				borderWidth: 1,
				borderRadius: 8,
				padding: [4, 8],
				textStyle: {
					color: '#fff'
				},
				formatter: (params: any) => {
					const point = params[0]
					const dateStr = dateTimeFormat(
						Number(point.axisValue),
						lineType.value === 'day' ? 'MM/DD，HH:mm' : 'MM/DD'
					)
					// 计算汇率
					const formattedValue = bigChartTooltip(point.value)

					return `<div class='tooltipBox'>
								<div class='tooltipName'>${dateStr}</div>
								<div class='tooltipValue'>${appStore.currencyUnit}${formattedValue}</div>
							</div>`
				}
			},
			grid: {
				left: 12,
				right: 12,
				bottom: 40 // 增加底部空间，根据需要调整百分比或具体像素值
			},
			series: [
				{
					data: lineData.value,
					type: 'line',
					smooth: true,
					symbol: 'none',
					lineStyle: {
						color: '#FF3F13'
					},
					areaStyle: {
						color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
							{
								offset: 0,
								color: 'rgba(255, 63, 19, 1)'
							},
							{
								offset: 0,
								color: 'rgba(255, 63, 19, 0.2)'
							},
							{
								offset: 1,
								color: 'rgba(255, 63, 19, 0)'
							}
						])
					}
				}
			]
		})
		phChartInstance.on('finished', () => (isLineLoading.value = false))
		window.addEventListener('resize', resizeHandler)
	}
}

onMounted(async () => {
	await assetsStore.GetAssetInfo()
	tansit_total.value = Number(assetsStore.overViewInfo.totalBalance)
	await assetsStore.GetSpot()
	await getLineData()
})

onBeforeUnmount(() => {
	window.removeEventListener('resize', resizeHandler)
	if (bigChartInstance) {
		bigChartInstance.dispose()
		bigChartInstance = null
	}
	if (phChartInstance) {
		phChartInstance.dispose()
		phChartInstance = null
	}
})
</script>

<style scoped lang="scss">
.tooltipBox {
	.tooltipName {
		text-align: center;
		font-family: 'HarmonyOS Sans SC';
		font-size: 10px;
		font-style: normal;
		font-weight: 400;
		line-height: 12px;
	}
	.tooltipValue {
		text-align: center;
		font-family: 'HarmonyOS Sans SC';
		font-size: 14px;
		font-style: normal;
		font-weight: 700;
		line-height: 20px;
	}
}
</style>
