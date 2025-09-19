<script lang="ts" setup>
import { ref, onMounted, watch } from 'vue'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()
import { useWindowResize } from '@/hooks/useWindowResize'
const { isPh } = useWindowResize()
const { t, locale } = useI18n()
const list = ref<Array<any>>([])
const initialList = () => {
	return (list.value = [
		{
			id: 1,
			name: t(`home.text49`),
			title: t(`home.text50`),
			desc: t(`home.text51`)
		},
		{
			id: 2,
			name: t(`home.text52`),
			title: t(`home.text53`),
			desc: t(`home.text54`)
		},
		{
			id: 3,
			name: t(`home.text55`),
			title: t(`home.text56`),
			desc: t(`home.text57`)
		}
	])
}
watch(
	() => locale.value,
	() => initialList()
)
const activeTab = ref(0)
const selectTab = (index: number) => {
	activeTab.value = index
}

onMounted(() => {
	initialList()
})
</script>
<template>
	<div
		class="mt-[108px] flex justify-between w-[1200px] pd:w-[100%] pd:justify-center"
		v-if="!isPh">
		<img
			src="@/assets/img/home/wallet_light_1.png"
			alt=""
			:class="[appStore.mq === 'web' ? 'w-[510px] h-[530px]' : 'w-[340px] h-[353px]']"
			v-if="activeTab === 0 && theme.value === 'light'" />
		<img
			src="@/assets/img/home/wallet_light_2.png"
			alt=""
			:class="[appStore.mq === 'web' ? 'w-[510px] h-[530px]' : 'w-[340px] h-[353px]']"
			v-if="activeTab === 1 && theme.value === 'light'" />
		<img
			src="@/assets/img/home/wallet_light_3.png"
			alt=""
			:class="[appStore.mq === 'web' ? 'w-[510px] h-[530px]' : 'w-[340px] h-[353px]']"
			v-if="activeTab === 2 && theme.value === 'light'" />
		<img
			src="@/assets/img/home/wallet_dark_1.png"
			alt=""
			:class="[appStore.mq === 'web' ? 'w-[510px] h-[530px]' : 'w-[340px] h-[353px]']"
			v-if="activeTab === 0 && theme.value === 'dark'" />
		<img
			src="@/assets/img/home/wallet_dark_2.png"
			alt=""
			:class="[appStore.mq === 'web' ? 'w-[510px] h-[530px]' : 'w-[340px] h-[353px]']"
			v-if="activeTab === 1 && theme.value === 'dark'" />
		<img
			src="@/assets/img/home/wallet_dark_3.png"
			alt=""
			:class="[appStore.mq === 'web' ? 'w-[510px] h-[530px]' : 'w-[340px] h-[353px]']"
			v-if="activeTab === 2 && theme.value === 'dark'" />
		<div :class="[appStore.mq === 'web' ? 'w-[582px] mr-[34px] mt-[90px]' : 'mt-[54px] w-[383px]']">
			<h4
				:class="[appStore.mq === 'web' ? 'text-style-h-4-700' : 'text-style-medium-700']"
				class="border-border-strong border p-2 rounded-2xl flex justify-between">
				<div
					@mouseenter="selectTab(index)"
					:class="[
						activeTab === index
							? 'text-text-inverse-primary bg-background-inverse-primary'
							: 'text-text-primary'
					]"
					class="px-[30px] pd:px-5 py-4 pd:py-[10px] rounded-xl cursor-pointer"
					v-for="(item, index) in list"
					:key="index">
					{{ item.name }}
				</div>
			</h4>
			<h1
				class="mt-[77px] pd:mt-8 text-text-primary"
				:class="[appStore.mq === 'web' ? 'text-style-h-1-700' : 'text-style-h-2-700']">
				{{ list[activeTab]?.title }}
			</h1>
			<h4
				class="mt-6 pd:mt-8 text-text-secondary"
				:class="[appStore.mq === 'web' ? 'text-style-h-4-500' : 'text-style-h-6-500']">
				{{ list[activeTab]?.desc }}
			</h4>
		</div>
	</div>
	<div class="px-4 pt-[80px]" v-else>
		<div
			class="border-border-strong border p-2 rounded-2xl text-style-medium-700 flex justify-between">
			<div
				@mouseenter="selectTab(index)"
				:class="[
					activeTab === index
						? 'text-text-inverse-primary bg-background-inverse-primary'
						: 'text-text-primary'
				]"
				class="px-4 py-3 rounded-md cursor-pointer"
				v-for="(item, index) in list"
				:key="index">
				{{ item.name }}
			</div>
		</div>
		<h3 class="mt-[30px] text-text-primary text-style-h-3-700">{{ list[activeTab]?.title }}</h3>
		<div class="mt-4 text-style-body-500 text-text-secondary mb-10">
			{{ list[activeTab]?.desc }}
		</div>
		<img
			src="@/assets/img/home/wallet_light_1.png"
			alt=""
			class="w-[343px] h-[356px] mx-auto"
			v-if="activeTab === 0 && theme.value === 'light'" />
		<img
			src="@/assets/img/home/wallet_light_2.png"
			alt=""
			class="w-[343px] h-[356px] mx-auto"
			v-if="activeTab === 1 && theme.value === 'light'" />
		<img
			src="@/assets/img/home/wallet_light_3.png"
			alt=""
			class="w-[343px] h-[356px] mx-auto"
			v-if="activeTab === 2 && theme.value === 'light'" />
		<img
			src="@/assets/img/home/wallet_dark_1.png"
			alt=""
			class="w-[343px] h-[356px] mx-auto"
			v-if="activeTab === 0 && theme.value === 'dark'" />
		<img
			src="@/assets/img/home/wallet_dark_2.png"
			alt=""
			class="w-[343px] h-[356px] mx-auto"
			v-if="activeTab === 1 && theme.value === 'dark'" />
		<img
			src="@/assets/img/home/wallet_dark_3.png"
			alt=""
			class="w-[343px] h-[356px] mx-auto"
			v-if="activeTab === 2 && theme.value === 'dark'" />
	</div>
</template>
<style lang="scss" scoped></style>
