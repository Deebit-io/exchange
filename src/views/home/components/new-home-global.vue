<template>
	<div :class="isWeb ? 'pt-[100px]' : 'pt-[60px]'" class="w-full bg-background-primary-m">
		<h1 :class="getTopTxtClass()" class="flex justify-center text-text-primary mb-[30px]">
			{{ $t('home.text212') }}
		</h1>
		<div :class="isWeb ? '' : 'px-4'" class="flex justify-center items-center mb-8">
			<div
				:class="isWeb ? 'min-w-[240px] px-6 py-4 mr-8' : 'flex-1 p-4 mr-4'"
				class="flex flex-col items-center bg-background-secondary rounded-[16px]">
				<h3
					:class="isWeb ? 'text-style-h-3-700' : 'text-style-h-5-700'"
					class="text-text-primary mb-2">
					6000+
				</h3>
				<div
					:class="isWeb ? 'text-style-medium-400' : 'text-style-small-400'"
					class="text-text-secondary">
					{{ $t('home.text213') }}
				</div>
			</div>
			<div
				:class="isWeb ? 'min-w-[240px] px-6 py-4' : 'flex-1 p-4 mr-4'"
				class="flex flex-col items-center bg-background-secondary rounded-[16px]">
				<h3
					:class="isWeb ? 'text-style-h-3-700' : 'text-style-h-5-700'"
					class="text-text-primary mb-2">
					160+
				</h3>
				<div
					:class="isWeb ? 'text-style-medium-400' : 'text-style-small-400'"
					class="text-text-secondary">
					{{ $t('home.text214') }}
				</div>
			</div>
		</div>
		<!-- 动态 -->
		<div
			:class="isWeb ? 'h-[600px] py-[50px]' : 'h-[422px] pb-[22px]'"
			class="w-full relative"
			ref="scrollConRef">
			<!-- 球体 -->
			<div
				v-if="isWeb"
				:class="isWeb ? 'h-[600px] w-[600px]' : 'h-[300px] w-[300px]'"
				class="absolute rounded-full z-20 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
				<div
					class="absolute top-0 left-0 z-10 w-full h-full rounded-full bg-background-primary-m blur-[25px]"></div>
				<canvas
					class="absolute !w-full !h-full z-30 top-0 left-0 bg-transparent"
					ref="canvas"></canvas>
			</div>
			<!-- 第1行 -->
			<vue3ScrollSeamless
				class="overflow-hidden h-[84px] web:h-[106px] opacity-10 hover:opacity-100"
				:classOptions="classOptions"
				:dataList="list1"
				ref="scrollConRef1">
				<div :class="isWeb ? 'h-[84px] web:h-[106px]' : 'h-[84px]'" class="flex items-center">
					<div v-for="(item, index) in list1" :key="index" :class="isWeb ? 'mx-3' : 'mx-[9px]'">
						<div
							:class="isWeb ? 'p-2' : 'p-[6px]'"
							class="flex items-center bg-background-tertiary rounded-full">
							<img
								:src="isCrypto(item) ? getCoin(item.base) : getCoin(item.name) || coinDefaultDark"
								:class="isWeb ? 'w-[60px] h-[60px]' : 'w-[48px] h-[48px]'"
								class="rounded-full" />
							<!-- <base-icon
								:name="item.rose < 0 ? 'home/redDown' : 'home/greenUp'"
								:size="isWeb ? 60 : 48"
								class="!cursor-default"></base-icon> -->
							<div :class="isWeb ? 'mx-[14px] min-w-[181px]' : 'mx-3 min-w-[144px]'">
								<h3
									:class="isWeb ? 'text-style-h-5-700' : 'text-style-body-700'"
									class="mb-1 text-text-primary">
									{{ getSymbol(item) }}
								</h3>
								<div
									:class="isWeb ? 'text-style-medium-400' : 'text-style-small-400'"
									class="text-text-description">
									{{ transAmount(item.close, item.priceFix) }}
								</div>
							</div>
							<router-link
								:to="linkUrl(item)"
								:class="isWeb ? 'px-6 py-[14px]' : 'px-[19px] py-[11px]'"
								class="rounded-full bg-background-top-tooltip text-text-brand cursor-pointer">
								{{ t('my.text7') }}
							</router-link>
						</div>
					</div>
				</div>
			</vue3ScrollSeamless>
			<!-- 第2行 -->
			<vue3ScrollSeamless
				class="overflow-hidden h-[84px] web:h-[106px] opacity-40 hover:opacity-100"
				:classOptions="classOptions1"
				:dataList="list2.slice(0, 6)"
				ref="scrollConRef2">
				<div :class="isWeb ? 'h-[84px] web:h-[106px]' : 'h-[84px]'" class="flex items-center">
					<div
						v-for="(item, index) in list2.slice(0, 6)"
						:key="index"
						:class="isWeb ? 'mx-3' : 'mx-[9px]'">
						<div
							:class="isWeb ? 'p-2' : 'p-[6px]'"
							class="flex items-center bg-background-tertiary rounded-full">
							<img
								:src="isCrypto(item) ? getCoin(item.base) : getCoin(item.name) || coinDefaultDark"
								:class="isWeb ? 'w-[60px] h-[60px]' : 'w-[48px] h-[48px]'"
								class="rounded-full" />
							<!-- <base-icon
								:name="item.rose < 0 ? 'home/redDown' : 'home/greenUp'"
								:size="isWeb ? 60 : 48"
								class="!cursor-default"></base-icon> -->
							<div :class="isWeb ? 'mx-[14px] min-w-[181px]' : 'mx-3 min-w-[144px]'">
								<h5
									:class="isWeb ? 'text-style-h-5-700' : 'text-style-body-700'"
									class="mb-1 text-text-primary">
									{{ getSymbol(item) }}
								</h5>
								<div
									:class="isWeb ? 'text-style-medium-400' : 'text-style-small-400'"
									class="text-text-description">
									{{ transAmount(item.close, item.priceFix) }}
								</div>
							</div>
							<router-link
								:to="linkUrl(item)"
								:class="isWeb ? 'px-6 py-[14px]' : 'px-[19px] py-[11px]'"
								class="rounded-full bg-background-top-tooltip text-text-brand cursor-pointer">
								{{ t('my.text7') }}
							</router-link>
						</div>
					</div>
				</div>
			</vue3ScrollSeamless>
			<!-- 第3行 -->
			<vue3ScrollSeamless
				class="overflow-hidden h-[84px] web:h-[106px]"
				:classOptions="classOptions"
				:dataList="list3"
				ref="scrollConRef3">
				<div :class="isWeb ? 'h-[84px] web:h-[106px]' : 'h-[84px]'" class="flex items-center">
					<div v-for="(item, index) in list3" :key="index" :class="isWeb ? 'mx-3' : 'mx-[9px]'">
						<div
							:class="isWeb ? 'p-2' : 'p-[6px]'"
							class="flex items-center bg-background-tertiary rounded-full">
							<img
								:src="isCrypto(item) ? getCoin(item.base) : getCoin(item.name) || coinDefaultDark"
								:class="isWeb ? 'w-[60px] h-[60px]' : 'w-[48px] h-[48px]'"
								class="rounded-full" />
							<!-- <base-icon
								:name="item.rose < 0 ? 'home/redDown' : 'home/greenUp'"
								:size="isWeb ? 60 : 48"
								class="!cursor-default"></base-icon> -->
							<div :class="isWeb ? 'mx-[14px] min-w-[181px]' : 'mx-3 min-w-[144px]'">
								<h5
									:class="isWeb ? 'text-style-h-5-700' : 'text-style-body-700'"
									class="mb-1 text-text-primary">
									{{ getSymbol(item) }}
								</h5>
								<div
									:class="isWeb ? 'text-style-medium-400' : 'text-style-small-400'"
									class="text-text-description">
									{{ transAmount(item.close, item.priceFix) }}
								</div>
							</div>
							<router-link
								:to="linkUrl(item)"
								:class="isWeb ? 'px-6 py-[14px]' : 'px-[19px] py-[11px]'"
								class="rounded-full bg-background-top-tooltip text-text-brand cursor-pointer">
								{{ t('my.text7') }}
							</router-link>
						</div>
					</div>
				</div>
			</vue3ScrollSeamless>
			<!-- 第4行 -->
			<vue3ScrollSeamless
				class="overflow-hidden h-[84px] web:h-[106px] opacity-40 hover:opacity-100"
				:classOptions="classOptions1"
				:dataList="list4"
				ref="scrollConRef4">
				<div :class="isWeb ? 'h-[84px] web:h-[106px]' : 'h-[84px]'" class="flex items-center">
					<div v-for="(item, index) in list4" :key="index" :class="isWeb ? 'mx-3' : 'mx-[9px]'">
						<div
							:class="isWeb ? 'p-2' : 'p-[6px]'"
							class="flex items-center bg-background-tertiary rounded-full">
							<img
								:src="isCrypto(item) ? getCoin(item.base) : getCoin(item.name) || coinDefaultDark"
								:class="isWeb ? 'w-[60px] h-[60px]' : 'w-[48px] h-[48px]'"
								class="rounded-full" />
							<!-- <base-icon
								:name="item.rose < 0 ? 'home/redDown' : 'home/greenUp'"
								:size="isWeb ? 60 : 48"
								class="!cursor-default"></base-icon> -->
							<div :class="isWeb ? 'mx-[14px] min-w-[181px]' : 'mx-3 min-w-[144px]'">
								<h5
									:class="isWeb ? 'text-style-h-5-700' : 'text-style-body-700'"
									class="mb-1 text-text-primary">
									{{ getSymbol(item) }}
								</h5>
								<div
									:class="isWeb ? 'text-style-medium-400' : 'text-style-small-400'"
									class="text-text-description">
									{{ transAmount(item.close, item.priceFix) }}
								</div>
							</div>
							<router-link
								:to="linkUrl(item)"
								:class="isWeb ? 'px-6 py-[14px]' : 'px-[19px] py-[11px]'"
								class="rounded-full bg-background-top-tooltip text-text-brand cursor-pointer">
								{{ t('my.text7') }}
							</router-link>
						</div>
					</div>
				</div>
			</vue3ScrollSeamless>
			<!-- 第5行 -->
			<vue3ScrollSeamless
				class="overflow-hidden h-[84px] web:h-[106px] opacity-10 hover:opacity-100"
				:classOptions="classOptions2"
				:dataList="list5"
				ref="scrollConRef5">
				<div :class="isWeb ? 'h-[84px] web:h-[106px]' : 'h-[84px]'" class="flex items-center">
					<div v-for="(item, index) in list5" :key="index" :class="isWeb ? 'mx-3' : 'mx-[9px]'">
						<div
							:class="isWeb ? 'p-2' : 'p-[6px]'"
							class="flex items-center bg-background-tertiary rounded-full">
							<img
								:src="isCrypto(item) ? getCoin(item.base) : getCoin(item.name) || coinDefaultDark"
								:class="isWeb ? 'w-[60px] h-[60px]' : 'w-[48px] h-[48px]'"
								class="rounded-full" />
							<!-- <base-icon
								:name="item.rose < 0 ? 'home/redDown' : 'home/greenUp'"
								:size="isWeb ? 60 : 48"
								class="!cursor-default"></base-icon> -->
							<div :class="isWeb ? 'mx-[14px] min-w-[181px]' : 'mx-3 min-w-[144px]'">
								<h5
									:class="isWeb ? 'text-style-h-5-700' : 'text-style-body-700'"
									class="mb-1 text-text-primary">
									{{ getSymbol(item) }}
								</h5>
								<div
									:class="isWeb ? 'text-style-medium-400' : 'text-style-small-400'"
									class="text-text-description">
									{{ transAmount(item.close, item.priceFix) }}
								</div>
							</div>
							<router-link
								:to="linkUrl(item)"
								:class="isWeb ? 'px-6 py-[14px]' : 'px-[19px] py-[11px]'"
								class="rounded-full bg-background-top-tooltip text-text-brand cursor-pointer">
								{{ t('my.text7') }}
							</router-link>
						</div>
					</div>
				</div>
			</vue3ScrollSeamless>
		</div>
	</div>
</template>

<script setup lang="ts">
import coinDefaultDark from '@/assets/img/coins/coin-default-dark.png'
import { getCoin } from '@/utils'
import { Application } from '@splinetool/runtime'
import { useIntersectionObserver } from '@vueuse/core'
import { ref, computed, onMounted, watch, nextTick, reactive } from 'vue'
import BaseIcon from '@/components/base/icon/index.vue'
import { vue3ScrollSeamless } from '@/components/vue3-scroll-seamless.js'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useMarketStore } from '@/store/modules/market'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { fixdRose, fixdRoseTxtColor, fixRateUSDT } from '@/utils'
import { useWindowResize } from '@/hooks/useWindowResize'
import { formatNum } from '@/utils/format'
import { standardShowSymbol } from '@/utils/futures'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
const { isWeb, isPd, isPh } = useWindowResize()
const marketStore = useMarketStore()
const appStore = useAppStore()
const { t, locale } = useI18n()

const isEnglish = computed(() => {
	return appStore.globalLan == 'en_US'
})

const getTopTxtClass = () => {
	if (isWeb.value && isEnglish.value) {
		return 'mona-top'
	} else if (isWeb.value && !isEnglish.value) {
		return 'text-style-large-2-700'
	} else if (!isWeb.value && isEnglish.value) {
		return 'ph-mona-top px-4 text-center'
	} else if (!isWeb.value && !isEnglish.value) {
		return 'text-style-h-3-700 px-4 text-center'
	}
}
const canvas = ref(null)
const scrollConRef = ref(null)
const scrollConRef1 = ref(null)
const scrollConRef2 = ref(null)
const scrollConRef3 = ref(null)
const scrollConRef4 = ref(null)
const scrollConRef5 = ref(null)
const initializeCanvas = () => {
	const canvasEl = canvas.value
	if (!canvasEl) return
	const app = new Application(canvasEl)
	if (theme.value === 'dark') {
		app.load('https://prod.spline.design/ArOBrE0XUvdYk-bG/scene.splinecode')
	} else {
		app.load('https://prod.spline.design/og2c2MEUEFqAH7RP/scene.splinecode')
	}
	useIntersectionObserver(canvas.value, ([{ isIntersecting }]) => {
		if (isIntersecting) {
			// app.play() play方法不起作用
			canvasEl.style.visibility = 'visible'
		} else {
			// app.stop()
			canvasEl.style.visibility = 'hidden'
		}
	})
}

onMounted(() => {
	if (isWeb.value) {
		initializeCanvas()
	}
	useIntersectionObserver(scrollConRef.value, ([{ isIntersecting }]) => {
		if (isIntersecting) {
			scrollConRef1.value.startMove()
			scrollConRef2.value.startMove()
			scrollConRef3.value.startMove()
			scrollConRef4.value.startMove()
			scrollConRef5.value.startMove()
		} else {
			scrollConRef1.value.stopMove()
			scrollConRef2.value.stopMove()
			scrollConRef3.value.stopMove()
			scrollConRef4.value.stopMove()
			scrollConRef5.value.stopMove()
		}
	})
})

watch(isWeb, (newValue) => {
	if (newValue) {
		nextTick(() => {
			initializeCanvas()
		})
	}
})
watch(theme, (newValue) => {
	if (newValue) {
		nextTick(() => {
			initializeCanvas()
		})
	}
})

const router = useRouter()
const goTrade = (params: any) => {
	const isFuture = params.contractName.startsWith('E-')
	router.push(
		`/${isFuture ? 'futures' : 'stFuture'}/${params.quote ? params.base + '-' + params.quote : params.cusymbol}`
	)
}
const linkUrl = (params: any) => {
	const isFuture = params.contractName.startsWith('E-')
	return {
		path: `/${isFuture ? 'futures' : 'stFuture'}/${params.cusymbol ? params.cusymbol : params.base + '-' + params.quote}`
	}
}
const classOptions = computed(() => {
	return isWeb.value
		? {
				limitMoveNum: 3,
				direction: 2,
				step: 1,
				hoverStop: true
			}
		: {
				limitMoveNum: 3,
				direction: 2,
				step: 2,
				hoverStop: true
			}
})
const classOptions1 = computed(() => {
	return isWeb.value
		? {
				limitMoveNum: 3,
				direction: 3,
				step: 1,
				hoverStop: true
			}
		: {
				limitMoveNum: 3,
				direction: 3,
				step: 2,
				hoverStop: true
			}
})
const classOptions2 = computed(() => {
	return isWeb.value
		? {
				limitMoveNum: 3,
				direction: 2,
				step: 1,
				hoverStop: true
			}
		: {
				limitMoveNum: 3,
				direction: 2,
				step: 2,
				hoverStop: true
			}
})
const transAmount = (amount: any, precision: number) => {
	if (!Number(amount)) return '--'
	const thAmout = formatNum(amount, '', precision, true)
	return thAmout
}

const isCrypto = (item: any) => {
	return item.contractName.startsWith('B_0')
}
const list1 = computed(() => {
	return marketStore.standardMarketList
		.filter((item) => item.contractType === 'B_0')
		.sort((a, b) => {
			return Number(a.vol) - Number(b.vol)
		})
		.slice(0, 6)
})
const list2 = computed(() => {
	return marketStore.standardMarketList
		.filter((item) => item.contractType === 'B_1')
		.sort((a, b) => {
			return Number(a.vol) - Number(b.vol)
		})
		.slice(0, 12)
})
const list3 = computed(() => {
	return marketStore.standardMarketList
		.filter((item) => item.contractType === 'B_2')
		.sort((a, b) => {
			return Number(a.vol) - Number(b.vol)
		})
		.slice(0, 6)
})
const list4 = computed(() => {
	return marketStore.standardMarketList
		.filter((item) => item.contractType === 'B_3')
		.sort((a, b) => {
			return Number(a.vol) - Number(b.vol)
		})
		.slice(0, 6)
})
const list5 = computed(() => {
	return marketStore.standardMarketList
		.filter((item) => item.contractType === 'B_4')
		.sort((a, b) => {
			return Number(a.vol) - Number(b.vol)
		})
		.slice(0, 6)
})
const getSymbol = (item: any) => {
	return standardShowSymbol(item)
}
</script>

<style scoped>
.mona-top {
	font-family: 'MonaSans-ExtraBold';
	font-size: 56px;
	font-weight: 700;
	font-style: normal;
	line-height: 64px;
}
.ph-mona-top {
	font-family: 'MonaSans-ExtraBold';
	font-size: 32px;
	font-weight: 700;
	font-style: normal;
	line-height: 40px;
}
.Mona {
	font-family: 'MonaSans-ExtraBold';
	font-size: 32px;
	font-weight: 700;
	font-style: normal;
	line-height: 40;
}
iframe {
	color-scheme: light;
}
</style>
