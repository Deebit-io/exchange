<template>
	<div class="inline-flex">
		<svg
			v-for="item in starCount"
			@mousemove="
				(e) => {
					move(e, item)
				}
			"
			:key="item"
			:class="className"
			xmlns="http://www.w3.org/2000/svg"
			width="30"
			height="30"
			viewBox="0 0 30 30"
			fill="none">
			<path
				d="M15.5689 0.613281L21.0965 7.6991L29.5436 10.7665L24.5127 18.2132L24.2057 27.1948L15.5689 24.7112L6.93203 27.1948L6.62506 18.2132L1.59417 10.7665L10.0413 7.6991L15.5689 0.613281Z"
				:fill="color" />
			<mask
				id="mask0_21326_131541"
				style="mask-type: alpha"
				maskUnits="userSpaceOnUse"
				x="0"
				y="0"
				width="30"
				height="30">
				<path
					d="M15.5689 0.613281L21.0965 7.6991L29.5436 10.7665L24.5127 18.2132L24.2057 27.1948L15.5689 24.7112L6.93203 27.1948L6.62506 18.2132L1.59417 10.7665L10.0413 7.6991L15.5689 0.613281Z"
					:fill="color" />
			</mask>
			<g mask="url(#mask0_21326_131541)">
				<rect
					x="0"
					:width="widthArr?.length ? widthArr[item - 1] : 0"
					height="30"
					:fill="activeColor" />
			</g>
		</svg>
	</div>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps({
	// 评分
	rate: {
		type: Number,
		default: 0
	},
	// 满分，默认100分
	maxRate: {
		type: Number,
		default: 100
	},
	// 星星大小
	size: {
		type: Number,
		default: 30
	},
	// 星星背景色
	color: {
		type: String,
		default: '#D9D9D9'
	},
	// 星星高亮颜色
	activeColor: {
		type: String,
		default: '#FFCE1F'
	},
	// 星星数量, 原则上5或者10
	starCount: {
		type: Number,
		default: 5
	},
	// 星星之间的间隙
	gap: {
		type: Number,
		default: 5
	},
	set: {
		type: Boolean,
		default: false
	}
})
const emits = defineEmits(['update:rate'])
const x = ref(0)
const y = ref(0)
const starVal = ref(0)
const widthArr = computed(() => {
	if (props.maxRate < props.rate) {
		console.warn('invalid maxRate and rate number')
		return []
	}
	const result = []
	const val = starVal.value || props.rate
	const remainder = val % (props.maxRate / props.starCount)
	const num = Math.floor(val / (props.maxRate / props.starCount))
	for (let i = 0; i < props.starCount; i++) {
		if (i < num) {
			result[i] = 30
		} else if (i === num) {
			result[i] = (30 * remainder) / (props.maxRate / props.starCount)
		} else {
			result[i] = 0
		}
	}
	return result
})
const className = computed((item) => {
	return [
		`w-[${props.size}px] h-[${props.size}px]`,
		item === props.starCount ? 'mr-0' : `mr-[${props.gap}px]`
	]
})
const move = (e, num: number) => {
	if (!props.set) return
	x.value = e.clientX
	y.value = e.clientY
	const boundings = e.target.getBoundingClientRect()
	starVal.value =
		((num - 1) * props.maxRate) / props.starCount +
		(((x.value - boundings.left) / props.size) * props.maxRate) / props.starCount
	starVal.value = starVal.value ? Math.ceil(starVal.value) : 0
	emits('update:rate', starVal.value)
}
</script>
