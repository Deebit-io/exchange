<template>
	<n-checkbox
		class="base-checkbox"
		:focusable="false"
		:class="{ isCheckbox: isCheckbox }"
		v-bind="$attrs">
		<slot></slot>
	</n-checkbox>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

// 定义接收的属性
const props = defineProps({
	isCheckbox: {
		type: Boolean,
		default: false
	}
})
</script>

<style lang="scss" scoped>
.isCheckbox {
	:deep(.n-checkbox-box__border) {
		border: 2px solid red !important;
	}
}
.base-checkbox {
	:deep(.check-icon) {
		fill: var(--color-text-inverse-primary) !important;
	}
	&.n-checkbox--checked {
		:deep(.n-checkbox__label) {
			color: var(--color-text-primary);
		}
	}
}
</style>
