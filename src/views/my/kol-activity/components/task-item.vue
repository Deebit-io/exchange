<template>
	<div
		:class="`flex-1 p-[32px] ph:p-[12px] rounded-[24px] ph:rounded-[12px] border-[3px] border-[#ffe5a6]  hover:border-[#FFD700] bg-[#ffe5a6] cursor-pointer`"
		@click="handleDetailClick">
		<h6 v-if="isPh" class="text-style-h-6-700 text-[#3A2506]">{{ title }}</h6>
		<h4 v-else class="text-style-h-4-700 text-[#3A2506]">{{ title }}</h4>
		<div class="flex items-center mt-[4px]">
			<div class="text-style-medium-400 text-[#734D03]">{{ t('kolActivity.text73') }}</div>
			<base-icon :size="12" name="kol-activity/arrow-right" class="ml-1"></base-icon>
		</div>
		<div v-if="isPh" class="mt-[16px] text-style-medium-700 text-[#3A2506]">{{ desc }}</div>
		<div v-else class="mt-[16px] text-style-body-700 text-[#3A2506]">{{ desc }}</div>
		<div v-if="isPh" class="flex h-[20px] items-center">
			<div class="flex-1 h-[8px] bg-[#3A25067A] rounded-full">
				<div class="rounded-full h-[8px] bg-[#FFCE1F]" :style="`width: ${progress}%`"></div>
			</div>
			<div class="ml-[10px] text-style-medium-500 text-[#3A2506]">{{ progress }}%</div>
		</div>
		<div v-else class="flex h-[20px] items-center">
			<div class="flex-1 h-[10px] bg-[#3A25067A] rounded-full">
				<div class="rounded-full h-[10px] bg-[#FFCE1F]" :style="`width: ${progress}%`"></div>
			</div>
			<div class="ml-[10px] text-style-medium-500 text-[#3A2506]">{{ progress }}%</div>
		</div>
		<div
			v-if="btnTxt"
			@click.stop="handleBtnClick"
			:class="`w-full h-[40px] ph:h-[32px] mt-[16px] rounded-full flex items-center justify-center bg-[#3A2506] text-style-medium-500 text-[#FFD700] hover:opacity-80 ${status === TASK_STATUS.FINISHED_REWARD ? 'cursor-not-allowed opacity-40' : 'cursor-pointer opacity-100'}`">
			{{ btnTxt }}
		</div>
		<slot name="btn"></slot>
	</div>
</template>
<script lang="ts" setup>
import { defineProps } from 'vue'
import baseIcon from '@/components/base/icon/index.vue'
import { TASK_STATUS } from '../const/index'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const { isPh } = useWindowResize()
const emit = defineEmits(['onTaskDetail', 'onBtnClick'])
defineProps({
	title: {
		type: String,
		default: ''
	},
	desc: {
		type: String,
		default: ''
	},
	progress: {
		type: [Number, String],
		default: 0
	},
	// 0 未完成 1 已完成
	status: {
		type: Number,
		default: 0
	},
	// 奖励发放状态 0:未发放 1：已发放 2：失败
	rewardStatus: {
		type: Number,
		default: 0
	},
	btnTxt: {
		type: String,
		default: ''
	},
	btnColor: {
		type: String,
		default: ''
	}
})

const handleDetailClick = () => {
	emit('onTaskDetail')
}

const handleBtnClick = () => {
	emit('onBtnClick')
}
</script>
