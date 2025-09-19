<script lang="ts" setup>
import { ref, onMounted, watch } from 'vue'
import HomeNotice from './home-notice.vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/swiper-bundle.css'
import SwiperCore, { Autoplay } from 'swiper/core'
import { useUserStore } from '@/store/modules/user'
const userStore = useUserStore()
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
import { cmsAppData } from '@/api/home'
SwiperCore.use([Autoplay])
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getBannerList } from '@/api'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb, isPd, isPh } = useWindowResize()
const { t, locale } = useI18n()
const router = useRouter()
const activeInfo = ref<any>(null)
const activeIndex = ref(0)
const bannerList = ref<any>([])
const getCmsAppData = (optType: any) => {
	cmsAppData({ type: 'PC', optType: optType }).then((res) => {
		if (optType === 0) {
			activeInfo.value = res[0]
		} else {
			bannerList.value = res
		}
	})
}
watch(
	() => locale.value,
	() => {
		getCmsAppData(0)
		getBannerData()
	}
)
const getBannerData = () => {
	const params = {
		position: '7',
		size: 99
	}
	getBannerList(params).then((res) => {
		bannerList.value = res.list
	})
}
onMounted(() => {
	getCmsAppData(0)
	getBannerData()
})
const goStFuture = () => {
	if (userStore.isLogin) {
		router.push({ path: '/stFuture/:symbol' })
	} else {
		router.push({ path: '/login' })
	}
}
const mySwiper = ref<any>(null)
const goNext = () => {
	mySwiper.value.slideNext()
}
const goPrev = () => {
	mySwiper.value.slidePrev()
}
const onSwiper = (swiper: any) => {
	mySwiper.value = swiper
}
const goUrl = (url: any) => {
	if (url) {
		window.open(url, '_blank')
	}
}
const onSlideChange = (info: any) => {
	selectTab(info.realIndex)
}
const selectTab = (index: number, type?: any) => {
	activeIndex.value = index
	if (type === 'click') {
		mySwiper.value.slideTo(index)
	}
}
</script>
<template>
	<div class="w-[1200px] mt-6" v-if="isWeb">
		<div class="flex justify-between items-center">
			<div class="w-[670px] mr-[40px] mt-[107px]">
				<h1 class="text-style-h-1-700 text-text-primary">
					<div>{{ t('home.text170') }}</div>
					<div class="mt-4">{{ t('home.text171') }}</div>
				</h1>
				<div class="mb-[107px] mt-10">
					<div class="flex items-center mb-5">
						<img
							src="@/assets/img/home/home-top-gift-dark.svg"
							alt=""
							class="mr-2"
							v-if="theme.value == 'dark'" />
						<img src="@/assets/img/home/home-top-gift-light.svg" alt="" class="mr-2" v-else />
						<h6
							class="text-style-h-6-500 text-text-primary"
							v-html="t(`home.text36`, { num: '$1,888' })"></h6>
					</div>
					<button
						@click="goStFuture"
						class="min-w-[248px] px-4 py-[15px] rounded-lg home_button h-16 bg-background-inverse-primary text-style-body-700 text-text-inverse-primary">
						{{ t(`home.text37`) }}
					</button>
				</div>
				<div class="pr-[100px]">
					<HomeNotice />
				</div>
			</div>
			<div class="relative" v-if="activeInfo">
				<img :src="activeInfo.imageUrl" alt="" class="w-[490px]" />
				<div class="flex justify-between">
					<div>
						<h4 class="top-title text-style-h-4-700">{{ activeInfo.title }}</h4>
						<div class="text-text-primary text-style-medium-400 mt-0.5">
							{{ activeInfo.subhead }}
						</div>
					</div>
					<img
						src="@/assets/img/home/out_icon_dark.svg"
						v-if="theme.value === 'dark'"
						alt=""
						class="mt-3 cursor-pointer"
						@click="goUrl(activeInfo.httpUrl)" />
					<img
						src="@/assets/img/home/out_icon_light.svg"
						v-else
						alt=""
						class="mt-3 cursor-pointer"
						@click="goUrl(activeInfo.httpUrl)" />
				</div>
			</div>
		</div>
		<div class="relative mt-[70px]" v-if="bannerList.length">
			<!-- 轮播按钮 -->
			<div
				@click="goPrev"
				:class="[theme.value]"
				class="w-[50px] absolute z-10 left-[-25px] top-12 h-[50px] rounded-[50%] flex items-center justify-center cursor-pointer shadow-box-btn">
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
				@click="goNext"
				:class="[theme.value]"
				class="w-[50px] absolute z-10 right-[-25px] top-12 ml-8 h-[50px] rounded-[50%] flex items-center justify-center cursor-pointer shadow-box-btn">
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

			<swiper
				slides-per-view="auto"
				:loop="true"
				:onSwiper="onSwiper"
				:autoplay="{ delay: 3000 }"
				:space-between="27"
				class="overflow-hidden w-[1200px] h-[146px]">
				<swiper-slide
					v-for="(item, index) in bannerList"
					:key="index"
					class="!w-[280px] h-[146px] rounded-lg cursor-pointer overflow-hidden bg-background-secondary">
					<img :src="item.imgUrl" alt="" @click="goUrl(item.url)" />
				</swiper-slide>
			</swiper>
		</div>
	</div>
	<div class="mt-6 pl-6 w-[100%] overflow-hidden" v-if="isPd">
		<div class="flex justify-between items-center">
			<div class="flex-1">
				<h4 class="text-style-h-4-700 mt-[86px] text-text-primary">
					<div>{{ t('home.text170') }}</div>
					<div class="mt-4">{{ t('home.text171') }}</div>
				</h4>
				<div class="mb-[86px] mt-10">
					<div class="flex items-center mb-5">
						<img
							src="@/assets/img/home/home-top-gift-dark.svg"
							alt=""
							class="mr-2"
							v-if="theme.value == 'dark'" />
						<img src="@/assets/img/home/home-top-gift-light.svg" alt="" class="mr-2" v-else />
						<h6
							class="text-style-h-6-500 text-text-primary"
							v-html="t(`home.text36`, { num: '$1,888' })"></h6>
					</div>
					<button
						@click="goStFuture"
						class="min-w-[248px] px-4 py-[15px] rounded-lg home_button h-16 bg-background-inverse-primary text-style-body-700 text-text-inverse-primary">
						{{ t(`home.text37`) }}
					</button>
				</div>
				<HomeNotice />
			</div>
			<div class="relative w-[400px]" v-if="activeInfo">
				<img :src="activeInfo.imageUrl" alt="" class="w-[400px]" />
				<div class="flex justify-between pl-[30px]">
					<div>
						<h4 class="top-title text-style-h-4-700">{{ activeInfo.title }}</h4>
						<div class="text-text-primary text-style-medium-400 mt-0.5">
							{{ activeInfo.subhead }}
						</div>
					</div>
					<img
						src="@/assets/img/home/out_icon_dark.svg"
						v-if="theme.value === 'dark'"
						alt=""
						class="mt-3 cursor-pointer"
						@click="goUrl(activeInfo.httpUrl)" />
					<img
						src="@/assets/img/home/out_icon_light.svg"
						v-else
						alt=""
						class="mt-3 cursor-pointer"
						@click="goUrl(activeInfo.httpUrl)" />
				</div>
			</div>
		</div>
		<!-- 活动轮播 -->
		<div class="mt-[33px]" v-if="bannerList.length">
			<h2 class="text-text-primary text-style-h-2-700 mb-4">{{ t('home.text173') }}</h2>
			<swiper
				@slideChange="onSlideChange"
				slides-per-view="auto"
				:loop="true"
				:onSwiper="onSwiper"
				:autoplay="{ delay: 3000 }"
				:space-between="12"
				class="overflow-hidden">
				<swiper-slide
					v-for="(item, index) in bannerList"
					:key="index"
					class="!w-[280px] h-[146px] rounded-lg cursor-pointer overflow-hidden bg-background-secondary">
					<img :src="item.imgUrl" alt="" @click="goUrl(item.httpUrl)" />
				</swiper-slide>
			</swiper>
			<div class="flex mt-3">
				<div
					v-for="(item, index) in bannerList.length"
					:key="item"
					:class="[
						activeIndex === index
							? 'w-6 bg-background-inverse-primary'
							: 'w-[10px] bg-background-tooltip'
					]"
					@click="selectTab(index, 'click')"
					class="h-1 mr-[6px] cursor-pointer"></div>
			</div>
		</div>
	</div>
	<div class="w-[100%] overflow-hidden" v-if="isPh">
		<div class="px-4 my-[50px]">
			<h3 class="text-style-h-3-700 text-text-primary">
				<div>{{ t('home.text170') }}</div>
				<div class="mt-3">{{ t('home.text171') }}</div>
			</h3>
			<div class="flex items-center my-5">
				<img
					src="@/assets/img/home/home-top-gift-dark.svg"
					alt=""
					class="mr-2"
					v-if="theme.value == 'dark'" />
				<img src="@/assets/img/home/home-top-gift-light.svg" alt="" class="mr-2" v-else />
				<span
					class="text-style-medium-500 text-text-primary"
					v-html="t(`home.text36`, { num: '$1,888' })"></span>
			</div>
			<button
				@click="goStFuture"
				class="min-w-[160px] px-4 py-[15px] rounded-lg home_button h-[50px] bg-background-inverse-primary text-style-body-700 text-text-inverse-primary">
				{{ t(`home.text37`) }}
			</button>
			<HomeNotice class="mt-[50px]" />
		</div>
		<!-- 活动轮播 -->
		<div class="pl-4 mt-[50px]" v-if="bannerList.length">
			<h3 class="text-text-primary text-style-h-3-700 mb-6">{{ t('home.text173') }}</h3>
			<swiper
				@slideChange="onSlideChange"
				slides-per-view="auto"
				:loop="true"
				:onSwiper="onSwiper"
				:autoplay="{ delay: 3000 }"
				:space-between="12"
				class="overflow-hidden">
				<swiper-slide
					v-for="(item, index) in bannerList"
					:key="index"
					class="!w-[280px] h-[146px] rounded-lg cursor-pointer overflow-hidden bg-background-secondary">
					<img :src="item.imgUrl" alt="" @click="goUrl(item.httpUrl)" />
				</swiper-slide>
			</swiper>
			<div class="flex mt-3">
				<div
					v-for="(item, index) in bannerList.length"
					:key="item"
					:class="[
						activeIndex === index
							? 'w-6 bg-background-inverse-primary'
							: 'w-[10px] bg-background-tooltip'
					]"
					@click="selectTab(index, 'click')"
					class="h-1 mr-[6px] cursor-pointer"></div>
			</div>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.shadow-box-btn {
	img {
		width: 16px;
	}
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
.top-title {
	background: linear-gradient(90deg, #2ebd85 0%, #ffce1f 100%);
	background-clip: text;
	-webkit-background-clip: text;
	-webkit-text-fill-color: transparent;
}
</style>
