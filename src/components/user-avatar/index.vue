<script lang="ts" setup>
import * as echarts from 'echarts'
import { hoverDetail, setTraceUserRelation } from '@/api/follow'
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import Avatar from '@/components/common/avatar.vue'
import avatar from '@/assets/img/copy-trade/avatar.svg'
import LoadingIcon from '@/components/common/lottie-icon.vue'
import { useI18n } from 'vue-i18n'
import { formatNum, setClass } from '@/utils/format'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useRouter } from 'vue-router'
import star from '@/views/copy-trade/components/star.vue'
import { useUserStore } from '@/store/modules/user'
import { useMessage } from 'naive-ui'
import smartCopy from '@/components/smart-copy/index.vue'
const message = useMessage()
const userStore = useUserStore()
const router = useRouter()
const appStore = useAppStore()
const { t, locale } = useI18n()
const props = defineProps({
	uid: {
		type: [String, Number],
		default: ''
	}
})
const detail = ref({}) as any
const init = () => {
	hoverDetail({ uid: props.uid }).then((res) => {
		detail.value = res
	})
}
const showDetail = (show: boolean) => {
	if (show && !detail.value.nickName) {
		init()
	}
}
const color = ref('#2EBD85')
const option = {
	color: [color.value],
	xAxis: {
		type: 'category',
		boundaryGap: false,
		show: false
	},
	yAxis: {
		type: 'value',
		show: false
	},
	grid: {
		top: 0,
		left: 0,
		right: 0,
		bottom: 0
	},
	visualMap: {
		type: 'piecewise',
		show: false,
		pieces: [
			{ gte: 0, lte: 10 ** 12, color: color.value },
			{ value: 0, color: color.value },
			{ gte: -(10 ** 12), lte: -0.0001, color: color.value }
		]
	},
	series: [
		{
			data: detail.value.winRateList || [],
			type: 'line',
			smooth: true,
			symbol: 'none',
			areaStyle: {
				origin: 'start',
				color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
					{
						offset: 0,
						color: 'rgba(46, 189, 133, 0.1)'
					},
					{
						offset: 1,
						color: 'rgba(46, 189, 133, 0)'
					}
				])
			}
		}
	]
}
const chart = ref()
const lineChart = ref()
const minRate = ref('')
const maxRate = ref('')
onMounted(() => {
	if (!lineChart.value && chart.value) {
		lineChart.value = echarts.init(chart.value)
		lineChart.value.setOption(option)
	}
})
watch(
	() => detail.value.winRateList,
	async (val) => {
		val = val || []
		option.series[0].data = val
		maxRate.value = Math.max(...val).toFixed(2)
		minRate.value = Math.min(...val).toFixed(2)
		await nextTick()
		if (!lineChart.value && chart.value) {
			lineChart.value = echarts.init(chart.value)
			lineChart.value.setOption(option)
		} else if (lineChart.value) {
			lineChart.value.setOption(option)
		}
	}
)
const icons = computed(() => {
	const map = appStore.publicIcon as Object
	const symbolList = detail.value.tradeSymbolList || []
	const arr = [] as object[]
	symbolList.forEach((item: string) => {
		let key = ''
		const names = item.split('-')
		if (names.length === 2) {
			key = names[0]
		} else if (names.length === 3) {
			key = names[1]
		}
		arr.push({
			icon: map[key],
			name: key
		})
	})
	return arr
})
const toCoins = () => {
	localStorage.setItem('follow-coins', JSON.stringify(icons.value))
	router.push('/copy-coins')
}
const getRiskColor = (rate: number) => {
	if (rate < 4) {
		return 'bg-function-buy-light-background border-function-buy text-function-buy'
	} else if (rate < 8 && rate >= 4) {
		return 'bg-function-brand-light1-background text-link-default border-link-default'
	} else {
		return 'bg-function-sell-light-background border-function-sell text-function-sell'
	}
}
const handleFollow = (name: string) => {
	if (!userStore.traderInfo.id) {
		router.push('/login')
		return
	}
	showCopyModal()
}
const loading = ref(false)
const toggleLike = () => {
	if (loading.value) return
	if (!userStore.traderInfo?.id) {
		message.warning(t('copy.txt278'))
		return
	}
	const status = detail.value.followFlag.value ? 0 : 1
	loading.value = true
	setTraceUserRelation({
		userId: props.uid,
		status: status,
		types: 0
	})
		.then(() => {
			init()
		})
		.finally(() => {
			loading.value = false
		})
}
const showCopy = ref(false)
const showType = ref(0)
const showCopyModal = () => {
	showCopy.value = true
}
const cancelFollow = () => {}
const followSuccess = () => {}
</script>
<template>
	<n-popover
		display-directive="if"
		trigger="hover"
		style="--n-color: var(--color-background-primary)"
		:show-arrow="false"
		class="border border-border-gutter !rounded-[12px] !shadow-menu !p-4"
		@update-show="showDetail">
		<template #trigger>
			<slot />
		</template>
		<div
			class="w-[320px] h-[100px] flex items-center justify-center"
			v-if="detail.userType === undefined">
			<LoadingIcon />
		</div>
		<template v-else>
			<div class="w-[320px]" v-if="detail.userType === 1">
				<div class="flex items-center pb-4 justify-between">
					<div class="flex items-center">
						<Avatar
							:avatar="detail.picUrl || avatar"
							radius="8"
							:avatar-size="48"
							:level-type="detail.levelType"
							:level-size="22"></Avatar>
						<div class="ml-3 text-style-medium-700 max-w-[96px] truncate mr-2">
							{{ detail.nickName }}
						</div>
						<img
							v-if="detail.countryUrl"
							:src="detail.countryUrl"
							class="h-[12px] rounded-[2px] mr-2 border border-border-strong" />
						<template v-if="detail.organizationUrl?.length">
							<img
								v-for="item in detail.organizationUrl?.split(',')"
								:src="item"
								:key="item"
								class="h-[12px] rounded-[2px] mr-2 border border-border-strong" />
						</template>
					</div>
					<div>
						<div
							class="px-2 py-[6px] rounded-full ml-1 cursor-pointer"
							:class="[
								detail.followFlag
									? 'bg-background-disabled hover:bg-border-strong text-text-disabled'
									: 'bg-text-brand hover:bg-function-brand-hover text-always-black',
								loading ? 'opacity-90 cursor-not-allowed!' : ''
							]"
							v-if="userStore.traderInfo?.id !== props.uid && userStore.traderInfo?.id"
							@click="toggleLike">
							<div class="text-style-small-500">
								{{ detail.followFlag ? t('community.text48') : t('home.text141') }}
							</div>
						</div>
					</div>
				</div>
				<div
					class="pb-4 flex items-center"
					v-if="detail.tradingStyleLabelList || detail.tradingPairTypeList">
					<div
						class="rounded-[4px] border color-function-trading-yel border-function-trading-yel text-style-small-400 px-1 mr-1.5"
						v-for="(item, index) in detail.tradingStyleLabelList"
						:key="index">
						{{ item }}
					</div>
					<div
						class="rounded-[4px] border border-border-subtle text-text-tertiary text-style-small-400 px-1 mr-1.5"
						v-for="(item, index) in detail.tradingPairTypeList"
						:key="index">
						{{ item }}
					</div>
				</div>
				<div v-if="detail.signatureInfo" class="text-style-small-400 text-text-tertiary pb-4">
					{{ detail.signatureInfo }}
				</div>
				<!-- 30d  -->
				<div class="flex items-center justify-between">
					<div>
						<div class="text-style-small-400 text-text-tips">{{ t('copy.txt98') }}</div>
						<h5 class="text-style-h-5-700" :class="setClass(detail.monthRate)">
							{{ formatNum(detail.monthRate, '%') }}
						</h5>
						<div class="flex items-center">
							<div class="text-style-small-400 text-text-tips">{{ t('home.text149') }}</div>
							<div class="text-style-small-400" :class="setClass(detail.winRate)">
								{{ formatNum(detail.winRate, '%') }}
							</div>
						</div>
					</div>
					<!-- 折线图 -->
					<div class="flex items-center">
						<div class="h-[56px] flex flex-col justify-between text-right mr-1">
							<div class="text-text-tips text-style-small-400">
								{{ maxRate ? maxRate + '%' : '' }}
							</div>
							<div class="text-text-tips text-style-small-400">
								{{ minRate ? minRate + '%' : '' }}
							</div>
						</div>
						<div class="border-t border-b border-dashed border-border-strong">
							<div ref="chart" class="w-[120px] h-[56px]"></div>
						</div>
					</div>
				</div>
				<div class="py-3 flex items-center">
					<!-- 总交易次数 -->
					<div class="flex-1">
						<div class="text-style-medium-700 text-text-primary">
							{{ formatNum(detail.totalTades, '', 0, true) }}
						</div>
						<div class="text-style-small-400 text-text-tips">{{ t('copy.txt290') }}</div>
					</div>
					<div class="flex-1 text-right">
						<div class="text-right">
							<div
								:class="icons.length > 3 ? 'translate-x-[6px]' : ''"
								class="flex items-center justify-end cursor-pointer h-[20px]"
								@click="toCoins">
								<div class="flex flex-row-reverse items-center">
									<img
										v-for="(item, index) in icons.slice(0, 3).reverse()"
										:key="index"
										:src="item.icon || 'icon'"
										class="w-[20px] h-[20px] rounded-circle inline-block"
										:style="{ transform: `translateX(${6 * index}px)`, zIndex: `${3 - index}` }" />
								</div>
								<div
									v-if="icons.length > 3"
									class="text-text-secondary px-2 translate-x-[-6px] z-[4] h-[20px] flex items-center rounded-full bg-background-secondary text-style-medium-2-500">
									{{ icons.length }}
								</div>
							</div>
							<div
								:class="locale === 'en_US' ? 'whitespace-pre' : ''"
								class="text-style-small-400 text-text-tips text-right">
								{{ t(`copy.txt48`) }}
							</div>
						</div>
					</div>
				</div>
				<!-- 用户评分，风险评分 -->
				<div class="flex items-center justify-between mb-4">
					<div>
						<div class="h-[16px] mb-1">
							<star :rate="detail.userRating" />
						</div>
						<div class="text-text-tips text-style-small-400">
							{{ t('copy.txt399') }}
						</div>
					</div>
					<div class="flex flex-col items-end">
						<div
							:class="getRiskColor(detail.riskRating || 0)"
							class="border rounded-[2px] text-style-small-700 py-[2px] px-[6px] mb-[2px]">
							{{ detail.riskRating || 0 }}
						</div>
						<div class="text-text-tips text-style-small-400">
							{{ t('copy.txt362') }}
						</div>
					</div>
				</div>
				<!-- 智能跟单 -->
				<div
					@click="handleFollow('smart-follow')"
					class="py-1.5 px-2.5 bg-text-brand text-always-black text-center cursor-pointer text-style-medium-500 rounded-full">
					{{ t(`copy.txt50`) }}
				</div>
			</div>
			<div class="w-[320px]" v-else>
				<div>
					<div class="flex items-start justify-between">
						<Avatar
							:avatar="detail.picUrl || avatar"
							radius="14"
							:avatar-size="64"
							:level-type="detail.levelType"
							:level-size="22"></Avatar>
						<div>
							<div
								class="px-2 py-[6px] rounded-full ml-1 cursor-pointer"
								:class="[
									detail.followFlag
										? 'bg-background-disabled hover:bg-border-strong text-text-disabled'
										: 'bg-text-brand hover:bg-function-brand-hover text-always-black',
									loading ? 'opacity-90 cursor-not-allowed!' : ''
								]"
								v-if="userStore.traderInfo?.id !== props.uid && userStore.traderInfo?.id"
								@click="toggleLike">
								<div class="text-style-small-500">
									{{ detail.followFlag ? t('community.text48') : t('home.text141') }}
								</div>
							</div>
						</div>
					</div>
					<div class="pt-2">
						<div class="text-style-body-700 truncate">{{ detail.nickName }}</div>
					</div>
					<div class="flex items-center">
						<img
							v-if="detail.countryUrl"
							:src="detail.countryUrl"
							class="h-[12px] rounded-[2px] mr-2 border border-border-strong" />
						<template v-if="detail.organizationUrl?.length">
							<img
								v-for="item in detail.organizationUrl?.split(',')"
								:src="item"
								:key="item"
								class="h-[12px] rounded-[2px] mr-2 border border-border-strong" />
						</template>
					</div>
					<!-- 简介 -->
					<div class="pt-4">
						<div class="line-clamp-4 text-style-medium-400 text-text-primary">
							{{ detail.signatureInfo || '-' }}
						</div>
					</div>
					<div
						v-if="detail.userType === 4"
						class="mt-3 mb-3 px-2 py-1 text-style-medium-2-400 text-text-secondary rounded-[8px] border border-border-strong truncate">
						{{ detail.newTags }}
					</div>
					<!-- 关注， 关注者 -->
					<div v-if="detail.userType === 4">
						<div class="flex">
							<router-link
								class="cursor-pointer hover:underline flex items-center !hover:text-text-primary mr-4"
								:to="`/focus/${props.uid}/0`">
								<div class="text-style-medium-700">
									{{ Number(detail.followNums) >= 0 ? detail.followNums : '--' }}
								</div>
								<div class="text-style-medium-400">{{ t('community.text4') }}</div>
							</router-link>
							<router-link
								class="hover:underline cursor-pointer flex items-center !hover:text-text-primary"
								:to="`/focus/${props.uid}/1`">
								<div class="text-style-medium-700">
									{{ Number(detail.fansNums) >= 0 ? detail.fansNums : '--' }}
								</div>
								<div class="text-style-medium-400">{{ t('copy.txt143') }}</div>
							</router-link>
						</div>
					</div>
				</div>
			</div>
		</template>
	</n-popover>
	<smart-copy
		v-if="showCopy"
		:uid="props.uid"
		:show-type="showType"
		@cancel-follow="cancelFollow"
		@follow-success="followSuccess"
		v-model:show="showCopy" />
</template>
<style lang="scss" scoped></style>
