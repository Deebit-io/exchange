<script setup lang="ts">
import { onMounted, ref, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
const { locale } = useI18n()
const props = defineProps({
	text: {
		type: String,
		default: ''
	}
})
watch([() => locale.value, () => props.text], () => {
	isTextOverflowing()
})
const isTextOverData = ref(false)
const isTextOverflowing = () => {
	nextTick(() => {
		const element: any = document.querySelector('.single-ellipsis')
		// 创建一个临时元素
		const tempElement = document.createElement('div')
		// 设置一些样式以确保宽度计算准确
		tempElement.style.position = 'absolute' // 不影响页面布局
		tempElement.style.visibility = 'hidden' // 不可见
		tempElement.style.whiteSpace = 'nowrap' // 确保不换行
		// 将文案添加到临时元素中
		tempElement.textContent = props.text
		// 将元素添加到 DOM 中以便计算宽度
		document.body.appendChild(tempElement)
		isTextOverData.value = element.scrollWidth < tempElement.offsetWidth
		// 删除临时元素
		document.body.removeChild(tempElement)
	})
}
onMounted(() => {
	isTextOverflowing()
})
</script>
<template>
	<div>
		<n-popover trigger="hover" v-if="isTextOverData">
			<template #trigger>
				<slot></slot>
			</template>
			<span class="text-style-small-400">{{ props.text }}</span>
		</n-popover>
		<template v-else>
			<slot></slot>
		</template>
	</div>
</template>
