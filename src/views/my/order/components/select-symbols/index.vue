<script setup lang="ts">
import SelectDropdown from '@/components/common/select-dropdown/index.vue'
import { computed } from 'vue'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useMarketStore } from '@/store/modules/market'
import { quotationTabSubEnum } from '@/enums/quotation-enum'
import { contractOrderStore } from '@/store/modules/contract-order'
const orderStore = contractOrderStore()
const marketStore = useMarketStore()
const appStore = useAppStore()
const props = defineProps({
	symbolType: {
		type: String,
		default: ''
	},
	neeAll: {
		type: Boolean,
		default: true
	},
	clear: {
		type: Boolean,
		default: false
	}
})
const emits = defineEmits(['update:selectOption', 'update:selectAll'])
const handleSelectOption = (option) => {
	emits('update:selectOption', option)
}

const handleSelectAll = () => {
	emits('update:selectAll')
}

const symbolList = computed(() => {
	let list = [] as any
	if (props.symbolType === quotationTabSubEnum.perpetual) {
		list = JSON.parse(JSON.stringify(marketStore.perpetualContractList))
		list.forEach((item: any) => {
			item.symbol = orderStore.formatContractName(item, quotationTabSubEnum.perpetual, 'symbol')
		})
		return {
			list: list,
			labelField: 'symbol'
		}
	} else if (props.symbolType === quotationTabSubEnum.standard) {
		list = JSON.parse(JSON.stringify(marketStore.standardContractList))
		list.forEach((item: any) => {
			item.symbol = orderStore.formatContractName(item, quotationTabSubEnum.standard, 'symbol')
		})
		return {
			list: list,
			labelField: 'symbol'
		}
	} else if (props.symbolType === quotationTabSubEnum.spotGoods) {
		const coinList = appStore.publicInfo.market?.market?.USDT || {}
		list = Object.values(coinList)
		return {
			list: list,
			labelField: 'name'
		}
	} else {
		const coinList = appStore.publicInfo.market?.coinList || {}
		list = Object.values(coinList)
		return {
			list: list,
			labelField: 'name'
		}
	}
})
</script>

<template>
	<select-dropdown
		@update:select-option="handleSelectOption"
		@update:select-all="handleSelectAll"
		:need-all="props.neeAll"
		:label-key="symbolList.labelField"
		:options="symbolList.list"
		:auto-with="true"
		:clear="clear"
		:default-class="'min-w-[180px]'"
		v-bind="$attrs"></select-dropdown>
</template>

<style scoped lang="scss"></style>
