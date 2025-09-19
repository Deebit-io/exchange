<template>
	<n-modal
		:style="{
			'--n-padding-left': '40px',
			'--n-padding-bottom': '40px',
			'--n-border-radius': '8px'
		}"
		:trap-focus="false"
		:show="state.errorModalVisible">
		<div class="w-[400px] ph:w-full ph:px-2 h-[312px]">
			<div
				class="border-[1px] border-solid border-border-subtle bg-background-primary rounded-[8px] relative">
				<base-icon
					class="text-text-tertiary absolute right-[12px] top-[12px]"
					:size="24"
					name="header/close-drawer-icon"
					@click="handleCloseModal"></base-icon>
				<div class="flex items-center flex-col pt-[40px] px-[24px]">
					<img
						class="w-[80px] h-[80px]"
						src="@/assets/img/newcomer-activities/newcomer-apply-fail.png" />
					<div class="text-style-body-700 mt-[12px] text-text-primary">
						{{ t('upgrade.txt1') }}
					</div>
					<div class="text-style-medium-400 mt-[12px] text-text-primary">
						{{ t('upgrade.txt2') }}
					</div>
					<div class="text-style-medium-400 text-text-primary">{{ t('upgrade.txt3') }}</div>
				</div>
				<div
					class="h-[64px] mt-[22px] flex items-center py-[12px] px-[24px] border-t-[1px] border-solid border-border-subtle">
					<div
						class="w-[100%] py-[10px] px-[16px] bg-background-inverse-primary rounded-[4px] text-style-medium-500 text-text-inverse-primary text-center cursor-pointer"
						@click="handleRefresh">
						{{ t('upgrade.txt4') }}
					</div>
				</div>
			</div>
		</div>
	</n-modal>
</template>
<script setup lang="ts">
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import router from '@/router/index'

const { t } = useI18n()

const state = reactive({
	errorModalVisible: false
})

const handleCloseModal = () => {
	state.errorModalVisible = false
}

const handleRefresh = () => {
	window.location.reload()
	state.errorModalVisible = false
}

router.router.onError((error: any) => {
	console.log('router.onError = ', error)
	const isDeployError = error.message.includes('Failed to fetch dynamically imported module')
	console.log('isDeployError = ', isDeployError)
	if (isDeployError) {
		state.errorModalVisible = true
	}
})
</script>
