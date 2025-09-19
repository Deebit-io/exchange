<template>
	<div
		:style="{
			background:
				'linear-gradient(180deg, rgba(255, 206, 31, 0.05) 0%, rgba(255, 206, 31, 0.10) 100%)'
		}"
		class="rounded-3xl mb-6 px-10 py-8 ph:px-4 ph:py-6 border-[1px] border-border-subtle border-solid w-full">
		<div class="w-full flex items-center">
			<div class="mr-8 ph:mr-3">
				<img :src="usdtIcon" class="w-16 h-16 ph:w-10 ph:h-10" alt="" />
			</div>
			<div class="flex-1 flex justify-between items-center">
				<div>
					<h6 :class="`${isPh ? 'text-style-body-700' : 'text-style-h-6-700'}`">
						{{ t('newcomer.text6') }}:
						{{
							`${rewardsTotal} ${rewardsType === 1 ? 'USDT ' + t('trial.text1') : rewardsSymbol}`
						}}
					</h6>
					<!-- <div class="text-style-small-400 mt-1">
						{{ t('newcomer.text22') }}: {{ rewardsCount }}
					</div> -->
					<template v-if="!isPh">
						<h6 class="text-style-h-6-700 mt-4">{{ taskTitle }}</h6>
						<div class="text-style-small-400 mt-1">{{ taskDesc }}</div>
						<div class="mt-1 flex items-center" v-if="type == 2">
							<div class="bg-border-strong rounded w-[320px] h-[6px] relative overflow-hidden">
								<div
									:style="`width: ${progress}%`"
									class="absolute bg-text-primary rounded-[2px] left-0 top-0 h-full" />
							</div>
							<div class="ml-1.5 text-style-small-400">
								<span class="text-text-primary mr-1">{{ dealVolume }}</span>
								<span class="text-text-tips">/ {{ tradeVolume }}</span>
							</div>
						</div>
					</template>
				</div>
				<div
					v-if="!isPh"
					:class="`text-style-body-500 flex px-6 w-[120px] justify-center rounded-full py-[14px] ${btnStyle(status)}`"
					@click="handleCLick">
					{{ btnText(status) }}
				</div>
			</div>
		</div>
		<template v-if="isPh">
			<div class="text-style-medium-700 mt-4">{{ taskTitle }}</div>
			<div class="text-style-small-400 mt-1">{{ taskDesc }}</div>
			<template v-if="type == 2">
				<div class="mt-1 flex items-center">
					<div class="bg-border-strong rounded w-[320px] h-[6px] relative overflow-hidden">
						<div
							:style="`width: ${progress}%`"
							class="absolute bg-text-primary rounded-[2px] left-0 top-0 h-full" />
					</div>
				</div>
				<div class="mt-1 text-style-small-400">
					<span class="text-text-primary">{{ dealVolume }}</span>
					<span class="text-text-tips">/ {{ tradeVolume }}</span>
				</div>
			</template>
			<div
				:class="`text-style-body-500 mt-4 flex px-6 w-[240px] m-auto justify-center rounded-full py-[14px] ${btnStyle(status)}`"
				@click="handleCLick">
				{{ btnText(status) }}
			</div>
		</template>
	</div>
</template>
<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'
// import { useRouter } from 'vue-router'
// import { useUserStore } from '@/store/modules/user'
import usdtIcon from '@/assets/img/newcomer-activities/newcomer-activities-usdt-icon.png'
import { useWindowResize } from '@/hooks/useWindowResize'

const { t } = useI18n()
// const router = useRouter()
const { isPh } = useWindowResize()

const props = defineProps({
	// 活动id
	activityStatus: {
		type: Number,
		default: 0
	},
	activityId: {
		type: String,
		default: ''
	},
	// 任务状态 0:进行中 1:已完成 2:已结束
	status: {
		type: Number,
		default: 1
	},
	// 任务标题
	taskTitle: {
		type: String,
		default: ''
	},
	// 任务描述
	taskDesc: {
		type: String,
		default: ''
	},
	// 任务类型：1：入金，2：交易，3：邀请
	type: {
		type: Number,
		default: 1
	},
	// 奖励币种
	rewardsSymbol: {
		type: String,
		default: ''
	},
	// 奖励数量
	rewardsTotal: {
		type: Number,
		default: 0
	},
	// 交易类型：1：永续合约 2：标准合约 3：跟单 type非交易类型，默认为0
	tradeType: {
		type: [Number, String],
		default: 0
	},
	// 完成数量
	dealVolume: {
		type: Number,
		default: 0
	},
	// 交易总数量
	tradeVolume: {
		type: Number,
		default: 0
	},
	// 获奖人数
	rewardsCount: {
		type: Number,
		default: 0
	},
	// 奖励类型 1:体验金 2：代币
	rewardsType: {
		type: Number,
		default: 2
	}
})

const progress = computed(() => {
	if (props.type != 2) {
		return 0
	}
	const dealVolume = Number(props.dealVolume)
	const tradeVolume = Number(props.tradeVolume)

	if (dealVolume === 0) {
		return 0
	}
	if (tradeVolume === 0) {
		return 100
	}
	const curPro = (dealVolume / tradeVolume) * 100
	if (curPro <= 0) {
		return 0
	}
	if (curPro >= 100) {
		return 100
	}
	return curPro.toFixed(2)
})

const btnText = (status: number) => {
	switch (status) {
		case 0:
			// 进行中
			return t('newcomer.text7')
		case 1:
			// 已完成
			return t('my.text171')
		case 2:
			// 已结束
			return t('copy.txt160')
	}
}

const btnStyle = (status: number) => {
	if (props.activityStatus !== 1 || status !== 0) {
		return 'bg-border-strong text-text-disabled cursor-not-allowed'
	}

	return 'bg-background-inverse-primary text-text-inverse-primary cursor-pointer'
}

const handleCLick = () => {
	// 不是进行中的任务
	if (props.activityStatus !== 1 || props.status != 0) {
		return
	}
	// 入金任务
	if (props.type == 1) {
		window.open(`${window.location.origin}/deposit`)
		return
	}
	// 邀请任务
	if (props.type == 3) {
		window.open(`${window.location.origin}/my/rebate`)
		return
	}
	// 交易类型：1：永续合约 2：标准合约 3：跟单
	if (props.tradeType == 1) {
		window.open(`${window.location.origin}/futures/BTC-USDT`)
		return
	}
	if (props.tradeType == 2) {
		window.open(`${window.location.origin}/stFuture/BTC-USDT`)
		return
	}
	window.open(`${window.location.origin}/copy-trade`)
}
</script>
