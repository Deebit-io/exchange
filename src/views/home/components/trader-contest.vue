<script lang="ts" setup>
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
import { useWindowResize } from '@/hooks/useWindowResize'
const { isPh } = useWindowResize()
const router = useRouter()
const goAboutUs = () => {
	// router.push({ path: '/about-us' })
}
</script>
<template>
	<div
		v-if="!isPh"
		class="mt-[200px] pd:mt-20 w-[1200px] pd:w-[100%] pd:px-6 py-[65px] flex justify-between items-center">
		<div class="w-[500px]">
			<h1
				class="text-text-primary"
				:class="[appStore.mq === 'web' ? 'text-style-large-700' : 'text-style-h-2-700']">
				{{ t(`home.text83`) }}
			</h1>
			<div
				class="my-10"
				:class="[appStore.mq === 'web' ? 'text-style-body-700' : 'text-style-medium-500']">
				<div class="dot text-text-secondary">{{ t(`home.text84`) }}</div>
				<div
					class="dot my-5 text-text-secondary"
					v-html="t(`home.text85`, { num: '$200,000' })"></div>
				<div class="dot text-text-secondary" v-html="t(`home.text86`, { num: '90%' })"></div>
			</div>
			<button
				@click="goAboutUs"
				class="min-w-[180px] px-4 py-[15px] rounded-lg home_button h-[50px] bg-background-inverse-primary text-style-medium-700 text-text-inverse-primary">
				{{ t(`home.text87`) }}
			</button>
		</div>
		<img
			src="@/assets/img/home/percent-dark.png"
			class="pd:w-[436px] pd:h-[268px]"
			v-if="theme.value === 'dark'" />
		<img src="@/assets/img/home/percent-light.png" class="pd:w-[436px] pd:h-[268px]" v-else />
	</div>
	<div class="mt-[80px] px-4" v-else>
		<h3 class="text-style-h-3-700 text-text-primary">{{ t(`home.text83`) }}</h3>
		<div class="my-6 text-style-medium-500">
			<div class="dot text-text-secondary">
				{{ t(`home.text84`) }}
			</div>
			<div
				class="dot my-5 text-text-secondary"
				v-html="t(`home.text85`, { num: '$200,000' })"></div>
			<div class="dot text-text-secondary" v-html="t(`home.text86`, { num: '90%' })"></div>
		</div>
		<button
			@click="goAboutUs"
			class="min-w-[180px] px-4 py-[15px] mb-[60px] rounded-lg home_button h-[50px] bg-background-inverse-primary text-style-medium-700 text-text-inverse-primary">
			<!-- Join Now -->
			{{ t(`home.text87`) }}
		</button>
		<img src="@/assets/img/home/percent-dark.png" v-if="theme.value === 'dark'" />
		<img src="@/assets/img/home/percent-light.png" v-else />
	</div>
</template>
<style lang="scss" scoped>
.dot {
	padding-left: 24px;
	position: relative;
	&::before {
		content: '';
		width: 12px;
		height: 12px;
		border: 2px solid var(--color-text-secondary);
		border-radius: 50%;
		display: inline-block;
		position: absolute;
		top: 50%;
		left: 0;
		transform: translateY(-50%);
	}
}
</style>
