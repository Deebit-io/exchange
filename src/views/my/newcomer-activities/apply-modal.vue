<template>
	<n-modal
		:style="{
			'--n-padding-left': '40px',
			'--n-padding-bottom': '40px',
			'--n-border-radius': '8px'
		}"
		:trap-focus="false"
		:show="state.applyModalVisible">
		<div class="w-[400px] ph:w-full ph:px-2 h-[244px]">
			<div
				class="border-[1px] border-solid border-border-subtle bg-background-primary rounded-[8px]">
				<div class="flex items-center flex-col pt-[40px] px-[24px]">
					<img v-if="state.applyStatus === 1" class="w-[80px] h-[80px]" :src="applySucIcon" />
					<img v-else class="w-[80px] h-[80px]" :src="applyFailIcon" />
					<div class="text-style-body-700 mt-[12px] text-text-primary">
						{{ btnText(state.applyStatus) }}
					</div>
				</div>
				<div
					class="h-[64px] mt-[22px] flex items-center py-[12px] px-[24px] border-t-[1px] border-solid border-border-subtle">
					<div
						class="w-[100%] py-[10px] px-[16px] bg-background-inverse-primary rounded-[4px] text-style-medium-500 text-text-inverse-primary text-center cursor-pointer"
						@click="closeModal">
						<!-- 知道了 -->
						{{ t('community.text15') }}
					</div>
				</div>
			</div>
		</div>
	</n-modal>
</template>
<script setup lang="ts">
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import applySucIcon from '@/assets/img/newcomer-activities/newcomer-apply-suc.png'
import applyFailIcon from '@/assets/img/newcomer-activities/newcomer-apply-fail.png'

const { t } = useI18n()

const state = reactive({
	// 0 不满足条件， 1成功， 3已经报名
	applyStatus: 1,
	applyModalVisible: false
})

const showModal = (applyStatus: number) => {
	state.applyStatus = applyStatus
	state.applyModalVisible = true
}

const closeModal = () => {
	state.applyModalVisible = false
}

const btnText = (status: number) => {
	switch (status) {
		case 1:
			// '报名成功'
			return t('newcomer.text10')
		case 2:
			// '不满足报名条件'
			return t('newcomer.text11')
		case 3:
			return '已经参与该活动'
	}
}

defineExpose({
	showModal
})
</script>
