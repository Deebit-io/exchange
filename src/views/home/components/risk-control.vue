<script lang="ts" setup>
import { ref, reactive, onMounted, watch, computed } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/swiper-bundle.css'
import SwiperCore, { Autoplay } from 'swiper/core'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isPh } = useWindowResize()
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()
SwiperCore.use([Autoplay])
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()
const activeTab = ref(0)
const list = ref<Array<any>>([])
const initialList = () => {
	list.value = [
		{
			id: 1,
			name: t(`home.text91`)
		},
		{
			id: 2,
			name: t(`home.text92`)
		},
		{
			id: 3,
			name: t(`home.text93`)
		}
	]
}
const mySwiper = ref(null)
const sliderStyle = reactive({ top: 0 })
const selectTab = (index: number, type: any) => {
	activeTab.value = index
	const h = appStore.mq === 'web' ? 60 : 52
	sliderStyle.top = index * h
	if (type === 'click') {
		mySwiper.value.slideTo(index)
	}
}
const isLongLocale = computed(() => {
	return ['ru_RU', 'pt_BR', 'it_IT'].includes(locale.value)
})
const onSwiper = (swiper: any) => {
	mySwiper.value = swiper
}
const onSlideChange = (info: any) => {
	selectTab(info.realIndex)
}
watch(
	() => locale.value,
	() => {
		initialList()
	}
)
onMounted(() => {
	initialList()
})
</script>
<template>
	<div
		class="mt-[124px] pd:mt-[80px] w-[1200px] pd:px-8 pd:w-[100%] flex justify-between items-center"
		v-if="!isPh">
		<div class="web:w-[504px] pd:flex-1 pd:mr-5">
			<div
				class="inline-block px-3 py-1 cursor-pointer text-[#A68100] rounded-[3px] text-style-small-400"
				style="background-color: rgba(255, 212, 41, 0.2)">
				{{ t(`home.text74`) }}
			</div>
			<h1
				class="text-text-primary my-6"
				:class="[appStore.mq === 'web' ? 'text-style-large-700' : 'text-style-h-2-700']">
				{{ t(`home.text88`) }}
			</h1>
			<div class="relative">
				<h4
					class="px-5 h-[60px] pd:h-[52px] flex items-center cursor-pointer border-l border-border-strong"
					@mouseenter="selectTab(index, 'click')"
					:class="[
						activeTab === index ? 'text-text-primary' : 'text-text-tertiary',
						appStore.mq === 'web' ? 'text-style-h-4-700' : 'text-style-h-6-700'
					]"
					v-for="(item, index) in list"
					:key="index">
					{{ item.name }}
				</h4>
				<div
					class="slider"
					:class="[appStore.mq === 'web' ? 'h-[60px]' : 'h-[52px]']"
					:style="{ top: `${sliderStyle.top}px` }"></div>
			</div>
		</div>
		<swiper
			@slideChange="onSlideChange"
			slides-per-view="auto"
			:loop="true"
			direction="vertical"
			:onSwiper="onSwiper"
			:autoplay="{ delay: 3000 }"
			class="overflow-hidden web:w-[610px] pd:w-[388px] h-[500px] pd:h-[450px]">
			<swiper-slide
				class="web:w-[610px] pd:w-[432px] h-[500px] pd:h-[450px] rounded-3xl bg-background-secondary flex flex-col justify-between pb-[34px]">
				<img src="@/assets/img/home/risk_control_1_dark.png" v-if="theme.value === 'dark'" />
				<img src="@/assets/img/home/risk_control_1_light.png" v-else />
				<div>
					<h4 class="text-style-h-4-700 text-text-primary px-[42px]">{{ t(`home.text91`) }}</h4>
					<div
						:class="isLongLocale ? 'text-style-small-500' : 'text-style-body-500'"
						class="mt-4 text-text-tertiary px-[42px]">
						{{ t(`home.text96`) }}
					</div>
				</div>
			</swiper-slide>
			<swiper-slide
				class="web:w-[610px] pd:w-[432px] h-[500px] pd:h-[450px] rounded-3xl bg-background-secondary flex flex-col justify-between pb-[34px]">
				<img src="@/assets/img/home/risk_control_2_dark.png" v-if="theme.value === 'dark'" />
				<img src="@/assets/img/home/risk_control_2_light.png" v-else />
				<div>
					<h4 class="text-style-h-4-700 text-text-primary px-[42px]">{{ t(`home.text89`) }}</h4>
					<div
						:class="isLongLocale ? 'text-style-small-500' : 'text-style-body-500'"
						class="mt-4 text-text-tertiary px-[42px]">
						{{ t(`home.text90`) }}
					</div>
				</div>
			</swiper-slide>
			<swiper-slide
				class="web:w-[610px] pd:w-[432px] h-[500px] pd:h-[450px] rounded-3xl bg-background-secondary flex flex-col justify-between pb-[34px]">
				<img src="@/assets/img/home/risk_control_3_dark.png" v-if="theme.value === 'dark'" />
				<img src="@/assets/img/home/risk_control_3_light.png" v-else />
				<div>
					<h4 class="text-style-h-4-700 text-text-primary px-[42px]">
						{{ t(`home.text38`) }}
					</h4>
					<div
						:class="isLongLocale ? 'text-style-small-500' : 'text-style-body-500'"
						class="mt-4 text-text-tertiary px-[42px]">
						{{ t(`home.text39`) }}
					</div>
				</div>
			</swiper-slide>
		</swiper>
	</div>
	<div class="mt-[88px] px-4" v-else>
		<div
			class="inline-block px-3 py-1 cursor-pointer text-[#A68100] rounded-[3px] text-style-small-400"
			style="background-color: rgba(255, 212, 41, 0.2)">
			{{ t(`home.text74`) }}
		</div>
		<h3 class="text-style-h-3-700 text-text-primary my-6">
			{{ t(`home.text88`) }}
		</h3>
		<div class="relative">
			<h6
				class="px-5 text-style-h-6-700 h-[52px] flex items-center cursor-pointer border-l border-border-strong"
				@mouseenter="selectTab(index, 'click')"
				:class="[activeTab === index ? 'text-text-primary' : 'text-text-tertiary']"
				v-for="(item, index) in list"
				:key="index">
				{{ item.name }}
			</h6>
			<div class="slider h-[50px]" :style="{ top: `${sliderStyle.top}px` }"></div>
		</div>
		<swiper
			@slideChange="onSlideChange"
			slides-per-view="auto"
			:loop="true"
			direction="vertical"
			:onSwiper="onSwiper"
			:autoplay="{ delay: 3000 }"
			class="overflow-hidden w-[100%] h-[400px] mt-[20px] !ml-0">
			<swiper-slide
				class="w-[100%] h-[400px] rounded-3xl bg-background-secondary flex flex-col justify-between pb-8 pt-[30px]">
				<img
					class="w-[343px] mx-auto block"
					src="@/assets/img/home/risk_control_1_dark.png"
					v-if="theme.value === 'dark'" />
				<img
					class="w-[343px] mx-auto block"
					src="@/assets/img/home/risk_control_1_light.png"
					v-else />
				<div>
					<h5 class="text-style-h-5-700 text-text-primary px-4">{{ t(`home.text91`) }}</h5>
					<div
						:class="isLongLocale ? 'text-style-small-500' : 'text-style-body-500'"
						class="mt-4 text-text-tertiary px-4">
						{{ t(`home.text96`) }}
					</div>
				</div>
			</swiper-slide>
			<swiper-slide
				class="w-[100%] h-[400px] rounded-3xl bg-background-secondary flex flex-col justify-between pb-8 pt-[30px]">
				<img
					class="w-[343px] mx-auto block"
					src="@/assets/img/home/risk_control_2_dark.png"
					v-if="theme.value === 'dark'" />
				<img
					class="w-[343px] mx-auto block"
					src="@/assets/img/home/risk_control_2_light.png"
					v-else />
				<div>
					<h5 class="text-style-h-5-700 text-text-primary px-4">{{ t(`home.text89`) }}</h5>
					<div
						:class="isLongLocale ? 'text-style-small-500' : 'text-style-body-500'"
						class="mt-4 text-text-tertiary px-4">
						{{ t(`home.text90`) }}
					</div>
				</div>
			</swiper-slide>
			<swiper-slide
				class="w-[100%] h-[400px] rounded-3xl bg-background-secondary flex flex-col justify-between pb-8 pt-[30px]">
				<img
					class="w-[343px] mx-auto block"
					src="@/assets/img/home/risk_control_3_dark.png"
					v-if="theme.value === 'dark'" />
				<img
					class="w-[343px] mx-auto block"
					src="@/assets/img/home/risk_control_3_light.png"
					v-else />
				<div>
					<h5 class="text-style-h-5-700 text-text-primary px-4">
						{{ t(`home.text38`) }}
					</h5>
					<div
						:class="isLongLocale ? 'text-style-small-500' : 'text-style-body-500'"
						class="mt-4 text-text-tertiary px-4">
						{{ t(`home.text39`) }}
					</div>
				</div>
			</swiper-slide>
		</swiper>
	</div>
</template>
<style lang="scss" scoped>
.slider {
	position: absolute;
	top: 0px;
	left: 1px;
	width: 2px;
	background-color: var(--color-text-brand);
	transition: all 0.3s ease;
}
</style>
