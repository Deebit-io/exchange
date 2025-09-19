<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { formatNum, setClass } from '@/utils/format'
import { reactive, watch, ref, computed, onUnmounted } from 'vue'
import { useMarketStore } from '@/store/modules/market'
import { groupBy, orderBy } from 'lodash-es'
import { getCoin, fixdRose } from '@/utils'
import { useWindowResize } from '@/hooks/useWindowResize'
import { fixD, thousandsComma } from '@/utils/MathUtils'
const { isWeb } = useWindowResize()
const { t } = useI18n()
const marketStore = useMarketStore()
const list = ref([])
const load = ref(false)
watch(
	() => marketStore.pertualMarketList,
	(val) => {
		const types = ['B_0', 'B_1', 'B_2', 'B_3', 'B_4', 'B_5']
		if (val.length) {
			list.value = marketStore.pertualMarketList
				.sort((a: any, b: any) => parseFloat(a.sort) - parseFloat(b.sort))
				.slice(0, 5)
			// const map = groupBy(val, 'contractType')
			// types.forEach((item) => {
			// 	const data = map[item]
			// 	if (data && data.length) {
			// 		const item = orderBy(data, ['volume'], ['desc'])[0]
			// 		list.value.push(item)
			// 	}
			// })
		}
		if (list.value?.length && !load.value) {
			load.value = true
			startTimer()
		}
	}
)
const transAmount = (amount: any, precision: number) => {
	if (!Number(amount)) return '--'
	const thAmount = thousandsComma(fixD(amount, precision))
	return thAmount
}
const index = ref(0)
let timer = null as any
const paused = ref(false)
const startTimer = () => {
	if (!paused.value) {
		timer = setInterval(() => {
			if (index.value >= list.value.length - 1) {
				index.value = 0
			} else {
				index.value++
			}
		}, 5 * 1000)
	}
}

const stopTimer = () => {
	timer && clearInterval(timer)
}

watch(paused, (newVal) => {
	if (newVal) {
		stopTimer() // 暂停计时器
	} else {
		startTimer() // 继续计时器
	}
})
const active = computed(() => {
	return list.value[index.value] || {}
})
const transform = computed(() => {
	return (num: number) => {
		return -index.value * num
	}
})
onUnmounted(() => {
	stopTimer()
})
const coinMap = {
	B_0: 'sfutures.text147',
	B_1: 'sfutures.text148',
	B_2: 'sfutures.text149',
	B_3: 'sfutures.text150',
	B_4: 'sfutures.text151',
	B_5: 'home.text45'
}

const handlePause = () => {
	if (isWeb.value) {
		paused.value = true
	}
}
const handleStart = () => {
	if (isWeb.value) {
		paused.value = false
	}
}
</script>
<template>
	<div
		@mouseenter="handlePause"
		@mouseleave="handleStart"
		class="mb-6 border border-border-gutter rounded-[12px]"
		:class="[isWeb.value ? 'p-6' : 'p-6']">
		<div class="flex items-center justify-between pb-7">
			<div>
				<div class="text-style-h-4-700 text-text-secondary">{{ t('home.text236') }}</div>
				<div class="h-[32px] overflow-y-hidden mt-1">
					<div
						:style="{
							transform: `translateY(${transform(32)}px)`,
							transition: index === 0 ? '0s' : '0.3s'
						}">
						<div
							v-for="item in list"
							:key="item.contractName"
							class="text-style-h-4-700 text-function-trading-yel">
							{{ t('sfutures.text31') }}
						</div>
					</div>
				</div>
			</div>
			<div class="h-[84px] overflow-y-hidden">
				<div
					:style="{
						transform: `translateY(${transform(84)}px)`,
						transition: index === 0 ? '0s' : '0.3s'
					}">
					<div v-for="item in list" :key="item.contractName" class="w-[84px] h-[84px]">
						<n-skeleton
							v-if="!load || !(item.base || item.name)"
							style="width: 84px; height: 84px; border-radius: 50%" />
						<img class="w-[84px] rounded-circle" :src="getCoin(active.base)" />
					</div>
				</div>
			</div>
		</div>
		<div class="h-[104px] overflow-y-hidden">
			<div
				:style="{
					transform: `translateY(${transform(104)}px)`,
					transition: index === 0 ? '0s' : '0.3s'
				}">
				<div
					v-for="item in list"
					:key="item.contractName"
					class="h-[104px] cursor-pointer"
					@click="
						$router.push(`/futures/${item.cusymbol ? item.cusymbol : item.base + '-' + item.quote}`)
					">
					<div class="flex items-end">
						<div>
							<div class="text-style-h-1-700">
								{{ item.contractType === 'B_3' ? `${item.base}/${item.quote}` : item.base }}
							</div>
						</div>
						<div
							class="py-0.5 px-1.5 rounded-full inline-block text-text-tertiary bg-background-tertiary ml-2 mb-2">
							{{ t('sfutures.text31') }}
						</div>
					</div>
					<div class="flex items-center pb-6">
						<div class="text-style-body-500 text-text-secondary">
							<!-- {{ formatNum(item.close, '', item.priceFix || 2, true) }} -->
							{{ transAmount(item.close, item.priceFix) }}
						</div>
						<div class="text-style-body-500 ml-1" :class="setClass(item.rose)">
							{{ fixdRose(item.rose) + '%' }}
							<!-- {{ formatNum(item.rose, '%', 2, true) }} -->
						</div>
					</div>
				</div>
			</div>
		</div>
		<div
			class="rounded-full py-1.5 px-2.5 bg-background-inverse-primary hover:bg-background-inverse-disabled cursor-pointer"
			@click="
				$router.push(
					`/futures/${active.cusymbol ? active.cusymbol : active.base + '-' + active.quote}`
				)
			">
			<div class="text-style-medium-500 text-text-inverse-primary text-center">
				{{ t('coupon.text6') }}
			</div>
		</div>
	</div>
</template>
