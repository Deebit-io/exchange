<script lang="ts" setup>
import { ref, onMounted, watch } from 'vue'
import { noticeInfoList } from '@/api/message-center.ts'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/swiper-bundle.css'
import SwiperCore, { Autoplay } from 'swiper/core'
SwiperCore.use([Autoplay])
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/store/modules/theme'
import { useI18n } from 'vue-i18n'
const { locale } = useI18n()
const theme = useThemeStore()
const router = useRouter()
const slides = ref([])
const fetchNoticeList = async () => {
	const res = await noticeInfoList({
		page: 1,
		pageSize: 10,
		type: 1
	})

	if (res.noticeInfoList && res.noticeInfoList.length) {
		slides.value = res.noticeInfoList
	}
}
watch(
	() => locale.value,
	() => {
		fetchNoticeList()
	}
)
const goMessageCenter = () => {
	router.push('/message-center')
}
const goUrl = (url: any) => {
	if (url) {
		window.open(url, '_blank')
	}
}
onMounted(() => {
	fetchNoticeList()
})
</script>
<template>
	<div
		v-if="slides.length"
		class="w-[100%] h-[54px] bg-background-secondary rounded-xl relative flex items-center p-4">
		<img
			src="@/assets/img/home/home-notice-trumpet-dark.svg"
			v-if="theme.value === 'dark'"
			alt="" />
		<img
			src="@/assets/img/home/home-notice-trumpet-light.svg"
			v-if="theme.value === 'light'"
			alt="" />
		<swiper
			:loop="true"
			direction="vertical"
			:autoplay="{ delay: 3000 }"
			class="w-full h-full overflow-hidden text-style-medium-400">
			<swiper-slide
				v-for="(item, index) in slides"
				:key="index"
				class="flex text-text-primary items-center">
				<div class="pl-5 flex-1 cursor-pointer overflow1Ellipsis" @click="goUrl(item.httpUrl)">
					{{ item.title }}
				</div>
			</swiper-slide>
		</swiper>
		<img
			src="@/assets/img/home/home-notice-more-dark.svg"
			alt=""
			class="cursor-pointer"
			v-if="theme.value === 'dark'"
			@click="goMessageCenter" />
		<img
			src="@/assets/img/home/home-notice-more-light.svg"
			alt=""
			class="cursor-pointer"
			v-if="theme.value === 'light'"
			@click="goMessageCenter" />
	</div>
</template>
<style lang="scss" scoped>
.overflow1Ellipsis {
	overflow: hidden;
	text-overflow: ellipsis;
	display: -webkit-box;
	-webkit-line-clamp: 1;
	-webkit-box-orient: vertical;
}
</style>
