<template>
	<div class="ph:h-full">
		<!-- 充值 -->
		<div v-if="data.recharge?.count">
			<TabRecharge :is-all="true" :data="data.recharge" />
		</div>
		<!-- 交易员 -->
		<div v-if="data.traders?.count">
			<div class="flex items-center justify-between h-[44px] px-4">
				<p class="text-style-medium-500 text-text-primary">{{ $t(`home.text135`) }}</p>
				<base-icon
					@mouseover="icon4 = searchIcon.hover"
					@mouseleave="icon4 = searchIcon.more"
					:name="icon4"
					:size="24"
					@click="handleTo(SearchTabsEnum.traders)"></base-icon>
			</div>
			<Trader :is-all="true" :data="data.traders" />
		</div>
		<!-- 合约 -->
		<div v-if="data.futures?.count">
			<div class="flex items-center justify-between h-[44px] px-4">
				<p class="text-style-medium-500 text-text-primary">{{ $t(`home.text4`) }}</p>
				<base-icon
					@mouseover="icon1 = searchIcon.hover"
					@mouseleave="icon1 = searchIcon.more"
					:name="icon1"
					:size="24"
					@click="handleTo(SearchTabsEnum.futures)"></base-icon>
			</div>
			<Contract :is-all="true" :data="data.futures" />
		</div>
		<!-- 现货 -->
		<div v-if="data.spot?.count">
			<!-- <div class="flex items-center justify-between mt-[10px]">
				<p class="text-style-body-500 text-text-primary">{{ $t(`home.text3`) }}</p>
				<base-icon
					@mouseover="icon2 = 'header/search-to-more-hover'"
					@mouseleave="icon2 = 'header/search-to-more'"
					:name="icon2"
					:size="24"
					@click="handleTo(SearchTabsEnum.spot)"></base-icon>
			</div>
			<SpotsGood :is-all="true" :data="data.spot" /> -->
			<div class="flex items-center justify-between h-[44px] px-4">
				<p class="text-style-medium-500 text-text-primary">{{ $t(`home.text3`) }}</p>
				<base-icon
					@mouseover="icon3 = searchIcon.hover"
					@mouseleave="icon3 = searchIcon.more"
					:name="icon3"
					:size="24"
					@click="handleTo(SearchTabsEnum.spot)"></base-icon>
			</div>
			<SpotsGood :is-all="true" :data="data.spot" />
		</div>
		<!-- 社区 -->
		<div v-if="data.community?.count">
			<div class="flex items-center justify-between h-[44px] px-4">
				<p class="text-style-medium-500 text-text-primary">{{ $t(`home.text13`) }}</p>
				<base-icon
					@mouseover="icon3 = searchIcon.hover"
					@mouseleave="icon3 = searchIcon.more"
					:name="icon3"
					:size="24"
					@click="handleTo(SearchTabsEnum.community)"></base-icon>
			</div>
			<Community :is-all="true" :data="data.community" />
		</div>
		<!-- 功能 -->
		<div v-if="data.functions?.count">
			<div class="flex items-center justify-between h-[44px] px-4">
				<p class="text-style-medium-500 text-text-primary">{{ $t(`home.text140`) }}</p>
				<base-icon
					@mouseover="icon2 = searchIcon.hover"
					@mouseleave="icon2 = searchIcon.more"
					:name="icon2"
					:size="24"
					@click="handleTo(SearchTabsEnum.functions)"></base-icon>
			</div>
			<Func v-if="data.functions?.count" :data="data.functions" />
		</div>
		<!-- 问题 -->
		<div v-if="data.questions?.count">
			<div class="flex items-center justify-between h-[44px] px-4">
				<p class="text-style-medium-500 text-text-primary">{{ $t(`invite.text146`) }}</p>
				<base-icon
					@mouseover="icon5 = searchIcon.hover"
					@mouseleave="icon5 = searchIcon.more"
					:name="icon5"
					:size="24"
					@click="handleTo(SearchTabsEnum.questions)"></base-icon>
			</div>
			<Questions :is-all="true" :data="data.questions" />
		</div>
		<!--  公告-->
		<div v-if="data.notices?.count">
			<div class="flex items-center justify-between h-[44px] px-4">
				<p class="text-style-medium-500 text-text-primary">{{ $t(`router.txt35`) }}</p>
				<base-icon
					@mouseover="icon6 = searchIcon.hover"
					@mouseleave="icon6 = searchIcon.more"
					:name="icon6"
					:size="24"
					@click="handleTo(SearchTabsEnum.notices)"></base-icon>
			</div>
			<Notices :is-all="true" :data="data.notices" />
		</div>
	</div>
</template>
<script setup lang="ts">
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
import { SearchTabsEnum } from '@/enums/index'
import BaseIcon from 'base/icon/index.vue'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import Contract from './tab-contract.vue'
import Community from './tab-community.vue'
import Questions from './tab-questions.vue'
import Notices from './tab-notices.vue'
import Trader from './tab-trader.vue'
import SpotsGood from './tab-spotsGood.vue'
import TabRecharge from './tab-recharge.vue'
import { computed, ref } from 'vue'
import Func from './tab-func.vue'
import { useSearchStore } from '@/store/modules/public-search/search'
const appStore = useAppStore()
const initContracts = () => {
	if (!appStore.contracts?.length) {
		appStore.getContractLists()
	}
}
initContracts()
const searchStore = useSearchStore()
const data = computed(() => {
	return searchStore.result
})
console.log('data======')
console.log(data)
const searchIcon = computed(() => {
	if (theme.value === 'dark') {
		return {
			hover: `header/search-to-more-hover-dark`,
			disabled: `header/search-to-more-disabled-dark`,
			more: `header/search-to-more-dark`
		}
	}
	return {
		hover: `header/search-to-more-hover`,
		disabled: `header/search-to-more-disabled`,
		more: `header/search-to-more`
	}
})
const icon1 = ref(searchIcon.value.more)
const icon2 = ref(searchIcon.value.more)
const icon3 = ref(searchIcon.value.more)
const icon4 = ref(searchIcon.value.more)
const icon5 = ref(searchIcon.value.more)
const icon6 = ref(searchIcon.value.more)
const handleTo = (active: SearchTabsEnum) => {
	searchStore.setActive(active)
}
</script>
