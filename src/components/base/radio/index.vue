<template>
	<n-radio class="base-radio" :focusable="false" v-bind="$attrs">
		<slot></slot>
	</n-radio>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped>
.base-radio {
	--n-box-shadow-active: inset 0 0 0 1px #fff !important;
	--n-box-shadow-hover: inset 0 0 0 1px #fff !important;
	--n-box-shadow-focus: inset 0 0 0 1px #fff !important;
}
</style>
