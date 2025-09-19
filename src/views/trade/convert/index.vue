<template>
	<div class="ph:hidden pd:hidden">
		<div class="cutom-background relative">
			<div class="relative w-[1200px] mx-auto pointer-events-none">
				<div class="flex justify-between items-center pt-[48px] relative z-10">
					<h1 class="text-style-h-3-700 text-text-primary">{{ t('convert.text1') }}</h1>
					<div
						class="flex items-center text-text-primary text-style-medium-500 pointer-events-auto">
						<div
							@click="linkToDeposit"
							class="bg-background-tertiary px-[12px] py-[6px] rounded mr-[16px] cursor-pointer">
							{{ t('home.text144') }}
						</div>
						<div
							@click="linkToTransfer"
							class="bg-background-tertiary px-[12px] py-[6px] rounded cursor-pointer">
							{{ t(`pay.text1`) }}
						</div>
					</div>
				</div>
				<div class="flex justify-between items-start mt-[24px] mb-[120px] relative z-10">
					<div class="pt-[72px]">
						<p class="text-style-h-1-700 text-text-primary">{{ t('convert.text26') }}</p>
						<p class="text-style-h-1-700 text-text-primary">{{ t('convert.text27') }}</p>
						<div class="mt-[12px] mb-[40px] text-style-h-6-700 text-text-tertiary">
							{{ t('convert.text28') }}
						</div>
						<div class="text-style-medium-400 text-text-secondary">{{ t('convert.text29') }}</div>
					</div>
					<div class="w-[560px] pointer-events-auto">
						<div class="flex items-center justify-between w-full mb-[24px]">
							<div class="flex items-center">
								<h2 class="text-style-h-4-700 text-text-primary">{{ t('my.text331') }}</h2>
								<div
									class="ml-[8px] py-[2px] px-[8px] text-style-medium-700 text-always-black bg-text-brand rounded-[8px] rounded-bl-none">
									0 {{ t('pay.text45') }}
								</div>
							</div>
							<div @click="linkToHistory" class="flex items-center cursor-pointer">
								<base-icon
									class="text-text-primary"
									:size="24"
									name="header/wallet-history-record-icon"></base-icon>
								<div class="ml-[8px] text-style-medium-500 text-text-tertiary">
									{{ t('convert.text4') }}
								</div>
							</div>
						</div>
						<Convert />
					</div>
				</div>
				<img
					v-show="theme.value === 'light'"
					class="absolute -top-[102px] right-[44px] z-0"
					src="@/assets/icon/trade/lightConvert.svg"
					alt="" />
				<img
					v-show="theme.value === 'dark'"
					class="absolute -top-[102px] right-[44px] z-0"
					src="@/assets/icon/trade/darkConvert.svg"
					alt="" />
			</div>
			<!-- 背景 -->
			<div class="absolute top-0 left-0 w-full h-full bg-background-primary">
				<router-link
					v-for="(item, i) in bgCoinList"
					:key="i"
					class="opacity-80 hover:opacity-100 absolute blur-md hover:blur-0 rounded coin-box cursor-pointer rotate-12"
					:to="'/stFuture/' + item.cusymbol"
					:style="`top: ${item.top}px;left:${item.left}px;width:${item.width}px;height:${item.width}px;`">
					<div class="coin-item">
						<!-- <img :src="item.logo" alt="" class="w-[100px] h-[100px] rounded" /> -->
						<img
							:src="getCoin(item.base)"
							alt=""
							class="rounded-full"
							:style="`width:${item.width}px;height:${item.width}px;`" />
						<div
							class="coin-item-before border border-solid"
							:style="`borderImage:url(${getCoin(item.base)});width:${item.width + 10}px;height:${item.width + 10}px;`"></div>
						<div
							class="coin-item-after border border-solid"
							:style="`borderImage:url(${getCoin(item.base)});width:${item.width + 20}px;height:${item.width + 20}px;`"></div>
					</div>
					<div
						class="absolute top-[50%] translate-y-[-50%] hidden coin-name"
						:style="`left:${item.width + 20}px;`">
						<p class="text-style-medium-400 text-text-primary">
							{{ item.base }}
						</p>
						<p
							class="text-style-small-400"
							:class="item.rose.includes('-') ? 'text-function-sell' : 'text-function-buy'">
							{{ fixdRose(item?.rose) ? fixdRose(item?.rose) + '%' : '--' }}
						</p>
					</div>
				</router-link>
			</div>
		</div>
		<!-- 常见问题 -->
		<div class="pb-[80px] w-[1200px] mx-auto">
			<h2 class="mb-[40px] text-style-large-700 text-text-primary">{{ t('copy.txt29') }}</h2>
			<HelpProblem :list="questionList" v-if="questionList.length" :index="0" />
		</div>
	</div>
	<!-- 手机视窗 -->
	<div v-if="!isWeb" class="web:hidden">
		<div class="cutom-background">
			<div class="flex justify-between items-center pt-[24px] px-[16px]">
				<h6 class="text-style-h-6-700 text-text-primary">Deebit{{ t('convert.text1') }}</h6>
				<base-icon
					@click="linkToHistory"
					class="text-text-primary"
					:size="24"
					name="header/wallet-history-record-icon"></base-icon>
			</div>
			<div class="py-[24px] flex items-center px-[16px]">
				<div class="text-style-body-2-700 text-text-primary">{{ t('my.text331') }}</div>
				<div
					class="ml-[8px] py-[2px] px-[4px] text-style-small-700 text-always-black bg-text-brand rounded-[8px] rounded-bl-none">
					0 {{ t('pay.text45') }}
				</div>
			</div>
			<div class="px-[16px]">
				<Convert />
				<div
					class="flex justify-between items-center text-text-primary text-style-medium-500 mt-[16px] mb-[40px]">
					<div
						@click="linkToDeposit"
						class="flex-1 bg-background-tertiary text-center px-[16px] py-[10px] rounded mr-[16px] cursor-pointer">
						{{ t('home.text144') }}
					</div>
					<div
						@click="linkToTransfer"
						class="flex-1 bg-background-tertiary text-center px-[16px] py-[10px] rounded cursor-pointer">
						{{ t(`pay.text1`) }}
					</div>
				</div>
			</div>
		</div>
		<!-- 常见问题 -->
		<div class="w-full py-[40px] px-[16px]">
			<h3 class="mb-[24px] text-style-h-3-700 text-text-primary">{{ t('copy.txt29') }}</h3>
			<HelpProblem :list="questionList" v-if="questionList.length" :index="0" />
		</div>
	</div>
	<TransferPop
		v-model:show="transferPopShow"
		@confirm="transferSuccess"
		:from="'contract'"
		:to="'otc'"></TransferPop>
	<goLoginPopUp ref="goLoginRef" />
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import TransferPop from '@/components/transfer/index.vue'
import goLoginPopUp from './components/goLoginPopUp.vue'
import Convert from './components/convert.vue'
import { useUserStore } from '@/store/modules/user'
import { useRouter } from 'vue-router'
import defaultAvatar from '@/assets/img/copy-trade/avatar.svg'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/store/modules/theme'
import { useMarketStore } from '@/store/modules/market'
import { useAssetsStore } from '@/store/modules/assets'
import { getCoin } from '@/utils'
import { useWindowResize } from '@/hooks/useWindowResize'
import { fixdRose } from '@/utils/futures'
import HelpProblem from '@/components/common/help-problem/index.vue'
const { isWeb } = useWindowResize()
const theme = useThemeStore()
const { t, locale } = useI18n()
const userStore = useUserStore()
const router = useRouter()
const assetsStore = useAssetsStore()

const marketStore = useMarketStore()

const transferPopShow = ref(false)
const goLoginRef = ref(null)

const questionList = ref([
	{
		problem: t('convert.text5'),
		answer: t('convert.text6')
	},
	{
		problem: t('convert.text7'),
		answer: t('convert.text8')
	},
	{
		problem: t('convert.text9'),
		answer: t('convert.text10')
	}
])

const linkToTransfer = () => {
	if (userStore.isLogin) {
		transferPopShow.value = true
	} else {
		goLoginRef.value.isShow = true
	}
}
const linkToDeposit = () => {
	if (userStore.isLogin) {
		router.push('/deposit')
	} else {
		goLoginRef.value.isShow = true
	}
}

const linkToHistory = () => {
	if (userStore.isLogin) {
		router.push(`/my/my-order/wallet-history-record?type=convert`)
	} else {
		goLoginRef.value.isShow = true
	}
}

function randomRange(min, max) {
	return Math.random() * (max - min) + min
}

function isOverlapping(x1, y1, w1, h1, x2, y2, w2, h2) {
	return !(x1 + w1 < x2 || x1 > x2 + w2 || y1 + h1 < y2 || y1 > y2 + h2)
}

function generateNonOverlappingElements(n, q, w, canvasWidth, canvasHeight) {
	const elements = []

	for (let i = 0; i < n; i++) {
		let element
		let isValidPosition = false

		while (!isValidPosition) {
			const width = randomRange(q, w)
			const height = randomRange(q, w)
			const x = randomRange(0, canvasWidth - width)
			const y = randomRange(0, canvasHeight - height)

			element = { x, y, width, height }

			isValidPosition = elements.every(
				(el) =>
					!isOverlapping(el.x, el.y, el.width, el.height, x + 20, y + 20, width + 20, height + 20)
			)
		}

		elements.push(element)
	}

	return elements
}
const borderDominant = computed(() => {
	return (imgUrl: string) => getDominantColorFromUrl(imgUrl)
})
// 获取图片主色
function getDominantColorFromUrl(imageUrl) {
	const img = new Image()
	img.crossOrigin = 'anonymous' // 处理跨域问题
	img.src = imageUrl

	img.onload = () => {
		const canvas = document.createElement('canvas')
		const context = canvas.getContext('2d')
		canvas.width = img.width
		canvas.height = img.height
		context.drawImage(img, 0, 0, canvas.width, canvas.height)

		const imageData = context.getImageData(0, 0, canvas.width, canvas.height).data
		const colorCount = {}
		let dominantColor = ''
		let maxCount = 0

		for (let i = 0; i < imageData.length; i += 4) {
			const rgb = `${imageData[i]},${imageData[i + 1]},${imageData[i + 2]}`
			colorCount[rgb] = (colorCount[rgb] || 0) + 1

			if (colorCount[rgb] > maxCount) {
				maxCount = colorCount[rgb]
				dominantColor = rgb
			}
		}

		return `dominantColor`
	}
}
const bgCoinListO = ref([])
watch(
	() => marketStore.pertualMarketList,
	() => {
		if (!bgCoinListO.value.length) {
			bgCoinListO.value = coinLocationList(marketStore.pertualMarketList)
		}
	}
)
const coinLocationList = (base) => {
	let list: any[] = base
		.sort((a: any, b: any) => parseFloat(a.sort) - parseFloat(b.sort))
		.slice(0, 50)
	let newList: any[] = []
	// base.forEach((item: { kind: string; contractList: any[] }) => {
	// 	//B_0 数字货币，B_1 股票，B_2 指数 ,B_3 外汇,B_4 大宗 B_5. ETF
	// 	if (item?.kind === 'B_0' || item?.kind === 'B_1') {
	// 		list = list.concat(item?.contractList.splice(0, 8))
	// 	} else {
	// 		list.push(item?.contractList[0])
	// 	}
	// })
	const styleList = generateNonOverlappingElements(list.length, 30, 100, window.innerWidth, 700)
	list.forEach((k, i) => {
		newList.push({ ...k, width: styleList[i].width, top: styleList[i].y, left: styleList[i].x })
	})
	return newList
}

// 背景币种列表
const bgCoinList = computed(() => {
	const wsList = marketStore.pertualMarketList
	let newList = []
	bgCoinListO.value.length &&
		bgCoinListO.value.forEach((item, i) => {
			const el = wsList.find((k) => k.key === item.subSymbol)
			item = {
				...item,
				...el
			}
			newList.push(item)
		})
	return newList
})

const transferSuccess = () => {
	assetsStore.GetSpot()
}

onMounted(async () => {
	await marketStore.fetchPerpetuaContract()
	await marketStore.listenerPerpetuaWebWorker()
})
</script>

<style lang="scss" scoped>
.cutom-background {
	background: radial-gradient(
		101.54% 101.54% at 73.51% -1.54%,
		rgba(255, 185, 4, 0.16) 0%,
		rgba(255, 206, 31, 0) 100%
	);
}
.coin-item {
	transition: all 0.5s;
	animation-name: rotateItem;
	animation-duration: 15s;
	animation-iteration-count: infinite;
	animation-direction: alternate;
	.coin-item-before {
		border-radius: 50%;
		position: absolute;
		top: -5px;
		left: -5px;
	}
	.coin-item-after {
		border-radius: 50%;
		position: absolute;
		top: -10px;
		left: -10px;
	}
}
@keyframes rotateItem {
	0% {
		transform: rotateZ(0deg);
	}
	50% {
		transform: rotateZ(30deg);
	}
	100% {
		transform: rotateZ(-30deg);
	}
}
.coin-box {
	transition: all 0.5s;
	&:hover {
		transform: rotate(0);
		.coin-name {
			display: block;
		}
	}
}
</style>
