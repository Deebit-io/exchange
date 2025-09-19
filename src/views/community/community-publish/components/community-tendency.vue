<script lang="ts" setup>
import { useMarketStore } from '@/store/modules/market'
import BaseIcon from '@/components/base/icon/index.vue'
import { thousandsComma } from '@/utils/MathUtils'
import * as echarts from 'echarts'
import { ref, watch, onMounted, nextTick } from 'vue'
import { fixdRose } from '@/utils'
import { fixdRoseTxtColor } from '@/utils'
import { standardShowSymbol } from '../../../../utils/futures.ts'
import bus from '@/utils/event-bus'
import { useRouter } from 'vue-router'
const marketStore = useMarketStore()
const emits = defineEmits(['delItem'])
const router = useRouter()
const props = defineProps({
	item: {
		type: String,
		default: () => {}
	},
	showDelIcon: {
		type: Boolean,
		default: true
	},
	index: {
		type: Number,
		default: 0
	},
	canRoute: {
		type: Boolean,
		default: true
	}
})
const list = ref([])
const min = ref(0)
const symbolInfo = ref({})
const chartDom = ref(null)
const setRef = (el) => {
	chartDom.value = el
}
let chartInstance: any = null
const init = (x: any, y: any) => {
	if (chartInstance) {
		chartInstance.dispose()
	}
	chartInstance = echarts.init(chartDom.value)
	const option = {
		tooltip: {
			show: false // 隐藏提示
		},
		grid: {
			top: '0px',
			left: '0px',
			right: '0px',
			bottom: '0px',
			containLabel: true
		},
		xAxis: {
			type: 'category',
			boundaryGap: ['0px', '0px'],
			data: x,
			axisLine: {
				show: false // 隐藏 x 轴线
			},
			axisLabel: {
				show: false // 隐藏 x 轴数据
			},
			axisTick: {
				show: false
			}
		},
		yAxis: {
			type: 'value',
			min: min.value,
			axisLine: {
				show: false // 隐藏 y 轴线
			},
			axisLabel: {
				show: false // 隐藏 y 轴数据
			},
			splitLine: {
				show: false // 隐藏网格线
			}
		},
		series: [
			{
				type: 'line',
				smooth: true, // 设置为曲线图
				symbolSize: 0,
				itemStyle: {
					color: Number(symbolInfo.value.rose) > 0 ? '#2EBD85' : '#F6465D' // 设置线的颜色
				},
				areaStyle: {
					color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
						{
							offset: 0,
							color:
								Number(symbolInfo.value.rose) > 0
									? 'rgba(46, 189, 133, 0.20)'
									: 'rgba(246, 70, 93, 0.20)'
						},
						{
							offset: 1,
							color:
								Number(symbolInfo.value.rose) > 0
									? 'rgba(46, 189, 133, 0.00)'
									: 'rgba(246, 70, 93, 0.00)'
						}
					]) // 设置区域渐变
				},
				data: y
			}
		]
	}
	chartInstance.setOption(option)
}
bus.on('renderChart', (data: any) => {
	const symbol = data?.cbId
	if (symbol.match(props.item.toLocaleLowerCase().replace(/-/, '')) && data?.data.length) {
		render(data.data)
	}
})
const rendered = ref(false)
const render = (data: any) => {
	if (rendered.value) return
	rendered.value = true
	let x: any = []
	let y: any = []
	list.value = data.filter((item: any) => {
		return item.close !== 0
	})
	list.value.sort((a: any, b: any) => parseFloat(b.id) - parseFloat(a.id))
	list.value = list.value.reverse().slice(-168)
	list.value.forEach((item: any, index: any) => {
		if (index === 0) {
			min.value = item.close
		} else {
			min.value = min.value > item.close ? item.close : min.value
		}
		x[index] = item.id
		y[index] = item.close
	})
	nextTick(() => {
		init(x, y)
	})
}
const delItem = () => {
	emits('delItem', props.item)
}
onMounted(() => {
	if (marketStore.pertualMarketList.length) {
		handleFindSymbol()
	} else {
		marketStore.subscribeWSOpenMessage(() => {
			handleFindSymbol()
		})
	}
})

const handleFindSymbol = () => {
	marketStore.pertualMarketList.forEach((item: any) => {
		if (item.cusymbol === props.item) {
			symbolInfo.value = item
			setTimeout(() => {
				marketStore.sendTradePerPetuaWs(item.key)
				marketStore.sendKlinePerPetualWs(item.key)
			}, 1500 * props.index)
		}
	})
}
watch(
	() => marketStore.pertualMarketList,
	() => {
		if (!list.value?.length) {
			handleFindSymbol()
		}
	}
)
</script>
<template>
	<component
		:is="props.canRoute ? 'router-link' : 'div'"
		:to="props.canRoute ? `/future/${props.item}` : null"
		@click.stop.prevent
		replace
		class="mt-2 rounded-lg border border-border-subtle bg-background-primary cursor-pointer">
		<div class="pt-2 pl-4 pr-2 pb-[11px] flex items-center justify-between">
			<div class="flex items-center">
				<div class="text-style-medium-2-500 text-text-primary">
					{{ standardShowSymbol(symbolInfo, false) }}
				</div>
				<div
					class="p-0.5 bg-background-secondary rounded text-style-small-400 text-text-tertiary ml-1">
					USDT-M
				</div>
			</div>
			<div class="flex items-center">
				<div class="text-style-body-700 text-text-primary mr-[10px]">
					{{ thousandsComma(symbolInfo.close) }}
				</div>
				<div class="text-style-medium-2-500" :class="[fixdRoseTxtColor(symbolInfo.rose)]">
					{{ fixdRose(symbolInfo.rose) }}%
				</div>
				<div
					v-if="showDelIcon"
					class="p-[5px] bg-background-secondary rounded-full cursor-pointer ml-5"
					@click.stop.prevent="delItem">
					<base-icon name="community/tendency-close" :size="20"></base-icon>
				</div>
			</div>
		</div>
		<!-- 折线图 -->
		<div :ref="(el) => setRef(el)" class="w-full h-[60px] cursor-pointer"></div>
	</component>
</template>
