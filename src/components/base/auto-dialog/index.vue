<template>
	<n-modal
		class="text-t-1"
		:class="contentHidden && 'overflow-hidden'"
		v-if="isWeb"
		:show="modelValue"
		:on-mask-click="onClose">
		<div
			class="bg-background-primary rounded flex flex-col border border-border-subtle"
			:class="[isWeb ? 'w-[400px]' : width === '100%' ? 'mx-[8px]' : '!w-[95%] max-w-[400px]']"
			:style="{ width: width, height: height }">
			<div
				class="flex justify-between items-center text-text-primary"
				:class="[isWeb ? 'p-[24px]' : 'p-[16px]']"
				v-if="showHeader">
				<div class="text-style-h-5-700">{{ title }}</div>
				<base-icon name="close" class="text-text-tertiary" :size="24" @click="onClose" />
			</div>
			<div class="flex-1">
				<slot></slot>
			</div>
			<div
				v-if="showFooter && !leftFooter"
				class="px-[24px] pdph:px-4 flex items-center gap-[12px]"
				:class="[isShowBorder ? 'border-t border-border-subtle h-[64px]' : 'h-[72px]']">
				<base-button v-if="cancelShow" block size="large" type="strong" @click="onClose">
					{{ cancelText || t('pay.text7') }}
				</base-button>
				<base-button
					block
					size="large"
					:type="comfirmType"
					:disabled="comfirmDisabled"
					@click="onConfirm">
					{{ comfirmText }}
				</base-button>
			</div>
			<div
				v-if="showFooter && leftFooter"
				class="px-[24px] pdph:px-4 flex items-center justify-end gap-[12px]"
				:class="[isShowBorder ? 'border-t border-border-subtle h-[64px]' : 'h-[72px]']">
				<base-button v-if="cancelShow" size="large" class="w-[92px]" @click="onClose">
					{{ cancelText || t('pay.text7') }}
				</base-button>
				<base-button
					size="large"
					class="w-[92px]"
					:type="comfirmType"
					:disabled="comfirmDisabled"
					@click="onConfirm">
					{{ comfirmText }}
				</base-button>
			</div>
		</div>
	</n-modal>

	<n-drawer v-else :show="modelValue" height="auto" placement="bottom">
		<section class="flex flex-col justify-between max-h-screen">
			<n-flex justify="space-between" class="p-6 pb-4">
				<p class="text-style-h-5-700 text-text-primary">{{ title }}</p>
				<base-icon
					@click="onClose"
					:size="24"
					name="common/close"
					class="cursor-pointer text-text-tertiary absolute right-6 top-6" />
			</n-flex>
			<div class="flex-1 min-h-0 overflow-auto"><slot></slot></div>
			<div class="flex px-6 py-3 border-t border-border-strong">
				<base-button size="large" class="flex-1 mr-3" @click="onClose">
					{{ cancelText || t('pay.text7') }}
				</base-button>
				<base-button
					size="large"
					@click="onConfirm"
					class="flex-1"
					type="secondary"
					:disabled="comfirmDisabled">
					{{ comfirmText }}
				</base-button>
			</div>
		</section>
	</n-drawer>
</template>

<script lang="ts" setup>
import BaseButton from '../button/index.vue'
import BaseIcon from '../icon/index.vue'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const { t } = useI18n()

defineProps({
	modelValue: {
		type: Boolean,
		default: false
	},
	title: {
		type: String,
		default: ''
	},
	cancelShow: {
		type: Boolean,
		default: true
	},
	cancelText: {
		type: String,
		default: ''
	},
	comfirmType: {
		type: String,
		default: ''
	},
	comfirmText: {
		type: String,
		default: ''
	},
	comfirmDisabled: {
		type: Boolean,
		default: false
	},
	width: {
		type: String,
		default: '400px'
	},
	height: {
		type: String,
		default: ''
	},
	showFooter: {
		type: Boolean,
		default: true
	},
	showHeader: {
		type: Boolean,
		default: true
	},
	contentHidden: {
		type: Boolean,
		default: true
	},
	leftFooter: {
		type: Boolean,
		default: false
	},
	// 是否显示分隔线
	isShowBorder: {
		type: Boolean,
		default: true
	}
})

const emits = defineEmits(['update:modelValue', 'close', 'comfirm'])

const onClose = () => {
	emits('update:modelValue', false)
	emits('close')
}

const onConfirm = () => {
	emits('update:modelValue', false)
	emits('comfirm')
}
</script>
<style lang="scss" scoped></style>
