<template>
	<div v-if="isWeb" class="bg-background-primary-m pt-[100px]">
		<div class="web-container overflow-hidden relative">
			<h1
				:class="isEnglish ? 'top-mona' : 'text-style-large-2-700'"
				class="w-full text-text-primary text-center">
				{{ t('home.text223') }}
			</h1>
			<div class="flex flex-row-reverse h-[520px] mt-[80px]">
				<div
					class="win-prob-box flex h-full bg-text-brand rounded-[24px] ml-[15px]"
					@mouseenter="handleMouseEnter"
					@mouseleave="handleMouseLeave">
					<div class="win-prob-box-txt pl-[50px] relative">
						<h2 class="alterText1 text-style-h-2-400 text-always-black mt-[100px]">
							{{ t('home.text224') }}
						</h2>
						<div
							class="win-prob-box-txt-2 text-style-body-400"
							:class="theme.value === 'dark' ? 'text-always-black' : 'text-text-secondary'">
							{{ t('home.text225') }}
						</div>

						<router-link
							to="/community"
							class="win-prob-box-btn cursor-pointer absolute top-[381px] left-[50px] w-[181px] h-12 p-[14px] text-center rounded-full bg-always-black text-style-medium-700 text-always-white">
							{{ t('home.text226') }}
						</router-link>
					</div>

					<div ref="winProbBoxImgRef" class="win-prob-box-img w-[450px] h-full">
						<img class="w-full h-full" src="@/assets/img/home/home-investor-community-2.png" />
					</div>
				</div>

				<div class="cognition-box flex h-full bg-background-tertiary rounded-[24px] relative">
					<img
						v-if="theme.value === 'dark'"
						class="cognition-box-bg-1 h-full absolute left-0 rounded-l-[24px]"
						src="@/assets/img/home/home-investor-community-4.png" />
					<img
						v-if="theme.value === 'dark'"
						class="cognition-box-bg-2 h-full absolute right-0 rounded-r-[24px]"
						src="@/assets/img/home/home-investor-community-3.png" />
					<div class="cognition-box-txt w-[400px] pl-[50px] relative">
						<h1 class="alterText2 text-style-h-1-700 text-text-primary mt-[100px]">
							{{ t('home.text228') }}
						</h1>
						<div class="cognition-box-txt-2 text-style-body-400 text-text-secondary mt-[24px]">
							{{ t('home.text227') }}
						</div>

						<router-link
							to="/community"
							class="cognition-box-btn cursor-pointer z-index-1 absolute top-[381px] left-[50px] w-[181px] h-12 p-[14px] text-center rounded-full bg-text-brand hover:bg-function-brand-hover text-style-medium-700 !text-always-black">
							{{ t('home.text226') }}
						</router-link>
					</div>

					<div ref="cognitionBoxImgRef" class="cognition-box-img w-[450px] h-full">
						<img class="w-full h-full" src="@/assets/img/home/home-investor-community-1.png" />
					</div>
				</div>
			</div>
		</div>
	</div>
	<div v-else class="bg-background-primary-m py-[60px] px-4">
		<h3
			:class="isEnglish ? 'mobile-top-mona' : 'text-style-h-3-700'"
			class="w-full text-text-primary text-center">
			{{ t('home.text223') }}
		</h3>
		<div class="mt-[60px] w-full min-h-[600px] bg-background-tertiary rounded-[24px]">
			<img class="w-full" src="@/assets/img/home/ph-investor-community.png" alt="" />
			<div class="mt-4 px-4">
				<h3 class="text-style-h-3-700 text-text-primary">{{ t('home.text228') }}</h3>
				<div class="my-6 text-style-medium-400 text-text-secondary">{{ t('home.text227') }}</div>
			</div>
			<div class="px-4 pb-10">
				<router-link
					to="/community"
					class="cursor-pointer block min-w-[181px] w-[181px] h-12 py-[14px] text-center rounded-full bg-text-brand text-style-medium-700 text-always-black">
					{{ t('home.text226') }}
				</router-link>
			</div>
		</div>
		<div class="mt-8 bg-text-brand w-full min-h-[600px] rounded-[24px]">
			<img class="w-full" src="@/assets/img/home/ph-investor-community-2.png" alt="" />
			<div class="mt-4 px-4">
				<h3 class="text-style-h-3-700 text-always-black">{{ t('home.text224') }}</h3>
				<div
					class="my-6 text-style-medium-400"
					:class="theme.value === 'dark' ? 'text-always-black' : 'text-text-secondary'">
					{{ t('home.text225') }}
				</div>
			</div>
			<div class="px-4 pb-10">
				<router-link
					to="/community"
					class="cursor-pointer block min-w-[181px] w-[181px] h-12 py-[14px] text-center rounded-full bg-always-black text-style-medium-700 text-always-white">
					{{ t('home.text226') }}
				</router-link>
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
const { isWeb } = useWindowResize()
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()

const { t } = useI18n()
const router = useRouter()
const cognitionBoxImgRef = ref()
const winProbBoxImgRef = ref()
// eslint-disable-next-line no-undef
let mouseEnterTimeout: string | number | NodeJS.Timeout | null | undefined = null
// eslint-disable-next-line no-undef
let mouseLeaveTimeout: string | number | NodeJS.Timeout | null | undefined = null

const handleMouseEnter = () => {
	if (mouseLeaveTimeout) {
		clearTimeout(mouseLeaveTimeout)
	}
	if (cognitionBoxImgRef.value.style) {
		cognitionBoxImgRef.value.style.display = 'none'
		cognitionBoxImgRef.value.classList.remove('fade-in')
		cognitionBoxImgRef.value.classList.add('fade-out')
	}

	document.querySelector('.alterText1')?.classList.add('text-style-h-2-700')
	document.querySelector('.alterText1')?.classList.remove('text-style-h-2-400')
	document.querySelector('.alterText2')?.classList.remove('text-style-h-2-700')
	document.querySelector('.alterText2')?.classList.add('text-style-h-2-400')

	winProbBoxImgRef.value.style.display = 'block'
	mouseEnterTimeout = setTimeout(() => {
		if (winProbBoxImgRef.value.style) {
			winProbBoxImgRef.value.classList.remove('fade-out')
			winProbBoxImgRef.value.classList.add('fade-in')
		}
	}, 500)
}

const handleMouseLeave = () => {
	if (mouseEnterTimeout) {
		clearTimeout(mouseEnterTimeout)
	}
	if (winProbBoxImgRef.value.style) {
		winProbBoxImgRef.value.style.display = 'none'
		winProbBoxImgRef.value.classList.remove('fade-in')
		winProbBoxImgRef.value.classList.add('fade-out')
	}
	document.querySelector('.alterText1')?.classList.remove('text-style-h-2-700')
	document.querySelector('.alterText1')?.classList.add('text-style-h-2-400')
	document.querySelector('.alterText2')?.classList.remove('text-style-h-2-400')
	document.querySelector('.alterText2')?.classList.add('text-style-h-2-700')

	cognitionBoxImgRef.value.style.display = 'block'
	mouseLeaveTimeout = setTimeout(() => {
		if (cognitionBoxImgRef.value.style) {
			cognitionBoxImgRef.value.classList.remove('fade-out')
			cognitionBoxImgRef.value.classList.add('fade-in')
		}
	}, 500)
}

const isEnglish = computed(() => {
	return appStore.globalLan == 'en_US'
})
</script>
<style lang="scss" scoped>
.top-mona {
	font-family: 'MonaSans-ExtraBold';
	font-size: 56px;
	font-style: normal;
	font-weight: 700;
	line-height: 64px;
}
.mobile-top-mona {
	font-family: 'MonaSans-ExtraBold';
	font-size: 32px;
	font-style: normal;
	font-weight: 700;
	line-height: 40px;
}

.win-prob-box-txt,
.cognition-box-txt,
.cognition-box,
.win-prob-box {
	transition: width 0.25s linear;
}

.cognition-box-txt-2,
.win-prob-box-txt-2 {
	transition: margin-top 0.25s linear;
}

.cognition-box-img {
	display: block;
	opacity: 1;
	transition: opacity 1.2s ease; // 添加渐变效果
}
.win-prob-box-img {
	display: none;
	opacity: 0;
	transition: opacity 1.2s ease; // 添加渐变效果
}
.win-prob-box-img.fade-in {
	display: block; // 显示元素
	opacity: 1; // 完全不透明
}

.win-prob-box-img.fade-out {
	display: block; // 保持元素可见
	opacity: 0; // 逐渐透明
}

.cognition-box-img.fade-in {
	display: block; // 显示元素
	opacity: 1; // 完全不透明
}

.cognition-box-img.fade-out {
	display: block; // 保持元素可见
	opacity: 0; // 逐渐透明
}

.cognition-box {
	width: 850px;
}

.cognition-box-txt {
	width: 400px;
}

.win-prob-box {
	width: 336px;
}

.win-prob-box-txt {
	width: 286px;
}

.win-prob-box-btn {
	display: none;
}

.cognition-box-btn {
	display: block;
}

.cognition-box-txt-2 {
	margin-top: 24px;
}

.win-prob-box-txt-2 {
	margin-top: 140px;
}

.win-prob-box:hover {
	width: 850px;
	.win-prob-box-txt {
		width: 400px;
	}
	.win-prob-box-btn {
		display: block;
	}
	.win-prob-box-txt-2 {
		margin-top: 24px;
	}
}

.win-prob-box:hover + .cognition-box {
	width: 336px;
	.cognition-box-txt {
		width: 286px;
	}
	.cognition-box-btn {
		display: none;
	}
	.cognition-box-txt-2 {
		margin-top: 140px;
	}
	.cognition-box-bg-1,
	.cognition-box-bg-2 {
		display: none;
	}
}
</style>
