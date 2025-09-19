<template>
	<div class="flex" :class="[textSize, textType, disabledCss]" @click="onChange">
		<div class="mt-0.5 mr-2" :class="[iconSize, iconType, props.id === modelValue ? iconBg : '']">
			<base-icon name="trade/right" :size="14" v-if="props.id === modelValue"></base-icon>
		</div>
		<slot></slot>
	</div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import BaseIcon from '@/components/base/icon/index.vue'
const props = defineProps({
	id: {
		type: [String, Number],
		default: ''
	},
	modelValue: {
		type: [String, Number],
		default: ''
	},
	type: {
		type: String,
		default: ''
	},
	size: {
		type: String,
		default: ''
	},
	disabled: {
		type: Boolean,
		default: false
	}
})
const iconSize = computed(() => {
	return 'w-4 h-4 min-w-4 rounded-lg border'
})
const iconType = computed(() => {
	if (props.type === 'green') {
		return 'border-text-success'
	} else {
		return 'border-text-primary'
	}
})
const iconBg = computed(() => {
	if (props.type === 'green') {
		return 'bg-text-success'
	} else {
		return 'bg-text-primary'
	}
})
const textSize = computed(() => {
	return 'text-style-medium-400'
})
const textType = computed(() => {
	if (props.type === 'green') {
		return 'text-text-success'
	} else {
		return 'text-text-primary'
	}
})
const disabledCss = computed(() => {
	if (props.disabled) {
		return 'cursor-not-allowed'
	} else {
		return 'cursor-pointer'
	}
})
const emits = defineEmits(['update:modelValue'])
const onChange = () => {
	emits('update:modelValue', props.id)
}
</script>

<style lang="scss" scoped></style>
