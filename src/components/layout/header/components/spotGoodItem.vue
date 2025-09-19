<template>
	<div class="flex items-center justify-between w-full px-4 py-[8px] hover:bg-background-tertiary">
		<div>
			<div class="flex items-center">
				<SymbolIcon :symbol="forMatItem.base" imgClass="rounded-full mr-[8px]" />
				<div>
					<p
						class="text-style-medium-400 text-text-primary"
						v-html="getHighLightText(searchStore.searchValue, forMatItem.symbol)"></p>
					<p class="text-style-small-400 text-text-tertiary">
						{{ forMatItem.longName || '--' }}
					</p>
				</div>
			</div>
		</div>
		<div>
			<p class="text-style-medium-400 text-text-primary flex justify-end">
				{{ forMatItem.close < 0 ? '--' : forMatItem.close }}
			</p>
			<p
				class="text-style-small-400 flex justify-end"
				:class="
					forMatItem.rose.substring(0, 1) === '+' || forMatItem.rose > 0
						? 'text-function-buy'
						: 'text-function-sell'
				">
				{{ forMatItem.rose }}%
			</p>
		</div>
	</div>
</template>
<script setup lang="ts">
import SymbolIcon from '@/components/common/symbol-icon.vue'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useMarketStore } from '@/store/modules/market/index'
import { computed } from 'vue'
import { fixRateUSDT, getCoin } from '@/utils'
import { fixdRose } from '@/utils/futures'
import { useSearchStore } from '@/store/modules/public-search/search'
const searchStore = useSearchStore()
const marketStore = useMarketStore()
const appStore = useAppStore()
const props = defineProps({
	data: {
		type: Object,
		default: () => {}
	},
	index: {
		type: Number,
		default: 0
	}
})
const forMatItem = computed(() => {
	const updateSymbol = props.data?.base?.toUpperCase() + '/' + props.data?.quote?.toUpperCase()
	const currentSymbol = marketStore.spotGoodsList[updateSymbol]
	return {
		...props.data,
		...currentSymbol,
		rose: fixdRose(currentSymbol?.rose) || '--',
		faitCurrency: fixRateUSDT(currentSymbol?.amount, 'USDT', appStore.globalCurrencyInfo)
	}
})
// const getHighLightText = (value: string, text: string) => {
// 	const valueUpper = value?.toUpperCase()
// 	const textUpper = text?.toUpperCase()
// 	if (!value) return text
// 	return (
// 		textUpper.split(valueUpper.toUpperCase())[0] +
// 		`<span class="text-link-default">${valueUpper.toUpperCase()}</span>` +
// 		textUpper.split(valueUpper.toUpperCase())[1]
// 	)
// }
const getHighLightText = (value: string, text: string) => {
	if (!value) return text.toUpperCase()
	const valueUpper = value.toUpperCase()
	const textUpper = text.toUpperCase()
	const regex = new RegExp(valueUpper, 'g')
	// 保留原字符串输出
	return textUpper.replace(regex, (match) => {
		return `<span class="text-link-default">${match}</span>`
	})
}
</script>
