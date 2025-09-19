<template>
	<div class="flex items-center justify-between w-full pr-0">
		<div class="flex items-center justify-between">
			<p
				v-if="ishot"
				class="text-style-medium-700 w-[20px] mr-2"
				:class="index <= 3 ? 'text-link-default' : 'text-text-tertiary'">
				{{ index }}
			</p>
			<SymbolIcon
				:symbol="
					ishot ? forMatItem?.base : forMatItem?.longName || forMatItem?.multiplierCoin || ''
				"
				imgClass="rounded-full mr-[8px]" />
			<div>
				<p class="text-style-medium-700 text-text-primary flex items-center">
					<span v-html="getHighLightText(forMatItem.showName)"></span>
					<span
						class="ml-1 text-secondary px-0.5 py-[1px] bg-secondary rounded-[2px] text-style-small-400"
						v-if="forMatItem.typeName">
						{{ forMatItem.typeName }}
					</span>
				</p>
				<p class="text-style-small-400 text-text-tertiary">
					{{ forMatItem.coinAlias || '--' }}
				</p>
			</div>
		</div>
		<div>
			<p class="text-style-medium-500 text-text-primary">{{ forMatItem.close }}</p>
			<p
				class="text-style-small-500 text-right"
				:class="
					forMatItem.rose === '--' || forMatItem.rose === '0'
						? 'text-text-tertiary'
						: forMatItem.rose.substring(0, 1) === '+'
							? 'text-function-buy'
							: 'text-function-sell'
				">
				{{ forMatItem.rose }}%
			</p>
		</div>
	</div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { fixdRose } from '@/utils/futures'
import { useMarketStore } from '@/store/modules/market/index'
import { useSearchStore } from '@/store/modules/public-search/search'
import { standardShowSymbol } from '@/utils/futures'
import SymbolIcon from '@/components/common/symbol-icon.vue'
const searchStore = useSearchStore()
const marketStore = useMarketStore()
import { useSearchKeyword } from '@/hooks/useSearchKeyword'
const { getHighLightText } = useSearchKeyword()
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const props = defineProps({
	data: {
		type: Object,
		default: () => {}
	},
	index: {
		type: Number,
		default: 0
	},
	ishot: {
		type: Boolean,
		default: false
	}
})
const forMatItem = computed(() => {
	let data = props.ishot ? props.data : {}
	let symbol = {} as any
	const isStandard = props.data?.type === 2
	const isPerpetual = props.data?.type === 3
	if (isPerpetual) {
		symbol =
			marketStore.perpetualContractList.find(
				(item: any) => item.subSymbol === props.data?.subSymbol
			) || {}
		data = marketStore.perpetualWsData[props.data?.subSymbol]
	} else if (isStandard) {
		symbol =
			marketStore.standardContractList.find(
				(item: any) => item.subSymbol === props.data?.subSymbol
			) || {}
		data = marketStore.standardWsData[props.data?.subSymbol]
	}
	const format = {
		...props.data,
		...symbol,
		showName: isStandard ? standardShowSymbol(symbol) : symbol?.base + symbol?.marginCoin,
		...data,
		typeName: isStandard ? t(`sfutures.text94`) : isPerpetual ? t('sfutures.text31') : '',
		rose: fixdRose(data?.rose) || '--'
	}
	return format
})
</script>
