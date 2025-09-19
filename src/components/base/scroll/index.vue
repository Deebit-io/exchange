<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
import right_light from '@/assets/img/stfutures/right_light.svg'
import left_light from '@/assets/img/stfutures/left_light.svg'
import right_dark from '@/assets/img/stfutures/right_dark.svg'
import left_dark from '@/assets/img/stfutures/left_dark.svg'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
const props = defineProps({
	scrollClass: {
		type: String,
		default: ''
	}
})
const showLeftButton = ref(false) // 控制左移动按钮是否展示
const showRightButton = ref(false) // 控制右移动按钮是否展示
const scrollableContent: any = ref(null)
let resizeObserver: any = null
const scrollLeft = () => {
	if (scrollableContent.value) {
		scrollableContent.value.scroll({
			left: 0,
			behavior: 'smooth'
		})
	}
}

const scrollRight = () => {
	if (scrollableContent.value) {
		scrollableContent.value.scroll({
			left: scrollableContent.value.scrollWidth,
			behavior: 'smooth'
		})
	}
}
const checkOverflow = () => {
	if (scrollableContent.value) {
		const { scrollWidth, clientWidth, scrollLeft } = scrollableContent.value
		const maxScrollLeft = scrollWidth - clientWidth
		showLeftButton.value = scrollLeft > 0
		showRightButton.value = scrollLeft < maxScrollLeft - 1
	}
}
onMounted(() => {
	checkOverflow()
	window.addEventListener('resize', checkOverflow)
	resizeObserver = new ResizeObserver(checkOverflow)
	resizeObserver.observe(scrollableContent.value)
})
onUnmounted(() => {
	window.removeEventListener('resize', checkOverflow)
	resizeObserver?.disconnect && resizeObserver?.disconnect()
})
defineExpose({
	checkOverflow
})
</script>
<template>
	<div class="flex-1 relative overflow-hidden">
		<img
			@click="scrollLeft"
			v-if="showLeftButton"
			:src="theme.value === 'dark' ? left_dark : left_light"
			class="absolute left-0 top-[50%] translate-y-[-50%] z-20 cursor-pointer" />
		<img
			@click="scrollRight"
			v-if="showRightButton"
			:src="theme.value === 'dark' ? right_dark : right_light"
			class="absolute right-0 top-[50%] translate-y-[-50%] z-20 cursor-pointer" />
		<div
			ref="scrollableContent"
			@scroll="checkOverflow"
			class="flex items-center overflow-x-auto whitespace-nowrap scrollHidden"
			:class="props.scrollClass">
			<slot></slot>
		</div>
	</div>
</template>
