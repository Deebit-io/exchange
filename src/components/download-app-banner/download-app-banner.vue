<script setup lang="ts">
import logoSmallBlack from '@/assets/logo-download.svg'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { computed } from 'vue'
const appStore = useAppStore()
const { ios } = useWindowResize()

const handleDownload = () => {
	if (ios.value) {
		appStore.handleToDownloadApp(1, 1)
	} else {
		appStore.handleToDownloadApp(2, 1)
	}
}
const isFromApp = computed(() => {
	return appStore.isFromApp
})

const { t } = useI18n()
</script>

<template>
	<div
		v-if="!isFromApp"
		class="w-full px-4 py-3 flex bg-always-black border-b-[1px] border-solid border-always-w12 justify-between">
		<div class="flex">
			<img class="w-10 h-10" :src="logoSmallBlack" alt="" />
			<div class="flex-1 pl-2.5">
				<div class="text-style-medium-700 text-always-white">Deebit APP</div>
				<div class="text-style-small-400 text-always-white mt-0.5">{{ $t('home.text209') }}</div>
			</div>
		</div>
		<div class="flex h-10 items-center">
			<div
				@click="handleDownload"
				class="bg-text-brand px-3 text-center min-w-[90px] py-1.5 text-style-medium-500 text-always-black rounded-full">
				{{ t('my.text237') }}
			</div>
		</div>
	</div>
</template>

<style scoped lang="scss"></style>
