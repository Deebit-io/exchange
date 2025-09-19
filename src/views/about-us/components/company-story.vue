<script lang="ts" setup>
import { ref, computed } from 'vue'
import BaseIcon from '@/components/base/icon/index.vue'
import story1 from '@/assets/img/about-us/story1.svg'
import story2 from '@/assets/img/about-us/story2.svg'
import story3 from '@/assets/img/about-us/story3.svg'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/swiper-bundle.css'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
import { useWindowResize } from '@/hooks/useWindowResize'
const { isPh } = useWindowResize()
const mySwiper = ref<any>(null)
const list = computed(() => {
	return [
		{
			img: story1,
			title: t('about.text49'),
			desc: t('about.text46')
		},
		{
			img: story2,
			title: t('about.text50'),
			desc: t('about.text47')
		},
		{
			img: story3,
			title: t('about.text51'),
			desc: t('about.text48')
		}
	]
})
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
	<div class="w-[1200px] mx-auto py-[80px]" v-if="!isPh">
		<h2 class="text-text-primary text-style-large-700" v-html="$t('about.text35')"></h2>
		<div class="text-style-medium-400 text-text-secondary mt-10">
			<div>{{ t('about.text56') }}</div>
			<div class="mt-[14px]">{{ t('about.text57') }}</div>
		</div>
		<div class="relative mt-[68px]">
			<!-- 轮播按钮 -->
			<div
				@click="goPrev"
				class="w-[50px] absolute z-10 left-[-25px] top-[150px] h-[50px] rounded-[50%] flex items-center justify-center cursor-pointer shadow-box-btn">
				<img src="@/assets/img/home/light_prev_light.svg" />
			</div>
			<div
				@click="goNext"
				class="w-[50px] absolute z-10 right-[-25px] top-[150px] h-[50px] rounded-[50%] flex items-center justify-center cursor-pointer shadow-box-btn">
				<img src="@/assets/img/home/light_next_light.svg" />
			</div>
			<swiper
				:loop="true"
				:onSwiper="onSwiper"
				:autoplay="{ delay: 3000 }"
				:space-between="12"
				class="overflow-hidden">
				<swiper-slide
					v-for="(item, index) in list"
					:key="index"
					class="!w-[100%] h-[350px] overflow-hidden flex">
					<img :src="item.img" alt="" class="rounded-xl" />
					<div class="flex-1 flex flex-col justify-between px-8">
						<div>
							<h2 class="text-style-h-2-700 text-text-primary">{{ item.title }}</h2>
							<div class="text-style-medium-400 text-text-secondary mt-6">{{ item.desc }}</div>
						</div>
						<div
							class="px-2 w-[38px] rounded-[11px] bg-background-secondary text-style-medium-400 text-text-tertiary">
							{{ index + 1 }}/{{ list.length }}
						</div>
					</div>
				</swiper-slide>
			</swiper>
		</div>
	</div>
	<div class="px-4 py-[60px]" v-else>
		<h3 class="text-text-primary text-style-h-3-700" v-html="$t('about.text35')"></h3>
		<div class="text-style-small-400 text-text-secondary mt-4">
			<div>{{ t('about.text56') }}</div>
			<div class="mt-3">{{ t('about.text57') }}</div>
		</div>
		<div class="relative mt-6">
			<swiper
				:loop="true"
				:onSwiper="onSwiper"
				:autoplay="{ delay: 3000 }"
				:space-between="12"
				class="overflow-hidden">
				<swiper-slide v-for="(item, index) in list" :key="index" class="!w-[100%] overflow-hidden">
					<img :src="item.img" alt="" class="rounded-xl w-[100%] h-auto" />
					<h4 class="text-style-h-4-700 text-text-primary my-4">{{ item.title }}</h4>
					<div class="text-style-small-400 text-text-secondary my-4">{{ item.desc }}</div>
				</swiper-slide>
			</swiper>
			<div class="p-[10px] flex justify-center">
				<!-- 轮播按钮 -->
				<div
					@click="goPrev"
					class="w-[50px] h-[50px] rounded-[50%] flex items-center justify-center cursor-pointer shadow-box-btn">
					<base-icon name="invite/prev"></base-icon>
				</div>
				<div
					@click="goNext"
					class="w-[50px] h-[50px] rounded-[50%] flex items-center ml-6 justify-center cursor-pointer shadow-box-btn">
					<base-icon name="invite/next"></base-icon>
				</div>
			</div>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.shadow-box-btn {
	background: rgba(227, 227, 227, 0.5);
	color: var(--color-text-secondary);
	backdrop-filter: blur(7px);
	opacity: 0.24;
	transition: opacity 0.3s ease;
	img {
		width: 16px;
	}
	&:hover {
		color: var(--color-text-primary);
		opacity: 1;
		transition: opacity 0.3s ease;
	}
}
</style>
