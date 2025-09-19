<template>
	<img
		:src="state.imageSrc"
		@error="handleError"
		:alt="alt"
		:title="title"
		:class="imgClass"
		:style="imgStyle" />
</template>

<script setup lang="ts">
import { defineProps, reactive, watch } from 'vue'

const props = defineProps({
	// 图片地址
	src: {
		type: String,
		required: true
	},
	// 兜底图片地址
	fallbackSrc: {
		type: String,
		default: '/src/assets/logo-white.svg' // 默认兜底图片
	},
	// alt 属性
	alt: {
		type: String,
		default: ''
	},
	// title 属性
	title: {
		type: String,
		default: ''
	},
	// 自定义类
	imgClass: {
		type: String,
		default: ''
	},
	// 自定义样式
	imgStyle: {
		type: Object,
		default: () => ({})
	}
})

const state = reactive({
	imageSrc: props.src
})

watch(
	() => props.src,
	(val) => {
		if (val) {
			state.imageSrc = val
		} else {
			state.imageSrc = props.fallbackSrc
		}
	},
	{ immediate: true }
)

const handleError = () => {
	// 图片加载失败时，将图片源切换为兜底图片
	state.imageSrc = props.fallbackSrc
}
</script>
