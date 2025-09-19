<script setup lang="ts">
import { ref, watch, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useKlineStore } from '@/store/modules/kline/index'
const klineStore = useKlineStore()
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
import BaseScroll from '@/components/base/scroll/index.vue'
import kline_active_dark from '@/assets/img/stfutures/kline_active_dark.svg'
import kline_active_light from '@/assets/img/stfutures/kline_active_light.svg'
import area from '@/assets/img/stfutures/area.svg'
import area_active_dark from '@/assets/img/stfutures/area_active_dark.svg'
import area_active_light from '@/assets/img/stfutures/area_active_light.svg'
import save_dark from '@/assets/img/stfutures/save_dark.svg'
import save_light from '@/assets/img/stfutures/save_light.svg'
import { setItem } from '@/utils/storage'
import { klineStorageEnum } from '@/enums/storageKey-enum'
import { useRoute } from 'vue-router'
const route = useRoute()
import { IEventBusName } from '@/utils'
import bus from '@/utils/event-bus.ts'
import kline from '@/assets/img/stfutures/kline.svg'
import { candleTypeEnums } from '@/enums/kline-enum'
import { useSpotStore } from '@/store/modules/spot'
const spotStore = useSpotStore()
import { useContractStFuturesStore } from '@/store/modules/futures/standard/contract-stfutures.ts'
const stFuturesStore = useContractStFuturesStore()
import { useFuturesStore } from '@/store/modules/futures'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const futureStore = useFuturesStore()
const timeDropdownShow = ref(false)
const scrollRef = ref()
const timeDropdownModel = ref(klineStore.lastTimeS.value)
const timeDropdownOptions = computed(() => {
	let arr = klineStore.timeArr
	return arr.map((item) => {
		item.id = item.value
		item.text = t(item.name)
		return item
	})
})
const priceDropdownShow = ref(false)
watch(
	() => klineStore.lastTimeS,
	(val) => {
		timeDropdownModel.value = val.value
		timeDropdownShow.value = false
	}
)
const klList = computed(() => klineStore.timeArr)
//时间切换
const handleAction = (row: object) => {
	setItem(klineStorageEnum.lastTimeS, row)
	klineStore.lastTimeS = row
}
const handleType = (type: string) => {
	setItem(klineStorageEnum.candleType, type)
	klineStore.candleType = type
}
const showSettingModal = ref(false)
const chartType = computed(() => {
	if (route.name === 'futures') {
		return futureStore.chartType
	} else if (route.name === 'stFuture') {
		return stFuturesStore.chartType
	} else {
		return spotStore.chartType
	}
})
const handleChartType = (data: number) => {
	if (route.name === 'futures') {
		futureStore.chartType = data
	} else if (route.name === 'stFuture') {
		stFuturesStore.chartType = data
	} else {
		spotStore.chartType = data
	}
}
const timeDropdownData = computed(() => {
	if (timeDropdownOptions.value.length) {
		return timeDropdownOptions.value.find(
			(item) => item.id + item?.isArea === timeDropdownModel.value + klineStore.lastTimeS?.isArea
		)
	}
	return ''
})
const handleTriggerClick = () => {
	timeDropdownShow.value = !timeDropdownShow.value
}
const handleTimeClickOutside = () => {
	setTimeout(() => {
		timeDropdownShow.value = false
	}, 100)
}
const handlePriceClickOutside = () => {
	setTimeout(() => {
		priceDropdownShow.value = false
	}, 100)
}
const hadleSaveChart = () => {
	bus.emit(IEventBusName.saveChartImage)
}
const hadlePriceChange = (item: any) => {
	setItem(klineStorageEnum.priceType, item.id)
	klineStore.priceType = item.id
	priceDropdownShow.value = false
}
const handleSetting = () => {
	if (chartType.value === 2) {
		showSettingModal.value = true
	} else {
		bus.emit(IEventBusName.showSettingModal)
	}
}
watch(
	() => klineStore.mainActive,
	() => {
		setItem(klineStorageEnum.mainActive, klineStore.mainActive)
	}
)
watch(
	() => klineStore.subActive,
	() => {
		setItem(klineStorageEnum.subActive, klineStore.subActive)
	}
)
watch(
	() => chartType.value,
	() => {
		nextTick(() => {
			if (scrollRef.value) {
				scrollRef.value.checkOverflow()
			}
		})
	}
)
</script>
<template>
	<base-scroll
		ref="scrollRef"
		scrollClass="h-[44px] justify-between py-1 px-4 pdph:px-2 border border-l-0 ph:border-t-0 border-r-0 border-border-subtle text-style-medium-500">
		<div class="flex" v-if="chartType !== 3">
			<div class="web:hidden">
				<n-popover
					:show="timeDropdownShow"
					raw
					trigger="click"
					:show-arrow="false"
					placement="bottom-start"
					@clickoutside="handleTimeClickOutside">
					<template #trigger>
						<div
							@click="handleTriggerClick"
							class="text-style-medium-400 p-[6px] cursor-pointer text-text-tertiary flex item-center">
							<div>
								{{ timeDropdownData.text }}
							</div>
							<base-icon
								name="down-arrow"
								color="var(--color-text-link-default)"
								class="mt-0.5 ml-0.5"
								:size="18"></base-icon>
						</div>
					</template>
					<div
						class="max-h-[200px] overflow-y-auto bg-background-secondary w-[150px] border border-border-strong rounded">
						<div
							v-for="item in timeDropdownOptions"
							:key="item.id"
							class="flex items-center cursor-pointer hover:bg-background-tertiary text-style-medium-500 h-[40px] px-[10px] text-[14px]"
							:class="[
								item.id + item?.isArea === timeDropdownModel + klineStore.lastTimeS?.isArea
									? 'text-link-default'
									: 'text-text-primary'
							]"
							@click="handleAction(item)">
							{{ item.text }}
						</div>
					</div>
				</n-popover>
			</div>
			<div class="flex items-center pdph:hidden text-text-tertiary">
				<div
					v-for="kl in klList"
					:key="kl.key"
					@click="handleAction(kl)"
					:class="[
						{
							'bg-background-tertiary text-text-primary':
								klineStore.lastTimeS.value + klineStore.lastTimeS.isArea === kl.value + kl.isArea
						}
					]"
					class="text-style-medium-500 px-[6px] py-0.5 cursor-pointer hover:bg-background-tertiary hover:text-text-primary rounded-full">
					{{ t(kl.name) }}
				</div>
			</div>
			<div class="flex items-center">
				<i class="bg-background-tertiary w-[1px] mx-1 h-[22px]"></i>
				<div
					class="p-[3px] web:hover:bg-background-secondary rounded"
					@click="handleType(candleTypeEnums.candle_solid)">
					<img
						:src="
							klineStore.candleType !== candleTypeEnums.candle_solid
								? kline
								: theme.value === 'dark'
									? kline_active_dark
									: kline_active_light
						"
						class="w-[24px] h-[24px] min-w-[24px] min-h-[24px] cursor-pointer"
						alt="" />
				</div>
				<div
					class="p-[3px] web:hover:bg-background-secondary rounded"
					@click="handleType(candleTypeEnums.area)">
					<img
						:src="
							klineStore.candleType !== candleTypeEnums.area
								? area
								: theme.value === 'dark'
									? area_active_dark
									: area_active_light
						"
						class="w-[24px] h-[24px] min-w-[24px] min-h-[24px] cursor-pointer"
						alt="" />
				</div>
				<div
					v-if="chartType === 1"
					class="p-[3px] web:hover:bg-background-secondary rounded"
					@click="hadleSaveChart()">
					<img
						:src="theme.value === 'dark' ? save_dark : save_light"
						class="w-[24px] h-[24px] min-w-[24px] min-h-[24px] cursor-pointer"
						alt="" />
				</div>
				<i class="bg-background-tertiary w-[1px] mx-1 h-[22px]"></i>
				<div class="p-[3px] hover:bg-background-secondary rounded" @click="handleSetting">
					<img
						src="@/assets/img/stfutures/setting.svg"
						class="w-[24px] h-[24px] min-w-[24px] min-h-[24px] cursor-pointer"
						alt="" />
				</div>
				<!-- 价格 -->
				<n-popover
					v-if="route.name !== 'spot'"
					:show="priceDropdownShow"
					raw
					trigger="click"
					:show-arrow="false"
					placement="bottom-start"
					@clickoutside="handlePriceClickOutside">
					<template #trigger>
						<div
							@click="priceDropdownShow = !priceDropdownShow"
							class="text-style-medium-400 p-[6px] cursor-pointer text-text-tertiary flex item-center">
							<div>
								{{ klineStore?.priceDropdownData?.text }}
							</div>
							<base-icon
								name="down-arrow"
								color="var(--color-text-link-default)"
								class="mt-0.5 ml-0.5"
								:size="18"></base-icon>
						</div>
					</template>
					<div
						class="max-h-[200px] overflow-y-auto bg-background-secondary w-[150px] border border-border-strong rounded">
						<div
							v-for="item in klineStore.priceDropdownOptions"
							:key="item.id"
							class="flex items-center cursor-pointer hover:bg-background-tertiary text-style-medium-500 h-[40px] px-[10px] text-[14px]"
							:class="[
								item.id === klineStore.priceType ? 'text-link-default' : 'text-text-primary'
							]"
							@click="hadlePriceChange(item)">
							{{ item.text }}
						</div>
					</div>
				</n-popover>
			</div>
			<n-modal
				v-model:show="showSettingModal"
				transform-origin="center"
				class="bg-background-primary p-0">
				<div class="w-[340px] text-text-primary">
					<div class="text-right flex justify-between p-4 border-b border-border-subtle">
						<h5 class="text-style-h-5-700">{{ t('sfutures.text81') }}</h5>
						<base-icon :size="24" name="close" @click="showSettingModal = false"></base-icon>
					</div>
					<div class="px-6 py-4">
						<n-checkbox-group v-model:value="klineStore.mainActive">
							<n-space vertical>
								<div class="text-style-medium-500">{{ t('sfutures.text82') }}</div>
								<n-checkbox
									class="text-style-small-400 text-text-tertiary"
									v-for="item in klineStore.mainIndicators"
									:value="item"
									:key="item"
									:label="item"></n-checkbox>
							</n-space>
						</n-checkbox-group>
						<n-checkbox-group v-model:value="klineStore.subActive" class="mt-5">
							<n-space vertical>
								<div class="text-style-medium-500">{{ t('sfutures.text83') }}</div>
								<n-checkbox
									class="text-style-small-400 text-text-tertiary"
									v-for="item in klineStore.subIndicators"
									:disabled="
										klineStore.subActive.length > 2 && !klineStore.subActive.includes(item)
									"
									:value="item"
									:key="item"
									:label="item"></n-checkbox>
							</n-space>
						</n-checkbox-group>
					</div>
				</div>
			</n-modal>
		</div>
		<div v-else></div>
		<div
			class="flex items-center text-text-tertiary bg-background-tertiary p-0.5 rounded-full text-style-small-500">
			<div
				@click="handleChartType(2)"
				:class="[{ 'text-text-primary bg-border-strong': chartType === 2 }]"
				class="px-1.5 py-0.5 cursor-pointer rounded-full">
				{{ t('spot.text56') }}
			</div>
			<div
				@click="handleChartType(1)"
				:class="[{ 'text-text-primary bg-border-strong': chartType === 1 }]"
				class="px-1.5 py-0.5 cursor-pointer rounded-full">
				TradingView
			</div>

			<div
				@click="handleChartType(3)"
				:class="[{ 'text-text-primary bg-border-strong': chartType === 3 }]"
				class="px-1.5 py-0.5 cursor-pointer rounded-full">
				{{ t('spot.text57') }}
			</div>
		</div>
	</base-scroll>
</template>
<style scoped lang="scss"></style>
