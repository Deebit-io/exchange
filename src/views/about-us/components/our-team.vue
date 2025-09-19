<template>
	<div v-if="isWeb" class="w-full bg-background-primary-m pt-[153px] pb-[158px]">
		<div class="w-[1200px] mx-auto">
			<h2 class="text-style-large-2-700 text-text-primary text-center mb-[30px]">
				{{ t('about.text82') }}
			</h2>
			<p class="w-[668px] mx-auto text-style-medium-400 text-text-tertiary text-center mb-[6px]">
				{{ t('about.text83') }}
			</p>
			<p class="w-[668px] mx-auto text-style-medium-400 text-text-tertiary text-center">
				{{ t('about.text84') }}
			</p>
		</div>
		<div class="w-[1200px] mx-auto mt-[65px] relative">
			<img :src="theme.value === 'dark' ? frame_dark : frame" alt="" />
			<div
				class="flex items-center absolute top-[18px] right-[678px] min-w-[112px] h-[54px] px-[18px] bg-background-primary border border-text-primary rounded-l-[10px] rounded-br-[10px]">
				<img src="@/assets/img/about-us/london.png" alt="" class="w-[30px] h-[30px] mr-3" />
				<h5 class="text-style-h-5-500 text-text-primary">{{ t('invite.text94') }}</h5>
			</div>
			<div
				class="flex items-center absolute top-[10px] left-[794px] min-w-[112px] h-[54px] px-[18px] bg-background-primary border border-text-primary rounded-r-[10px] rounded-bl-[10px]">
				<img src="@/assets/img/about-us/dubai.png" alt="" class="w-[30px] h-[30px] mr-3" />
				<h5 class="text-style-h-5-500 text-text-primary">{{ t('invite.text54') }}</h5>
			</div>
			<div
				class="flex items-center absolute top-[118px] right-[474.5px] min-w-[112px] h-[54px] px-[18px] bg-background-primary border border-text-primary rounded-l-[10px] rounded-br-[10px]">
				<img src="@/assets/img/about-us/HK.png" alt="" class="w-[30px] h-[30px] mr-3" />
				<h5 class="text-style-h-5-500 text-text-primary">{{ t('about.text87') }}</h5>
			</div>
			<div
				class="flex items-center absolute top-[108px] left-[1017.5px] min-w-[112px] h-[54px] px-[18px] bg-background-primary border border-text-primary rounded-r-[10px] rounded-bl-[10px]">
				<img src="@/assets/img/about-us/seoul.png" alt="" class="w-[30px] h-[30px] mr-3" />
				<h5 class="text-style-h-5-500 text-text-primary">{{ t('about.text88') }}</h5>
			</div>
			<div
				class="flex items-center absolute top-[216px] right-[703px] min-w-[112px] h-[54px] px-[18px] bg-background-primary border border-text-primary rounded-l-[10px] rounded-br-[10px]">
				<img src="@/assets/img/about-us/SG.png" alt="" class="w-[30px] h-[30px] mr-3" />
				<h5 class="text-style-h-5-500 text-text-primary">{{ t('about.text89') }}</h5>
			</div>
			<div
				class="flex items-center absolute top-[280px] right-[494px] min-w-[112px] h-[54px] px-[18px] bg-background-primary border border-text-primary rounded-l-[10px] rounded-br-[10px]">
				<img src="@/assets/img/about-us/KL.png" alt="" class="w-[30px] h-[30px] mr-3" />
				<h5 class="text-style-h-5-500 text-text-primary">{{ t('invite.text88') }}</h5>
			</div>
			<div
				class="flex items-center absolute top-[295px] left-[939.5px] min-w-[112px] h-[54px] px-[18px] bg-background-primary border border-text-primary rounded-r-[10px] rounded-bl-[10px]">
				<img src="@/assets/img/about-us/manila.png" alt="" class="w-[30px] h-[30px] mr-3" />
				<h5 class="text-style-h-5-500 text-text-primary">{{ t('invite.text83') }}</h5>
			</div>
		</div>
		<div
			class="w-[1200px] min-h-[324px rounded-[20px] mx-auto bg-cover bg-center"
			:style="{ backgroundImage: `url(${join_bg})` }">
			<div class="w-full pt-[58px] flex flex-col items-center">
				<h2 class="text-style-large-2-700 text-always-white text-center mb-[11px]">
					{{ t('home.text226') }}
				</h2>
				<p class="w-[680px] text-style-medium-700 text-always-white text-center mx-auto">
					{{ t('about.text85') }}
				</p>
				<p class="w-[680px] text-style-medium-700 text-always-white text-center mx-auto">
					{{ t('about.text86') }}
				</p>
				<div
					@mouseenter="isHover1 = true"
					@mouseleave="isHover1 = false"
					@click="$router.push('/invite-job-home')"
					class="cursor-pointer min-w-[169px] h-[50px] p-4 mb-[62px] mt-[25px] rounded-full bg-always-white hover:bg-always-black flex items-center justify-center text-style-body-500">
					<span class="mr-[10px]" :class="isHover1 ? 'text-always-white' : 'text-always-black'">
						{{ t('my.text114') }}
					</span>
					<baseIcon
						:fill-class="isHover1 ? 'text-always-white' : 'text-always-black'"
						:size="15"
						name="common/btn_to"></baseIcon>
				</div>
			</div>
		</div>
	</div>
	<div v-else class="w-full bg-background-primary-m pt-[60px]">
		<h1 class="text-style-h-3-700 text-text-primary text-center">
			{{ t('about.text82') }}
		</h1>
		<div class="p-4 pb-[27px]">
			<p class="w-full text-style-medium-400 text-text-secondary text-center mb-4">
				{{ t('about.text83') }}
			</p>
			<p class="w-full text-style-medium-400 text-text-secondary text-center">
				{{ t('about.text84') }}
			</p>
		</div>
		<div class="w-full max-w-[716px] mx-auto relative">
			<img :src="theme.value === 'dark' ? frame_dark_ph : frame_ph" alt="" />
			<div
				class="flex items-center absolute top-[9.5%] right-[67%] min-w-[51px] h-[24px] px-[7px] bg-background-primary border border-text-primary rounded-l-[4px] rounded-br-[4px]">
				<img src="@/assets/img/about-us/london.png" alt="" class="w-[14px] h-[14px] mr-1" />
				<span class="text-style-small-3-500 text-text-primary">{{ t('invite.text94') }}</span>
			</div>
			<div
				class="flex items-center absolute top-[7.5%] left-[58.8%] h-[24px] px-[7px] bg-background-primary border border-text-primary rounded-r-[4px] rounded-bl-[4px]">
				<img src="@/assets/img/about-us/dubai.png" alt="" class="w-[14px] h-[14px] mr-1" />
				<span class="text-style-small-3-500 text-text-primary">{{ t('invite.text54') }}</span>
			</div>
			<div
				class="flex items-center absolute top-[36%] right-[47.5%] h-[24px] px-[7px] bg-background-primary border border-text-primary rounded-l-[4px] rounded-br-[4px]">
				<img src="@/assets/img/about-us/HK.png" alt="" class="w-[14px] h-[14px] mr-1" />
				<span class="text-style-small-3-500 text-text-primary">{{ t('about.text87') }}</span>
			</div>
			<div
				class="flex items-center absolute top-[31.5%] left-[81.2%] h-[24px] px-[7px] bg-background-primary border border-text-primary rounded-r-[4px] rounded-bl-[4px]">
				<img src="@/assets/img/about-us/seoul.png" alt="" class="w-[14px] h-[14px] mr-1" />
				<span class="text-style-small-3-500 text-text-primary">{{ t('about.text88') }}</span>
			</div>
			<div
				class="flex items-center absolute top-[57%] right-[69%] h-[24px] px-[7px] bg-background-primary border border-text-primary rounded-l-[4px] rounded-br-[4px]">
				<img src="@/assets/img/about-us/SG.png" alt="" class="w-[14px] h-[14px] mr-1" />
				<span class="text-style-small-3-500 text-text-primary">{{ t('about.text89') }}</span>
			</div>
			<div
				class="flex items-center absolute top-[73%] right-[46.7%] h-[24px] px-[7px] bg-background-primary border border-text-primary rounded-l-[4px] rounded-br-[4px]">
				<img src="@/assets/img/about-us/KL.png" alt="" class="w-[14px] h-[14px] mr-1" />
				<span class="text-style-small-3-500 text-text-primary">{{ t('invite.text88') }}</span>
			</div>
			<div
				class="flex items-center absolute top-[77%] left-[73.2%] h-[24px] px-[7px] bg-background-primary border border-text-primary rounded-r-[4px] rounded-bl-[4px]">
				<img src="@/assets/img/about-us/manila.png" alt="" class="w-[14px] h-[14px] mr-1" />
				<span class="text-style-small-3-500 text-text-primary">{{ t('invite.text83') }}</span>
			</div>
		</div>
		<div class="w-full py-[60px] px-4 flex flex-col items-center bg-text-brand">
			<h1 class="text-style-h-3-700 text-always-white text-center mb-4">
				{{ t('home.text226') }}
			</h1>
			<p class="text-style-medium-700 text-always-white text-center">
				{{ t('about.text85') }}
			</p>
			<p class="text-style-medium-700 text-always-white text-center my-4">
				{{ t('about.text86') }}
			</p>
			<div
				@mouseenter="isHover1 = true"
				@mouseleave="isHover1 = false"
				@click="$router.push('/invite-job-home')"
				class="cursor-pointer min-w-[169px] h-[48px] p-4 rounded-full bg-always-white hover:bg-always-black flex items-center justify-center text-style-body-500">
				<span class="mr-[10px]" :class="isHover1 ? 'text-always-white' : 'text-always-black'">
					{{ t('my.text114') }}
				</span>
				<baseIcon
					:fill-class="isHover1 ? 'text-always-black' : 'text-always-black'"
					:size="15"
					name="common/btn_to"></baseIcon>
			</div>
		</div>
	</div>
</template>
<script setup>
import baseIcon from '@/components/base/icon/index.vue'
import frame from '@/assets/img/about-us/frame.png'
import frame_ph from '@/assets/img/about-us/frame_ph.png'
import frame_dark from '@/assets/img/about-us/frame_dark.png'
import frame_dark_ph from '@/assets/img/about-us/frame_dark_ph.png'
import join_bg from '@/assets/img/about-us/join_bg.png'
import { useThemeStore } from '@/store/modules/theme'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const { t } = useI18n()
const theme = useThemeStore()

const isHover1 = ref(false)
</script>
<style lang="scss" scoped></style>
