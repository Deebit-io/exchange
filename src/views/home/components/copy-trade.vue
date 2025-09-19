<script lang="ts" setup>
import { ref, onMounted, provide } from 'vue'
import 'swiper/swiper-bundle.css'
import { Swiper, SwiperSlide } from 'swiper/vue'
import SwiperCore, { Autoplay } from 'swiper/core'
import { useThemeStore } from '@/store/modules/theme'
import { kolList, isKol } from '@/api/follow'
import TraderItem from '@/views/copy-trade/components/trader-item.vue'
import { useI18n } from 'vue-i18n'
import { useUserStore } from '@/store/modules/user'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isPh } = useWindowResize()
const theme = useThemeStore()
SwiperCore.use([Autoplay])
const { t } = useI18n()
const list = ref([])
const mySwiper = ref(null)
const onSwiper = (swiper: any) => {
	mySwiper.value = swiper
}
const goNext = () => {
	mySwiper.value?.slideNext()
}

const goPrev = () => {
	mySwiper.value?.slidePrev()
}
const getList = () => {
	kolList({
		page: 1,
		pageSize: 10,
		kolType: 1
	}).then((res) => {
		list.value = res.list
	})
}
const isTrader = ref(false)
provide('isTrader', isTrader)
const getIsKol = () => {
	if (useUserStore().traderInfo?.id) {
		isKol().then((res) => {
			isTrader.value = res.count >= 1
		})
	}
}
onMounted(() => {
	getList()
	getIsKol()
})
</script>
<template>
	<div class="web:mt-[130px] pd:mt-2 w-full web:px-6" v-if="!isPh">
		<div
			class="rounded-[40px] pt-[100px] pd:pt-[88px] overflow-hidden"
			:class="{ 'bg-background-inverse-primary': theme.value === 'light' }">
			<h1
				:class="[theme.value === 'dark' ? 'text-text-primary' : ' text-text-inverse-primary']"
				class="w-[700px] text-style-large-700 mx-auto text-center">
				{{ t(`home.text58`) }}
			</h1>
			<div class="mt-6 text-style-body-500 w-[700px] text-center mx-auto text-[#C3C3C7]">
				{{ t(`home.text59`) }}
			</div>
			<div class="mt-[42px] flex justify-center">
				<div class="mr-10 text-center">
					<h3 class="text-style-h-3-700 text-[#F7F7FA]">15,000+</h3>
					<div class="text-style-body-400 text-text-tertiary mt-1">{{ t(`home.text60`) }}</div>
				</div>
				<div class="text-center">
					<h3 class="text-style-h-3-700 text-[#F7F7FA]">6,000,000+</h3>
					<div class="text-style-body-400 text-text-tertiary mt-1">{{ t(`home.text61`) }}</div>
				</div>
			</div>
			<div class="relative px-6 pb-[72px]" v-if="list.length">
				<div
					class="absolute pd:hidden top-0 left-0 w-[162px] h-[323px] z-10 shadow-box shadow-box-left flex justify-center items-center">
					<div
						@click="goPrev"
						class="w-[72px] h-[72px] rounded-[50%] flex items-center justify-center cursor-pointer shadow-box-btn">
						<img src="@/assets/img/home/prev.svg" class="shadow-box-icon" />
						<img src="@/assets/img/home/prev_light.svg" class="shadow-box-icon-light" />
					</div>
				</div>
				<div
					class="absolute pd:hidden top-0 right-0 w-[162px] h-[323px] z-10 shadow-box shadow-box-right flex justify-center items-center">
					<div
						@click="goNext"
						class="w-[72px] h-[72px] rounded-[50%] flex items-center justify-center cursor-pointer shadow-box-btn">
						<img src="@/assets/img/home/next.svg" class="shadow-box-icon" />
						<img src="@/assets/img/home/next_light.svg" class="shadow-box-icon-light" />
					</div>
				</div>
				<!-- 轮播 -->
				<swiper
					slides-per-view="auto"
					:loop="true"
					:onSwiper="onSwiper"
					:autoplay="{ delay: 3000 }"
					class="overflow-hidden mt-[70px]"
					:space-between="32">
					<swiper-slide v-for="(item, index) in list" :key="index" class="!w-[400px]">
						<TraderItem :item="item" :fromHome="true" :isTrader="isTrader" />
					</swiper-slide>
				</swiper>
			</div>
		</div>
	</div>
	<div class="mt-[20px] w-full" v-else>
		<div
			class="rounded-[40px] pt-[80px]"
			:class="{ 'bg-background-inverse-primary': theme.value === 'light' }">
			<h3
				:class="[theme.value === 'dark' ? 'text-text-primary' : ' text-text-inverse-primary']"
				class="text-style-h-3-700 px-4">
				{{ t(`home.text58`) }}
			</h3>
			<div class="mt-6 text-style-body-500 px-4 text-[#C3C3C7]">
				{{ t(`home.text59`) }}
			</div>
			<div class="mt-[42px] flex px-4">
				<div class="mr-3">
					<h5 class="text-style-h-5-700 text-[#F7F7FA]">15,000+</h5>
					<div class="text-style-medium-2-400 text-text-tertiary mt-1">{{ t(`home.text60`) }}</div>
				</div>
				<div class="px-4">
					<h5 class="text-style-h-5-700 text-[#F7F7FA]">6,000,000+</h5>
					<div class="text-style-medium-2-400 text-text-tertiary mt-1">{{ t(`home.text61`) }}</div>
				</div>
			</div>
			<div class="relative px-4 pb-[80px]" v-if="list.length">
				<!-- 轮播 -->
				<swiper
					slides-per-view="auto"
					:loop="true"
					:onSwiper="onSwiper"
					:autoplay="{ delay: 3000 }"
					class="overflow-hidden mt-[40px]"
					:space-between="16">
					<swiper-slide v-for="(item, index) in list" :key="index" class="!w-[300px]">
						<TraderItem :item="item" :isTrader="isTrader" :fromHome="true" />
					</swiper-slide>
				</swiper>
			</div>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.shadow-box {
	.shadow-box-btn {
		background: rgba(56, 57, 61, 0.5);
		backdrop-filter: blur(10px);
		.shadow-box-icon {
			display: block;
		}
		.shadow-box-icon-light {
			display: none;
		}
		&:hover .shadow-box-icon {
			display: none;
		}
		&:hover .shadow-box-icon-light {
			display: block;
		}
	}
}
.shadow-box-left {
	background: linear-gradient(90deg, #0c0d0f 0%, rgba(12, 13, 15, 0) 100%);
}
.shadow-box-right {
	background: linear-gradient(270deg, #0c0d0f 0%, rgba(12, 13, 15, 0) 100%);
}
</style>
