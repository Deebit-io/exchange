<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
import { useWindowResize } from '@/hooks/useWindowResize'
const { isPh } = useWindowResize()
const router = useRouter()
const goMarket = () => {
	router.push({ path: '/market' })
}

const currentUrl = ref(window.location.origin + '/download')
const opacity = ref(0)
const translateX = ref(0)
const onScroll = () => {
	const scrollTop = document.documentElement.scrollTop || document.body.scrollTop
	const windowHeight = document.documentElement.clientHeight || document.body.clientHeight
	const height = document.querySelector('.content').offsetHeight - 200
	const offsetTop = document.querySelector('.content').offsetTop
	if (scrollTop + windowHeight > offsetTop && scrollTop < offsetTop + height) {
		const percent = (scrollTop + windowHeight - offsetTop) / height
		if (percent > 1) {
			opacity.value = 1
			translateX.value = 0
		} else {
			opacity.value = percent
			translateX.value = (100 - percent * 100) * 4
		}
	}
}

// const handleToTV = () => {
// 	open('https://www.tradingview.com/symbols/BTCUSD/')
// }

onMounted(() => {
	window.addEventListener('scroll', onScroll)
})
onUnmounted(() => {
	window.removeEventListener('scroll', onScroll)
})
</script>
<template>
	<div class="flex mt-[232px] pd:mt-[120px] mb-40 w-full content overflow-hidden" v-if="!isPh">
		<div
			class="web:min-w-[760px] w-[760px] h-[435px] mr-24 pd:mr-[30px] overflow-hidden relative"
			:style="{ opacity: opacity, transform: `translateX(-${translateX}px)` }">
			<img
				src="@/assets/img/home/start-trade.png"
				class="min-w-[760px] w-[760px] right-0 absolute top-0" />
		</div>
		<div
			v-if="appStore.mq === 'web'"
			:style="{ opacity: opacity, transform: `translateX(${translateX}px)` }">
			<h1 class="text-style-h-1-700 text-text-primary">{{ t(`home.text97`) }}</h1>
			<div class="text-style-body-500 text-text-tertiary mt-4">
				{{ t(`home.text98`) }}
				<a
					:href="'https://www.tradingview.com/symbols/BTCUSD/'"
					target="_blank"
					class="cursor-pointer underline">
					btc chart
				</a>
				。
			</div>
			<div class="flex my-[60px] w-[500px]">
				<img
					src="@/assets/img/home/ios_dark.svg"
					v-if="theme.value === 'dark'"
					class="mr-4 cursor-pointer"
					@click="appStore.handleToDownloadApp(1, 1)" />
				<img
					src="@/assets/img/home/ios_light.svg"
					v-else
					class="mr-4 cursor-pointer"
					@click="appStore.handleToDownloadApp(1, 1)" />
				<img
					src="@/assets/img/home/android_dark.svg"
					v-if="theme.value === 'dark'"
					class="mr-4 cursor-pointer"
					@click="appStore.handleToDownloadApp(2, 1)" />
				<img
					src="@/assets/img/home/android_light.svg"
					v-else
					class="mr-4 cursor-pointer"
					@click="appStore.handleToDownloadApp(2, 1)" />
				<n-popover raw trigger="hover" :show-arrow="false" placement="bottom-end">
					<template #trigger>
						<img
							src="@/assets/img/home/code_dark.svg"
							v-if="theme.value === 'dark'"
							class="cursor-pointer !w-16 !h-16" />
						<img src="@/assets/img/home/code_light.svg" v-else class="cursor-pointer !w-16 !h-16" />
					</template>
					<div class="p-4 bg-[#F7F7FA] rounded-xl text-center">
						<div class="text-style-medium-500 text-[#0C0D0F] mb-3">
							{{ t(`home.text31`) }}
						</div>
						<div class="p-3 bg-always-white rounded-lg flex items-center justify-center">
							<n-qr-code :value="currentUrl" :size="142" :padding="0" />
						</div>
					</div>
				</n-popover>
			</div>
			<div
				@click="goMarket"
				class="w-[220px] px-4 py-[15px] rounded-lg home_button h-[50px] bg-text-brand text-style-medium-700 text-[#000]">
				{{ t(`home.text99`) }}
			</div>
		</div>
		<div
			class="min-w-[390px]"
			v-else
			:style="{ opacity: opacity, transform: `translateX(${translateX}px)` }">
			<h2 class="text-style-h-2-700 text-text-primary">{{ t(`home.text97`) }}</h2>
			<div class="text-style-body-500 text-text-tertiary mt-4">
				{{ t(`home.text98`) }}
			</div>
			<div class="flex mt-[60px]">
				<img
					src="@/assets/img/home/ios_dark.svg"
					v-if="theme.value === 'dark'"
					class="mr-4 cursor-pointer h-[50px]"
					@click="appStore.handleToDownloadApp(1, 1)" />
				<img
					src="@/assets/img/home/ios_light.svg"
					v-else
					class="mr-4 cursor-pointer h-[50px]"
					@click="appStore.handleToDownloadApp(1, 1)" />
				<img
					src="@/assets/img/home/android_dark.svg"
					v-if="theme.value === 'dark'"
					class="mr-4 cursor-pointer h-[50px]"
					@click="appStore.handleToDownloadApp(2, 1)" />
				<img
					src="@/assets/img/home/android_light.svg"
					v-else
					class="mr-4 cursor-pointer h-[50px]"
					@click="appStore.handleToDownloadApp(2, 1)" />
			</div>
			<div class="flex mt-4">
				<n-popover raw trigger="hover" :show-arrow="false" placement="bottom-end">
					<template #trigger>
						<img
							src="@/assets/img/home/code_dark.svg"
							v-if="theme.value === 'dark'"
							class="cursor-pointer w-[50px] mr-4" />
						<img
							src="@/assets/img/home/code_light.svg"
							v-else
							class="cursor-pointer w-[50px] mr-4" />
					</template>
					<div class="p-4 bg-[#F7F7FA] rounded-xl text-center">
						<div class="text-style-medium-500 text-[#0C0D0F] mb-3">
							{{ t(`home.text31`) }}
						</div>
						<div class="p-3 bg-always-white rounded-lg">
							<n-qr-code :value="currentUrl" :size="142" :padding="0" />
						</div>
					</div>
				</n-popover>
				<div
					@click="goMarket"
					class="w-[220px] px-4 py-[15px] rounded-lg home_button h-[50px] bg-text-brand text-style-medium-700 text-[#000]">
					{{ t(`home.text99`) }}
				</div>
			</div>
		</div>
	</div>
	<div class="mt-[100px] w-[100%] content" v-else>
		<h3 class="text-style-h-3-700 text-text-primary px-4">{{ t(`home.text97`) }}</h3>
		<div class="text-style-body-500 text-text-tertiary mt-4 px-4">
			{{ t(`home.text98`) }}
		</div>
		<div class="pr-[30px] mt-10">
			<img src="@/assets/img/home/start-trade.png" class="w-[100%]" />
		</div>
		<div class="flex mt-8 mx-4">
			<img
				src="@/assets/img/home/ios_dark.svg"
				v-if="theme.value === 'dark'"
				class="mr-4 cursor-pointer w-[142px] h-[51px]"
				@click="appStore.handleToDownloadApp(1, 1)" />
			<img
				src="@/assets/img/home/ios_light.svg"
				v-else
				class="mr-4 cursor-pointer w-[142px] h-[51px]"
				@click="appStore.handleToDownloadApp(1, 1)" />
			<img
				src="@/assets/img/home/android_dark.svg"
				v-if="theme.value === 'dark'"
				class="cursor-pointer w-[157px] h-[51px]"
				@click="appStore.handleToDownloadApp(2, 1)" />
			<img
				src="@/assets/img/home/android_light.svg"
				v-else
				class="cursor-pointer w-[157px] h-[51px]"
				@click="appStore.handleToDownloadApp(2, 1)" />
		</div>
		<div class="flex mt-4 mx-4">
			<n-popover raw trigger="hover" :show-arrow="false" placement="bottom-start">
				<template #trigger>
					<img
						src="@/assets/img/home/code_dark.svg"
						v-if="theme.value === 'dark'"
						class="cursor-pointer !w-[50px] !h-[50px]" />
					<img
						src="@/assets/img/home/code_light.svg"
						v-else
						class="cursor-pointer !w-[50px] !h-[50px]" />
				</template>
				<div class="p-4 bg-[#F7F7FA] rounded-xl text-center">
					<div class="text-style-medium-500 text-[#0C0D0F] mb-3">
						{{ t(`home.text31`) }}
					</div>
					<div class="p-3 bg-always-white rounded-lg">
						<n-qr-code :value="currentUrl" :size="142" :padding="0" />
					</div>
				</div>
			</n-popover>
			<div
				@click="goMarket"
				class="w-[220px] px-4 py-[15px] ml-3 rounded-lg home_button h-[50px] bg-text-brand text-style-medium-700 text-[#000]">
				{{ t(`home.text99`) }}
			</div>
		</div>
	</div>
</template>
<style lang="scss" scoped></style>
