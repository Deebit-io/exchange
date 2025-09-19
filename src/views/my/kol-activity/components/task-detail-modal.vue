<template>
	<n-modal
		:style="{
			'--n-padding-left': '40px',
			'--n-padding-bottom': '40px',
			'--n-border-radius': '8px'
		}"
		:trap-focus="false"
		:show="state.ruleModalVisible">
		<div v-if="isPh" class="ph-bg w-full h-[100vh]">
			<div
				class="bg-[#ffffff] p-[16px] pb-[0px] overflow-hidden w-full h-[80vh] mt-[20vh] rounded-t-[8px]">
				<div class="flex justify-between items-center text-text-primary">
					<h5 class="text-style-h-5-700 text-[#0C0D0F]">{{ t('kolActivity.text12') }}</h5>
					<base-icon name="close" class="text-text-tertiary" :size="24" @click="onClose" />
				</div>
				<div class="h-[calc(80vh-24px)] overflow-y-auto">
					<div class="">
						<slot name="taskDetail"></slot>
						<div class="relative border-[#F3F3F5] border-[1px] p-[16px] rounded-[12px] mt-[16px]">
							<div class="text-style-body-700 text-[#0C0D0F]">{{ t('kolActivity.text73') }}</div>
							<div class="text-style-small-400 text-[#0C0D0F]">{{ t('kolActivity.text86') }}</div>
							<div class="flex flex-col w-full gap-[16px]">
								<template :key="item.type" v-for="item in couponList">
									<CouponsItem
										:usdNum="item.tokenNum"
										:isChecked="item.cardSn === state.selectCardSn"
										:cardSn="item.cardSn"
										:status="item.status"
										:cardType="item.cardType"
										:type="item.type"
										@onChecked="handleChecked" />
								</template>
							</div>
							<h6
								v-if="status === TASK_STATUS.UNFINISHED"
								class="absolute flex justify-center items-center left-0 bottom-0 right-0 h-[calc(100%-56px)] bg-[#000000] opacity-80 rounded-[12px] text-style-h-6-500 text-[#FFCE1F]">
								{{ t('kolActivity.text91') }}
							</h6>
							<div v-else class="mt-[12px] w-full flex flex-col justify-center items-center">
								<div
									@click="handleReceiveCoupon"
									:class="`flex justify-center min-w-[200px] w-fit px-[16px] py-[10px] rounded-full bg-[#0C0D0F] text-style-medium-500 text-[#F7F7FA] ${state.canSubmit ? 'opacity-100 cursor-pointer' : 'opacity-40 cursor-not-allowed'}`">
									确认领取
								</div>
							</div>
						</div>

						<div class="flex items-center mt-[16px] mb-[40px]">
							<div class="text-style-small-400 text-[#8E8E92] mr-[24px]">
								{{ t('kolActivity.text89') }}
							</div>
							<div
								class="bg-[#DEDFE0] rounded-full px-[8px] py-[2px] text-style-small-400 text-[#8E8E92]">
								{{ dayjs(startTime).format('YYYY-MM-DD HH:mm') }}
							</div>
							<div class="text-style-small-400 text-[#8E8E92] mx-[4px]">-</div>
							<div
								class="bg-[#DEDFE0] rounded-full px-[8px] py-[2px] text-style-small-400 text-[#8E8E92]">
								{{ dayjs(endTime).format('YYYY-MM-DD HH:mm') }}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div v-else class="w-[740px] ph:w-full p-[24px] ph:px-2 bg-[#ffffff] rounded-[12px]">
			<div class="flex justify-between items-center text-text-primary">
				<h5 class="text-style-h-5-700 text-[#0C0D0F]">{{ t('kolActivity.text12') }}</h5>
				<base-icon name="close" class="text-text-tertiary" :size="24" @click="onClose" />
			</div>
			<slot name="taskDetail"></slot>
			<div class="relative border-[#F3F3F5] border-[1px] p-[16px] rounded-[12px] mt-[16px]">
				<div class="text-style-body-700 text-[#0C0D0F]">{{ t('kolActivity.text73') }}</div>
				<div class="text-style-small-400 text-[#0C0D0F]">{{ t('kolActivity.text86') }}</div>
				<div class="flex w-full gap-[16px]">
					<template :key="item.type" v-for="item in couponList">
						<CouponsItem
							:usdNum="item.tokenNum"
							:isChecked="item.cardSn === state.selectCardSn"
							:cardSn="item.cardSn"
							:status="item.status"
							:cardType="item.cardType"
							:type="item.type"
							:hasReceive="hasReceive"
							@onChecked="handleChecked" />
					</template>
				</div>
				<h6
					v-if="status === TASK_STATUS.UNFINISHED"
					class="absolute flex justify-center items-center left-0 bottom-0 right-0 h-[calc(100%-56px)] bg-[#000000] opacity-80 rounded-[12px] text-style-h-6-500 text-[#FFCE1F]">
					{{ t('kolActivity.text91') }}
				</h6>
				<template v-else>
					<div
						v-if="!hasReceive"
						class="mt-[12px] w-full flex flex-col justify-center items-center">
						<div
							@click="handleReceiveCoupon"
							:class="`flex justify-center min-w-[200px] w-fit px-[16px] py-[10px] rounded-full bg-[#0C0D0F] text-style-medium-500 text-[#F7F7FA] ${state.canSubmit ? 'opacity-100 cursor-pointer' : 'opacity-40 cursor-not-allowed'}`">
							{{ t('kolActivity.text90') }}
						</div>
					</div>
				</template>
			</div>

			<div class="flex items-center mt-[16px]">
				<div class="text-style-small-400 text-[#8E8E92] mr-[24px]">
					{{ t('kolActivity.text89') }}
				</div>
				<div
					class="bg-[#DEDFE0] rounded-full px-[8px] py-[2px] text-style-small-400 text-[#8E8E92]">
					{{ dayjs(startTime).utc().format('YYYY-MM-DD HH:mm') }}
				</div>
				<div class="text-style-small-400 text-[#8E8E92] mx-[4px]">-</div>
				<div
					class="bg-[#DEDFE0] rounded-full px-[8px] py-[2px] text-style-small-400 text-[#8E8E92]">
					{{ dayjs(endTime).utc().format('YYYY-MM-DD HH:mm') }}
				</div>
			</div>
		</div>
	</n-modal>
</template>
<script setup lang="ts">
import dayjs from 'dayjs'
import { reactive, defineProps, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import baseIcon from '@/components/base/icon/index.vue'
import CouponsItem from './coupons-item.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { TASK_STATUS } from '../const/index'
import utc from 'dayjs/plugin/utc'
dayjs.extend(utc)

const { isPh } = useWindowResize()
const { t } = useI18n()

const emit = defineEmits(['onReceiveCoupon'])
const props = defineProps({
	status: {
		type: Number,
		default: 0
	},
	rewardStatus: {
		type: Number,
		default: 0
	},
	startTime: {
		type: Number,
		default: 0
	},
	endTime: {
		type: Number,
		default: 0
	},
	taskType: {
		type: Number,
		default: 0
	},
	couponList: {
		type: Array,
		default: []
	}
})

const state = reactive({
	ruleModalVisible: false,
	selectCardSn: '',
	canSubmit: false
})

const hasReceive = computed(() => {
	if (props.rewardStatus === 1) {
		return true
	}
	return props.couponList.reduce((total, item: any) => {
		if (item.status !== -2) {
			return true
		}
		return total
	}, false)
})

const showModal = () => {
	state.ruleModalVisible = true
}

const onClose = () => {
	state.ruleModalVisible = false
}

const handleChecked = (cardSn: string) => {
	if (state.selectCardSn === cardSn) {
		state.selectCardSn = ''
		state.canSubmit = false
	} else {
		state.selectCardSn = cardSn
		state.canSubmit = true
	}
}

const handleReceiveCoupon = () => {
	if (!state.canSubmit) {
		return
	}
	const item = props.couponList.find((item: any) => item.cardSn === state.selectCardSn)
	emit('onReceiveCoupon', {
		cardSn: state.selectCardSn,
		taskType: props.taskType,
		rewardsType: item?.type,
		rewardAmount: item?.tokenNum
	})
}

defineExpose({
	showModal,
	onClose
})
</script>
