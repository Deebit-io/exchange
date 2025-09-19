<script setup lang="ts">
import { routeTo } from '@/utils/routeTo'
import { ref, inject, computed, onUpdated, onMounted } from 'vue'
import type { Ref } from 'vue'
import * as echarts from 'echarts'
import { setClass, formatNum } from '@/utils/format'
import { useSearchKeyword } from '@/hooks/useSearchKeyword'
const { getHighLightText } = useSearchKeyword()
import { useAppStore } from '@/store/modules/app/myPagesStore'
import * as followApi from '@/api/follow'
import Avatar from '@/components/common/avatar.vue'
import avatar from '@/assets/img/copy-trade/avatar.svg'
import { useUserStore } from '@/store/modules/user'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
// import { useMessage } from 'naive-ui'
// const message = useMessage()
const userStore = useUserStore()
const appStore = useAppStore()
const props = defineProps({
	item: {
		default: () => {},
		type: Object
	}
})
const like = ref(Number(props.item.isFollowStart) === 1)
const loading = ref(false)
const toggleLike = () => {
	const status = like.value ? 0 : 1
	loading.value = true
	followApi
		.setTraceUserRelation({
			userId: props.item.uid,
			status: status,
			types: 0
		})
		.then(() => {
			like.value = !like.value
		})
		.finally(() => {
			loading.value = false
		})
}
const isTrader = inject('isTrader') as Ref
const btnStatus = computed(() => {
	// switchFollowerNumber number 1 可以跟单 2 满员
	// follow_status 是否跟单 1 是 0 否
	// copySetting Number 0全部不可见，1，跟单用户可见2，全部可见
	// copySwitch number 0关闭1，开启（0需要申请1不需要申请）
	// applyFollowStatus number 申请跟单状态：0申请中1通过2拒绝
	// console.log(props.info, '>>>>>>>>>>>>info')
	const { switchFollowerNumber, copySwitch, follow_status, applyFollowStatus } = props.item
	if (!userStore.isLogin) return 4
	if (isTrader?.value) {
		return 8 // 交易员
	}
	if (copySwitch === 0) {
		if (applyFollowStatus === undefined || applyFollowStatus === null) {
			return 3 // 需要申请
		} else if (applyFollowStatus !== 1) {
			return applyFollowStatus // 0申请中 1 通过 2 拒绝
		}
	}
	if (switchFollowerNumber === 1) {
		return 4 // 可以跟单
	}
	if (switchFollowerNumber === 2) {
		return 5 // 满员
	}
	if (follow_status === 1) {
		return 6 // 已经跟单
	}
	return 4
})

const color = ref('#2EBD85')
// const colorDown = ref('#F54058')
// function genRandom() {
// 	let arr = []
// 	for (let i = 0; i < 7; i++) {
// 		arr.push(Math.random() * 40 + 10)
// 	}
// 	return arr
// }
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
			{ gte: 0.0001, lte: 10 ** 4, color: color.value },
			{ value: 0, color: '#eee' },
			{ gte: -(10 ** 4), lte: -0.0001, color: color.value }
		]
	},
	series: [
		{
			data: props.item.profitRateList,
			type: 'line',
			smooth: true,
			symbol: 'none'
		}
	]
}
const chart = ref()
const lineChart = ref()
onMounted(() => {
	if (!lineChart.value && chart.value) {
		lineChart.value = echarts.init(chart.value)
		lineChart.value.setOption(option)
	}
})
onUpdated(async () => {
	option.series[0].data = props.item.profitRateList
	if (like.value === null || like.value === undefined) {
		like.value = Number(props.item.isFollowStart) >= 1
	}
	if (!lineChart.value && chart.value) {
		lineChart.value = echarts.init(chart.value)
		lineChart.value.setOption(option)
	}
})
const icons = computed(() => {
	const map = appStore.publicIcon as Object
	const symbolList = props.item.symbolList || []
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
	routeTo('copy-coins')
}
const handleApply = (info: any) => {
	followApi
		.followApply({
			traderId: info.uid
		})
		.then(() => {
			// message.success('跟单申请已提交')
		})
		.finally(() => {})
}
const toFollow = (name: string, uid: number) => {
	if (!userStore.isLogin) {
		routeTo('/login')
	} else {
		routeTo(name, {
			query: { uid }
		})
	}
}
</script>
<template>
	<div class="w-full pr-0" v-if="item.user_name">
		<div
			class="trader-item hover:bg-background-tertiary transition-all transition-300 relative px-4 py-2">
			<div class="flex items-start justify-between">
				<div class="flex items-center w-2/4">
					<Avatar
						class="cursor-pointer !w-[36px]"
						:avatar="item.imgUrl || avatar"
						:avatar-size="36"
						:level-type="item?.levelType"
						:level-size="16"></Avatar>
					<div class="ml-2">
						<div class="text-text-primary text-style-medium-700 w-[120px] overflow1Ellipsis">
							<span v-html="getHighLightText(item.user_name)"></span>
						</div>
						<div class="flex items-center">
							<!-- <img
								v-if="item.flagIcon"
								:src="item.flagIcon"
								class="w-[16px] h-3 ml-[6px] rounded-[2px]" /> -->
							<template v-if="item.organizationIcon">
								<img
									v-for="icon in item.organizationIcon.split(',')"
									:src="icon"
									:key="icon"
									class="w-3 h-3 ml-[6px] rounded-[2px]" />
							</template>
						</div>
					</div>
				</div>
				<div class="w-1/4 text-right">
					<div
						class="text-style-medium-700"
						:class="setClass(item.monthProfitRate, 'text-function-buy')">
						{{ formatNum(item.monthProfitRate, '%') }}
					</div>
					<div class="text-text-secondary text-style-small-400">
						{{ t(`trader.text71`) }}
					</div>
				</div>
				<div class="w-1/4 text-right">
					<div
						class="text-style-medium-700"
						:class="['text-text-primary', setClass(item.winRate, 'text-function-buy')]">
						{{ formatNum(item.winRate, '%', 2, true) }}
					</div>
					<div class="text-style-small-400 text-text-secondary">{{ t(`copy.txt47`) }}</div>
				</div>
			</div>
			<!-- <div
				v-if="item.label"
				@cick="$router.push(`/trader-detail/${item.uid}/2`)"
				class="flex h-[16px] pt-[24px] text-text-tertiary items-center justify-between cursor-pointer hover:text-text-secondary">
				<div class="text-style-small-400 flex-1 overflow-hidden whitespace-nowrap text-ellipsis">
					{{ item.label }}
				</div>
				<img v-if="item.label" class="w-[16px]" src="@/assets/img/copy-trade/arrow-secondary.svg" />
			</div> -->
		</div>
	</div>
	<template v-else>
		<n-skeleton text :repeat="2" />
		<n-skeleton text style="width: 60%" />
		<n-skeleton text style="width: 80%" />
		<n-skeleton text />
	</template>
</template>
