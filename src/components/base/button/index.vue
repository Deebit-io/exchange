<template>
	<button
		class="flex justify-center items-center rounded-full"
		v-bind="$attrs"
		:class="[sizeClass, typeClass, disabledClass, { ' w-full': block }]"
		@click="onClick">
		<slot></slot>
	</button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
const props = defineProps({
	type: {
		type: String,
		default: ''
	},
	size: {
		type: String,
		default: ''
	},
	loading: {
		type: Boolean,
		default: false
	},
	ghost: {
		type: Boolean,
		default: false
	},
	disabled: {
		type: Boolean,
		default: false
	},
	block: {
		type: Boolean,
		default: false
	},
	openStop: {
		type: Boolean,
		default: false
	}
})

const sizeClass = computed(() => {
	if (props.type === 'link' && props.size === 'large') {
		return 'text-style-medium-400'
	} else if (props.type === 'link' && props.size === 'small') {
		return 'text-style-small-400'
	} else if (props.size === 'big') {
		return 'min-w-[160px] h-[56px] px-6 py-4 text-style-body-500'
	} else if (props.size === 'large') {
		return 'h-[40px] px-[16px] text-style-medium-500'
	} else if (props.size === 'small') {
		return 'h-[24px] px-[8px] text-style-small-500'
	} else {
		return 'h-[32px] px-[10px] text-style-medium-500'
	}
})
const disabledClass = computed(() => {
	if (props.disabled && props.type === 'link') {
		return '!text-link-disabled !cursor-not-allowed'
	} else if (props.disabled) {
		return '!bg-background-disabled !text-text-disabled !cursor-not-allowed'
	} else {
		return ''
	}
})
const typeClass = computed(() => {
	if (props.type === 'buy' || props.type === 'success') {
		return 'bg-function-buy hover:bg-function-buy-hover text-always-white'
	} else if (props.type === 'sell' || props.type === 'error') {
		return 'bg-function-sell hover:bg-function-sell-hover text-always-white'
	} else if (props.type === 'primary') {
		return 'bg-function-brand hover:bg-function-brand-hover text-always-white'
	} else if (props.type === 'secondary') {
		return 'bg-background-inverse-primary hover:bg-background-inverse-disabled text-text-inverse-primary hover:text-text-inverse-secondary'
	} else if (props.type === 'link') {
		return 'text-link-default hover:text-link-hover'
	} else if (props.type === 'strong') {
		return 'border border-border-strong text-text-primary hover:text-text-secondary'
	} else if (props.type === 'ghost') {
		return 'border border-text-primary text-text-primary hover:border-border-strong'
	} else if (props.type === 'inverse') {
		return 'bg-background-primary hover:bg-border-strong hover:text-text-inverse-tertiary text-text-primary'
	} else {
		return 'bg-background-tertiary hover:bg-border-strong hover:text-text-inverse-tertiary text-text-primary'
	}
})

const emits = defineEmits(['click'])

const onClick = (e: Event) => {
	if (props.loading || props.disabled) {
		return
	}
	if (!props.openStop && e?.preventDefault && e?.stopPropagation) {
		e.preventDefault()
		e.stopPropagation()
	}
	emits('click')
}
</script>

<style lang="scss" scoped></style>
