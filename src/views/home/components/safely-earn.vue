<script lang="ts" setup>
import { computed } from 'vue'
import safeLending from '@/assets/img/home/safe-lending.svg'
import safeMining from '@/assets/img/home/safe-mining.svg'
import safeSaving from '@/assets/img/home/safe-saving.svg'
import safeLendingLight from '@/assets/img/home/safe-lending-light.svg'
import safeMiningLight from '@/assets/img/home/safe-mining-light.svg'
import safeSavingLight from '@/assets/img/home/safe-saving-light.svg'
import { useThemeStore } from '@/store/modules/theme'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()

const { t } = useI18n()
const theme = useThemeStore()
const list = computed(() => {
	return [
		{
			id: 1,
			icon: theme.value === 'dark' ? safeLending : safeLendingLight,
			title: t(`home.text77`),
			desc: t(`home.text78`)
		},
		{
			id: 2,
			icon: theme.value === 'dark' ? safeMining : safeMiningLight,
			title: t(`home.text79`),
			desc: t(`home.text80`)
		},
		{
			id: 3,
			icon: theme.value === 'dark' ? safeSaving : safeSavingLight,
			title: t(`home.text81`),
			desc: t(`home.text82`)
		}
	]
})
</script>
<template>
	<div
		v-if="isWeb"
		class="w-[1200px] mt-[104px] text-center"
		:class="[theme.value === 'dark' ? 'left-box-dark' : 'left-box-light']">
		<div
			class="mt-24 inline-block px-3 py-1 cursor-pointer text-[#A68100] text-style-small-400 rounded-[3px]"
			style="background-color: rgba(255, 212, 41, 0.2)">
			{{ t(`home.text74`) }}
		</div>
		<h1 class="text-style-large-700 text-text-primary mt-4">{{ t(`home.text75`) }}</h1>
		<h1 class="text-style-large-700 text-text-primary mt-4 relative">{{ t(`home.text76`) }}</h1>
		<div class="mt-[60px] flex justify-between">
			<div
				class="w-[370px] h-[340px] border border-transparent overflow-hidden relative safe-box rounded-3xl px-[50px] pb-[48px] flex flex-col items-center"
				v-for="item in list"
				:key="item.id">
				<img :src="item.icon" alt="" class="mt-10" />
				<h4 class="mt-[73px] text-text-primary text-style-h-4-700">{{ item.title }}</h4>
				<div class="text-style-body-400 text-text-tertiary mt-6">{{ item.desc }}</div>
				<div class="saft-box-bg w-[722px] h-[722px] absolute top-[0px]"></div>
			</div>
		</div>
	</div>
	<div
		v-else
		class="w-[100%] mt-[148px] pd:text-center ph:mt-[90px] ph:px-4"
		:class="[theme.value === 'dark' ? 'left-box-dark' : 'left-box-light', appStore.mq]">
		<div
			class="web:mt-24 inline-block px-3 py-1 cursor-pointer text-[#A68100] text-style-small-400 rounded-[3px]"
			style="background-color: rgba(255, 212, 41, 0.2)">
			{{ t(`home.text74`) }}
		</div>
		<h3 class="text-style-h-3-700 text-text-primary mt-4">{{ t(`home.text75`) }}</h3>
		<h3 class="text-style-h-3-700 text-text-primary mt-4 relative">{{ t(`home.text76`) }}</h3>
		<div class="mt-[60px] pd:px-6">
			<div
				class="w-[100%] mx-auto mb-4 h-[340px] pd:h-[290px] border border-transparent overflow-hidden relative safe-box rounded-3xl px-[50px] pb-[48px] flex flex-col items-center"
				v-for="item in list"
				:key="item.id">
				<img :src="item.icon" alt="" class="mt-10" />
				<h4 class="mt-[73px] text-text-primary text-style-h-4-700">{{ item.title }}</h4>
				<div class="text-style-body-400 text-text-tertiary mt-6">{{ item.desc }}</div>
				<div class="saft-box-bg w-[722px] h-[722px] absolute top-[0px]"></div>
			</div>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.left-box-dark {
	background-image: url('@/assets/img/home/grid-bg.png');
	background-repeat: no-repeat;
	background-position: top center;
}
.left-box-light {
	background-image: url('@/assets/img/home/grid-bg-light.png');
	background-repeat: no-repeat;
	background-position: top center;
}
.ph {
	background-position: center 300px;
}
.pd {
	background-position: center 0px;
}
.safe-box {
	transition: border 0.3s ease-in-out;
	.saft-box-bg {
		transition:
			background 0.3s ease-in-out,
			opacity 0.3s ease-in-out;
		opacity: 0;
		background: url('@/assets/img/home/saft-box-bg.png');
	}
	&:hover {
		background: var(--color-background-primary);
		border: 1px solid var(--color-border-subtle);
		.saft-box-bg {
			opacity: 1;
		}
	}
}
</style>
