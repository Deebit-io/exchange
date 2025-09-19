<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
// import loadingWhite from '@/assets/lottie/loading_white.json'
// import loadingJson from '@/assets/lottie/loading.json'
// import refreshJson from '@/assets/lottie/refresh.json'
// import referhWhite from '@/assets/lottie/referh_white.json'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
const containerRef = ref()
const animationInstance = ref()
const props = defineProps({
	type: {
		type: String,
		default: '1'
	},
	size: {
		type: [String, Number],
		default: 30
	}
})
watch(
	() => theme.value,
	() => {
		loadAnimation()
	}
)
const jsonData = async () => {
	switch (props.type) {
		case '1':
			animationData.value =
				theme.value === 'dark'
					? (await import('@/assets/lottie/loading_white.json')).default
					: (await import('@/assets/lottie/loading.json')).default
		case '2':
			animationData.value =
				theme.value === 'dark'
					? (await import('@/assets/lottie/referh_white.json')).default
					: (await import('@/assets/lottie/refresh.json')).default
		default:
			animationData.value =
				theme.value === 'dark'
					? (await import('@/assets/lottie/loading_white.json')).default
					: (await import('@/assets/lottie/loading.json')).default
	}
}
const loadAnimation = () => {
	if (animationInstance.value) {
		// 销毁之前的动画实例
		animationInstance.value.destroy()
	}
	// 加载新的动画
	import('lottie-web').then(async (lottie: any) => {
		await jsonData()
		animationInstance.value = lottie.loadAnimation({
			container: containerRef.value,
			renderer: 'svg',
			loop: true,
			autoplay: true,
			animationData: animationData.value
		})
	})
}
const animationData = ref([])
onMounted(() => {
	loadAnimation()
})
</script>

<template>
	<div
		ref="containerRef"
		class="w-10 h-10"
		:style="{ width: `${size}px`, height: `${size}px` }"></div>
</template>

<style scoped lang="scss"></style>
