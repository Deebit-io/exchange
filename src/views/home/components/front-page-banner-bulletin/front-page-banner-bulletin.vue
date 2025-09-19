<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { getBannerList } from '@/api'
import { noticeInfoList } from '@/api/message-center.ts'
import baseIcon from 'base/icon/index.vue'
import 'swiper/swiper-bundle.css'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay } from 'swiper'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/store/modules/theme'
import { dateFormat } from '@/utils/date'
const theme = useThemeStore()
const { t, locale } = useI18n()

const slides = ref([])
const bannerList = ref<any>([])
const getBannerData = () => {
	const params = {
		position: 7,
		size: 99
	}
	getBannerList(params).then((res) => {
		bannerList.value = res.list
	})
}
const fetchNoticeList = async () => {
	const res = await noticeInfoList({
		page: 1,
		pageSize: 10,
		type: 1
	})

	if (res.noticeInfoList && res.noticeInfoList.length) {
		slides.value = res.noticeInfoList
		// console.log(slides.value)
	}
}

watch(
	() => locale.value,
	() => {
		getBannerData()
		fetchNoticeList()
	}
)

onMounted(() => {
	getBannerData()
	fetchNoticeList()
})
</script>

<template>
	<div class="bg-background-primary-m">
		<swiper
			v-if="bannerList.length"
			:space-between="16"
			slides-per-view="auto"
			:loop="true"
			:autoplay="{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }"
			:modules="[Autoplay]">
			<swiper-slide
				v-for="(item, index) in bannerList"
				:key="index"
				class="!h-[144px] !w-[288px] rounded-lg border-[1px] border-solid border-background-secondary active:border-text-brand">
				<a :href="item.url" target="_blank" rel="noopener noreferrer">
					<img
						:src="
							item.comImgUrl
								? item.comImgUrl
								: theme.value === 'light' && item.whiteImgUrl
									? item.whiteImgUrl
									: item.imgUrl
						"
						alt=""
						class="w-full h-full rounded-lg" />
				</a>
			</swiper-slide>
		</swiper>
	</div>
	<div v-if="slides.length" class="flex justify-between items-center bg-background-primary-m">
		<div class="flex flex-1 items-center">
			<base-icon :size="14" name="front-page/loudspeaker-icon" />
			<div
				class="cursor-pointer flex-1 truncate w-[calc(100vw-100px)] h-[28px] pl-1 flex items-center">
				<n-carousel autoplay direction="vertical" :show-dots="false" effect="fade">
					<n-carousel-item
						v-for="(item, index) in slides"
						:key="index"
						class="w-full h-full flex items-center notification">
						<a
							:href="item.httpUrl"
							target="_blank"
							rel="noopener noreferrer"
							class="flex-1 flex text-style-medium-400 text-text-primary truncate notification-text items-center">
							<span class="notification-msg">{{ item.title }}</span>
							<span class="time">{{ dateFormat(item.timeLong) }}</span>
						</a>
					</n-carousel-item>
				</n-carousel>
			</div>
		</div>
		<router-link
			to="/message-center"
			class="text-style-small-400 text-text-brand flex items-center">
			{{ t('pay.text34') }}
			<base-icon :size="18" name="arrow" />
		</router-link>
	</div>
</template>

<style scoped lang="scss">
.notification {
	width: 400px !important;
	.notification-msg {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		display: block;

		color: var(--color-text-primary);
		font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
		font-size: 12px;
		font-style: normal;
		font-weight: 400;
		line-height: 16px;
	}
	.time {
		width: 100px;
		color: var(--color-text-tips);
		font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
		font-size: 12px;
		font-style: normal;
		font-weight: 400;
		line-height: 16px;
		margin-left: 10px;
	}
	a:hover span {
		color: var(--color-link-default);
	}
}
</style>
