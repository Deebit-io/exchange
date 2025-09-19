<script lang="ts" setup>
import { ref } from 'vue'
import 'swiper/swiper-bundle.css'
import { Swiper, SwiperSlide } from 'swiper/vue'
import SwiperCore, { Autoplay, Navigation } from 'swiper/core'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isPh } = useWindowResize()
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
SwiperCore.use([Autoplay, Navigation])
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()
const mySwiper = ref(null)
const onSwiper = (swiper: any) => {
	mySwiper.value = swiper
}

const goNext = () => {
	mySwiper.value.slideNext()
}

const goPrev = () => {
	mySwiper.value.slidePrev()
}
</script>
<template>
	<div class="mt-[200px] pd:mt-[30px] w-full flex" v-if="!isPh">
		<h1
			:class="[
				theme.value === 'dark' ? 'left-box-dark' : 'left-box-light',
				appStore.mq === 'web' ? 'text-style-large-700' : 'text-style-h-2-700 '
			]"
			class="w-[500px] pd:w-[368px] web:ml-[90px] pl-[68px] pd:pl-6 web:mr-[100px] pd:pr-[38px] pt-[93px]">
			<div class="text-text-primary">{{ t(`home.text68`) }}</div>
			<!-- 轮播按钮 -->
			<div class="flex mt-[120px]">
				<div
					:class="[theme.value]"
					@click="goPrev"
					class="w-[72px] h-[72px] rounded-[50%] flex items-center justify-center cursor-pointer shadow-box-btn">
					<img
						src="@/assets/img/home/prev.svg"
						class="shadow-box-icon"
						v-if="theme.value === 'dark'" />
					<img src="@/assets/img/home/light_prev.svg" class="shadow-box-icon" v-else />
					<img
						src="@/assets/img/home/prev_light.svg"
						class="shadow-box-icon-light"
						v-if="theme.value === 'dark'" />
					<img src="@/assets/img/home/light_prev_light.svg" class="shadow-box-icon-light" v-else />
				</div>

				<div
					:class="[theme.value]"
					@click="goNext"
					class="w-[72px] ml-8 h-[72px] rounded-[50%] flex items-center justify-center cursor-pointer shadow-box-btn">
					<img
						src="@/assets/img/home/next.svg"
						class="shadow-box-icon"
						v-if="theme.value === 'dark'" />
					<img src="@/assets/img/home/light_next.svg" class="shadow-box-icon" v-else />
					<img
						src="@/assets/img/home/next_light.svg"
						class="shadow-box-icon-light"
						v-if="theme.value === 'dark'" />
					<img src="@/assets/img/home/light_next_light.svg" class="shadow-box-icon-light" v-else />
				</div>
			</div>
		</h1>
		<!-- 轮播 -->
		<swiper
			slides-per-view="auto"
			:loop="true"
			:onSwiper="onSwiper"
			:autoplay="{ delay: 3000 }"
			class="overflow-hidden flex-1"
			:space-between="32">
			<swiper-slide class="!w-[400px] !h-[500px] relative">
				<img src="@/assets/img/home/copy-trader.png" class="rounded-3xl" />
				<div
					class="rounded-2xl absolute bottom-4 w-[368px] left-4 bg-background-mask p-6 text-style-body-500 text-always-white">
					{{ t(`home.text69`) }}
				</div>
			</swiper-slide>
			<swiper-slide class="!w-[400px] !h-[500px] bg-[#AB9F80] rounded-3xl">
				<h3 class="px-10 h-[428px] pt-20 text-style-h-3-700">
					{{ t(`home.text70`) }}
				</h3>
				<div class="px-10 text-style-body-500">{{ t(`home.text72`) }}</div>
			</swiper-slide>
			<swiper-slide class="!w-[400px] !h-[500px] bg-[#80AB71] rounded-3xl">
				<h3 class="px-10 h-[428px] pt-20 text-style-h-3-700">
					{{ t(`home.text71`) }}
				</h3>
				<div class="px-10 text-style-body-500">{{ t(`home.text73`) }}</div>
			</swiper-slide>
		</swiper>
	</div>
	<div class="w-[100%]" v-else>
		<h3 class="text-style-h-3-700 px-4 mt-[10px] mb-10 text-text-primary">
			{{ t(`home.text68`) }}
		</h3>
		<!-- 轮播 -->
		<div class="pl-4">
			<swiper
				slides-per-view="auto"
				:loop="true"
				:onSwiper="onSwiper"
				:autoplay="{ delay: 3000 }"
				class="overflow-hidden"
				:space-between="32">
				<swiper-slide class="!w-[280px] !h-[350px] relative">
					<img src="@/assets/img/home/copy-trader.png" class="rounded-3xl" />
					<div
						class="rounded-2xl absolute bottom-4 w-[256px] left-4 bg-background-mask p-6 text-style-medium-500 text-always-white">
						{{ t(`home.text69`) }}
					</div>
				</swiper-slide>
				<swiper-slide class="!w-[280px] !h-[350px] bg-[#AB9F80] rounded-3xl">
					<h5 class="px-10 h-[302px] pt-20 text-style-h-5-700">
						{{ t(`home.text70`) }}
					</h5>
					<div class="px-10 text-style-body-500">{{ t(`home.text72`) }}</div>
				</swiper-slide>
				<swiper-slide class="!w-[280px] !h-[350px] bg-[#80AB71] rounded-3xl">
					<h5 class="px-10 h-[302px] pt-20 text-style-h-5-700">
						{{ t(`home.text71`) }}
					</h5>
					<div class="px-10 text-style-body-500">{{ t(`home.text73`) }}</div>
				</swiper-slide>
			</swiper>
		</div>
		<!-- 轮播按钮 -->
		<div class="flex mt-10 px-4">
			<div
				:class="[theme.value]"
				@click="goPrev"
				class="w-[72px] h-[72px] rounded-[50%] flex items-center justify-center cursor-pointer shadow-box-btn">
				<img
					src="@/assets/img/home/prev.svg"
					class="shadow-box-icon"
					v-if="theme.value === 'dark'" />
				<img src="@/assets/img/home/light_prev.svg" class="shadow-box-icon" v-else />
				<img
					src="@/assets/img/home/prev_light.svg"
					class="shadow-box-icon-light"
					v-if="theme.value === 'dark'" />
				<img src="@/assets/img/home/light_prev_light.svg" class="shadow-box-icon-light" v-else />
			</div>

			<div
				:class="[theme.value]"
				@click="goNext"
				class="w-[72px] ml-8 h-[72px] rounded-[50%] flex items-center justify-center cursor-pointer shadow-box-btn">
				<img
					src="@/assets/img/home/next.svg"
					class="shadow-box-icon"
					v-if="theme.value === 'dark'" />
				<img src="@/assets/img/home/light_next.svg" class="shadow-box-icon" v-else />
				<img
					src="@/assets/img/home/next_light.svg"
					class="shadow-box-icon-light"
					v-if="theme.value === 'dark'" />
				<img src="@/assets/img/home/light_next_light.svg" class="shadow-box-icon-light" v-else />
			</div>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.shadow-box-btn {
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
.dark {
	background: rgba(56, 57, 61, 0.5);
	backdrop-filter: blur(10px);
}
.light {
	background: rgba(227, 227, 227, 0.5);
	backdrop-filter: blur(7px);
}
.left-box-dark {
	background-image: url('@/assets/img/home/grid-bg.png');
	background-size: cover;
}
.left-box-light {
	background-image: url('@/assets/img/home/grid-bg-light.png');
	background-size: cover;
}
</style>
