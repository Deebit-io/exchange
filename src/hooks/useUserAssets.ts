import { getCurrencyAssetsTotalInfo } from '@/api/assets'
import { computed, ref } from 'vue'

export const useUserAssets = () => {
	const currencyAssets = ref<any>([])
	const getCurrencyAssets = async () => {
		const res = await getCurrencyAssetsTotalInfo()
		currencyAssets.value = res || {}
	}

	const currencyAssetsList = computed(() => {
		const allCoinMap = currencyAssets.value.allCoinMap || {}
		const list = [] as any
		for (const key in allCoinMap) {
			if (Object.prototype.hasOwnProperty.call(allCoinMap, key)) {
				const item = allCoinMap[key]
				list.push(item)
			}
		}
		return list
	})

	return {
		currencyAssets,
		currencyAssetsList,
		getCurrencyAssets
	}
}
