<template>
	<div>
		<!-- 蒙版 -->
		<transition name="fade">
			<div
				v-if="isVisable"
				class="w-screen h-screen z-40 fixed top-0 left-0"
				style="background: rgba(0, 0, 0, 0.4)"></div>
		</transition>
		<!-- 内容 -->
		<transition name="up">
			<div
				v-if="isVisable"
				class="fixed top-1/3 left-[50%] w-[400px] ph:w-[calc(100%-16px)] translate-x-[-50%] z-50 flex flex-col rounded-[8px] bg-background-secondary border border-border-subtle cursor-pointer">
				<base-icon
					@click="close"
					:size="24"
					name="common/close"
					class="cursor-pointer text-text-tertiary absolute right-6 top-6" />
				<div class="flex-1 flex flex-col justify-center items-center py-[40px] text-text-primary">
					<img v-if="image === 'info'" src="@/assets/dialog/info.svg" alt="" />
					<img v-if="image === 'success'" src="@/assets/dialog/success.svg" alt="" />
					<img v-if="image === 'error'" src="@/assets/dialog/error.svg" alt="" />
					<!-- 标题 -->
					<div class="mt-[12px] text-style-body-700 px-[24px]">
						{{ title }}
					</div>
					<!-- 内容 -->
					<div v-if="content" class="mt-[12px] text-style-medium-400 px-[24px]">
						{{ content }}
					</div>
				</div>
				<!-- 按钮 -->
				<div class="h-[64px] px-[24px] flex items-center gap-[12px] border-t border-border-subtle">
					<base-button v-if="cancelText" block size="large" @click="onCancelClick">
						{{ cancelText }}
					</base-button>
					<base-button block size="large" type="secondary" @click="onConfirmClick">
						{{ confirmText }}
					</base-button>
				</div>
			</div>
		</transition>
	</div>
</template>

<script setup lang="ts">
// 在方法调用的组件中，需要主动导入组件
import BaseButton from '../button/index.vue'
import BaseIcon from '@/components/base/icon/index.vue'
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
	// 描述
	content: {
		type: String,
		required: true
	},
	// 取消按钮文本
	cancelText: {
		type: String,
		default: '取消'
	},
	// 确定按钮文本
	confirmText: {
		type: String,
		default: '确定'
	},
	// 取消按钮事件
	cancelHandler: {
		type: Function
	},
	// 确定按钮事件
	confirmHandler: {
		type: Function
	},
	// 关闭 confirm 的回调
	close: {
		type: Function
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
})

// 关闭动画执行时间
const duration = '0.5s'
/**
 * confirm 关闭，保留动画执行时长
 */
const close = () => {
	isVisable.value = false
	setTimeout(
		() => {
			if (props.close) {
				props.close()
			}
		},
		parseInt(duration.replace('0.', '').replace('s', '')) * 100
	)
}

/**
 * 取消按钮点击事件
 */
const onCancelClick = () => {
	if (props.cancelHandler) {
		props.cancelHandler()
	}
	close()
}

/**
 * 确定按钮点击事件
 */
const onConfirmClick = () => {
	if (props.confirmHandler) {
		props.confirmHandler()
	}
	close()
}
</script>

<style lang="scss" scoped>
.fade-enter-active,
.fade-leave-active {
	transition: all v-bind(duration);
}

.fade-enter-from,
.fade-leave-to {
	opacity: 0;
}

.up-enter-active,
.up-leave-active {
	transition: all v-bind(duration);
}

.up-enter-from,
.up-leave-to {
	opacity: 0;
	transform: translate3d(-50%, 100px, 0);
}
</style>
