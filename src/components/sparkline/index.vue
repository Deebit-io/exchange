<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'

const props = defineProps({
	data: {
		type: Array,
		default: () => []
	},
	width: {
		type: [Number, String],
		default: 92
	},
	height: {
		type: Number,
		default: 40
	},
	increaseFlag: {
		type: Boolean,
		default: true
	}
})

const points = ref<Array<string>>([])
const pathData = ref('')
const pointAnimatesData = ref('')

watch([() => props.data], () => {})

onMounted(() => {
	// 为了保证显示效果 显示最大数量为20个数据
	if (props.data?.length && props.data.length <= 30) {
		// 数据处理
		const sortArr = [...props.data].sort((a, b) => (b as number) - (a as number))
		const highestValue = sortArr[0] as number
		const lowestValue = sortArr[sortArr.length - 1] as number
		// 根据设计图使用高度的一半进行数据展示
		const halfHeight = props.height * 0.5
		// 根据最高和最低和显示范围最高最低计算比例尺
		let diffValue = highestValue - lowestValue
		if (!diffValue) {
			// 处理 0 值
			diffValue = 1
		}
		// 比例尺计算等于 (高 - 低) / 高度显示范围
		const scale = halfHeight / diffValue
		points.value = props.data.map((value, index): string => {
			// x 坐标
			const x = (index / (props.data.length - 1)) * (props.width - 1)
			// y 坐标
			const y = halfHeight - ((value as number) - lowestValue) * scale
			return `${x.toFixed(2)},${y.toFixed(2)}`
		})

		pathData.value = `M ${points.value[0]} L ${points.value.join(' ')}`
		points.value.forEach(
			(_, i) => (pointAnimatesData.value += points.value.slice(0, i + 1).join(' ') + ';')
		)
	} else {
		throw new Error('sparkline data points length to long')
	}
})
</script>

<template>
	<svg
		xmlns="http://www.w3.org/2000/svg"
		:width="props.width"
		:height="props.height"
		:viewBox="`0 0 ${props.width} ${props.height}`"
		fill="none">
		<path
			opacity="0.4"
			:d="pathData + ` ${props.width},${props.height} 0,${props.height}`"
			:fill="increaseFlag ? 'url(#sparkline-green-bg)' : 'url(#sparkline-red-bg)'" />
		<path
			:d="pathData"
			fill="transparent"
			:stroke="increaseFlag ? 'var(--color-function-buy)' : 'var(--color-function-sell)'" />
		<!--   定义折线  -->
		<!--    TODO 待优化动画效果 -->
		<!--    <polyline fill="none" stroke="var(&#45;&#45;green-color)" points="">-->
		<!-- 使用<animate>创建路径动画 -->
		<!--      <animate attributeName="points" dur="2s" fill="freeze" :values="pointAnimatesData" />-->
		<!--    </polyline>-->
		<defs>
			<linearGradient
				id="sparkline-green-bg"
				x1="46"
				y1="3.5"
				x2="46"
				y2="37.1923"
				gradientUnits="userSpaceOnUse">
				<stop stop-color="var(--color-function-buy)" />
				<stop offset="1" stop-color="var(--color-function-buy)" stop-opacity="0" />
			</linearGradient>
		</defs>

		<defs>
			<linearGradient
				id="sparkline-red-bg"
				x1="46"
				y1="-1.67123"
				x2="46"
				y2="36.7945"
				gradientUnits="userSpaceOnUse">
				<stop stop-color="var(--color-function-sell)" />
				<stop offset="1" stop-color="var(--color-function-sell)" stop-opacity="0" />
			</linearGradient>
		</defs>
	</svg>
</template>

<style scoped lang="less"></style>
