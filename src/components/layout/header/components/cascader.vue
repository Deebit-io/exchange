<template>
	<div class="" :class="[showSub ? 'w-[586px] h-[470px]' : '']">
		<div @mouseleave="hideVisible">
			<div v-for="(menu_item, index) in standardMenu" :key="index" class="flex flex-1">
				<div
					class="flex flex-1 w-full cursor-pointer justify-between items-center hover:bg-background-tertiary p-2 rounded-[8px]"
					:class="[
						{ 'bg-background-tertiary': state.showTypeIndex === index },
						{ '!rounded-bl-2xl': standardMenu.length === index + 1 },
						index === standardMenu.length - 1 ? '' : 'mb-3'
					]"
					@mouseenter="showIndex('showTypeIndex', index, true)">
					<div class="mr-4 flex items-start">
						<div>
							<component :is="menu_item.svgIcon" />
						</div>
						<div class="pl-1">
							<div class="text-style-medium-500 text-text-primary">{{ menu_item.title }}</div>
							<div class="text-style-small-400 text-text-tertiary">{{ menu_item.desc }}</div>
						</div>
					</div>
					<base-icon
						name="header/sub-menu/arrow-right"
						:size="12"
						class="ml-[4px] font-bold"
						:class="
							theme.value !== 'dark' ? 'text-always-black' : 'text-text-secondary'
						"></base-icon>
				</div>
				<div class="flex w-full flex-1 ml-4" v-if="showSub">
					<div
						class="absolute sub top-0 !rounded-br-2xl w-[50%] pr-2 h-[470px]"
						v-if="state.showTypeIndex === index">
						<n-virtual-list style="max-height: 470px" :item-size="48" :items="menu_item.children">
							<template #default="{ item }">
								<router-link
									:to="`/stFuture/${item.symbol}`"
									@click="symbolChange(item)"
									class="cursor-pointer block text-text-primary items-center py-2.5 px-2 mr-2 rounded-[8px] hover:bg-background-tertiary"
									@mouseenter="showIndex('showChildIdex', menu_item.children.indexOf(item), true)"
									@mouseleave="showIndex('showChildIdex', menu_item.children.indexOf(item), false)">
									<div class="flex items-center">
										<div class="h-6 !w-6 mr-2">
											<SymbolIcon :symbol="item.multiplierCoin" />
										</div>
										<div class="flex-1">
											<div class="flex items-center justify-between text-text-primary">
												<div class="flex items-center">
													<div class="text-style-small-500 mr-0.5">{{ contractSymbol(item) }}</div>
													<div
														class="text-style-small-400 text-text-cue bg-secondary px-0.5 rounded-[2px]">
														{{ t(`sfutures.text94`) }}
													</div>
												</div>
												<div class="text-style-small-400">{{ item.close }}</div>
											</div>
											<div class="flex justify-between">
												<div class="text-style-small-400 text-text-tertiary truncate max-w-[120px]">
													{{ item.coinAlias || '--' }}
												</div>
												<div
													class="text-style-small-400"
													:class="item.rose >= 0 ? 'text-function-buy' : 'text-function-sell'">
													{{ item.rose !== undefined ? `${fixdRose(item.rose)}%` : '--' }}
												</div>
											</div>
										</div>
									</div>
									<!-- <base-icon
										name="right-arrow-icon"
										:size="16"
										class="ml-[4px] text-link-default"
										v-if="state.showChildIdex === menu_item.children.indexOf(item)"></base-icon> -->
								</router-link>
							</template>
						</n-virtual-list>
						<!-- <div
							v-for="(child, idx) in item.children"
							:key="idx"
							@click="symbolChange(child)"
							class="flex flex-1 cursor-pointer justify-between text-text-primary items-center px-4 h-[48px] hover:bg-background-tertiary"
							@mouseenter="showIndex('showChildIdex', idx, true)"
							@mouseleave="showIndex('showChildIdex', idx, false)">
							<div class="flex items-center">
								<img
									:src="getCoin(child.multiplierCoin)"
									alt=""
									class="rounded-full h-6 w-6 mr-2" />
								<span>{{ showSymbol(child) }}</span>
							</div>
							<base-icon
								name="right-arrow-icon"
								:size="16"
								class="ml-[4px] text-link-default"
								v-if="state.showChildIdex === idx"></base-icon>
						</div> -->
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
import { quotationTabThreeEnum } from '@/enums/quotation-enum'
import SymbolIcon from '@/components/common/symbol-icon.vue'
import BaseIcon from 'base/icon/index.vue'
import { reactive, computed, defineEmits, markRaw, defineAsyncComponent } from 'vue'
import { useMarketStore } from '@/store/modules/market'
import { contractSymbol } from '@/utils/futures'
const marketStore = useMarketStore()
import { routeTo } from '@/utils/routeTo'
import { fixdRose } from '@/utils/futures'
const emit = defineEmits(['change-popupVisible'])
const modules = import.meta.glob('../svgs/*.vue')
const fetchComponents = (e: string) => {
	const link: any = modules[`../svgs/${e}.vue`]
	return markRaw(defineAsyncComponent(link))
}
const state = reactive({
	showTypeIndex: 0 as any,
	showChildIdex: '' as any,
	menuList: [
		{
			path: '/stFuture/:symbol',
			title: t(`sfutures.text147`),
			key: quotationTabThreeEnum.cryptoCurrency,
			icon: 'header/sub-menu/sub_cryptoCurrency',
			svgIcon: fetchComponents('B_0'),
			desc: t('other.text7'),
			mobilePath: '/#/contract',
			children: []
		},
		{
			path: '/stFuture/:symbol',
			title: t(`sfutures.text148`),
			key: quotationTabThreeEnum.stock,
			icon: 'header/sub-menu/sub_stock',
			svgIcon: fetchComponents('B_1'),
			desc: t('other.text8'),
			mobilePath: '/#/contract',
			children: []
		},
		{
			path: '/stFuture/:symbol',
			title: t(`sfutures.text149`),
			key: quotationTabThreeEnum.index,
			icon: 'header/sub-menu/sub_index',
			svgIcon: fetchComponents('B_2'),
			desc: t('other.text9'),
			mobilePath: '/#/contract',
			children: []
		},
		{
			path: '/stFuture/:symbol',
			title: t(`sfutures.text150`),
			key: quotationTabThreeEnum.forex,
			svgIcon: fetchComponents('B_3'),
			desc: t('other.text10'),
			icon: 'header/sub-menu/sub_forex',
			mobilePath: '/#/contract',
			children: []
		},
		{
			path: '/stFuture/:symbol',
			title: t(`sfutures.text151`),
			desc: t('other.text11'),
			key: quotationTabThreeEnum.bulk,
			svgIcon: fetchComponents('B_4'),
			icon: 'header/sub-menu/sub_bulk',
			mobilePath: '/#/contract',
			children: []
		},
		{
			path: '/stFuture/:symbol',
			title: 'ETF',
			key: quotationTabThreeEnum.etf,
			svgIcon: fetchComponents('B_5'),
			desc: t('other.text12'),
			icon: 'header/sub-menu/sub_etf',
			mobilePath: '/#/contract',
			children: []
		}
	]
})

const standardMenu = computed(() => {
	const data = marketStore.standardWsData
	if (marketStore.standardContractGroupList && marketStore.standardContractGroupList.length > 0) {
		let standardList: any = marketStore.standardContractGroupList?.map((item) => {
			const someName = state.menuList.find((same) => same.key === item.kind)
			const sortChild = item.contractList.sort(
				(a: any, b: any) => parseFloat(a.sort) - parseFloat(b.sort)
			)
			sortChild.forEach((child) => {
				if (data[child.subSymbol]) {
					child.close = data[child.subSymbol]?.close
					child.rose = data[child.subSymbol]?.rose
				}
			})
			return {
				...someName,
				...item,
				children: sortChild
			}
		})
		return standardList
	}
	return state.menuList
})
const initData = async () => {
	if (!marketStore.standardContractGroupList?.length) {
		await marketStore.fetchStandardContract()
		marketStore.listenerStandarStWebWorker()
	} else {
		marketStore.listenerStandarStWebWorker()
	}
}
initData()
const showSub = computed(() => {
	if (typeof state.showTypeIndex === 'string') return false
	return true
})
const hideVisible = () => {
	emit('change-popupVisible', false) // 关闭popup弹窗
}

// 点击切换币对
const symbolChange = (item: object) => {
	emit('change-popupVisible', false) // 关闭popup弹窗
	// routeTo(`/stFuture/${item.symbol}`)
}
const showIndex = (type: string, idx: number, show: boolean) => {
	if (!show) {
		state[type] = ''
	} else {
		state[type] = idx
	}
}
</script>
<style lang="scss">
::-webkit-scrollbar {
	width: 5px;
}

/* 设置滚动条轨道的样式 */
::-webkit-scrollbar-track {
	background: var(--color-background-tertiary);
}

/* 设置滚动滑块的样式 */
::-webkit-scrollbar-thumb {
	background: var(--color-text-tertiary);
}
</style>
