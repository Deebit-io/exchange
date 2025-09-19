<script setup lang="ts">
import paySideBar from '@/views/pay/components/pay-side-bar.vue'
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()
</script>

<template>
	<div class="flex ph:h-full pd:h-full">
		<pay-side-bar v-if="appStore.mq === 'web'"></pay-side-bar>
		<div :class="appStore.mq === 'web' ? 'flex-1 flex justify-center pl-8 pr-6' : 'flex-1 w-full'">
			<router-view class="w-full"></router-view>
		</div>
	</div>
</template>

<style scoped lang="scss"></style>
