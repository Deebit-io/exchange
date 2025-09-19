<script lang="ts" setup>
import { ref, computed } from 'vue'
import 'swiper/swiper-bundle.css'
import FinCENLogo from '@/assets/img/about-us/FinCEN-logo.svg'
import FinCENImg from '@/assets/img/about-us/FinCEN-img.jpg'
import { Swiper, SwiperSlide } from 'swiper/vue'
import SwiperCore, { Autoplay } from 'swiper/core'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
SwiperCore.use([Autoplay])
const list = computed(() => {
	return [
		{
			logo: FinCENLogo,
			name: 'FinCEN',
			desc: t(`about.text22`),
			img: FinCENImg
		},
		{
			text: t(`about.text21`)
		}
	]
})
</script>
<template>
	<div class="pt-[150px]" style="margin-left: calc((100vw - 1200px) / 2)">
		<h1 class="text-style-h-1-700 text-text-primary">{{ $t(`about.text20`) }}</h1>
		<h1 class="text-style-h-1-700 text-text-primary mt-4">{{ $t(`about.text13`) }}</h1>
		<h5 class="text-style-h-5-400 text-text-secondary mt-10">
			{{ $t(`about.text14`) }}
		</h5>
		<!-- 轮播 -->
		<swiper
			slides-per-view="auto"
			:loop="true"
			:autoplay="{ delay: 3000 }"
			class="overflow-hidden mt-[65px]"
			:space-between="32">
			<swiper-slide
				class="!w-[710px] flex justify-between !h-[350px] rounded-3xl border p-6 border-[#eee]"
				v-for="(item, index) in list"
				:key="index">
				<!-- 文案和图片 -->
				<div class="flex flex-col justify-between items-start" v-if="item.logo">
					<img :src="item.logo" />
					<div class="w-[380px]">
						<h4 class="text-style-h-4-700 text-text-primary">{{ item.name }}</h4>
						<div class="text-style-medium-400 text-text-primary mt-3">{{ item.desc }}</div>
					</div>
				</div>
				<img :src="item.img" class="w-[230px] h-[302px]" v-if="item.img" />
				<!-- 我们将继续努力确保deebit合规。 -->
				<h6
					class="w-[100%] h-[100%] text-style-h-6-400 text-[#B9B9B9] flex items-center justify-center"
					v-if="item.text">
					{{ item.text }}
				</h6>
			</swiper-slide>
		</swiper>
	</div>
</template>
<style lang="scss" scoped></style>
