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
				<div class="flex items-center flex-col py-[40px] px-[24px] ph:p-[24px]">
					<img v-if="state.modalType === 1" class="w-[80px] h-[80px]" :src="applySucIcon" />
					<img v-else class="w-[80px] h-[80px]" :src="applyFailIcon" />
					<div class="text-style-body-700 mt-[12px] text-text-primary">{{ t('login.text83') }}</div>
					<div
						v-if="state.modalType === 1"
						class="text-style-medium-400 mt-[12px] text-text-primary">
						{{ t('login.text82') }}{{ state.auth_type }}{{ t('home.text27')
						}}{{ t('login.text81') }}
					</div>
					<div v-else class="text-style-medium-400 mt-[12px] text-text-primary">
						{{ t('login.text89') }}
					</div>
					<div class="text-style-medium-500 mt-[12px] text-link-default">
						{{ maskEmail(state.email) }}
					</div>
				</div>
				<div
					class="h-[64px] flex items-center py-[12px] px-[24px] border-t-[1px] border-solid border-border-subtle">
					<div
						class="w-[100%] py-[10px] px-[16px] bg-background-inverse-primary rounded-[4px] text-style-medium-500 text-text-inverse-primary text-center cursor-pointer"
						@click="closeModal">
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
import applyFailIcon from '@/assets/img/my/third-part-bind-fail.png'
import { maskEmail } from '@/utils/format'

const { t } = useI18n()

const state = reactive({
	applyModalVisible: false,
	modalType: 1,
	email: '',
	auth_type: ''
})

const showModal = (data: { modalType: number; email_auth: string; auth_type: string }) => {
	state.modalType = data.modalType
	state.email = data.email_auth
	state.auth_type = data.auth_type
	state.applyModalVisible = true
}

const closeModal = () => {
	state.applyModalVisible = false
}

defineExpose({
	showModal
})
</script>
