<template>
	<n-modal
		:style="{
			'--n-padding-left': '40px',
			'--n-padding-bottom': '40px',
			'--n-border-radius': '8px'
		}"
		:trap-focus="false"
		:show="state.ruleModalVisible">
		<div class="w-[500px] ph:w-full ph:px-2 bg-[#ffffff] rounded-[12px]">
			<div class="flex justify-between items-center text-text-primary mt-[24px] pr-[24px]">
				<div class="text-style-h-5-700 text-[#0C0D0F]"></div>
				<base-icon name="close" class="text-text-tertiary z-10" :size="24" @click="onClose" />
			</div>

			<div class="flex flex-col justify-center items-center mt-[-10px] mb-[40px]">
				<img
					v-if="state.rewardsType === 2"
					class="w-[250px]"
					src="@/assets/img/kol-activity/spot.png" />
				<img v-else class="w-[250px]" src="@/assets/img/kol-activity/coupons.png" />
				<div class="my-[12px] text-style-h-4-700 text-[#0C0D0F]">${{ state.rewardAmount }}</div>
				<div v-if="state.rewardsType === 1" class="text-style-medium-400 text-[#0C0D0F]">
					{{ t('kolActivity.text113') }}
				</div>
				<div v-else-if="state.rewardsType === 2" class="text-style-medium-400 text-[#0C0D0F]">
					{{ t('kolActivity.text98') }}
				</div>
				<div v-else class="text-style-medium-400 text-[#0C0D0F]">{{ t('kolActivity.text74') }}</div>
			</div>

			<div class="flex gap-[12px] px-[16px] py-[12px] border-t-[1px] border-[#F7F7FA]">
				<div
					@click="onClose"
					class="flex-1 text-center rounded-full px-[16px] py-[10px] border-[1px] border-[#DEDFE0] text-style-medium-500 text-[#0C0D0F]">
					{{ t('kolActivity.text75') }}
				</div>
				<div
					@click="handleGo"
					class="flex-1 text-center rounded-full px-[16px] py-[10px] bg-[#0C0D0F] text-style-medium-500 text-[##F7F7FA]">
					{{ state.rewardsType === 2 ? t('kolActivity.text99') : t('kolActivity.text76') }}
				</div>
			</div>
		</div>
	</n-modal>
</template>
<script setup lang="ts">
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const state = reactive({
	ruleModalVisible: false,
	// spot type == 2, default == 1
	rewardsType: 1,
	rewardAmount: 0
})

const showModal = (rewardAmount: number, rewardsType: number) => {
	state.ruleModalVisible = true
	state.rewardAmount = rewardAmount
	state.rewardsType = rewardsType
}

const onClose = () => {
	state.ruleModalVisible = false
}

const handleGo = () => {
	if (state.rewardsType === 2) {
		window.open(`${window.location.origin}/my/assets/spot-account`)
		return
	}
	window.open(`${window.location.origin}/my/coupon`)
}

defineExpose({
	showModal
})
</script>
