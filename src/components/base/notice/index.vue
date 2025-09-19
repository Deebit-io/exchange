<template>
	<div>
		<transition
			enter-active-class="animate__animated animate__slideInRight"
			leave-active-class="animate__animated animate__slideOutRight">
			<div>
				<div
					v-if="isVisable"
					class="ph:hidden fixed w-[320px] h-[56px] top-[60px] right-[16px] z-[2100] rounded-[8px] bg-background-secondary border border-border-strong cursor-pointer flex items-center px-[16px]">
					<img v-if="image === 'info'" src="@/assets/notice/info.svg" alt="" />
					<img v-if="image === 'success'" src="@/assets/notice/success.svg" alt="" />
					<img v-if="image === 'warning'" src="@/assets/notice/warning.svg" alt="" />
					<img v-if="image === 'error'" src="@/assets/notice/error.svg" alt="" />
					<!-- 标题 -->
					<div class="ml-[8px] text-style-medium-500 text-text-primary">
						{{ title }}
					</div>
				</div>
				<div
					v-if="isVisable"
					class="web:hidden pd:hidden fixed w-[calc(100%-32px)] h-[56px] top-[60px] left-1/2 transform -translate-x-1/2 z-[2100] rounded-[8px] bg-background-secondary border border-border-strong cursor-pointer flex items-center px-[16px]">
					<img v-if="image === 'info'" src="@/assets/notice/info.svg" alt="" />
					<img v-if="image === 'success'" src="@/assets/notice/success.svg" alt="" />
					<img v-if="image === 'warning'" src="@/assets/notice/warning.svg" alt="" />
					<img v-if="image === 'error'" src="@/assets/notice/error.svg" alt="" />
					<!-- 标题 -->
					<div class="ml-[8px] text-style-medium-500 text-text-primary">
						{{ title }}
					</div>
				</div>
			</div>
		</transition>
	</div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
const props = defineProps({
	image: {
		type: String,
		default: 'info'
	},
	// 标题
	title: {
		type: String
	},
	close: {
		type: Function,
		required: true
	}
})

// 控制显示处理
const isVisable = ref(false)
/**
 * confirm 展示
 */
const show = () => {
	isVisable.value = true
}
/**
 * 页面构建完成之后，执行。保留动画
 */
onMounted(() => {
	show()
	setTimeout(() => {
		isVisable.value = false
		setTimeout(() => {
			props.close()
		}, 300)
	}, 3000)
})
</script>
