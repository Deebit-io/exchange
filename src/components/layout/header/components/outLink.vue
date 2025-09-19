<template>
	<a v-bind="$attrs" :href="to" v-if="to && to.startsWith('http')"><slot></slot></a>
	<router-link :to="to || ''" v-bind="$attrs" v-else><slot></slot></router-link>
</template>

<script setup lang="ts">
defineProps({
	to: String
})
</script>

<style scoped></style>
