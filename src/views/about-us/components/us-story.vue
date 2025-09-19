<script lang="ts" setup>
import { ref, computed } from 'vue'
import 'swiper/swiper-bundle.css'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const activeTab = ref(0)
const list = computed(() => {
	return [
		{
			id: 0,
			month: 'Mar',
			year: '2015',
			title: t(`about.text18`),
			desc: t(`about.text19`)
		},
		{
			id: 1,
			month: 'Jan',
			year: '2016',
			title: t(`about.text20`),
			desc: t(`about.text21`)
		},
		{
			id: 2,
			month: 'Feb',
			year: '2017',
			title: 'CEarn Web V1.0',
			desc: t(`about.text22`)
		},
		{
			id: 3,
			month: 'Jul',
			year: '2018',
			title: t(`about.text23`),
			desc: t(`about.text24`)
		},
		{
			month: '',
			year: '2019',
			title: '',
			desc: ''
		},
		{
			month: '',
			year: '2020',
			title: '',
			desc: ''
		},
		{
			id: 4,
			month: 'Nov',
			year: '2021',
			title: t(`about.text25`),
			desc: t(`about.text26`)
		}
	]
})
const mySwiper = ref(null)
const onSwiper = (swiper: any) => {
	mySwiper.value = swiper
}
const selectTab = (index: number) => {
	activeTab.value = index
	mySwiper.value.slideTo(index)
}
</script>
<template>
	<div class="mt-[120px] w-[1200px] mx-auto">
		<h1 class="ml-6 text-style-large-2-700 text-text-primary text-center">
			{{ $t(`about.text15`) }}
		</h1>
		<div class="mt-[42px]">
			<div
				class="h-[206px] bg-background-primary"
				:class="[activeTab === index ? 'active' : 'box']"
				v-for="(item, index) in list"
				:key="index">
				<div class="flex flex-col justify-between items-start">
					<div
						class="text-style-medium-500 text-link-default px-4 rounded-2xl py-1.5 bg-function-brand-light1-background">
						{{ item.month }} {{ item.year }}
					</div>
					<div class="w-[800px]">
						<h4 class="text-style-h-4-700 text-text-primary py-4">{{ item.title }}</h4>
						<div class="text-style-medium-400 text-text-primary mt-3">{{ item.desc }}</div>
					</div>
				</div>
			</div>
		</div>
		<swiper
			slides-per-view="auto"
			:loop="false"
			:onSwiper="onSwiper"
			:space-between="0"
			class="overflow-hidden mt-[42px]">
			<swiper-slide
				class="!w-[318px] !h-[90px] whitespace-nowrap"
				v-for="(item, index) in list"
				:key="index">
				<h5
					class="text-style-h-5-500 ml-2 text-text-secondary pl-2 pb-[15px] border-border-strong border-l">
					{{ item.year }}
				</h5>
				<div
					class="mb-[15px] w-[100%] h-[6px] relative"
					:class="{ 'bg-border-strong': index !== list.length - 1 }">
					<div
						:class="[activeTab !== index ? 'border-border-strong' : 'border-border-input']"
						class="w-4 h-4 z-10 absolute top-[-6px] border-[3px] rounded-lg bg-background-primary"></div>
				</div>
				<div
					v-if="item.month"
					@click="selectTab(index)"
					class="px-2 py-[5px] rounded-xl text-style-small-500 cursor-pointer inline-block"
					:class="[
						activeTab !== index
							? 'text-text-tertiary bg-background-secondary'
							: 'text-text-inverse-primary bg-text-primary'
					]">
					{{ item.month }}
				</div>
			</swiper-slide>
		</swiper>
	</div>
</template>
<style lang="scss" scoped>
.box {
	visibility: hidden;
	height: 0px;
	opacity: 0;
	transition: opacity 0.7s linear;
}

.active {
	visibility: visible;
	transition: opacity 0.7s linear;
	opacity: 1;
}
</style>
