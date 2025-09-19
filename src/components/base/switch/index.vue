<template>
	<n-switch class="base-switch" v-bind="$attrs">
		<slot></slot>
	</n-switch>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped>
.base-switch {
	:deep(.n-switch__button) {
		background-color: var(--color-text-inverse-primary);
	}
}
</style>
