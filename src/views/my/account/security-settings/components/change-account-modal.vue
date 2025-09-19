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
				<div class="flex items-center flex-col p-[24px]">
					<div class="flex justify-between w-full">
						<h5 class="flex-1 text-style-h-5-700 text-text-primary">
							{{ t('login.text85') }}{{ state.authType }}{{ t('home.text27') }}
						</h5>
						<base-icon @click="closeModal" name="common/close" :size="24"></base-icon>
					</div>
					<div class="text-style-medium-400 mt-[24px] text-text-primary text-center">
						{{ t('login.text84') }}
					</div>
					<div class="text-style-medium-500 mt-[12px] text-link-default">
						{{ state.authType === 'Telegram' ? '' : maskEmail(state.email) }}
					</div>
				</div>
				<div
					class="h-[64px] flex items-center py-[12px] px-[24px] border-t-[1px] border-solid border-border-subtle">
					<div
						class="w-[100%] py-[10px] px-[16px] bg-background-tertiary rounded-[4px] text-style-medium-500 text-text-primary text-center cursor-pointer"
						@click="closeModal">
						{{ t('c2c.text59') }}
					</div>
					<div
						class="w-[100%] py-[10px] px-[16px] ml-[12px] bg-background-inverse-primary rounded-[4px] text-style-medium-500 text-text-inverse-primary text-center cursor-pointer"
						@click="handleConfirm">
						{{ t('c2c.text60') }}
					</div>
				</div>
			</div>
		</div>
	</n-modal>
</template>
<script setup lang="ts">
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { maskEmail } from '@/utils/format'

const { t } = useI18n()
const emits = defineEmits(['onConfirm'])

const state = reactive({
	// 0 不满足条件， 1成功， 3已经报名
	applyStatus: 1,
	email: '',
	authType: '',
	applyModalVisible: false
})

const showModal = (email: string, authType: string) => {
	state.email = email
	state.authType = authType
	state.applyModalVisible = true
}

const closeModal = () => {
	state.applyModalVisible = false
}

const handleConfirm = () => {
	console.log('handleConfirm')
	emits('onConfirm', {
		email: state.email,
		authType: state.authType
	})
}

defineExpose({
	showModal,
	closeModal
})
</script>
