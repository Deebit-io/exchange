<template>
	<div>
		<div>
			<div class="flex items-baseline">
				<h5 v-if="isPh" class="text-style-h-5-700 text-[#3A2506]">
					{{ t('kolActivity.text59') }}
				</h5>
				<h3 v-else class="text-style-h-3-700 text-[#3A2506]">{{ t('kolActivity.text59') }}</h3>
				<div class="flex items-center cursor-pointer" @click="handlePromotionRule">
					<div class="text-nowrap text-style-medium-400 text-[#3A2506] ml-[12px]">
						{{ t('kolActivity.text40') }}
					</div>
					<base-icon :size="12" name="kol-activity/arrow-right" class="ml-1"></base-icon>
				</div>
			</div>
			<div v-if="isPh" class="text-style-small-400 text-[#3A2506] mt-[4px]">
				{{ t('kolActivity.text60') }}
			</div>
			<div v-else class="text-style-medium-400 text-[#3A2506] mt-[4px]">
				{{ t('kolActivity.text60') }}
			</div>
		</div>

		<div v-if="isPh">
			<div class="mt-[16px]">
				<TaskItem
					:title="`${t('kolActivity.text42')} 10 USDT`"
					:desc="`${t('kolActivity.text55')}≥ 100 USDT`"
					:status="depositTaskObj.status"
					:progress="depositTaskProgress"
					:btnTxt="depositTaskObj.btnTxt"
					@onTaskDetail="handleDepositTaskDetail"
					@onBtnClick="handleDepositClick" />
			</div>
			<div class="mt-[16px]">
				<TaskItem
					:title="`${t('kolActivity.text42')} 15 USDT`"
					:desc="t('kolActivity.text61')"
					:status="
						depositTradeTask?.task?.rewardStatus === 1
							? TASK_STATUS.FINISHED_REWARD
							: TASK_STATUS.UNFINISHED
					"
					:progress="depositTradeTaskProgress"
					btnTxt=""
					@onTaskDetail="handleDepositTradeTaskDetail">
					<template v-slot:btn>
						<div class="flex gap-[10px] mt-[16px]">
							<div
								@click.stop="handleDeposit100Click"
								:class="`flex-1 h-[32px] cursor-pointer rounded-full flex items-center justify-center bg-[#FFD700] text-style-medium-500 text-[#3A2506] ${depositTradeTaskDepositObj.status === TASK_STATUS.FINISHED_REWARD ? 'opacity-40' : 'opacity-100'}`">
								{{ depositTradeTaskDepositObj.btnTxt }}
							</div>

							<div
								@click.stop="handleTradeClick"
								:class="`flex-1 h-[32px] cursor-pointer rounded-full flex items-center justify-center bg-[#3A2506] text-style-medium-500 text-[#FFD700] ${depositTradeTaskDepositObj.status1 === TASK_STATUS.FINISHED_REWARD ? 'opacity-40' : 'opacity-100'}`">
								{{ depositTradeTaskDepositObj.btnTxt1 }}
							</div>
						</div>
					</template>
				</TaskItem>
			</div>
		</div>
		<div v-else class="flex gap-[24px] mt-[24px]">
			<TaskItem
				:title="`${t('kolActivity.text42')} 10 USDT`"
				:desc="`${t('kolActivity.text55')}≥ 100 USDT`"
				:status="depositTaskObj.status"
				:progress="depositTaskProgress"
				:btnTxt="depositTaskObj.btnTxt"
				@onTaskDetail="handleDepositTaskDetail"
				@onBtnClick="handleDepositClick" />
			<TaskItem
				:title="`${t('kolActivity.text42')} 15 USDT`"
				:desc="t('kolActivity.text61')"
				:status="
					depositTradeTask?.task?.rewardStatus === 1
						? TASK_STATUS.FINISHED_REWARD
						: TASK_STATUS.UNFINISHED
				"
				:progress="depositTradeTaskProgress"
				btnTxt=""
				@onTaskDetail="handleDepositTradeTaskDetail">
				<template v-slot:btn>
					<div class="flex gap-[10px] mt-[16px]">
						<div
							@click.stop="handleDeposit100Click"
							:class="`flex-1 h-[40px] rounded-full flex items-center justify-center bg-[#FFD700] text-style-medium-500 text-[#3A2506] hover:opacity-80 ${depositTradeTaskDepositObj.status === TASK_STATUS.FINISHED_REWARD ? 'cursor-not-allowed opacity-40' : 'cursor-pointer opacity-100'}`">
							{{ depositTradeTaskDepositObj.btnTxt }}
						</div>

						<div
							@click.stop="handleTradeClick"
							:class="`flex-1 h-[40px] rounded-full flex items-center justify-center bg-[#3A2506] text-style-medium-500 text-[#FFD700] hover:opacity-80 ${depositTradeTaskDepositObj.status1 === TASK_STATUS.FINISHED_REWARD ? 'cursor-not-allowed opacity-40' : 'cursor-pointer opacity-100'}`">
							{{ depositTradeTaskDepositObj.btnTxt1 }}
						</div>
					</div>
				</template>
			</TaskItem>
		</div>

		<TaskDetailModal
			ref="depositTaskDetailModalRef"
			:status="depositTaskObj.status"
			:startTime="depositTask?.task?.ctime"
			:endTime="depositTask?.task?.etime"
			:taskType="depositTask?.task?.taskType"
			:couponList="depositTaskCoupon"
			@onReceiveCoupon="handleReceiveCoupon">
			<template v-slot:taskDetail>
				<div class="border-[#F3F3F5] border-[1px] p-[16px] rounded-[12px] mt-[16px]">
					<div class="text-style-body-700 text-[#0C0D0F]">{{ t('kolActivity.text46') }}</div>
					<div class="text-style-small-400 text-[#0C0D0F]">{{ t('kolActivity.text47') }}</div>
					<div class="bg-[#FFB9041A] p-[16px] mt-[12px] rounded-[12px] relative overflow-hidden">
						<div class="text-style-body-700 text-[#0C0D0F]">
							{{ t('kolActivity.text44') }} ≥ $100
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
						<div class="mt-[12px] text-style-small-400 text-[#8E8E92]">
							{{ t('kolActivity.text62') }}
						</div>
						<div class="text-style-small-400 text-[#8E8E92]">{{ t('kolActivity.text63') }}</div>
						<div
							v-if="props.depositTask?.task?.depositAmount < 100"
							class="absolute top-[-12px] right-[0px] round-l-full bg-[#FFE5A6] px-[8px] py-[2px] text-style-small-400 text-[#683F00] mt-[12px] rounded-l-[12px]">
							{{ t('kolActivity.text48') }} {{ daysAndHours.days }} {{ t('kolActivity.text49') }}
							{{ daysAndHours.hours }} {{ t('kolActivity.text50') }}
						</div>
						<div
							v-if="props.depositTask?.task?.depositAmount < 100"
							class="mt-[12px] w-full flex flex-col justify-center items-center">
							<div
								@click="handleDepositClick"
								class="flex justify-center cursor-pointer min-w-[200px] w-fit px-[16px] py-[10px] rounded-full bg-[#0C0D0F] text-style-medium-500 text-[#F7F7FA] hover:opacity-80">
								{{ t('kolActivity.text51') }}
							</div>
						</div>
					</div>
				</div>
			</template>
		</TaskDetailModal>
		<TaskDetailModal
			ref="depositTradeTaskDetailModalRef"
			:status="
				depositTradeTask?.task?.taskStatus === 1
					? TASK_STATUS.FINISHED_NO_REWARD
					: TASK_STATUS.UNFINISHED
			"
			:startTime="depositTradeTask?.task?.ctime"
			:endTime="depositTradeTask?.task?.etime"
			:taskType="depositTradeTask?.task?.taskType"
			:couponList="depositTradeTaskCoupon"
			@onReceiveCoupon="handleReceiveCoupon">
			<template v-slot:taskDetail>
				<div class="border-[#F3F3F5] border-[1px] p-[16px] rounded-[12px] mt-[16px]">
					<div class="text-style-body-700 text-[#0C0D0F]">{{ t('kolActivity.text46') }}</div>
					<div class="text-style-small-400 text-[#0C0D0F]">{{ t('kolActivity.text47') }}</div>
					<div class="flex ph:flex-col relative gap-[12px] mt-[12px]">
						<div class="flex-1 bg-[#FFB9041A] p-[16px] rounded-[12px] relative overflow-hidden">
							<div class="text-style-body-700 text-[#0C0D0F]">
								{{ t('kolActivity.text55') }} ≥ $100
							</div>
							<div class="h-[16px] flex items-center">
								<div class="h-[8px] flex-1 rounded-full bg-[#DEDFE0]">
									<div
										class="h-[8px] flex-1 rounded-full bg-[#FFCE1F]"
										:style="`width: ${deposit100TaskProgress}%`"></div>
								</div>
								<div class="text-style-small-500 text-[#57585C] ml-[10px]">
									{{ deposit100TaskProgress }}%
								</div>
							</div>
							<div class="text-style-small-400 text-[#8E8E92] mt-[12px]">
								{{ t('kolActivity.text64') }}
							</div>
							<div
								v-if="props.depositTradeTask?.task?.depositAmount < 100"
								class="absolute top-[-12px] right-[0px] round-l-full bg-[#FFE5A6] px-[8px] py-[2px] text-style-small-400 text-[#683F00] mt-[12px] rounded-l-[12px]">
								{{ t('kolActivity.text48') }} {{ daysAndHours.days }} {{ t('kolActivity.text49') }}
								{{ daysAndHours.hours }} {{ t('kolActivity.text50') }}
							</div>
							<div
								v-if="props.depositTradeTask?.task?.depositAmount < 100"
								class="mt-[12px] w-full flex flex-col justify-center items-center">
								<div
									@click="handleDeposit100Click"
									class="flex justify-center cursor-pointer min-w-[200px] w-fit px-[16px] py-[10px] rounded-full bg-[#0C0D0F] text-style-medium-500 text-[#F7F7FA] hover:opacity-80">
									{{ t('kolActivity.text51') }}
								</div>
							</div>
						</div>

						<div
							class="absolute z-10 left-[50%] top-[50%] ml-[-14px] mt-[-14px] py-[2px] border-[4px] border-[#FFFFFF] text-center w-[28px] h-[28px] rounded-full bg-[#F3F3F5] text-style-small-400 text-[#0C0D0F]">
							且
						</div>

						<div class="flex-1 bg-[#FFB9041A] p-[16px] rounded-[12px] relative overflow-hidden">
							<div class="text-style-body-700 text-[#0C0D0F]">
								{{ t('kolActivity.text58') }} ≥ $500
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
								{{ t('kolActivity.text65') }}
							</div>
							<div
								v-if="props.depositTradeTask?.task?.contractVolume < 500"
								class="absolute top-[-12px] right-[0px] round-l-full bg-[#FFE5A6] px-[8px] py-[2px] text-style-small-400 text-[#683F00] mt-[12px] rounded-l-[12px]">
								{{ t('kolActivity.text48') }} {{ daysAndHours.days }} {{ t('kolActivity.text49') }}
								{{ daysAndHours.hours }} {{ t('kolActivity.text50') }}
							</div>
							<div
								v-if="props.depositTradeTask?.task?.contractVolume < 500"
								class="mt-[12px] w-full flex flex-col justify-center items-center">
								<div
									@click="handleTradeClick"
									class="flex justify-center cursor-pointer min-w-[200px] w-fit px-[16px] py-[10px] rounded-full bg-[#0C0D0F] text-style-medium-500 text-[#F7F7FA] hover:opacity-80">
									{{ t('kolActivity.text51') }}
								</div>
							</div>
						</div>
					</div>
				</div>
			</template>
		</TaskDetailModal>
	</div>
</template>
<script lang="ts" setup>
import { ref, computed } from 'vue'
import dayjs from 'dayjs'
import { useI18n } from 'vue-i18n'
import TaskDetailModal from './task-detail-modal.vue'
import TaskItem from './task-item.vue'
import { TASK_STATUS } from '../const/index'
import { receiveCoupon, updateTaskReward } from '@/api/newcomer'
import { useWindowResize } from '@/hooks/useWindowResize'
import utc from 'dayjs/plugin/utc'
import duration from 'dayjs/plugin/duration'
dayjs.extend(utc)
dayjs.extend(duration)

const { t } = useI18n()
const { isPh } = useWindowResize()
const depositTaskDetailModalRef = ref()
const depositTradeTaskDetailModalRef = ref()
const emit = defineEmits(['onPromotionRule', 'reloadPage', 'onKycModal', 'showBuyCoinModal'])

const props = defineProps({
	kycStatus: {
		type: Boolean,
		default: false
	},
	depositTask: {
		type: Object,
		default: {}
	},
	depositTaskCoupon: {
		type: Array,
		default: []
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
const depositTaskProgress = computed(() => {
	if (!props.depositTask?.task?.depositAmount || props.depositTask?.task?.depositAmount <= 0) {
		return 0
	}
	if (props.depositTask?.task?.depositAmount >= 100) {
		return 100
	}
	const curPro = (props.depositTask?.task?.depositAmount / 100) * 100
	return curPro.toFixed(2)
})

const depositTaskObj = computed(() => {
	if (props.depositTask?.task?.rewardStatus === 1) {
		return {
			status: TASK_STATUS.FINISHED_REWARD,
			btnTxt: t('kolActivity.text92')
		}
	}
	if (props.depositTask?.task?.taskStatus === 1) {
		return {
			status: TASK_STATUS.FINISHED_NO_REWARD,
			btnTxt: t('kolActivity.text93')
		}
	}
	return {
		status: TASK_STATUS.UNFINISHED,
		btnTxt: t('kolActivity.text51')
	}
})

const deposit100TaskProgress = computed(() => {
	if (
		!props.depositTradeTask?.task?.depositAmount ||
		props.depositTradeTask?.task?.depositAmount <= 0
	) {
		return 0
	}
	if (props.depositTradeTask?.task?.depositAmount >= 100) {
		return 100
	}
	const curPro = (props.depositTradeTask?.task?.depositAmount / 100) * 100
	return Math.floor(curPro * 100) / 100
})

const depositTradeTaskProgress = computed(() => {
	if (
		!props.depositTradeTask?.task?.contractVolume ||
		props.depositTradeTask?.task?.contractVolume <= 0
	) {
		return 0
	}
	if (props.depositTradeTask?.task?.contractVolume >= 500) {
		return 100
	}
	const curPro = (props.depositTradeTask?.task?.contractVolume / 500) * 100
	return Math.floor(curPro * 100) / 100
})

const depositTradeTaskDepositObj = computed(() => {
	if (props.depositTradeTask?.task?.rewardStatus === 1) {
		return {
			status: TASK_STATUS.FINISHED_REWARD,
			status1: TASK_STATUS.FINISHED_REWARD,
			btnTxt: t('kolActivity.text92'),
			btnTxt1: t('kolActivity.text92')
		}
	}
	if (props.depositTradeTask?.task?.taskStatus === 1) {
		return {
			status: TASK_STATUS.FINISHED_NO_REWARD,
			status1: TASK_STATUS.FINISHED_NO_REWARD,
			btnTxt: t('kolActivity.text93'),
			btnTxt1: t('kolActivity.text93')
		}
	}
	if (props.depositTradeTask?.task?.depositAmount >= 100) {
		return {
			status: TASK_STATUS.FINISHED_REWARD,
			status1: TASK_STATUS.UNFINISHED,
			btnTxt: t('kolActivity.text92'),
			btnTxt1: t('kolActivity.text112')
		}
	}
	if (props.depositTradeTask?.task?.contractVolume >= 500) {
		return {
			status: TASK_STATUS.UNFINISHED,
			status1: TASK_STATUS.FINISHED_REWARD,
			btnTxt: t('kolActivity.text111'),
			btnTxt1: t('kolActivity.text92')
		}
	}
	return {
		status: TASK_STATUS.UNFINISHED,
		status1: TASK_STATUS.UNFINISHED,
		btnTxt: t('kolActivity.text111'),
		btnTxt1: t('kolActivity.text112')
	}
})

const handlePromotionRule = () => {
	emit('onPromotionRule')
}

const handleDepositClick = () => {
	console.log('handleDepositClick')
	// if (!props.kycStatus) {
	// 	emit('onKycModal')
	// 	return
	// }
	if (depositTaskObj.value.status === TASK_STATUS.UNFINISHED) {
		window.open(`${window.location.origin}/my/rebate`)
		return
	}
	if (depositTaskObj.value.status === TASK_STATUS.FINISHED_NO_REWARD) {
		depositTaskDetailModalRef.value.showModal()
		return
	}
}

const handleDepositTaskDetail = () => {
	// if (depositTaskObj.value.status === TASK_STATUS.FINISHED_REWARD) {
	//   return
	// }
	// if (!props.kycStatus) {
	// 	emit('onKycModal')
	// 	return
	// }
	depositTaskDetailModalRef.value.showModal()
}

const handleDeposit100Click = () => {
	console.log('handleDeposit20TaskDetail')
	// if (!props.kycStatus) {
	// 	emit('onKycModal')
	// 	return
	// }
	if (depositTradeTaskDepositObj.value.status === TASK_STATUS.UNFINISHED) {
		window.open(`${window.location.origin}/my/rebate`)
		// emit('showBuyCoinModal')
		return
	}
	if (depositTradeTaskDepositObj.value.status === TASK_STATUS.FINISHED_NO_REWARD) {
		depositTradeTaskDetailModalRef.value.showModal()
		return
	}
}

const handleTradeClick = () => {
	console.log('handleTradeClick')
	// if (!props.kycStatus) {
	// 	emit('onKycModal')
	// 	return
	// }
	if (depositTradeTaskDepositObj.value.status1 === TASK_STATUS.UNFINISHED) {
		window.open(`${window.location.origin}/my/rebate`)
		return
	}
	if (depositTradeTaskDepositObj.value.status1 === TASK_STATUS.FINISHED_NO_REWARD) {
		depositTradeTaskDetailModalRef.value.showModal()
		return
	}
}

const handleDepositTradeTaskDetail = () => {
	// if (depositTradeTaskDepositObj.value.status1 === TASK_STATUS.FINISHED_REWARD && depositTradeTaskDepositObj.value.status === TASK_STATUS.FINISHED_REWARD) {
	//   return
	// }
	// if (!props.kycStatus) {
	// 	emit('onKycModal')
	// 	return
	// }
	depositTradeTaskDetailModalRef.value.showModal()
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
		depositTaskDetailModalRef.value.onClose()
		depositTradeTaskDetailModalRef.value.onClose()
		emit('reloadPage', rewardAmount, rewardsType)
	})
}
</script>
