<script setup lang="ts">
import Button from 'base/button/index.vue'
import { watch, PropType, ref, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { Item } from '@/types/copy'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
const { isWeb } = useWindowResize()

const { t } = useI18n()
const props = defineProps({
	// show: {
	// 	type: Boolean,
	// 	default: false
	// },
	confirmText: {
		type: String,
		default: ''
	},
	cancelText: {
		type: String,
		default: ''
	},
	title: {
		type: String,
		default: ''
	},
	type: {
		type: String,
		default: 'confirm' // confirm alert select
	},
	// 是否点击遮罩层关闭弹窗
	maskClose: {
		type: Boolean,
		default: true
	},
	// 确定按钮class
	confirmClass: {
		tepe: String,
		default: ''
	},
	// 如果type是select options是必须的
	options: {
		type: Array as PropType<Item[]>,
		default: () => []
	},
	selected: {
		type: [String, Number],
		default: ''
	},
	confirmDisable: {
		default: false,
		type: Boolean
	},
	// confirmLoading: {
	// 	default: false,
	// 	type: Boolean
	// },
	dialogClass: {
		default: '',
		type: String
	},
	footerClass: {
		default: '',
		type: String
	}
})
const show = defineModel('show')
const confirmLoading = defineModel('confirmLoading')
const selected = ref(props.selected)
watch(
	() => props.selected,
	(val) => {
		selected.value = val
	}
)
const emit = defineEmits(['confirm', 'cancel', 'close', 'select'])
const handleClose = () => {
	show.value = false
	if (props.type === 'select') {
		selected.value = props.selected
	}
}
const handleCancel = () => {
	show.value = false
	if (props.type === 'select') {
		selected.value = props.selected
	}
	emit('cancel')
}
const handleConfirm = () => {
	if (confirmLoading.value || props.confirmDisable) return
	emit('confirm', selected.value)
}
watch(show, () => {
	// dialog 打开时候设置overflow-hidden
	if (show.value) {
		document.documentElement.classList.add('overflow-hidden')
	} else {
		document.documentElement.classList.remove('overflow-hidden')
	}
})
const onSelect = (item: Item) => {
	selected.value = item.value
	emit('select', item.value)
}
onUnmounted(() => {
	document.documentElement.classList.remove('overflow-hidden')
})
</script>
<template>
	<div
		v-if="show"
		class="fixed z-[600] top-0 left-0 dialog-wrapper w-screen h-screen flex items-center justify-center">
		<Transition name="fade">
			<div
				v-if="show"
				@click="() => maskClose && handleClose()"
				class="dialog-mask w-screen h-screen z-[1000] fixed top-0 left-0 bg-background-mask"></div>
		</Transition>
		<div
			class="dialog-body absolute z-[2000] bg-background-pop-ups border border-border-subtle rounded-lg"
			:class="{ 'w-[400px]': isWeb, 'w-[95%]': !isWeb, [dialogClass]: dialogClass }">
			<div class="p-[24px] ph:p-[16px]">
				<div
					v-if="title || $slots.header"
					class="flex items-center justify-between pb-[24px] ph:pb-[16px]">
					<h5 v-if="title" class="text-text-primary text-style-h-5-700">{{ title }}</h5>
					<div v-else-if="$slots.header">
						<slot name="header"></slot>
					</div>
					<div class="cursor-pointer" @click="handleClose">
						<svg
							class="stroke-text-tertiary hover:stroke-text-primary transition-all transition-300"
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="fill">
							<g clip-path="url(#clip0_9971_3869)">
								<path
									d="M18.75 5.25L5.25 18.75"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round" />
								<path
									d="M18.75 18.75L5.25 5.25"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round" />
							</g>
							<defs>
								<clipPath id="clip0_9971_3869">
									<rect width="24" height="24" fill="white" />
								</clipPath>
							</defs>
						</svg>
					</div>
				</div>
				<div>
					<template v-if="type === 'select'">
						<div
							v-for="(item, index) in options"
							:key="item.value"
							class="bg-background-secondary text-style-medium-500 text-text-primary rounded-md py-[10px] text-center cursor-pointer hover:bg-background-tertiary border relative"
							:class="{
								'border-text-primary': selected === item.value,
								'border-transparent': selected !== item.value,
								'mb-[12px]': index !== options.length - 1
							}"
							@click="onSelect(item)">
							{{ item.label }}
							<div
								v-if="selected === item.value"
								class="w-[22px] absolute top-0 right-0 rounded-tr-md">
								<svg
									v-if="theme.value === 'dark'"
									xmlns="http://www.w3.org/2000/svg"
									width="22"
									height="22"
									viewBox="0 0 22 22"
									class="text-text-primary"
									fill="none">
									<path d="M0 0H18C20.2091 0 22 1.79086 22 4V22L0 0Z" fill="currentColor" />
									<path
										d="M20.221 3.246L18.975 2L14.323 6.652L12.246 4.575L11 5.821L14.323 9.144L20.221 3.246Z"
										fill="#0c0d0f" />
								</svg>
								<svg
									v-else
									xmlns="http://www.w3.org/2000/svg"
									width="22"
									height="22"
									viewBox="0 0 22 22"
									class="text-text-primary"
									fill="none">
									<path d="M0 0H18C20.2091 0 22 1.79086 22 4V22L0 0Z" fill="currentColor" />
									<path
										d="M20.221 3.246L18.975 2L14.323 6.652L12.246 4.575L11 5.821L14.323 9.144L20.221 3.246Z"
										fill="#f7f7fa" />
								</svg>
							</div>
						</div>
					</template>
					<template v-else-if="type === 'confirm'">
						<slot></slot>
					</template>
					<template v-else-if="type === 'alert'">
						<div class="py-[16px]">
							<slot></slot>
						</div>
					</template>
				</div>
			</div>
			<div
				:class="{ [footerClass]: footerClass }"
				class="dialog-footer border-0 border-t border-border-gutter py-[12px] px-[24px] ph:px-[16px]">
				<slot name="footer" v-if="$slots.footer"></slot>
				<template v-else>
					<div v-if="type === 'alert'" class="flex items-center justify-between">
						<Button
							size="large"
							class="mr-[12px] w-[48%] text-style-medium-500 border-border-strong"
							@click="handleCancel">
							{{ cancelText || t('pay.text7') }}
						</Button>
						<Button
							size="large"
							type="secondary"
							class="w-[48%] text-style-medium-500"
							:class="[
								confirmClass,
								props.confirmDisable
									? '!bg-background-disabled !text-text-disabled !cursor-not-allowed'
									: confirmLoading
										? 'opacity-90 pointer-events-none cursor-not-allowed'
										: ''
							]"
							@click="handleConfirm">
							{{ confirmText || t('pay.text8') }}
							<svg
								v-if="confirmLoading"
								class="w-[16px] animate-spin"
								xmlns="http://www.w3.org/2000/svg"
								xmlns:xlink="http://www.w3.org/1999/xlink"
								viewBox="0 0 512 512">
								<path
									d="M320 146s24.36-12-64-12a160 160 0 1 0 160 160"
									fill="none"
									stroke="currentColor"
									stroke-linecap="round"
									stroke-miterlimit="10"
									stroke-width="32"></path>
								<path
									fill="none"
									stroke="currentColor"
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="32"
									d="M256 58l80 80l-80 80"></path>
							</svg>
						</Button>
					</div>
					<div v-else class="flex items-center justify-end">
						<Button
							size="large"
							class="mr-[12px] min-w-[88px] text-style-medium-500"
							@click="handleCancel">
							{{ cancelText || t('pay.text7') }}
						</Button>
						<Button
							size="large"
							type="secondary"
							class="min-w-[88px] text-style-medium-500"
							:class="[
								confirmClass,
								props.confirmDisable
									? '!bg-background-disabled !text-text-disabled !cursor-not-allowed'
									: confirmLoading
										? 'opacity-90 pointer-events-none cursor-not-allowed'
										: ''
							]"
							@click="handleConfirm">
							{{ confirmText || t('pay.text8') }}
							<svg
								v-if="confirmLoading"
								class="w-[16px] animate-spin"
								xmlns="http://www.w3.org/2000/svg"
								xmlns:xlink="http://www.w3.org/1999/xlink"
								viewBox="0 0 512 512">
								<path
									d="M320 146s24.36-12-64-12a160 160 0 1 0 160 160"
									fill="none"
									stroke="currentColor"
									stroke-linecap="round"
									stroke-miterlimit="10"
									stroke-width="32"></path>
								<path
									fill="none"
									stroke="currentColor"
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="32"
									d="M256 58l80 80l-80 80"></path>
							</svg>
						</Button>
					</div>
				</template>
			</div>
		</div>
	</div>
</template>

<style scoped lang="scss">
.fade-enter-active,
.fade-leave-active {
	transition: all 0.35s;
}

.fade-enter-from,
.fade-leave-to {
	opacity: 0;
}

.up-enter-active,
.up-leave-active {
	transition: all 0.35s;
}

.up-enter-from,
.up-leave-to {
	opacity: 0;
	transform: translate3d(-50%, 100px, 0);
}
</style>
