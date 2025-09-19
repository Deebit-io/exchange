<template>
	<n-modal
		:style="{
			'--n-padding-left': '40px',
			'--n-padding-bottom': '40px',
			'--n-border-radius': '8px'
		}"
		:trap-focus="false"
		:show="state.ruleModalVisible">
		<div class="w-[400px] ph:w-full ph:px-2 h-[244px]">
			<div class="border-[1px] border-solid border-border-subtle bg-[#FFFFFF] rounded-[8px]">
				<div class="flex items-center flex-col pt-[40px] px-[24px]">
					<img class="w-[80px] h-[80px]" :src="applyFailIcon" />
					<div class="text-style-body-700 mt-[12px] text-[#0C0D0F]">
						{{ t('kolActivity.text77') }}
					</div>
				</div>
				<div
					class="h-[64px] mt-[22px] flex items-center gap-[12px] py-[12px] px-[24px] border-t-[1px] border-solid border-[#F7F7FA]">
					<div
						class="flex-1 py-[10px] px-[16px] rounded-full border-[1px] border-[#DEDFE0] text-style-medium-500 text-[#0C0D0F] text-center cursor-pointer"
						@click="onClose">
						{{ t('kolActivity.text79') }}
					</div>
					<div
						class="flex-1 py-[10px] px-[16px] bg-[#0C0D0F] rounded-full text-style-medium-500 text-[#F7F7FA] text-center cursor-pointer"
						@click="goToKyc">
						{{ t('kolActivity.text78') }}
					</div>
				</div>
			</div>
		</div>
	</n-modal>
</template>
<script setup lang="ts">
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import applyFailIcon from '@/assets/img/newcomer-activities/newcomer-apply-fail.png'
import { useWindowResize } from '@/hooks/useWindowResize'

const { isWeb } = useWindowResize()
const { t } = useI18n()

const state = reactive({
	ruleModalVisible: false
})

const showModal = () => {
	state.ruleModalVisible = true
}

const onClose = () => {
	state.ruleModalVisible = false
}

const goToKyc = () => {
	window.open(`${window.location.origin}/my/account/authentication`)
}

defineExpose({
	showModal
})
</script>
