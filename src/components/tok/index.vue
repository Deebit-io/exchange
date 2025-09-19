<template>
	<div class="box flex" @click="openLink" v-if="TOK">
		<div class="logo">
			<base-icon name="header/currency-tok" :size="20"></base-icon>
		</div>
		<span class="name mx-[4px]">TOK</span>
		<span class="money mr-[6px]">${{ formatPrice(TOK.price) }}</span>
		<span class="profit" :style="getTextColor(TOK.d1)">{{ Number(TOK.d1 * 100).toFixed(2) }}%</span>
		<base-icon :name="Number(TOK.d1) < 0 ? 'header/fall' : 'header/rise'" :size="12"></base-icon>
	</div>
</template>

<script setup lang="ts">
import BaseIcon from '@/components/base/icon/index.vue'
import { onMounted, ref } from 'vue'
import { getTokPrice } from '@/api/tok'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()

onMounted(() => {
	getTok()
})
let TOK = ref()
// 类型
type DataItem = {
	contract: string
	d1: number
	h1: number
	name: string
	price: number
	symbol: string
	volume: number
}
// 获取tok数据
let getTok = async () => {
	await getTokPrice().then((res) => {
		let arr = res.data.filter((item: DataItem) => item.name === 'TOK')
		if (arr.length === 1) {
			TOK.value = arr[0]
		} else {
			TOK.value = arr
		}
	})
}
// 涨幅颜色(红跌绿涨)
const getTextColor = (value: number) => {
	return {
		color: value < 0 ? 'var(--color-function-sell)' : 'var(--color-function-buy)'
	}
}
// 外部跳转
const openLink = () => {
	const url = 'https://swap.tokchain.org/#/swap'
	window.open(url, '_blank')
}

// 去掉末尾多余0
let formatPrice = (price: number) => {
	const fixed4 = price.toFixed(4)
	if (fixed4.endsWith('0000')) {
		return price.toFixed(0)
	} else if (fixed4.endsWith('000')) {
		return price.toFixed(1)
	} else if (fixed4.endsWith('00')) {
		return price.toFixed(2)
	} else if (fixed4.endsWith('0')) {
		return price.toFixed(3)
	} else {
		return fixed4
	}
}
</script>

<style scoped lang="scss">
.box {
	// border: 1px solid #eee;
	display: inline-flex;
	padding: 8px 9px;
	justify-content: center;
	align-items: center;
	gap: 4px;
	border-radius: 100px;
	border: 1px solid var(--color-border-subtle);
	background: var(--color-background-primary-m);
	cursor: pointer;
	align-items: center;
	.logo {
		width: 20px;
		height: 20px;
	}
	.name {
		color: var(--color-text-primary);
		/* Medium/500 */
		font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
		font-size: 14px;
		font-style: normal;
		font-weight: 500;
		line-height: 20px; /* 142.857% */
	}
	.money {
		color: var(--color-text-primary);
		/* Medium/500 */
		font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
		font-size: 14px;
		font-style: normal;
		font-weight: 500;
		line-height: 20px; /* 142.857% */
	}
	.profit {
		/* Small/500 */
		font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
		font-size: 12px;
		font-style: normal;
		font-weight: 500;
		line-height: 16px; /* 133.333% */
	}
}
.box:hover {
	border-radius: 100px;
	border: 1px solid var(--color-border-subtle);
	background: var(--color-background-secondary);
}
</style>
