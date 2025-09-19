<template>
	<n-modal
		:style="{
			'--n-padding-left': '40px',
			'--n-padding-bottom': '40px',
			'--n-border-radius': '8px'
		}"
		:trap-focus="false"
		:show="state.ruleModalVisible">
		<div class="w-[400px] ph:w-full ph:px-2">
			<div class="bg-[#ffffff] rounded-[12px] pt-[24px]">
				<div class="flex justify-between items-center text-text-primary pr-[24px]">
					<div class="text-style-h-5-700 text-[#0C0D0F]"></div>
					<base-icon name="close" class="text-text-tertiary z-10" :size="24" @click="onClose" />
				</div>

				<div class="flex flex-col justify-center p-[24px] mt-[-30px]">
					<div class="text-style-body-500 text-[#000000]">{{ t('kolActivity.text100') }}</div>
					<div
						@click="goBuyCoin"
						class="flex border-[1px] cursor-pointer border-[#DEDFE0] p-[16px] rounded-[8px] mt-[16px]">
						<base-icon
							name="kol-activity/card"
							class="text-text-tertiary"
							:size="24"
							@click="onClose" />
						<div class="flex-1 ml-[8px]">
							<div class="text-style-medium-500 text-[#0C0D0F]">{{ t('buycoin.txt1') }}</div>
							<div class="text-style-small-400 text-[#8E8E92]">{{ t('home.text201') }}</div>
						</div>
					</div>

					<div class="text-style-body-500 text-[#000000] mt-[24px]">
						{{ t('kolActivity.text101') }}
					</div>
					<div
						@click="goBuyCoinOptional"
						class="flex border-[1px] cursor-pointer border-[#DEDFE0] p-[16px] rounded-[8px] mt-[16px]">
						<base-icon
							name="kol-activity/handle"
							class="text-text-tertiary"
							:size="24"
							@click="onClose" />
						<div class="flex-1 ml-[8px]">
							<div class="text-style-medium-500 text-[#0C0D0F]">{{ t('kolActivity.text102') }}</div>
							<div class="text-style-small-400 text-[#8E8E92]">{{ t('kolActivity.text103') }}</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</n-modal>
</template>
<script setup lang="ts">
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import baseIcon from '@/components/base/icon/index.vue'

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

const goBuyCoin = () => {
	window.open(`${window.location.origin}/buy-coin/quick/buy`)
}

const goBuyCoinOptional = () => {
	window.open(`${window.location.origin}/deposit`)
}

defineExpose({
	showModal
})
</script>
