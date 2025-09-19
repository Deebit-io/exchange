<template>
	<div
		v-if="isWeb"
		class="p-[24px] w-full min-h-[160px] border border-border-subtle rounded-[16px]">
		<h3 class="text-style-h-3-700 text-text-primary mb-[24px]">{{ t('my.text427') }}</h3>
		<div
			@click="linkToDeposit"
			@mouseenter="hoverArrow = true"
			@mouseleave="hoverArrow = false"
			class="w-[50%] min-h-[160px] border border-border-strong hover:border-border-input rounded-[12px] p-[16px] cursor-pointer">
			<div class="flex justify-between items-center mb-[16px]">
				<BaseIcon name="my/newAssetPlus" :size="40" class="text-text-primary" />
				<BaseIcon v-if="hoverArrow" name="right-arrow-icon" :size="24" class="text-text-primary" />
			</div>
			<h5 class="text-style-h-5-700 text-text-primary mb-[8px]">{{ t('home.text144') }}</h5>
			<div class="text-style-medium-400 text-text-primary">
				{{ t('my.text428') }}
			</div>
		</div>
		<!-- <div class="mb-[16px] mt-[24px] flex justify-between items-center">
			<h5 class="text-style-h-5-700 text-text-primary">{{ t('my.text429') }}</h5>
			<div @click="router.push('/buy-coin/quick/buy')" class="flex items-center cursor-pointer">
				<span class="text-style-medium-500 text-text-primary">{{ t('pay.text34') }}</span>
				<base-icon
					:size="16"
					class="-rotate-90"
					fill-class="text-text-primary"
					name="header/header-down-icon"></base-icon>
			</div>
		</div> -->
		<!-- 充值方式 -->
		<!-- <div v-if="currencies.length === 0" class="flex items-center w-full overflow-hidden">
			<n-skeleton text class="flex-shrink-0 rounded-[8px] h-[132px] flex-1" />
			<n-skeleton text class="flex-shrink-0 rounded-[8px] h-[132px] flex-1 mx-4" />
			<n-skeleton text class="flex-shrink-0 rounded-[8px] h-[132px] flex-1" />
		</div> -->
		<!-- <swiper
			v-else
			:space-between="16"
			:slides-per-view="3"
			class="custom-swiper"
			:loop="true"
			:autoplay="{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }"
			:modules="[Autoplay]">
			<swiper-slide
				v-for="(item, index) in currencies"
				@mouseenter="item.hover = true"
				@mouseleave="item.hover = false"
				@click="router.push({ path: '/buy-coin/quick/buy', query: { currency: item.currency } })"
				:key="index"
				class="!h-auto flex flex-col justify-between p-[16px] rounded-[12px] border border-border-strong hover:border-border-input cursor-pointer">
				<div class="flex justify-between items-center">
					<div class="flex items-center">
						<img :src="item.icon" class="w-10 h-10" />
						<div class="ml-[8px]">
							<h5 class="text-style-h-5-700 text-text-primary">{{ item.currency }}</h5>
							<div class="text-style-small-400 text-text-secondary">{{ item.countryName }}</div>
						</div>
					</div>
					<div v-if="item.hover">
						<BaseIcon name="right-arrow-icon" :size="24" class="text-text-primary" />
					</div>
				</div>
				<div class="mt-[16px]">
					<div class="text-style-medium-400 text-text-primary">
						{{ item.rate }} {{ item.currency }} ≈ 1 USDT
					</div>
					<div class="flex">
						<BaseIcon name="my/visa" :size="20" />
						<BaseIcon name="my/master" :size="20" class="mx-[4px]" />
						<BaseIcon name="my/applePay" :size="20" />
					</div>
				</div>
			</swiper-slide>
		</swiper> -->
	</div>
	<div class="py-6" v-else>
		<h4 class="text-style-h-4-700 text-text-primary">{{ t('my.text427') }}</h4>
		<div
			@click="linkToDeposit"
			class="border border-border-strong rounded-[8px] px-[16px] py-[24px] my-[24px] cursor-pointer">
			<div class="flex justify-between items-center mb-[16px]">
				<BaseIcon name="my/newAssetPlus" :size="40" class="text-text-primary" />
				<BaseIcon name="right-arrow-icon" :size="24" class="text-text-primary" />
			</div>
			<h5 class="text-style-h-5-700 text-text-primary mb-[8px]">{{ t('home.text144') }}</h5>
			<div class="text-style-medium-400 text-text-primary">
				{{ t('my.text428') }}
			</div>
		</div>
		<div class="mb-[12px] flex justify-between items-center">
			<div class="text-style-body-700 text-text-primary">{{ t('my.text429') }}</div>
			<div @click="router.push('/buy-coin/quick/buy')" class="flex items-center cursor-pointer">
				<span class="text-style-medium-500 text-text-primary">{{ t('pay.text34') }}</span>
				<base-icon
					:size="16"
					class="-rotate-90"
					fill-class="text-text-primary"
					name="header/header-down-icon"></base-icon>
			</div>
		</div>
		<!-- 充值方式 -->
		<div v-if="currencies.length === 0" class="flex items-center w-full overflow-hidden">
			<n-skeleton text class="flex-shrink-0 rounded-[8px] h-[100px] !w-[160px]" />
			<n-skeleton text class="flex-shrink-0 rounded-[8px] h-[100px] !w-[160px] mx-[8px]" />
			<n-skeleton text class="flex-shrink-0 rounded-[8px] h-[100px] !w-[160px]" />
		</div>
		<swiper
			v-else
			:space-between="8"
			slides-per-view="auto"
			class="custom-swiper"
			:loop="true"
			:autoplay="{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter: true }"
			:modules="[Autoplay]">
			<swiper-slide
				v-for="(item, index) in currencies"
				@click="router.push({ path: '/buy-coin/quick/buy', query: { currency: item.currency } })"
				:key="index"
				class="!h-auto !w-[160px] flex flex-col justify-between p-[8px] rounded-[8px] border border-border-strong cursor-pointer">
				<div class="flex items-center">
					<img :src="item.icon" class="w-8 h-8" />
					<div class="ml-[8px]">
						<div class="text-style-body-700 text-text-primary">{{ item.currency }}</div>
						<div class="text-style-small-400 text-text-secondary">{{ item.countryName }}</div>
					</div>
				</div>
				<div class="mt-[8px]">
					<div class="text-style-small-400 text-text-primary">
						{{ item.rate }} {{ item.currency }} ≈ 1 USDT
					</div>
					<div class="flex">
						<BaseIcon name="my/visa" :size="20" />
						<BaseIcon name="my/master" :size="20" class="mx-[4px]" />
						<BaseIcon name="my/applePay" :size="20" />
					</div>
				</div>
			</swiper-slide>
		</swiper>
	</div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import BaseIcon from '@/components/base/icon/index.vue'
import 'swiper/swiper-bundle.css'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay } from 'swiper'
import { fiatInfo } from '@/api/b2c'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const router = useRouter()
const { t } = useI18n()

const currencies = ref([])
const hoverArrow = ref(false)
const linkToDeposit = () => {
	isWeb.value ? router.push('/deposit') : router.push('/deposit?key=overview')
}

// 获取法币汇率列表
const getFiatInfo = async () => {
	const res = await fiatInfo()
	currencies.value = res.map((item) => {
		return {
			...item,
			hover: false
		}
	})
}

onMounted(() => {
	getFiatInfo()
})
</script>

<style lang="scss" scoped>
.custom-swiper {
	:deep(.swiper-wrapper) {
		align-items: stretch;
	}
}
</style>
