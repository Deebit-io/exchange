<template>
	<div
		v-if="isPh"
		:class="`gap-[16px] bg-[#ffe5a6] rounded-[12px] p-[12px] cursor-pointer`"
		@click="handleDetailClick">
		<h6 v-if="title" class="text-style-h-6-700 text-[#3A2506]">{{ title }}</h6>
		<slot name="title"></slot>
		<div class="flex items-center mt-[4px]">
			<div class="text-style-medium-400 text-[#734D03]">{{ t('kolActivity.text73') }}</div>
			<base-icon :size="12" name="kol-activity/arrow-right" class="ml-1"></base-icon>
		</div>
		<div class="flex flex-col gap-[16px]">
			<div class="flex-1">
				<div class="mt-[16px] text-style-medium-700 text-[#3A2506]">{{ desc }}</div>
				<div class="flex h-[20px] items-center">
					<div class="flex-1 h-[10px] bg-[#3A25067A] rounded-full">
						<div
							class="rounded-full h-[10px] bg-[#FFCE1F]"
							:style="`width: ${progress || 0}%`"></div>
					</div>
					<div class="ml-[10px] text-style-medium-500 text-[#3A2506]">{{ progress || 0 }}%</div>
				</div>
				<div
					@click.stop="handleBtnClick"
					:class="`w-full h-[32px] mt-[16px] rounded-full flex items-center justify-center bg-[#FFD700] text-style-medium-500 text-[#3A2506] hover:opacity-80 ${status === TASK_STATUS.FINISHED_REWARD && status1 === TASK_STATUS.FINISHED_REWARD ? 'cursor-not-allowed' : 'cursor-pointer'} ${status === TASK_STATUS.FINISHED_REWARD ? 'opacity-40' : 'opacity-100'}`">
					{{ btnTxt }}
				</div>
			</div>

			<div class="flex-1">
				<div class="mt-[16px] text-style-medium-700 text-[#3A2506]">{{ desc1 }}</div>
				<div class="flex h-[20px] items-center">
					<div class="flex-1 h-[10px] bg-[#3A25067A] rounded-full">
						<div
							class="rounded-full h-[10px] bg-[#FFCE1F]"
							:style="`width: ${progress1 || 0}%`"></div>
					</div>
					<div class="ml-[10px] text-style-medium-500 text-[#3A2506]">{{ progress1 || 0 }}%</div>
				</div>
				<div
					@click.stop="handleBtn1Click"
					:class="`w-full h-[32px] mt-[16px] rounded-full flex items-center justify-center bg-[#3A2506] text-style-medium-500 text-[#FFD700] hover:opacity-80 ${status === TASK_STATUS.FINISHED_REWARD && status1 === TASK_STATUS.FINISHED_REWARD ? 'cursor-not-allowed' : 'cursor-pointer'} ${status1 === TASK_STATUS.FINISHED_REWARD ? 'opacity-40' : 'opacity-100'}`">
					{{ btnTxt1 }}
				</div>
			</div>
		</div>
	</div>
	<div
		v-else
		:class="`gap-[40px] bg-[#ffe5a6] rounded-[24px] p-[32px] border-[3px] border-[#ffe5a6] hover:border-[#FFD700] cursor-pointer`"
		@click="handleDetailClick">
		<h4 v-if="title" class="text-style-h-4-700 text-[#3A2506]">{{ title }}</h4>
		<slot name="title"></slot>
		<div class="flex items-center mt-[4px]">
			<div class="text-style-medium-400 text-[#734D03]">{{ t('kolActivity.text73') }}</div>
			<base-icon :size="12" name="kol-activity/arrow-right" class="ml-1"></base-icon>
		</div>
		<div class="flex gap-[40px]">
			<div class="flex-1">
				<div class="mt-[16px] text-style-body-700 text-[#3A2506]">{{ desc }}</div>
				<div class="flex h-[20px] items-center">
					<div class="flex-1 h-[10px] bg-[#3A25067A] rounded-full">
						<div
							class="rounded-full h-[10px] bg-[#FFCE1F]"
							:style="`width: ${progress || 0}%`"></div>
					</div>
					<div class="ml-[10px] text-style-medium-500 text-[#3A2506]">{{ progress || 0 }}%</div>
				</div>
				<div
					@click.stop="handleBtnClick"
					:class="`w-full h-[40px] mt-[16px] rounded-full flex items-center justify-center bg-[#FFD700] text-style-medium-500 text-[#3A2506] hover:opacity-80 ${status === TASK_STATUS.FINISHED_REWARD && status1 === TASK_STATUS.FINISHED_REWARD ? 'cursor-not-allowed' : 'cursor-pointer'} ${status === TASK_STATUS.FINISHED_REWARD ? 'opacity-40' : 'opacity-100'}`">
					{{ btnTxt }}
				</div>
			</div>

			<div class="flex-1">
				<div class="mt-[16px] text-style-body-700 text-[#3A2506]">{{ desc1 }}</div>
				<div class="flex h-[20px] items-center">
					<div class="flex-1 h-[10px] bg-[#3A25067A] rounded-full">
						<div
							class="rounded-full h-[10px] bg-[#FFCE1F]"
							:style="`width: ${progress1 || 0}%`"></div>
					</div>
					<div class="ml-[10px] text-style-medium-500 text-[#3A2506]">{{ progress1 || 0 }}%</div>
				</div>
				<div
					@click.stop="handleBtn1Click"
					:class="`w-full h-[40px] mt-[16px] rounded-full flex items-center justify-center bg-[#3A2506] text-style-medium-500 text-[#FFD700] hover:opacity-80 ${status === TASK_STATUS.FINISHED_REWARD && status1 === TASK_STATUS.FINISHED_REWARD ? 'cursor-not-allowed' : 'cursor-pointer'} ${status1 === TASK_STATUS.FINISHED_REWARD ? 'opacity-40' : 'opacity-100'}`">
					{{ btnTxt1 }}
				</div>
			</div>
		</div>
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
const emit = defineEmits(['onTaskDetail', 'onBtnClick', 'onBtn1Click'])
defineProps({
	title: {
		type: String,
		default: ''
	},
	desc: {
		type: String,
		default: ''
	},
	desc1: {
		type: String,
		default: ''
	},
	status: {
		type: Number,
		default: 0
	},
	status1: {
		type: Number,
		default: 0
	},
	progress: {
		type: [Number, String],
		default: 0
	},
	progress1: {
		type: [Number, String],
		default: 0
	},
	btnTxt: {
		type: String,
		default: ''
	},
	btnTxt1: {
		type: String,
		default: ''
	},
	btnColor: {
		type: String,
		default: ''
	},
	btnColor1: {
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

const handleBtn1Click = () => {
	emit('onBtn1Click')
}
</script>

<style scoped lang="scss"></style>
