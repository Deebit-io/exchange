<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
// import { vue3ScrollSeamless } from 'vue3-scroll-seamless'
import { vue3ScrollSeamless } from '@/components/vue3-scroll-seamless.js'
import { useMarketStore } from '@/store/modules/market'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useRouter } from 'vue-router'
import { fixdRose, fixdRoseTxtColor, fixRateUSDT } from '@/utils'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useIntersectionObserver } from '@vueuse/core'
import { formatNum } from '@/utils/format'
import { standardShowSymbol } from '@/utils/futures'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
const { isWeb, isPd, isPh } = useWindowResize()
const marketStore = useMarketStore()
const appStore = useAppStore()
const router = useRouter()
const classOptions = {
	limitMoveNum: 2,
	direction: 2,
	step: 1
}
const scrollConRef = ref(null)
const transAmount = (amount: any, precision: number) => {
	if (!Number(amount)) return '--'
	const thAmout = formatNum(amount, '', precision, true)
	return thAmout
}
onMounted(async () => {
	await marketStore.fetchStandardContract()
	marketStore.listenerStandarStWebWorker()

	useIntersectionObserver(scrollConRef.value, ([{ isIntersecting }]) => {
		if (isIntersecting) {
			scrollConRef.value.startMove()
		} else {
			scrollConRef.value.stopMove()
		}
	})
})
const list1 = computed(() => {
	return marketStore.standardMarketList
		.sort((a, b) => {
			return Number(a.vol) - Number(b.vol)
		})
		.slice(0, 20)
})

const linkUrl = (params: any) => {
	const isFuture = params.contractName.startsWith('E-')
	return {
		path: `/${isFuture ? 'futures' : 'stFuture'}/${params.cusymbol ? params.cusymbol : params.base + '-' + params.quote}`
	}
}
</script>
<template>
	<div class="w-full relative bg-background-disabled">
		<div
			:class="isWeb ? 'w-[140px] h-[70px]' : 'w-[80px] h-[70px]'"
			class="absolute z-10 top-0 left-0"
			:style="{
				background:
					theme.value === 'dark'
						? 'linear-gradient(-90deg, rgba(28, 29, 31, 0) 0%, #1c1d1f 100%)'
						: 'linear-gradient(-90deg, rgba(255, 255, 255, 0.00) 0%, #FFF 100%)'
			}"></div>
		<div
			:class="isWeb ? 'w-[140px] h-[70px]' : 'w-[80px] h-[70px]'"
			class="absolute z-10 top-0 right-0"
			:style="{
				background:
					theme.value === 'dark'
						? 'linear-gradient(90deg, rgba(28, 29, 31, 0) 0%, #1c1d1f 100%)'
						: 'linear-gradient(90deg, rgba(255, 255, 255, 0.00) 0%, #FFF 100%)'
			}"></div>
		<!-- 轮播 -->
		<vue3ScrollSeamless
			v-if="list1.length"
			class="overflow-hidden h-[70px]"
			:classOptions="classOptions"
			:dataList="list1"
			ref="scrollConRef">
			<div class="flex items-center cursor-pointer h-[70px]">
				<div v-for="(item, index) in list1" :key="index" class="mx-[16px]">
					<router-link :to="linkUrl(item)" class="cursor-pointer">
						<div class="flex items-center text-text-primary text-style-body-700">
							<span>{{ standardShowSymbol(item) }}</span>
							<span class="mx-[6px]">{{ transAmount(item.close, item.priceFix) }}</span>
							<span :class="`${fixdRoseTxtColor(item.rose)}`">
								{{ `(${fixdRose(item.rose) + '%'})` }}
							</span>
						</div>
					</router-link>
				</div>
			</div>
		</vue3ScrollSeamless>
		<n-skeleton v-else type="text" style="width: 100%; height: 70px" />
	</div>
</template>
<style lang="scss" scoped></style>
