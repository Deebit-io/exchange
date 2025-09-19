<template>
	<div>
		<template v-if="isPh">
			<div>
				<div class="flex items-baseline">
					<h5 class="text-style-h-5-700 text-[#3A2506]">{{ t('kolActivity.text39') }}</h5>
					<div class="flex items-center cursor-pointer" @click="handleNewUserRule">
						<div class="text-nowrap text-style-medium-500 text-[#3A2506] ml-[12px]">
							{{ t('kolActivity.text40') }}
						</div>
						<base-icon :size="12" name="kol-activity/arrow-right" class="ml-1"></base-icon>
					</div>
				</div>
				<div class="text-style-small-400 text-[#3A2506] mt-[4px]">
					{{ t('kolActivity.text41') }}
				</div>
			</div>

			<div class="fixed right-0 top-[284px] flex flex-col">
				<div
					@click="handleShare"
					class="w-[48px] h-[48px] rounded-l-full flex justify-center items-center bg-[#FFCE1F]">
					<base-icon name="kol-activity/share" :size="24" />
				</div>
				<div
					@click="handleQuestion"
					class="w-[48px] h-[48px] mt-[12px] rounded-l-full bg-[#FFCE1F] flex justify-center items-center">
					<base-icon name="kol-activity/question" :size="24" />
				</div>
			</div>
			<div class="mt-[16px]">
				<TaskItem
					:title="`${t('kolActivity.text42')} 20 USDT`"
					:desc="t('kolActivity.text43')"
					:status="kycTaskObj.status"
					:progress="kycTaskProgress"
					:btnTxt="kycTaskObj.btnTxt"
					@onTaskDetail="handleKycTaskDetail"
					@onBtnClick="handleKycClick" />
			</div>
			<div class="mt-[16px]">
				<TaskItem
					:title="`${t('kolActivity.text42')} 5 USDT`"
					:desc="`${t('kolActivity.text44')} ≥ $50`"
					:status="depositTaskObj.status"
					:progress="depositTaskProgress"
					:btnTxt="depositTaskObj.btnTxt"
					@onTaskDetail="handleDepositTaskDetail"
					@onBtnClick="handleDepositClick" />
			</div>

			<div class="mt-[16px]">
				<TaskItem2
					:title="`${t('kolActivity.text42')} 20 USDT`"
					:desc="`${t('kolActivity.text44')} ≥ $100`"
					:desc1="t('kolActivity.text45')"
					:status="depositTradeTaskDepositObj.status"
					:status1="depositTradeTaskDepositObj.status1"
					:progress="deposit20TaskProgress"
					:progress1="depositTradeTaskProgress"
					:btnTxt="depositTradeTaskDepositObj.btnTxt"
					:btnTxt1="depositTradeTaskDepositObj.btnTxt1"
					@onBtnClick="handleDeposit20TaskClick"
					@onBtn1Click="handleTradeTaskClick"
					@onTaskDetail="handleDepositTradeTaskDetail" />
			</div>
		</template>
		<template v-else>
			<div class="flex">
				<div class="flex-1">
					<div class="flex items-baseline">
						<h3 class="text-style-h-3-700 text-[#3A2506]">{{ t('kolActivity.text39') }}</h3>
						<div class="flex items-center cursor-pointer" @click="handleNewUserRule">
							<div class="text-style-medium-500 text-[#3A2506] ml-[12px]">
								{{ t('kolActivity.text40') }}
							</div>
							<base-icon :size="12" name="kol-activity/arrow-right" class="ml-1"></base-icon>
						</div>
					</div>
					<div class="text-style-medium-400 text-[#3A2506] mt-[4px]">
						{{ t('kolActivity.text41') }}
					</div>
				</div>

				<div class="flex flex-1 justify-end">
					<n-tooltip placement="bottom" trigger="hover">
						<template #trigger>
							<div
								@click="handleShare"
								class="w-[48px] h-[48px] rounded-full flex justify-center items-center bg-[#FFE5A6]">
								<base-icon name="kol-activity/share" :size="24" />
							</div>
						</template>
						<span>{{ t('kolActivity.text84') }}</span>
					</n-tooltip>
					<n-tooltip placement="bottom" trigger="hover">
						<template #trigger>
							<div
								@click="handleQuestion"
								class="w-[48px] h-[48px] mx-[12px] rounded-full bg-[#FFE5A6] flex justify-center items-center">
								<base-icon name="kol-activity/question" :size="24" />
							</div>
						</template>
						<span>{{ t('invite.text146') }}</span>
					</n-tooltip>
				</div>
			</div>

			<div class="flex gap-[24px] mt-[24px]">
				<TaskItem
					:title="`${t('kolActivity.text42')} 20 USDT`"
					:desc="t('kolActivity.text43')"
					:status="kycTaskObj.status"
					:progress="kycTaskProgress"
					:btnTxt="kycTaskObj.btnTxt"
					@onTaskDetail="handleKycTaskDetail"
					@onBtnClick="handleKycClick" />
				<TaskItem
					:title="`${t('kolActivity.text42')} 5 USDT`"
					:desc="`${t('kolActivity.text44')} ≥ $50`"
					:status="depositTaskObj.status"
					:progress="depositTaskProgress"
					:btnTxt="depositTaskObj.btnTxt"
					@onTaskDetail="handleDepositTaskDetail"
					@onBtnClick="handleDepositClick" />
			</div>

			<div class="mt-[24px]">
				<TaskItem2
					:title="`${t('kolActivity.text42')} 20 USDT`"
					:desc="`${t('kolActivity.text44')} ≥ $100`"
					:desc1="t('kolActivity.text45')"
					:status="depositTradeTaskDepositObj.status"
					:status1="depositTradeTaskDepositObj.status1"
					:progress="deposit20TaskProgress"
					:progress1="depositTradeTaskProgress"
					:btnTxt="depositTradeTaskDepositObj.btnTxt"
					:btnTxt1="depositTradeTaskDepositObj.btnTxt1"
					@onBtnClick="handleDeposit20TaskClick"
					@onBtn1Click="handleTradeTaskClick"
					@onTaskDetail="handleDepositTradeTaskDetail" />
			</div>
		</template>

		<TaskDetailModal
			ref="kycTaskDetailModalRef"
			:status="kycTaskObj.status"
			:startTime="kycTask?.task?.ctime"
			:endTime="kycTask?.task?.etime"
			:taskType="kycTask?.task?.taskType"
			:couponList="kycTaskCoupon"
			@onReceiveCoupon="handleReceiveCoupon">
			<template v-slot:taskDetail>
				<div class="border-[#F3F3F5] border-[1px] p-[16px] rounded-[12px] mt-[16px]">
					<div class="text-style-body-700 text-[#0C0D0F]">{{ t('kolActivity.text46') }}</div>
					<div class="text-style-small-400 text-[#0C0D0F]">{{ t('kolActivity.text47') }}</div>
					<div class="bg-[#FFB9041A] p-[16px] mt-[12px] rounded-[12px] relative overflow-hidden">
						<div class="text-style-body-700 text-[#0C0D0F]">{{ t('kolActivity.text43') }}</div>
						<div class="h-[16px] flex items-center">
							<div class="h-[8px] flex-1 rounded-full bg-[#DEDFE0]">
								<div
									class="h-[8px] flex-1 rounded-full bg-[#FFCE1F]"
									:style="`width: ${kycTaskProgress}%`"></div>
							</div>
							<div class="text-style-small-500 text-[#57585C] ml-[10px]">
								{{ kycTaskProgress }}%
							</div>
						</div>
						<div
							v-if="kycTask?.task?.kycAuth != 1"
							class="absolute top-[-12px] right-[0px] round-l-full bg-[#FFE5A6] px-[8px] py-[2px] text-style-small-400 text-[#683F00] mt-[12px] rounded-l-[12px]">
							{{ t('kolActivity.text48') }} {{ daysAndHours.days }} {{ t('kolActivity.text49') }}
							{{ daysAndHours.hours }} {{ t('kolActivity.text50') }}
						</div>
						<div
							v-if="kycTask?.task?.kycAuth != 1"
							class="mt-[12px] w-full flex flex-col justify-center items-center">
							<div
								@click="handleKycClick"
								class="flex justify-center cursor-pointer min-w-[200px] w-fit px-[16px] py-[10px] rounded-full bg-[#0C0D0F] text-style-medium-500 text-[#F7F7FA] hover:opacity-80">
								{{ t('kolActivity.text51') }}
							</div>
						</div>
					</div>
				</div>
			</template>
		</TaskDetailModal>
		<TaskDetailModal
			ref="depositTaskDetailModalRef"
			:status="depositTaskObj.status"
			:rewardStatus="depositTask?.task?.rewardStatus"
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
							{{ t('kolActivity.text44') }} ≥ $50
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
						<div class="flex">
							<div class="pl-1 text-style-small-400 text-[#8E8E92]">1.</div>
							<div class="flex-1 ml-[4px] text-style-small-400 text-[#8E8E92]">
								{{ t('kolActivity.text52') }}
							</div>
						</div>
						<div class="flex">
							<div class="pl-1 text-style-small-400 text-[#8E8E92]">2.</div>
							<div class="flex-1 ml-[4px] text-style-small-400 text-[#8E8E92]">
								{{ t('kolActivity.text53') }}
							</div>
						</div>
						<div class="flex">
							<div class="pl-1 text-style-small-400 text-[#8E8E92]">3.</div>
							<div class="flex-1 ml-[4px] text-style-small-400 text-[#8E8E92]">
								{{ t('kolActivity.text54') }}
							</div>
						</div>
						<div
							v-if="depositTaskObj.status === TASK_STATUS.UNFINISHED"
							class="absolute top-[-12px] right-[0px] round-l-full bg-[#FFE5A6] px-[8px] py-[2px] text-style-small-400 text-[#683F00] mt-[12px] rounded-l-[12px]">
							{{ t('kolActivity.text48') }} {{ daysAndHours.days }} {{ t('kolActivity.text49') }}
							{{ daysAndHours.hours }} {{ t('kolActivity.text50') }}
						</div>
						<div
							v-if="depositTaskObj.status === TASK_STATUS.UNFINISHED"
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
										:style="`width: ${deposit20TaskProgress}%`"></div>
								</div>
								<div class="text-style-small-500 text-[#57585C] ml-[10px]">
									{{ deposit20TaskProgress }}%
								</div>
							</div>
							<div class="text-style-small-400 text-[#8E8E92] mt-[12px]">
								{{ t('kolActivity.text56') }}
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
									@click="handleDeposit20TaskClick"
									class="flex justify-center cursor-pointer min-w-[200px] w-fit px-[16px] py-[10px] rounded-full bg-[#0C0D0F] text-style-medium-500 text-[#F7F7FA] hover:opacity-80">
									{{ t('kolActivity.text51') }}
								</div>
							</div>
						</div>

						<div
							class="absolute z-10 left-[50%] top-[50%] ml-[-14px] mt-[-14px] py-[2px] border-[4px] border-[#FFFFFF] text-center w-[28px] h-[28px] rounded-full bg-[#F3F3F5] text-style-small-400 text-[#0C0D0F]">
							{{ t('kolActivity.text72') }}
						</div>

						<div class="flex-1 bg-[#FFB9041A] p-[16px] rounded-[12px] relative overflow-hidden">
							<div class="text-style-body-700 text-[#0C0D0F]">
								{{ t('kolActivity.text58') }} ≥ $10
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
								{{ t('kolActivity.text57') }}
							</div>
							<div
								v-if="props.depositTradeTask?.task?.contractVolume < 10"
								class="absolute top-[-12px] right-[0px] round-l-full bg-[#FFE5A6] px-[8px] py-[2px] text-style-small-400 text-[#683F00] mt-[12px] rounded-l-[12px]">
								{{ t('kolActivity.text48') }} {{ daysAndHours.days }} {{ t('kolActivity.text49') }}
								{{ daysAndHours.hours }} {{ t('kolActivity.text50') }}
							</div>
							<div
								v-if="props.depositTradeTask?.task?.contractVolume < 10"
								class="mt-[12px] w-full flex flex-col justify-center items-center">
								<div
									@click="handleTradeTaskClick"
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
<script setup lang="ts">
import { ref, computed, defineProps } from 'vue'
import dayjs from 'dayjs'
import { useI18n } from 'vue-i18n'
import TaskDetailModal from './task-detail-modal.vue'
import TaskItem from './task-item.vue'
import TaskItem2 from './task-item-2.vue'
import { TASK_STATUS } from '../const/index'
import { receiveCoupon, updateTaskReward } from '@/api/newcomer'
import { useWindowResize } from '@/hooks/useWindowResize'
import utc from 'dayjs/plugin/utc'
import duration from 'dayjs/plugin/duration'
dayjs.extend(utc)
dayjs.extend(duration)

const { t } = useI18n()
const { isPh } = useWindowResize()
const kycTaskDetailModalRef = ref()
const depositTaskDetailModalRef = ref()
const depositTradeTaskDetailModalRef = ref()
const emit = defineEmits([
	'onNewUserRule',
	'onShare',
	'onQuestion',
	'reloadPage',
	'onKycModal',
	'showBuyCoinModal'
])

const props = defineProps({
	kycStatus: {
		type: Boolean,
		default: false
	},
	kycTask: {
		type: Object,
		default: {}
	},
	kycTaskCoupon: {
		type: Array,
		default: []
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

const kycTaskProgress = computed(() => {
	if (props.kycTask?.task?.kycAuth === 1) {
		return 100
	}
	return 0
})

const kycTaskObj = computed(() => {
	if (props.kycTask?.task?.kycAuth === 0) {
		return {
			status: TASK_STATUS.UNFINISHED,
			btnTxt: t('kolActivity.text51')
		}
	}
	if (props.kycTask?.task?.rewardStatus === 0) {
		return {
			status: TASK_STATUS.FINISHED_NO_REWARD,
			btnTxt: t('kolActivity.text93')
		}
	}
	return {
		status: TASK_STATUS.FINISHED_REWARD,
		btnTxt: t('kolActivity.text92')
	}
})

const depositTaskProgress = computed(() => {
	if (!props.depositTask?.task?.depositAmount || props.depositTask?.task?.depositAmount <= 0) {
		return 0
	}
	if (props.depositTask?.task?.depositAmount >= 50) {
		return 100
	}
	const curPro = (props.depositTask?.task?.depositAmount / 50) * 100
	return Math.floor(curPro * 100) / 100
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

const deposit20TaskProgress = computed(() => {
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
			btnTxt1: t('kolActivity.text94')
		}
	}
	if (props.depositTradeTask?.task?.contractVolume >= 10) {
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

const depositTradeTaskProgress = computed(() => {
	if (
		!props.depositTradeTask?.task?.contractVolume ||
		props.depositTradeTask?.task?.contractVolume <= 0
	) {
		return 0
	}
	if (props.depositTradeTask?.task?.contractVolume >= 10) {
		return 100
	}
	const curPro = (props.depositTradeTask?.task?.contractVolume / 10) * 100
	return Math.floor(curPro * 100) / 100
})

const handleNewUserRule = () => {
	emit('onNewUserRule')
}

const handleShare = () => {
	emit('onShare')
}

const handleQuestion = () => {
	emit('onQuestion')
}

const handleKycClick = () => {
	console.log('handleKycClick')
	// if (!props.kycStatus) {
	// 	emit('onKycModal')
	// 	return
	// }
	if (kycTaskObj.value.status === TASK_STATUS.UNFINISHED) {
		window.open(`${window.location.origin}/my/account/authentication`)
		return
	}
	if (kycTaskObj.value.status === TASK_STATUS.FINISHED_NO_REWARD) {
		kycTaskDetailModalRef.value.showModal()
		return
	}
}

const handleDepositClick = () => {
	// if (!props.kycStatus) {
	// 	emit('onKycModal')
	// 	return
	// }
	if (depositTaskObj.value.status === TASK_STATUS.UNFINISHED) {
		// window.open(`${window.location.origin}/deposit`)
		emit('showBuyCoinModal')
		return
	}
	if (depositTaskObj.value.status === TASK_STATUS.FINISHED_NO_REWARD) {
		depositTaskDetailModalRef.value.showModal()
		return
	}
}

const handleKycTaskDetail = () => {
	// if (kycTaskObj.value.status === TASK_STATUS.FINISHED_REWARD) {
	//   return
	// }
	kycTaskDetailModalRef.value.showModal()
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

const handleDeposit20TaskClick = () => {
	console.log('handleDeposit20TaskClick')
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
	if (depositTradeTaskDepositObj.value.status1 === TASK_STATUS.UNFINISHED) {
		window.open(`${window.location.origin}/stFuture/BTC-USDT`)
		return
	}
	if (depositTradeTaskDepositObj.value.status1 === TASK_STATUS.FINISHED_NO_REWARD) {
		depositTradeTaskDetailModalRef.value.showModal()
		return
	}
}

const handleDepositTradeTaskDetail = () => {
	console.log('handleDepositTradeTaskDetail')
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
	console.log('data = ', data)
	// 如果是现货直接调后端接口
	if (data.rewardsType === 2) {
		handleUpdateTaskReward(data?.taskType, data?.rewardsType, data?.rewardAmount)
		return
	}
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
		kycTaskDetailModalRef.value.onClose()
		depositTaskDetailModalRef.value.onClose()
		depositTradeTaskDetailModalRef.value.onClose()
		emit('reloadPage', rewardAmount, rewardsType)
	})
}
</script>
