<script lang="ts" setup>
import { ref, onMounted, reactive, computed, watch, nextTick } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import 'swiper/swiper-bundle.css'
import * as echarts from 'echarts'
import { useRouter } from 'vue-router'
import { useMarketStore } from '@/store/modules/market'
import { fixdRose, getCoin } from '@/utils'
import { useUserStore } from '@/store/modules/user'
import { symbolConfig } from '@/api/home'
import { useI18n } from 'vue-i18n'
import { fixdRoseTxtColor, fixdRoseTxtAndBgColor } from '@/utils'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb, isPd, isPh } = useWindowResize()
import { fixRateUSDT } from '@/utils'
const { t, locale } = useI18n()
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()
const marketStore = useMarketStore()
const router = useRouter()
const userStore = useUserStore()

const coinList = computed(() => {
	if (marketStore.standardMarketList) {
		let filterArr = marketStore.standardMarketList.filter(
			(item: any) => item.contractType === tabList.value[activeTab.value]?.type
		)
		filterArr.sort((a: any, b: any) => parseFloat(b.rose) - parseFloat(a.rose))
		return filterArr && filterArr.length > 0 ? filterArr.slice(0, 6) : filterArr
	} else {
		return []
	}
})
const tabList = ref<Array<any>>([])
const initailTabList = () => {
	return (tabList.value = [
		{
			id: 2,
			name: t(`home.text42`),
			key: 'b.market.header.symbol',
			type: 'B_0'
		},
		{ id: 1, name: t(`home.text41`), key: 'b.market.header.stock', type: 'B_1' },
		{ id: 4, name: t(`home.text44`), key: 'b.market.header.forex', type: 'B_3' },
		{
			id: 3,
			name: t(`home.text43`),
			key: 'b.market.header.commodity',
			type: 'B_4'
		},
		{ id: 6, name: t(`home.text46`), key: 'b.market.header.indice', type: 'B_2' },
		{ id: 5, name: t(`home.text45`), key: 'b.market.header.etf', type: 'B_5' }
	])
}
watch(
	() => locale.value,
	() => {
		initailTabList()
	}
)
const activeTab = ref(0)
const childrenTab = ref(0)
const min = ref(0)
const list = ref<any>(null)
const recommendList = computed(() => {
	if (list.value) {
		return list.value[tabList.value[activeTab.value].key].length > 3
			? list.value[tabList.value[activeTab.value].key].slice(0, 3)
			: list.value[tabList.value[activeTab.value].key]
	} else {
		return []
	}
})
const chartDom = ref(null)
let chartInstance: any = null
const init = (x: any, y: any) => {
	if (chartInstance) {
		chartInstance.dispose()
	}
	chartInstance = echarts.init(chartDom.value)
	const option = {
		tooltip: {
			show: false // 隐藏提示
		},
		grid: {
			top: '0px',
			left: '0px',
			right: '0px',
			bottom: '0px',
			containLabel: true
		},
		xAxis: {
			type: 'category',
			boundaryGap: ['0px', '0px'],
			data: x,
			axisLine: {
				show: false // 隐藏 x 轴线
			},
			axisLabel: {
				show: false // 隐藏 x 轴数据
			},
			axisTick: {
				show: false
			}
		},
		yAxis: {
			type: 'value',
			min: min.value,
			axisLine: {
				show: false // 隐藏 y 轴线
			},
			axisLabel: {
				show: false // 隐藏 y 轴数据
			},
			splitLine: {
				show: false // 隐藏网格线
			}
		},
		series: [
			{
				type: 'line',
				smooth: true, // 设置为曲线图
				symbolSize: 0,
				itemStyle: {
					color: '#2EBD85' // 设置线的颜色
				},
				areaStyle: {
					color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
						{
							offset: 0,
							color: 'rgba(46, 189, 133, 0.20)'
						},
						{
							offset: 1,
							color: 'rgba(46, 189, 133, 0.00)'
						}
					]) // 设置区域渐变
				},
				data: y
			}
		]
	}
	chartInstance.setOption(option)
}
const tabRefs = ref([])
const sliderStyle = reactive({ left: 0, width: 0 })
const selectTab = (index: number) => {
	activeTab.value = index
	const tab: any = tabRefs.value[index]
	selectChildrenTab(0)
	setTimeout(() => {
		sliderStyle.left = tab?.offsetLeft
		sliderStyle.width = tab?.offsetWidth
	}, 0)
}
const selectChildrenTab = (index: number) => {
	childrenTab.value = index
	if (recommendList.value[childrenTab.value]) {
		console.log(standardMarketList.value[recommendList.value[childrenTab.value]]?.key)
		marketStore.sendTradeWs(standardMarketList.value[recommendList.value[childrenTab.value]]?.key)
		marketStore.sendKlineWs(standardMarketList.value[recommendList.value[childrenTab.value]]?.key)
	}
}
const standardMarketList = computed(() => {
	let object = marketStore.standardMarketList.reduce((obj: any, item: any) => {
		obj[item.contractName] = item
		return obj
	}, {})
	return object
})
const goStFuture = (item?: any) => {
	if (item) {
		router.push({ path: `/stFuture/${item.cusymbol}` })
	} else if (userStore.isLogin) {
		router.push({ path: '/stFuture/:symbol' })
	} else {
		router.push({ path: '/login' })
	}
}
// 获取热门交易对
const getSymbolConfig = () => {
	if (!list.value) {
		symbolConfig({ key: 'b.market.header.all' }).then((res) => {
			list.value = res
			selectTab(0)
		})
	}
}
watch([() => marketStore.klineList, () => isWeb.value, () => isPd.value, () => isPh.value], () => {
	let x: any = []
	let y: any = []
	let list = marketStore.klineList.filter((item: any) => {
		return item.close !== 0
	})
	list.sort((a: any, b: any) => parseFloat(b.id) - parseFloat(a.id))
	list = list.reverse().slice(-168)
	list.forEach((item: any, index: any) => {
		if (index === 0) {
			min.value = item.close
		} else {
			min.value = min.value > item.close ? item.close : min.value
		}
		x[index] = item.id
		y[index] = item.close
	})
	nextTick(() => {
		init(x, y)
	})
})
onMounted(async () => {
	// 链接ws
	await marketStore.fetchStandardContract()
	await marketStore.listenerStandarStWebWorker()
	await initailTabList()
	marketStore.subscribeWSOpenMessage(getSymbolConfig)

	tabRefs.value = Array.from(document.querySelectorAll('.tab'))
})
const transAmount = (amount: any) => {
	if (!Number(amount)) return '--'
	const thAmout = fixRateUSDT(amount, 'USDT', appStore.globalCurrencyInfo)
	return thAmout
}
</script>
<template>
	<div class="mt-[100px] w-[1200px]" v-if="isWeb">
		<h1 class="text-style-large-700 text-text-primary">{{ t(`home.text40`) }}</h1>
		<div class="flex mt-10">
			<div class="flex-1">
				<div class="flex relative">
					<!-- tab -->
					<h5
						class="mr-10 py-2 cursor-pointer tab"
						:class="[
							activeTab === index
								? 'text-text-primary text-style-h-5-700'
								: 'text-text-tertiary text-style-h-5-500'
						]"
						v-for="(item, index) in tabList"
						ref="tabs"
						:key="item.id"
						@click="selectTab(index)">
						{{ item.name }}
					</h5>
					<!-- 下滑线 -->
					<div
						class="slider"
						:style="{ left: `${sliderStyle.left}px`, width: `${sliderStyle.width}px` }"></div>
				</div>
				<!-- 股票 -->
				<div class="flex mt-6 mb-3">
					<div
						:class="[childrenTab === index ? 'bg-background-secondary' : '']"
						class="w-[270px] px-5 py-4 rounded-lg flex justify-between mr-3 items-center cursor-pointer"
						v-for="(item, index) in recommendList"
						@click="selectChildrenTab(index)"
						:key="index">
						<div class="flex items-center" v-if="standardMarketList && standardMarketList[item]">
							<img
								:src="getCoin(standardMarketList[item].multiplierCoin)"
								alt=""
								class="mr-2 w-10 h-10" />
							<div>
								<div class="text-style-medium-2-700 text-text-primary">
									{{ standardMarketList[item].name }}
									<span
										class="text-style-small-400 ml-[2px] text-secondary px-0.5 py-[1px] bg-secondary rounded-0.5">
										{{ t(`sfutures.text94`) }}
									</span>
								</div>
								<div class="text-style-body-500 text-text-tertiary mt-1">
									{{ transAmount(standardMarketList[item].close) }}
								</div>
							</div>
						</div>
						<div
							v-if="standardMarketList && standardMarketList[item]"
							class="text-style-small-700 px-1 py-0.5 rounded-[10px]"
							:class="[fixdRoseTxtAndBgColor(standardMarketList[item].rose)]">
							{{ fixdRose(standardMarketList[item].rose) }} %
						</div>
					</div>
				</div>
				<!-- 折线图 -->
				<div ref="chartDom" style="width: 100%; height: 280px"></div>
			</div>
			<div class="w-[318px] ml-12 text-text-primary">
				<h5 class="text-style-h-5-700 py-2 mb-6">{{ t(`home.text47`) }}</h5>
				<div
					class="py-2.5 flex justify-between cursor-pointer"
					@click="goStFuture(item)"
					v-for="item in coinList"
					:key="item.name">
					<!-- 币种和图标 -->
					<div class="flex items-center">
						<img :src="getCoin(item.multiplierCoin)" alt="" class="mr-3 rounded-full w-8 h-8" />
						<div class="text-style-body-500 text-text-primary">
							{{ item.name }}
							<span
								class="text-style-small-400 ml-[2px] text-secondary px-0.5 py-[1px] bg-secondary rounded-0.5">
								{{ t(`sfutures.text94`) }}
							</span>
						</div>
					</div>
					<!-- 价格 和 涨跌幅 -->
					<div class="text-right">
						<div class="text-style-body-2-500 mb-1">{{ transAmount(item.close) }}</div>
						<div class="text-style-medium-500" :class="[fixdRoseTxtColor(item.rose)]">
							{{ fixdRose(item.rose) }}%
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="mt-[30px] text-text-secondary text-style-medium-400 text-center">
			{{ t(`home.text48`) }}
		</div>
		<button
			@click="goStFuture"
			class="min-w-[180px] px-4 py-[15px] rounded-lg home_button h-[50px] mx-auto mt-3 bg-background-inverse-primary text-style-body-700 text-text-inverse-primary">
			{{ t(`home.text157`) }}
		</button>
	</div>
	<div class="mt-[80px] w-[100%] px-6" v-if="isPd">
		<h1 class="text-style-h-2-700 text-text-primary">{{ t(`home.text40`) }}</h1>
		<div class="flex mt-[30px]">
			<div class="flex-1 overflow-hidden">
				<swiper :space-between="40" slides-per-view="auto">
					<!-- tab -->
					<swiper-slide
						class="mr-4 !w-auto !inline-block py-2 cursor-pointer tabph"
						:class="[
							activeTab === index
								? 'text-text-primary text-style-h-6-700 border-b-2 border-border-input'
								: 'text-text-tertiary text-style-h-6-500'
						]"
						v-for="(item, index) in tabList"
						ref="tabs"
						:key="item.id"
						@click="selectTab(index)">
						{{ item.name }}
					</swiper-slide>
				</swiper>
				<!-- 股票 -->
				<div class="mt-6 mb-3">
					<swiper :space-between="12" slides-per-view="auto">
						<swiper-slide
							:class="[
								childrenTab === index ? 'bg-background-secondary' : '',
								index !== recommendList.length - 1 ? ' mr-3' : ''
							]"
							class="!w-[220px] p-3 rounded-lg flex justify-between items-center cursor-pointer"
							v-for="(item, index) in recommendList"
							@click="selectChildrenTab(index)"
							:key="index">
							<div class="flex items-center" v-if="standardMarketList && standardMarketList[item]">
								<img
									:src="getCoin(standardMarketList[item].multiplierCoin)"
									alt=""
									class="mr-2 w-8 h-8" />
								<div>
									<div class="text-style-small-500 text-text-primary">
										{{ standardMarketList[item].name }}
										<span
											class="text-style-small-400 ml-[2px] text-secondary px-0.5 py-[1px] bg-secondary rounded-0.5">
											{{ t(`sfutures.text94`) }}
										</span>
									</div>
									<div class="text-style-medium-500 text-text-tertiary mt-1">
										{{ transAmount(standardMarketList[item].close) }}
									</div>
								</div>
							</div>
							<div
								v-if="standardMarketList && standardMarketList[item]"
								class="text-style-small-700 px-1 py-0.5 rounded-[10px]"
								:class="[fixdRoseTxtAndBgColor(standardMarketList[item].rose)]">
								{{ fixdRose(standardMarketList[item].rose) }} %
							</div>
						</swiper-slide>
					</swiper>
				</div>
				<!-- 折线图 -->
				<div ref="chartDom" style="width: 100%; height: 290px"></div>
			</div>
			<div class="w-[248px] min-w-[248px] ml-5 text-text-primary">
				<h5 class="text-style-h-5-700 py-2 mb-6">{{ t(`home.text47`) }}</h5>
				<div
					class="py-2.5 flex justify-between cursor-pointer"
					@click="goStFuture(item)"
					v-for="item in coinList"
					:key="item.name">
					<!-- 币种和图标 -->
					<div class="flex items-center">
						<img :src="getCoin(item.multiplierCoin)" alt="" class="mr-3 rounded-full w-8 h-8" />
						<div class="text-style-medium-500 text-text-primary">
							{{ item.name }}
							<span
								class="text-style-small-400 ml-[2px] text-secondary px-0.5 py-[1px] bg-secondary rounded-0.5">
								{{ t(`sfutures.text94`) }}
							</span>
						</div>
					</div>
					<!-- 价格 和 涨跌幅 -->
					<div class="text-right">
						<div class="text-style-body-2-500 mb-1">{{ transAmount(item.close) }}</div>
						<div class="text-style-medium-500" :class="[fixdRoseTxtColor(item.rose)]">
							{{ fixdRose(item.rose) }}%
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="mt-[30px] text-text-secondary text-style-medium-400 text-center">
			{{ t(`home.text48`) }}
		</div>
		<button
			@click="goStFuture"
			class="min-w-[180px] px-4 py-[15px] rounded-lg home_button h-[50px] mx-auto mt-3 bg-background-inverse-primary text-style-body-700 text-text-inverse-primary">
			{{ t(`home.text157`) }}
		</button>
	</div>
	<div class="mt-[50px] overflow-hidden w-[100%]" v-if="isPh">
		<h1 class="text-style-h-3-700 text-text-primary px-4">{{ t(`home.text40`) }}</h1>
		<div class="pl-4 mt-4">
			<swiper :space-between="12" slides-per-view="auto" class="relative">
				<!-- tab -->
				<swiper-slide
					class="mr-4 !w-auto !inline-block py-2 cursor-pointer"
					:class="[
						activeTab === index
							? 'text-text-primary border-b-2 border-border-input text-style-medium-700'
							: 'text-text-tertiary text-style-medium-500'
					]"
					v-for="(item, index) in tabList"
					ref="tabs"
					:key="item.id"
					@click="selectTab(index)">
					{{ item.name }}
				</swiper-slide>
			</swiper>
		</div>
		<!-- 股票 -->
		<div class="my-4 pl-4">
			<swiper :space-between="12" slides-per-view="auto">
				<swiper-slide
					:class="[childrenTab === index ? 'bg-background-secondary' : '']"
					class="!w-[270px] px-5 py-4 rounded-lg flex justify-between items-center cursor-pointer"
					v-for="(item, index) in recommendList"
					@click="selectChildrenTab(index)"
					:key="index">
					<div class="flex items-center" v-if="standardMarketList && standardMarketList[item]">
						<img
							:src="getCoin(standardMarketList[item].multiplierCoin)"
							alt=""
							class="mr-2 w-10 h-10" />
						<div>
							<div class="text-style-medium-2-700 text-text-primary">
								{{ standardMarketList[item].name }}
								<span
									class="text-style-small-400 ml-[2px] text-secondary px-0.5 py-[1px] bg-secondary rounded-0.5">
									{{ t(`sfutures.text94`) }}
								</span>
							</div>
							<div class="text-style-body-500 text-text-tertiary mt-1">
								{{ transAmount(standardMarketList[item].close) }}
							</div>
						</div>
					</div>
					<div
						v-if="standardMarketList && standardMarketList[item]"
						class="text-style-small-700 px-1 py-0.5 rounded-[10px]"
						:class="[fixdRoseTxtAndBgColor(standardMarketList[item].rose)]">
						{{ fixdRose(standardMarketList[item].rose) }} %
					</div>
				</swiper-slide>
			</swiper>
		</div>
		<!-- 折线图 -->
		<div ref="chartDom" class="px-4 w-full h-[180px]"></div>

		<div class="px-4 text-text-primary">
			<h5 class="text-style-h-5-700 py-2 mt-8 mb-2">{{ t(`home.text47`) }}</h5>
			<div
				class="py-1.5 flex justify-between cursor-pointer"
				@click="goStFuture(item)"
				v-for="item in coinList"
				:key="item.name">
				<!-- 币种和图标 -->
				<div class="flex items-center">
					<img :src="getCoin(item.multiplierCoin)" alt="" class="mr-3 rounded-full w-8 h-8" />
					<div class="text-style-body-500 text-text-primary">
						{{ item.name }}
						<span
							class="text-style-small-400 ml-[2px] text-secondary px-0.5 py-[1px] bg-secondary rounded-0.5">
							{{ t(`sfutures.text94`) }}
						</span>
					</div>
				</div>
				<!-- 价格 和 涨跌幅 -->
				<div class="text-right">
					<div class="text-style-body-2-500 mb-1">{{ transAmount(item.close) }}</div>
					<div class="text-style-medium-500" :class="[fixdRoseTxtColor(item.rose)]">
						{{ fixdRose(item.rose) }}%
					</div>
				</div>
			</div>
		</div>
		<div class="px-4">
			<div class="mt-[30px] text-text-secondary text-style-medium-400">
				{{ t(`home.text48`) }}
			</div>
			<button
				@click="goStFuture"
				class="min-w-[180px] py-[15px] rounded-lg home_button h-[40px] px-4 mt-3 bg-background-inverse-primary text-style-body-700 text-text-inverse-primary">
				{{ t(`home.text157`) }}
			</button>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.slider {
	position: absolute;
	bottom: -8px;
	height: 2px;
	background-color: var(--color-border-input);
	transition: all 0.3s ease;
}
</style>
