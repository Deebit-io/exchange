<script setup lang="ts">
import { computed, ref, watch, onMounted } from 'vue'
import { fieldSort } from '@/utils/futures'
import { getCoin } from '@/utils'
import { fixdRose, fixRateUSDT } from '@/utils'
import baseIcon from 'base/icon/index.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import { useMarketStore } from '@/store/modules/market'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const marketStore = useMarketStore()
const appStore = useAppStore()

const selectedCategory = ref('topOrder')
const categories = computed(() => {
	return [
		{
			label: t('home.text230'),
			value: 'topOrder'
		},
		{
			label: t('market.text3'),
			value: 'up'
		},
		{
			label: t('home.text136'),
			value: 'hot'
		}
	]
})

const handleSwitchCategory = (item: any) => {
	selectedCategory.value = item.value
}
const hotList = ref({
	title: 'home.text136',
	moreUrl: '',
	data: []
})
const volumeList = ref({
	title: 'market.text2',
	moreUrl: '',
	data: []
})
const upList = ref({
	title: 'market.text3',
	moreUrl: '',
	data: []
})

const showList = computed(() => {
	if (selectedCategory.value === 'topOrder') {
		return volumeList.value.data
	} else if (selectedCategory.value === 'up') {
		return upList.value.data
	} else {
		return hotList.value.data
	}
})
const sortFun = (arr: [], sortName: string, sortType: number) => {
	if (!arr) return []
	const fileInfo = {
		sortType, // 排序类型||数字  1 数字 2 字符
		sortName,
		upOrDown: 'desc'
	}
	const sortArr = fieldSort(arr, fileInfo)
	return sortArr
}
const setFlag = ref(true)
const setList = () => {
	if (!setFlag.value) return
	setFlag.value = false
	setTimeout(() => {
		// let filterArr: any = [...marketStore.standardMarketList, ...marketStore.pertualMarketList]
		let stdFilterArr: any = [...marketStore.standardMarketList]
		hotList.value.data = sortFun(stdFilterArr, 'weight', 1)?.slice(0, 5)
		volumeList.value.data = sortFun(stdFilterArr, 'vol', 1)?.slice(0, 5)
		upList.value.data = sortFun(stdFilterArr, 'rose', 1)?.slice(0, 5)
		setFlag.value = true
	}, 2000)
}
// 监听变化
watch(
	[() => marketStore.standardMarketList, () => marketStore.pertualMarketList],
	() => {
		setList()
	},
	{ immediate: true }
)
const transAmount = (amount: any, precision: number) => {
	if (!Number(amount)) return '--'
	const thAmout = fixRateUSDT(amount, 'USDT', appStore.globalCurrencyInfo, true, precision)
	return thAmout
}

const isCrypto = (item: any) => {
	return item.contractName.startsWith('B_0')
}

onMounted(async () => {
	await marketStore.fetchStandardContract()
	marketStore.listenerStandarStWebWorker()
})
</script>

<template>
	<div class="px-4 pt-8 pb-5 bg-background-primary-m">
		<h2 class="text-text-primary text-style-h-2-700">{{ t('home.text229') }}</h2>
		<div class="mt-8 flex overflow-x-auto scrollHidden">
			<div
				:key="category.value"
				@click="handleSwitchCategory(category)"
				v-for="(category, i) in categories"
				:class="selectedCategory === category.value && 'bg-background-tertiary'"
				class="px-2.5 cursor-pointer mr-2 whitespace-nowrap rounded-full py-1.5 border-[1px] border-solid border-border-subtle">
				{{ category.label }}
			</div>
		</div>
		<div v-if="showList.length" class="mt-3">
			<div class="flex items-center justify-between">
				<div class="flex text-text-tertiary text-style-small-2-400 flex-1 justify-between">
					<div>{{ t(`futures.txt164`) }}</div>
					<div>{{ t(`sfutures.text98`) }}</div>
				</div>
				<div class="w-[72px] text-text-tertiary text-style-small-2-400 ml-[38px] text-right">
					{{ t(`futures.txt166`) }}
				</div>
			</div>
			<router-link
				v-for="(item, index) in showList"
				:key="index"
				:to="'/stFuture/' + item.base + '-' + item.quote"
				class="flex items-center justify-between py-4">
				<div class="flex text-text-primary text-style-body-500 flex-1 justify-between items-center">
					<div class="flex items-center">
						<img
							class="w-6 h-6 rounded-full mr-1"
							:src="isCrypto(item) ? getCoin(item.base) : getCoin(item.name)"
							alt="" />
						{{ item.base }}
					</div>
					<div>{{ transAmount(item.close, item.priceFix) }}</div>
				</div>
				<div
					:class="item.rose > 0 ? 'bg-function-buy' : 'bg-function-sell'"
					class="min-w-[72px] h-[32px] w-fit rounded text-center text-always-white text-style-medium-500 ml-[38px] py-1.5">
					{{ fixdRose(item.rose) }}%
				</div>
			</router-link>
			<router-link
				to="/market"
				class="w-full justify-center flex items-center text-text-brand text-style-medium-500">
				{{ t('about.text26') }}
				<base-icon size="14" class="mr-2" name="arrow" />
			</router-link>
		</div>
		<div v-else class="h-[352px] w-full flex justify-center items-center">
			<LottieIcon />
		</div>
	</div>
</template>

<style scoped lang="scss">
.F37-700-80 {
	font-family: 'F37 Judge';
	font-weight: 700;
	font-size: 40px;
	line-height: 100%;
}
</style>
