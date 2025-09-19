<script lang="ts" setup>
import { computed } from 'vue'
import icon1 from '@/assets/img/about-us/icon1.png'
import icon2 from '@/assets/img/about-us/icon2.png'
import icon3 from '@/assets/img/about-us/icon3.png'
import icon4 from '@/assets/img/about-us/icon4.png'
import icon5 from '@/assets/img/about-us/icon5.png'
import icon6 from '@/assets/img/about-us/icon6.png'
import icon7 from '@/assets/img/about-us/icon7.png'
import icon8 from '@/assets/img/about-us/icon8.png'
import icon9 from '@/assets/img/about-us/icon9.png'
import icon10 from '@/assets/img/about-us/icon10.png'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isPh } = useWindowResize()
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const list = computed(() => {
	return [
		{ icon: icon1, desc: t('about.text36') },
		{ icon: icon2, desc: t('about.text37') },
		{ icon: icon3, desc: t('about.text38') },
		{ icon: icon4, desc: t('about.text39') },
		{ icon: icon5, desc: t('about.text40') },
		{ icon: icon6, desc: t('about.text41') },
		{ icon: icon7, desc: t('about.text42') },
		{ icon: icon8, desc: t('about.text43') },
		{ icon: icon9, desc: t('about.text44') },
		{ icon: icon10, desc: t('about.text45') }
	]
})
const row1 = computed(() => {
	return [
		{ icon: icon1, desc: t('about.text36') },
		{ icon: icon2, desc: t('about.text37') },
		{ icon: icon3, desc: t('about.text38') },
		{ icon: icon4, desc: t('about.text39') },
		{ icon: icon5, desc: t('about.text40') }
	]
})
const row2 = computed(() => {
	return [
		{ icon: icon6, desc: t('about.text41') },
		{ icon: icon7, desc: t('about.text42') },
		{ icon: icon8, desc: t('about.text43') },
		{ icon: icon9, desc: t('about.text44') },
		{ icon: icon10, desc: t('about.text45') }
	]
})
</script>
<template>
	<div class="bg-always-black pb-[150px]" v-if="!isPh">
		<div class="w-[1200px] h-[600px] mx-auto about pt-[380px]">
			<div class="text-always-white flex">
				<h1 class="text-style-large-700 mr-2">{{ t('about.text28') }}</h1>
			</div>
			<div class="mt-1 text-style-body-2-400 text-text-tips">{{ t('about.text30') }}</div>
			<!-- 图标 -->
			<div class="mt-[40px] mb-[80px] flex justify-between">
				<n-popover
					style="--n-color: #38393d"
					trigger="hover"
					class="!p-3"
					v-for="(item, index) in list"
					:key="index"
					placement="bottom-start">
					<template #trigger>
						<div class="w-[50px] h-[50px] border border-[#222] rounded-sm hover:border-[#fff]">
							<img :src="item.icon" alt="" />
						</div>
					</template>
					<span class="text-[#C3C3C7] text-style-small-400">{{ item.desc }}</span>
				</n-popover>
			</div>
		</div>
		<!-- 介绍 -->
		<div class="w-[1200px] mx-auto text-style-medium-400 text-[#8E8E92]">
			<div>
				{{ t('about.text53') }}
			</div>
			<div class="my-[14px]">
				{{ t('about.text54') }}
			</div>
			<div>
				{{ t('about.text55') }}
			</div>
		</div>
	</div>
	<div v-else class="bg-always-black">
		<img src="@/assets/img/about-us/ceo_ph.png" class="w-[100%] h-auto" />
		<div class="px-4 pt-6 pb-[60px]">
			<div class="text-always-white flex">
				<h3 class="text-style-h-3-700 mr-2">{{ t('about.text28') }}</h3>
			</div>
			<div class="mt-1 text-style-medium-400 text-text-tips">{{ t('about.text30') }}</div>
			<div class="flex justify-between items-center my-6">
				<n-popover
					style="--n-color: #38393d"
					trigger="hover"
					class="!p-3"
					v-for="(item, index) in row1"
					:key="index"
					:width="200"
					placement="bottom-start">
					<template #trigger>
						<div class="w-[50px] h-[50px] border border-[#222] rounded-sm hover:border-[#fff]">
							<img :src="item.icon" alt="" />
						</div>
					</template>
					<span class="text-[#C3C3C7] text-style-small-400">{{ item.desc }}</span>
				</n-popover>
			</div>
			<div class="flex justify-between items-centerr my-6">
				<n-popover
					style="--n-color: #38393d"
					trigger="hover"
					class="!p-3"
					v-for="(item, index) in row2"
					:key="index"
					:width="200"
					placement="bottom-start">
					<template #trigger>
						<div class="w-[50px] h-[50px] border border-[#222] rounded-sm hover:border-[#fff]">
							<img :src="item.icon" alt="" />
						</div>
					</template>
					<span class="text-[#C3C3C7] text-style-small-400">{{ item.desc }}</span>
				</n-popover>
			</div>
			<!-- 介绍 -->
			<div class="text-style-small-400 text-[#8E8E92]">
				<div>
					{{ t('about.text53') }}
				</div>
				<div class="my-3">
					{{ t('about.text54') }}
				</div>
				<div>
					{{ t('about.text55') }}
				</div>
			</div>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.about {
	background: url('@/assets/img/about-us/ceo.png');
	background-size: 100%;
	background-repeat: no-repeat;
}
</style>
