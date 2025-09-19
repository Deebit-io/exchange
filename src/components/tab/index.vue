<script setup lang="ts">
import Icon from '@/components/base/icon/index.vue'
import { useI18n } from 'vue-i18n'
import { computed, ref, watch, toRefs } from 'vue'
import { useScroll } from '@vueuse/core'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
const route = useRoute()
const router = useRouter()
const el = document.getElementById('app')
const smooth = ref(false)
const behavior = computed(() => (smooth.value ? 'smooth' : 'auto'))
const { x, y, isScrolling, arrivedState, directions } = useScroll(el, { behavior })
const { left, right, top, bottom } = toRefs(arrivedState)
const { left: toLeft, right: toRight, top: toTop, bottom: toBottom } = toRefs(directions)
const { t } = useI18n()
const userStore = useUserStore()
const isTrader = computed(() => (userStore.isLogin ? userStore.isTrader : false))
const tabList = computed(() => {
	return [
		{
			label: t('community.text33'),
			name: 'Home',
			icon: 'tab/home',
			path: '/'
		},
		{
			label: t('home.text2'),
			name: 'market',
			icon: 'tab/market',
			path: '/market'
		},
		{
			label: t('my.text7'),
			name: 'trade',
			icon: 'tab/trade',
			path: '/futures/BTC-USDT',
			// 当前页的时候是否隐藏
			hide: true
		},
		{
			label: t('home.text9'),
			name: 'copy',
			icon: 'tab/copy',
			path: isTrader.value ? `/trader/${userStore.traderInfo?.id}/overview` : '/copy-trade'
		},
		{
			label: t('home.text22'),
			name: 'assets',
			icon: 'tab/assets',
			path: '/my/assets/overview'
		}
	]
})
const scrollShow = ref(false)
watch([toTop, toBottom], () => {
	if (toTop.value) {
		scrollShow.value = true
	} else if (toBottom.value) {
		scrollShow.value = false
	}
})
const alwaysList = ['/futures', '/stFuture']
const alwaysHideList = ['/trader-detail/']
const show = computed(() => {
	if (alwaysHideList.find((item) => route.path.startsWith(item))) {
		return false
	}
	if (alwaysList.find((item) => route.path.startsWith(item))) {
		return true
	}
	return scrollShow.value
})
const tabClick = (item: any) => {
	showTradeMenu.value = false
	if (item.name === 'trade') {
		toggleMenu()
	} else {
		router.push(item.path)
	}
}
const options = computed(() => {
	return [
		{ label: t('home.text9'), id: 1, path: '/copy-trade' },
		// { label: t('home.text5'), id: 2, path: '/stFuture/BTC-USDT' },
		{ label: t('home.text7'), id: 3, path: '/futures/BTC-USDT' },
		{ label: t('convert.text1'), id: 4, path: '/convert' }
	]
})
const showTradeMenu = ref(false)
const toggleMenu = () => {
	showTradeMenu.value = !showTradeMenu.value
}
</script>
<template>
	<div class="flex items-center justify-between" :class="[show ? 'fade-in' : 'fade-out']">
		<div
			v-for="item in tabList"
			:key="item.name"
			class="py-[10px] hover:text-text-primary"
			:class="
				(
					route.path === '/'
						? item.path === '/'
						: route.path.includes(item.path) && item.path !== '/'
				)
					? 'text-text-primary'
					: 'text-text-tertiary'
			"
			@click="tabClick(item)">
			<div class="flex justify-center items-center h-[20px]">
				<Icon :name="item.icon" :size="20" />
			</div>
			<div class="text-[12px] h-[14px] leading-[14px] text-center">
				{{ item.label }}
			</div>
		</div>
	</div>
	<div v-if="showTradeMenu" class="fixed top-0 left-0 right-0 bottom-0 z-[9999999]">
		<div class="fixed top-0 left-0 right-0 bottom-0 bg-background-mask" @click="toggleMenu"></div>
		<div class="absolute bottom-[100px] left-0 right-0 z-[10]">
			<div class="relative overflow-hidden">
				<div class="bg-background-primary-m rounded-[14px] p-3 mx-4">
					<div
						v-for="item in options"
						:key="item.id"
						@click="tabClick(item)"
						class="p-3 text-text-primary flex items-center">
						<svg
							v-if="item.id === 1"
							class="stroke-text-primary"
							xmlns="http://www.w3.org/2000/svg"
							width="20"
							height="20"
							viewBox="0 0 20 20"
							fill="none">
							<path
								d="M5.80556 16.6654H17.5V3.33203H5.80556V4.7487M5.80556 16.6654V4.7487M5.80556 16.6654L2.5 5.69314L5.80556 4.7487M9.58333 9.16536L10.8333 7.58203L12.5 9.16536L14.1667 7.10981M9.16667 13.7209H14.1667"
								stroke="currentColor"
								stroke-width="1.66667"
								stroke-linecap="round"
								stroke-linejoin="round" />
						</svg>
						<svg
							v-if="item.id === 2"
							class="stroke-text-primary"
							xmlns="http://www.w3.org/2000/svg"
							width="20"
							height="20"
							viewBox="0 0 20 20"
							fill="none">
							<path
								d="M16.2499 13.75V5C16.2499 4.50272 16.0523 4.02581 15.7007 3.67417C15.3491 3.32254 14.8721 3.125 14.3749 3.125H3.74986M3.74986 3.125C3.25258 3.125 2.77581 3.32254 2.42417 3.67417C2.07254 4.02581 1.875 4.50272 1.875 5C1.875 5.78125 2.5 6.25 2.5 6.25M3.74986 3.125C4.24715 3.125 4.72419 3.32254 5.07582 3.67417C5.42746 4.02581 5.625 4.50272 5.625 5V15C5.625 15.4973 5.82254 15.9742 6.17417 16.3258C6.52581 16.6775 7.00272 16.875 7.5 16.875M7.5 16.875C7.99728 16.875 8.47419 16.6775 8.82582 16.3258C9.17746 15.9742 9.375 15.4973 9.375 15C9.375 14.2187 8.75 13.75 8.75 13.75H17.5C17.5 13.75 18.125 14.2187 18.125 15C18.125 15.4973 17.9275 15.9742 17.5758 16.3258C17.2242 16.6775 16.7473 16.875 16.25 16.875H7.5ZM8.96703 9.16656L10.217 7.58322L11.8837 9.16656L13.5504 7.111"
								stroke="currentColor"
								stroke-width="1.66944"
								stroke-linecap="round"
								stroke-linejoin="round" />
						</svg>
						<svg
							v-if="item.id === 3"
							class="stroke-text-primary"
							xmlns="http://www.w3.org/2000/svg"
							width="20"
							height="20"
							viewBox="0 0 20 20"
							fill="none">
							<path
								d="M16.2499 13.75V5C16.2499 4.50272 16.0523 4.02581 15.7007 3.67417C15.3491 3.32254 14.8721 3.125 14.3749 3.125H3.74986M3.74986 3.125C3.25258 3.125 2.77581 3.32254 2.42417 3.67417C2.07254 4.02581 1.875 4.50272 1.875 5C1.875 5.78125 2.5 6.25 2.5 6.25M3.74986 3.125C4.24715 3.125 4.72419 3.32254 5.07582 3.67417C5.42746 4.02581 5.625 4.50272 5.625 5V15C5.625 15.4973 5.82254 15.9742 6.17417 16.3258C6.52581 16.6775 7.00272 16.875 7.5 16.875M10.625 11.0293H12.7083C12.9861 11.0293 13.6137 11.0543 13.6137 9.79425C13.6137 8.5342 12.8472 8.52926 12.7083 8.52926H8.95829C8.68051 8.52926 8.12495 8.27926 8.12495 7.27926C8.12495 6.27926 8.68051 6.02926 8.95829 6.02926H10.625M10.625 11.0293H8.54162M10.625 11.0293V12.9561M13.125 6.02926H10.625M10.625 6.02926V3.91907M7.5 16.875C7.99728 16.875 8.47419 16.6775 8.82582 16.3258C9.17746 15.9742 9.375 15.4973 9.375 15C9.375 14.2187 8.75 13.75 8.75 13.75H17.5C17.5 13.75 18.125 14.2187 18.125 15C18.125 15.4973 17.9275 15.9742 17.5758 16.3258C17.2242 16.6775 16.7473 16.875 16.25 16.875H7.5Z"
								stroke="currentColor"
								stroke-width="1.66944"
								stroke-linecap="round"
								stroke-linejoin="round" />
						</svg>
						<svg
							v-if="item.id === 4"
							class="stroke-text-primary"
							xmlns="http://www.w3.org/2000/svg"
							width="20"
							height="20"
							viewBox="0 0 20 20"
							fill="none">
							<g clip-path="url(#clip0_34042_182935)">
								<path
									d="M8.75 15.418L6.25 17.918L3.75 15.418"
									stroke="currentColor"
									stroke-width="1.66667"
									stroke-linecap="round"
									stroke-linejoin="round" />
								<path
									d="M6.25 5.41797V17.918"
									stroke="currentColor"
									stroke-width="1.66667"
									stroke-linecap="round"
									stroke-linejoin="round" />
								<path
									d="M11.25 4.58203L13.75 2.08203L16.25 4.58203"
									stroke="currentColor"
									stroke-width="1.66667"
									stroke-linecap="round"
									stroke-linejoin="round" />
								<path
									d="M13.75 14.582V2.08203"
									stroke="currentColor"
									stroke-width="1.66667"
									stroke-linecap="round"
									stroke-linejoin="round" />
							</g>
							<defs>
								<clipPath id="clip0_34042_182935">
									<rect width="20" height="20" fill="white" />
								</clipPath>
							</defs>
						</svg>
						<div class="text-style-medium-500 ml-[14px]">{{ item.label }}</div>
					</div>
				</div>
				<div>
					<div
						class="absolute bottom-[0] left-[50%] translate-x-[-70px] bg-background-mask h-[19px] w-[140px]"></div>
					<svg
						class="absolute bottom-[0px] h-[20px] left-[50%] translate-x-[-80px] text-background-primary-m"
						xmlns="http://www.w3.org/2000/svg"
						width="160"
						height="20"
						viewBox="0 0 160 20"
						fill="none">
						<path
							fill-rule="evenodd"
							clip-rule="evenodd"
							d="M80 0H10C4.47715 0 0 4.47715 0 10C0 15.5228 4.47716 20 10 20H30.4636C38.682 20 46.0267 15.3942 52.312 10.0993C59.7927 3.79728 69.4529 0 80 0ZM80 0C90.5471 0 100.207 3.79728 107.688 10.0993C113.973 15.3942 121.318 20 129.536 20H150C155.523 20 160 15.5228 160 10C160 4.47715 155.523 0 150 0H80Z"
							fill="currentColor" />
					</svg>
				</div>
			</div>
			<div
				class="w-[70px] h-[70px] absolute bottom-[-55px] left-[50%] translate-x-[-50%] flex items-center justify-center">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="42"
					height="42"
					viewBox="0 0 42 42"
					fill="none"
					@click="toggleMenu">
					<path
						d="M0 21C0 9.40202 9.40202 0 21 0C32.598 0 42 9.40202 42 21C42 32.598 32.598 42 21 42C9.40202 42 0 32.598 0 21Z"
						fill="#161618" />
					<path
						d="M15.8001 17.9501C15.4039 17.5538 15.4039 16.9112 15.8001 16.5149L16.5176 15.7972C16.9138 15.4009 17.5562 15.4009 17.9524 15.7972L21 18.8456L24.0476 15.7972C24.4438 15.4009 25.0862 15.4009 25.4824 15.7972L26.1999 16.5149C26.5961 16.9112 26.5961 17.5538 26.1999 17.9501L23.1523 20.9985L26.2028 24.0499C26.5991 24.4462 26.5991 25.0888 26.2028 25.4851L25.4854 26.2028C25.0892 26.5991 24.4468 26.5991 24.0506 26.2028L21 23.1514L17.9494 26.2028C17.5532 26.5991 16.9108 26.5991 16.5146 26.2028L15.7972 25.4851C15.4009 25.0888 15.4009 24.4462 15.7972 24.0499L18.8477 20.9985L15.8001 17.9501Z"
						fill="#F7F7FA" />
				</svg>
			</div>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.fade-in {
	display: flex;
	animation: fadeIn 0.3s linear;
}
.fade-out {
	display: none;
}
@keyframes fadeIn {
	from {
		opacity: 0.2;
	}
	to {
		opacity: 1;
	}
}
@keyframes fadeOut {
	from {
		opacity: 1;
	}
	to {
		opacity: 0.5;
	}
}
</style>
