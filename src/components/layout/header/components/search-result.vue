<template>
	<div class="ph:flex ph:flex-col h-full relative">
		<n-tabs
			type="line"
			:default-value="active"
			:value="active"
			:tabs-padding="12"
			@update:value="onChangeActive"
			class="border-b border-border-strong sticky top-0 z-[999]"
			tab-class="text-style-medium-500"
			:class="theme.value === 'dark' ? ' bg-background-secondary' : ' bg-background-primary'"
			style="--n-tab-padding: 11px 0">
			<n-tab v-for="(item, index) in d_tabsList" :key="index" :name="item.value">
				{{ item.name }}
			</n-tab>
		</n-tabs>
		<div
			v-if="searchStore.refreshing && searchStore.pageInfo?.page === 1"
			:class="isWeb ? 'h-[calc(100%-50px)]' : 'h-[calc(100%-106px)]'"
			class="w-full flex items-center justify-center">
			<LottieIcon />
		</div>
		<div v-else>
			<div class="ph:hidden" v-if="!noData">
				<SearchAll v-if="active === SearchTabsEnum.all" />
				<TabRecharge v-if="active === SearchTabsEnum.recharge" />
				<Trader v-if="active === SearchTabsEnum.traders" />
				<SpotsGood v-if="active === SearchTabsEnum.spot" />
				<Questions v-if="active === SearchTabsEnum.questions" />
				<Notices v-if="active === SearchTabsEnum.notices" />
				<Contract v-if="active === SearchTabsEnum.futures" />
				<Community v-if="active === SearchTabsEnum.community" />
				<Func v-if="active === SearchTabsEnum.functions" />
			</div>
			<div class="web:hidden pd:hidden ph:flex-1 ph:pt-2.5" v-if="!noData">
				<SearchAll v-if="active === SearchTabsEnum.all" />
				<TabRecharge v-if="active === SearchTabsEnum.recharge" />
				<Trader v-if="active === SearchTabsEnum.traders" />
				<SpotsGood v-if="active === SearchTabsEnum.spot" />
				<Questions v-if="active === SearchTabsEnum.questions" />
				<Notices v-if="active === SearchTabsEnum.notices" />
				<Contract v-if="active === SearchTabsEnum.futures" />
				<Community v-if="active === SearchTabsEnum.community" />
				<Func v-if="active === SearchTabsEnum.functions" />
			</div>
			<div class="mt-[80px] px-[16px] text-center" v-if="noData">
				<img
					:src="theme.value === 'dark' ? searchNoDataImg : searchNoDataImgLight"
					class="w-[102px] h-[90px] m-auto" />
				<p class="mt-[16px] text-style-small-400 text-text-secondary">
					{{ t(`home.text138`) }}
					<span class="text-style-medium-400 text-text-primary px-[1px]">
						{{ searchStore.searchValue }}
					</span>
					{{ t(`home.subtext138`) }}
				</p>
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import { reactive } from 'vue'
import searchNoDataImg from '@/assets/img/home/search-result-nodata.svg'
import searchNoDataImgLight from '@/assets/img/home/search-result-nodata-light.svg'
import LottieIcon from '@/components/common/lottie-icon.vue'
import { SearchTabsEnum } from '@/enums/index'
import { useSearchStore } from '@/store/modules/public-search/search'
import SearchAll from './tab-all.vue'
import SpotsGood from './tab-spotsGood.vue'
import Questions from './tab-questions.vue'
import Notices from './tab-notices.vue'
import Contract from './tab-contract.vue'
import Community from './tab-community.vue'
import Trader from './tab-trader.vue'
import Func from './tab-func.vue'
import { useThemeStore } from '@/store/modules/theme'
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()
const theme = useThemeStore()
import { computed } from 'vue'
import { onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'

const { isWeb } = useWindowResize()

const { t } = useI18n()
const searchStore = useSearchStore()
const initContracts = () => {
	if (!appStore.contracts?.length) {
		appStore.getContractLists()
	}
}
initContracts()
const state = reactive({
	tabsList: [
		{
			name: t(`home.text139`),
			value: SearchTabsEnum.all
		},
		{
			name: t(`home.text4`),
			value: SearchTabsEnum.futures
		},
		{
			name: t(`home.text135`),
			value: SearchTabsEnum.traders
		},
		{
			name: t(`home.text3`),
			value: SearchTabsEnum.spot
		},
		{
			name: t(`home.text13`),
			value: SearchTabsEnum.community
		},
		{
			name: t(`home.text140`),
			value: SearchTabsEnum.functions
		},
		{
			name: t(`router.txt35`),
			value: SearchTabsEnum.notices
		},
		{
			name: t(`invite.text146`),
			value: SearchTabsEnum.questions
		}
	],
	searchNoData: false
})

const d_tabsList = computed(() => {
	const tabs = state.tabsList

	const hasArr = tabs.filter((item) => {
		const arr: any = searchStore.activeArr ? searchStore.activeArr : searchStore.result
		return arr[item.value]?.count > 0
	})

	if (hasArr.length > 0) {
		return [
			{
				name: t(`home.text139`),
				value: SearchTabsEnum.all
			},
			...hasArr
		]
	}

	return []
})

const active = computed(() => searchStore.active)
const noData = computed(() => searchStore.noData)
const onChangeActive = (active: SearchTabsEnum) => {
	// searchStore.clearResult()
	// searchStore.setNoData(false)
	searchStore.setActive(active)
	searchStore.resetPageInfo()
}
onMounted(() => {
	// console.log(searchStore.active, active)
})
</script>
<style lang="scss" scoped>
@use '@/styles/index';
:deep(.n-tabs-tab-pad) {
	width: 16px;
}
:deep(.n-tabs-wrapper) {
	.n-tabs-tab-wrapper {
		.n-tabs-tab {
			.n-tabs-tab__label {
				@extend .text-style-medium-500;
			}
		}
	}
}
</style>
