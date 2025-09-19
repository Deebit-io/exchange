<template>
	<div>
		<div>
			<div class="flex items-baseline">
				<h5 v-if="isPh" class="text-style-h-5-700 text-[#3A2506]">
					{{ t('kolActivity.text66') }}
				</h5>
				<h3 v-else class="text-style-h-3-700 text-[#3A2506]">
					{{ t('kolActivity.text66') }}
				</h3>
				<div class="flex items-center cursor-pointer" @click="handleDepositAndTradeRule">
					<div class="text-nowrap text-style-medium-400 text-[#3A2506] ml-[12px]">
						{{ t('kolActivity.text40') }}
					</div>
					<base-icon :size="12" name="kol-activity/arrow-right" class="ml-1"></base-icon>
				</div>
			</div>
			<div v-if="isPh" class="text-style-small-400 text-[#3A2506] mt-[4px]">
				{{ t('kolActivity.text67') }}
			</div>
			<div v-else class="text-style-medium-400 text-[#3A2506] mt-[4px]">
				{{ t('kolActivity.text67') }}
			</div>
		</div>

		<div class="mt-[24px]">
			<TaskItem2
				title=""
				:desc="`${t('kolActivity.text44')} ≥ $${state.curLevelItem.depositNum}`"
				:desc1="`${t('kolActivity.text58')} ≥ ${state.curLevelItem.TradeNum}`"
				:status="curDepositTradeTaskDepositObj.status"
				:status1="curDepositTradeTaskDepositObj.status1"
				:progress="curDepositTaskProgress"
				:progress1="curDepositTradeTaskProgress"
				:btnTxt="curDepositTradeTaskDepositObj.btnTxt"
				:btnTxt1="curDepositTradeTaskDepositObj.btnTxt1"
				@onBtnClick="handleDepositTaskClick"
				@onBtn1Click="handleTradeTaskClick"
				@onTaskDetail="handleDepositTradeTaskDetail">
				<template v-slot:title>
					<div>
						<div v-if="isPh" class="text-style-medium-700 text-[#0C0D0F]">
							{{ t('kolActivity.text68') }}
						</div>
						<div v-else class="text-style-body-700 text-[#0C0D0F]">
							{{ t('kolActivity.text68') }}
						</div>
						<div class="flex items-baseline">
							<h6 v-if="isPh" class="text-style-h-6-700 text-[#0C0D0F]">
								<span class="text-style-h-3-700 text-[#0C0D0F]">
									{{ depositTradeTask?.task?.quantity || 0 }}
								</span>
								<span>/ 5000 USDT</span>
							</h6>
							<h4 v-else class="text-style-h-4-700 text-[#0C0D0F]">
								<h2 class="text-style-h-2-700 text-[#0C0D0F]">
									{{ depositTradeTask?.task?.quantity || 0 }}
								</h2>
								<span>/ 5000 USDT</span>
							</h4>
							<div
								class="flex items-center ml-[8px] rounded-full h-[24px] px-[8px] py-[2px] gap-[4px]"
								style="background: rgba(255, 255, 255, 0.32)">
								<div class="text-style-medium-400 text-[#734D03]">
									{{ t('kolActivity.text69') }}
								</div>
								<base-icon name="kol-activity/question" :size="14" />
							</div>
						</div>
					</div>
				</template>
			</TaskItem2>
		</div>

		<TaskDetailModal
			ref="depositTradeTaskDetailModalRef"
			:status="
				depositTradeTask?.task?.depositAmount >= state.selectLevelItem.depositNum &&
				depositTradeTask?.task?.contractVolume >= state.selectLevelItem.TradeNum
					? TASK_STATUS.FINISHED_NO_REWARD
					: TASK_STATUS.UNFINISHED
			"
			:startTime="depositTradeTask?.task?.ctime"
			:endTime="depositTradeTask?.task?.etime"
			:taskType="depositTradeTask?.task?.taskType"
			:couponList="state.selectLevelItem?.couponList"
			@onReceiveCoupon="handleReceiveCoupon">
			<template v-slot:taskDetail>
				<div>
					<div class="flex items-center mt-[16px] overflow-x-auto">
						<template :key="item.level" v-for="(item, index) in state.levelList">
							<div
								v-if="item.level === state.selectLevel"
								@click="handleLevelClick(item)"
								:class="`flex justify-center cursor-pointer items-center h-[32px] ph:h-[28px] w-[130px] ph:min-w-[80px] ${isPh ? 'text-style-small-700' : 'text-style-medium-700'} text-[#FFCE1F] border-[1px] border-[#FFCE1F] rounded-full`">
								{{ item.title }}
							</div>
							<div
								v-else
								@click="handleLevelClick(item)"
								:class="`flex justify-center cursor-pointer items-center h-[32px] ph:h-[28px] w-[130px] ph:min-w-[80px] ${isPh ? 'text-style-small-700' : 'text-style-medium-700'} text-[#8E8E92] border-[1px] border-[#DEDFE0] rounded-full`">
								{{ item.title }}
							</div>
							<div v-if="index !== 4" class="w-[10px] min-w-[10px] h-[1px] bg-[#DEDFE0]"></div>
						</template>
					</div>
					<div class="border-[#F3F3F5] border-[1px] p-[16px] rounded-[12px] mt-[16px]">
						<div class="text-style-body-700 text-[#0C0D0F]">{{ t('kolActivity.text46') }}</div>
						<div class="text-style-small-400 text-[#0C0D0F]">{{ t('kolActivity.text47') }}</div>
						<div class="flex ph:flex-col relative gap-[12px] mt-[12px]">
							<div class="flex-1 bg-[#FFB9041A] p-[16px] rounded-[12px] relative overflow-hidden">
								<div class="text-style-body-700 text-[#0C0D0F]">
									{{ t('kolActivity.text55') }} ≥ ${{ state.selectLevelItem.depositNum }}
								</div>
								<div class="h-[16px] flex items-center">
									<div class="h-[8px] flex-1 rounded-full bg-[#DEDFE0]">
										<div
											class="h-[8px] flex-1 rounded-full bg-[#FFCE1F]"
											:style="`width: ${depositTaskProgress}%`"></div>
									</div>
									<div class="text-style-small-500 text-[#57585C] ml-[10px]">
										{{ depositTaskProgress }}%
									</div>
								</div>
								<div class="text-style-small-400 text-[#8E8E92] mt-[12px]">
									{{ t('kolActivity.text70', { num: state.selectLevelItem.depositNum }) }}
								</div>
								<div
									v-if="depositTradeTask?.task?.depositAmount < state.selectLevelItem.depositNum"
									class="absolute top-[-12px] right-[0px] round-l-full bg-[#FFE5A6] px-[8px] py-[2px] text-style-small-400 text-[#683F00] mt-[12px] rounded-l-[12px]">
									{{ t('kolActivity.text48') }} {{ daysAndHours.days }}
									{{ t('kolActivity.text49') }} {{ daysAndHours.hours }}
									{{ t('kolActivity.text50') }}
								</div>
								<div
									v-if="depositTradeTask?.task?.depositAmount < state.selectLevelItem.depositNum"
									class="mt-[12px] w-full flex flex-col justify-center items-center">
									<div
										@click="handleSelDepositTaskClick"
										class="flex justify-center cursor-pointer min-w-[200px] w-fit px-[16px] py-[10px] rounded-full bg-[#0C0D0F] text-style-medium-500 text-[#F7F7FA] hover:opacity-80">
										{{ t('kolActivity.text51') }}
									</div>
								</div>
							</div>

							<div
								class="absolute z-10 left-[50%] top-[50%] ml-[-14px] mt-[-14px] ph:mt-[-6px] py-[2px] border-[4px] border-[#FFFFFF] text-center w-[28px] h-[28px] rounded-full bg-[#F3F3F5] text-style-small-400 text-[#0C0D0F]">
								{{ t('kolActivity.text72') }}
							</div>

							<div class="flex-1 bg-[#FFB9041A] p-[16px] rounded-[12px] relative overflow-hidden">
								<div class="text-style-body-700 text-[#0C0D0F]">
									{{ t('kolActivity.text58') }} ≥ ${{ state.selectLevelItem.TradeNum }}
								</div>
								<div class="h-[16px] flex items-center">
									<div class="h-[8px] flex-1 rounded-full bg-[#DEDFE0]">
										<div
											class="h-[8px] flex-1 rounded-full bg-[#FFCE1F]"
											:style="`width: ${depositTradeTaskProgress}%`"></div>
									</div>
									<div class="text-style-small-500 text-[#57585C] ml-[10px]">
										{{ depositTradeTaskProgress }}%
									</div>
								</div>
								<div class="text-style-small-400 text-[#8E8E92] mt-[12px]">
									{{ t('kolActivity.text71', { num: state.selectLevelItem.TradeNum }) }}
								</div>
								<div
									v-if="depositTradeTask?.task?.contractVolume < state.selectLevelItem.TradeNum"
									class="absolute top-[-12px] right-[0px] round-l-full bg-[#FFE5A6] px-[8px] py-[2px] text-style-small-400 text-[#683F00] mt-[12px] rounded-l-[12px]">
									{{ t('kolActivity.text48') }} {{ daysAndHours.days }}
									{{ t('kolActivity.text49') }} {{ daysAndHours.hours }}
									{{ t('kolActivity.text50') }}
								</div>
								<div
									v-if="depositTradeTask?.task?.contractVolume < state.selectLevelItem.TradeNum"
									class="mt-[28px] w-full flex flex-col justify-center items-center">
									<div
										@click="handleSelTradeTaskClick"
										class="flex justify-center cursor-pointer min-w-[200px] w-fit px-[16px] py-[10px] rounded-full bg-[#0C0D0F] text-style-medium-500 text-[#F7F7FA] hover:opacity-80">
										{{ t('kolActivity.text51') }}
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</template>
		</TaskDetailModal>
	</div>
</template>
<script setup lang="ts">
import { ref, computed, reactive, watch, onMounted } from 'vue'
import dayjs from 'dayjs'
import TaskDetailModal from './task-detail-modal.vue'
import TaskItem2 from './task-item-2.vue'
import { TASK_STATUS } from '../const/index'
import { receiveCoupon, updateTaskReward } from '@/api/newcomer'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useI18n } from 'vue-i18n'
import utc from 'dayjs/plugin/utc'
import duration from 'dayjs/plugin/duration'
dayjs.extend(utc)
dayjs.extend(duration)

const { t } = useI18n()
const { isPh } = useWindowResize()
const depositTradeTaskDetailModalRef = ref()
const emit = defineEmits(['onDepositAndTradeRule', 'reloadPage', 'onKycModal', 'showBuyCoinModal'])
const props = defineProps({
	kycStatus: {
		type: Boolean,
		default: false
	},
	depositTradeTask: {
		type: Object,
		default: {}
	},
	depositTradeTaskCoupon: {
		type: Array,
		default: []
	}
})

const state = reactive({
	selectLevel: 1,
	curLevelItem: {
		level: 1,
		title: '50 USDT',
		depositNum: 500,
		TradeNum: 5000,
		rewardNum: 50,
		couponList: []
	},
	selectLevelItem: {
		level: 1,
		title: '50 USDT',
		depositNum: 500,
		TradeNum: 5000,
		rewardNum: 50,
		couponList: []
	},
	levelList: [
		{
			level: 1,
			title: '50 USDT',
			depositNum: 500,
			TradeNum: 5000,
			rewardNum: 50,
			couponList: []
		},
		{
			level: 2,
			title: '100 USDT',
			depositNum: 3000,
			TradeNum: 10000,
			rewardNum: 100,
			couponList: []
		},
		{
			level: 3,
			title: '350 USDT',
			depositNum: 10000,
			TradeNum: 100000,
			rewardNum: 350,
			couponList: []
		},
		{
			level: 4,
			title: '800 USDT',
			depositNum: 50000,
			TradeNum: 1500000,
			rewardNum: 800,
			couponList: []
		},
		{
			level: 5,
			title: '5000 USDT',
			depositNum: 100000,
			TradeNum: 20000000,
			rewardNum: 5000,
			couponList: []
		}
	]
})

onMounted(() => {
	props.depositTradeTaskCoupon.forEach((item: any) => {
		const itemLevel = item.level
		const stateLevelList = state.levelList.find((i: any) => i.level === itemLevel)
		if (stateLevelList) {
			stateLevelList.couponList.push(item)
		}
	})
	const currentStep = props.depositTradeTask?.task?.currentStep
	const curLevelItem = state.levelList.find((i: any) => i.level === currentStep)
	if (curLevelItem) {
		state.curLevelItem = curLevelItem
	}
	state.selectLevelItem = state.levelList[0]
})

watch(
	[() => props.depositTradeTask?.task?.currentStep, () => state.levelList],
	([step, list]: any) => {
		if (step >= 0 && list && list.length) {
			let curStep = step
			if (step < 0) {
				curStep = 0
			}
			if (step > 5) {
				curStep = 5
			}
			const curLevelItem = (list || []).find((i: any) => i.level === curStep)
			console.log('curLevelItem = ', curLevelItem)
			if (curLevelItem) {
				state.curLevelItem = curLevelItem
			}
		}
	},
	{
		immediate: true
	}
)

watch(
	() => props.depositTradeTaskCoupon,
	(val: any) => {
		state.levelList.forEach((item) => {
			item.couponList = []
		})
		val.forEach((item: any) => {
			const itemLevel = item.level
			const stateLevelList = state.levelList.find((i: any) => i.level === itemLevel)
			if (stateLevelList) {
				stateLevelList.couponList.push(item)
			}
		})
		console.log('state = ', state)
	},
	{
		immediate: true
	}
)

const daysAndHours = computed(() => {
	const curTime = dayjs().utc()
	const end = dayjs(props.depositTradeTask?.task?.etime).utc()
	const diffMilliseconds = end.diff(curTime)
	const diffDuration = dayjs.duration(diffMilliseconds)

	const days = diffDuration.days()
	const hours = diffDuration.hours()
	return {
		days: days > 0 ? days : 0,
		hours: hours > 0 ? hours : 0
	}
})

const curDepositTaskProgress = computed(() => {
	if (
		!props.depositTradeTask?.task?.depositAmount ||
		props.depositTradeTask?.task?.depositAmount <= 0
	) {
		return 0
	}
	if (props.depositTradeTask?.task?.depositAmount >= state.curLevelItem.depositNum) {
		return 100
	}
	const curPro = (props.depositTradeTask?.task?.depositAmount / state.curLevelItem.depositNum) * 100
	return Math.floor(curPro * 100) / 100
})

const curDepositTradeTaskProgress = computed(() => {
	if (
		!props.depositTradeTask?.task?.contractVolume ||
		props.depositTradeTask?.task?.contractVolume <= 0
	) {
		return 0
	}
	if (props.depositTradeTask?.task?.contractVolume >= state.curLevelItem.TradeNum) {
		return 100
	}
	const curPro = (props.depositTradeTask?.task?.contractVolume / state.curLevelItem.TradeNum) * 100
	return Math.floor(curPro * 100) / 100
})

const depositTaskProgress = computed(() => {
	if (
		!props.depositTradeTask?.task?.depositAmount ||
		props.depositTradeTask?.task?.depositAmount <= 0
	) {
		return 0
	}
	if (props.depositTradeTask?.task?.depositAmount >= state.selectLevelItem.depositNum) {
		return 100
	}
	const curPro =
		(props.depositTradeTask?.task?.depositAmount / state.selectLevelItem.depositNum) * 100
	return Math.floor(curPro * 100) / 100
})

const depositTradeTaskProgress = computed(() => {
	if (
		!props.depositTradeTask?.task?.contractVolume ||
		props.depositTradeTask?.task?.contractVolume <= 0
	) {
		return 0
	}
	if (props.depositTradeTask?.task?.contractVolume >= state.selectLevelItem.TradeNum) {
		return 100
	}
	const curPro =
		(props.depositTradeTask?.task?.contractVolume / state.selectLevelItem.TradeNum) * 100
	return Math.floor(curPro * 100) / 100
})

const curDepositTradeTaskDepositObj = computed(() => {
	if (
		props.depositTradeTask?.task?.rewardStatus === 1 &&
		props.depositTradeTask?.task?.taskStatus === 1
	) {
		return {
			status: TASK_STATUS.FINISHED_REWARD,
			status1: TASK_STATUS.FINISHED_REWARD,
			btnTxt: t('kolActivity.text92'),
			btnTxt1: t('kolActivity.text92')
		}
	}
	if (
		props.depositTradeTask?.task?.taskStatus === 1 ||
		(props.depositTradeTask?.task?.depositAmount >= state.curLevelItem.depositNum &&
			props.depositTradeTask?.task?.contractVolume >= state.curLevelItem.TradeNum)
	) {
		return {
			status: TASK_STATUS.FINISHED_NO_REWARD,
			status1: TASK_STATUS.FINISHED_NO_REWARD,
			btnTxt: t('kolActivity.text93'),
			btnTxt1: t('kolActivity.text93')
		}
	}
	if (props.depositTradeTask?.task?.depositAmount >= state.curLevelItem.depositNum) {
		return {
			status: TASK_STATUS.FINISHED_REWARD,
			status1: TASK_STATUS.UNFINISHED,
			btnTxt: t('kolActivity.text92'),
			btnTxt1: t('kolActivity.text94')
		}
	}
	if (props.depositTradeTask?.task?.contractVolume >= state.curLevelItem.TradeNum) {
		return {
			status: TASK_STATUS.UNFINISHED,
			status1: TASK_STATUS.FINISHED_REWARD,
			btnTxt: t('kolActivity.text95'),
			btnTxt1: t('kolActivity.text92')
		}
	}
	return {
		status: TASK_STATUS.UNFINISHED,
		status1: TASK_STATUS.UNFINISHED,
		btnTxt: t('kolActivity.text95'),
		btnTxt1: t('kolActivity.text94')
	}
})

const depositTradeTaskDepositObj = computed(() => {
	if (
		props.depositTradeTask?.task?.rewardStatus === 1 &&
		props.depositTradeTask?.task?.taskStatus === 1
	) {
		return {
			status: TASK_STATUS.FINISHED_REWARD,
			status1: TASK_STATUS.FINISHED_REWARD,
			btnTxt: t('kolActivity.text92'),
			btnTxt1: t('kolActivity.text92')
		}
	}
	if (
		props.depositTradeTask?.task?.taskStatus === 1 ||
		(props.depositTradeTask?.task?.depositAmount >= state.selectLevelItem.depositNum &&
			props.depositTradeTask?.task?.contractVolume >= state.selectLevelItem.TradeNum)
	) {
		return {
			status: TASK_STATUS.FINISHED_NO_REWARD,
			status1: TASK_STATUS.FINISHED_NO_REWARD,
			btnTxt: t('kolActivity.text93'),
			btnTxt1: t('kolActivity.text93')
		}
	}
	if (props.depositTradeTask?.task?.depositAmount >= state.selectLevelItem.depositNum) {
		return {
			status: TASK_STATUS.FINISHED_REWARD,
			status1: TASK_STATUS.UNFINISHED,
			btnTxt: t('kolActivity.text92'),
			btnTxt1: t('kolActivity.text94')
		}
	}
	if (props.depositTradeTask?.task?.contractVolume >= state.selectLevelItem.TradeNum) {
		return {
			status: TASK_STATUS.UNFINISHED,
			status1: TASK_STATUS.FINISHED_REWARD,
			btnTxt: t('kolActivity.text95'),
			btnTxt1: t('kolActivity.text92')
		}
	}
	return {
		status: TASK_STATUS.UNFINISHED,
		status1: TASK_STATUS.UNFINISHED,
		btnTxt: t('kolActivity.text95'),
		btnTxt1: t('kolActivity.text94')
	}
})

const handleDepositAndTradeRule = () => {
	emit('onDepositAndTradeRule')
}

const handleDepositTaskClick = () => {
	console.log('handleDeposit20TaskDetail = ', depositTradeTaskDepositObj)
	// if (!props.kycStatus) {
	// 	emit('onKycModal')
	// 	return
	// }
	if (depositTradeTaskDepositObj.value.status === TASK_STATUS.UNFINISHED) {
		// window.open(`${window.location.origin}/deposit`)
		emit('showBuyCoinModal')
		return
	}
	if (depositTradeTaskDepositObj.value.status === TASK_STATUS.FINISHED_NO_REWARD) {
		depositTradeTaskDetailModalRef.value.showModal()
		return
	}
}

const handleTradeTaskClick = () => {
	console.log('handleTradeTaskClick')
	// if (!props.kycStatus) {
	// 	emit('onKycModal')
	// 	return
	// }
	if (curDepositTradeTaskDepositObj.value.status1 === TASK_STATUS.UNFINISHED) {
		window.open(`${window.location.origin}/stFuture/BTC-USDT`)
		return
	}
	if (curDepositTradeTaskDepositObj.value.status1 === TASK_STATUS.FINISHED_NO_REWARD) {
		depositTradeTaskDetailModalRef.value.showModal()
		return
	}
}

const handleDepositTradeTaskDetail = () => {
	console.log('handleDepositTradeTaskDetail')
	// if (curDepositTradeTaskDepositObj.value.status1 === TASK_STATUS.FINISHED_REWARD && curDepositTradeTaskDepositObj.value.status === TASK_STATUS.FINISHED_REWARD) {
	//   return
	// }
	// if (!props.kycStatus) {
	// 	emit('onKycModal')
	// 	return
	// }
	depositTradeTaskDetailModalRef.value.showModal()
}

const handleSelTradeTaskClick = () => {
	console.log('handleTradeTaskClick')
	// if (!props.kycStatus) {
	// 	emit('onKycModal')
	// 	return
	// }
	if (depositTradeTaskDepositObj.value.status1 === TASK_STATUS.UNFINISHED) {
		window.open(`${window.location.origin}/stFuture/BTC-USDT`)
		return
	}
	if (depositTradeTaskDepositObj.value.status1 === TASK_STATUS.FINISHED_NO_REWARD) {
		depositTradeTaskDetailModalRef.value.showModal()
		return
	}
}

const handleSelDepositTaskClick = () => {
	console.log('handleSelDepositTaskClick = ', depositTradeTaskDepositObj)
	// if (!props.kycStatus) {
	// 	emit('onKycModal')
	// 	return
	// }
	if (depositTradeTaskDepositObj.value.status === TASK_STATUS.UNFINISHED) {
		// window.open(`${window.location.origin}/deposit`)
		emit('showBuyCoinModal')
		return
	}
	if (depositTradeTaskDepositObj.value.status === TASK_STATUS.FINISHED_NO_REWARD) {
		depositTradeTaskDetailModalRef.value.showModal()
		return
	}
}

const handleReceiveCoupon = (data: any) => {
	receiveCoupon({
		cardSn: data?.cardSn,
		tag: 'kol'
	}).then((res) => {
		console.log('res = ', res)
		handleUpdateTaskReward(data?.taskType, data?.rewardsType, data?.rewardAmount)
	})
}

const handleUpdateTaskReward = (taskType: number, rewardsType: number, rewardAmount: number) => {
	updateTaskReward({
		taskType: taskType,
		rewardsType: rewardsType,
		rewardAmount: rewardAmount
	}).then((res) => {
		console.log('res = ', res)
		depositTradeTaskDetailModalRef.value.onClose()
		emit('reloadPage', rewardAmount, rewardsType)
	})
}

const handleLevelClick = (item: any) => {
	state.selectLevel = item.level
	const levelItem = state.levelList.find((i) => i.level === item.level)
	state.selectLevelItem = levelItem as any
}
</script>
