<template>
	<n-modal
		:style="{
			'--n-padding-left': '0px',
			'--n-padding-bottom': '0px',
			'--n-border-radius': '8px'
		}"
		:trap-focus="false"
		:show="state.ruleModalVisible">
		<div v-if="isPh" class="ph-bg w-full h-[100vh]">
			<div class="bg-[#ffffff] p-[16px] w-full h-[80vh] mt-[20vh] rounded-t-[8px]">
				<div class="flex justify-between items-center text-text-primary">
					<div class="text-style-h-5-700 text-[#0C0D0F]">{{ state.ruleTitle }}</div>
					<base-icon name="close" class="text-text-tertiary" :size="24" @click="onClose" />
				</div>
				<div class="mt-[16px]">
					<div class="flex flex-col">
						<template v-for="(rule, index) in state.ruleList" :key="rule">
							<div class="flex">
								<div class="pl-1 text-style-medium-400 text-[#57585C]">{{ index + 1 }}.</div>
								<div
									class="flex-1 ml-[4px] text-style-medium-400 text-[#57585C]"
									v-html="rule"></div>
							</div>
						</template>
					</div>
				</div>
			</div>
		</div>
		<div v-else class="w-[740px] ph:w-full p-[24px] ph:px-2 bg-[#ffffff] rounded-[12px]">
			<div class="flex justify-between items-center text-text-primary">
				<div class="text-style-h-5-700 text-[#0C0D0F]">{{ state.ruleTitle }}</div>
				<base-icon name="close" class="text-text-tertiary" :size="24" @click="onClose" />
			</div>

			<div class="mt-[16px]">
				<div class="flex flex-col">
					<template v-for="(rule, index) in state.ruleList" :key="rule">
						<div class="flex">
							<div class="pl-1 text-style-medium-400 text-[#57585C]">{{ index + 1 }}.</div>
							<div class="flex-1 ml-[4px] text-style-medium-400 text-[#57585C]" v-html="rule"></div>
						</div>
					</template>
				</div>
			</div>
		</div>
	</n-modal>
</template>
<script setup lang="ts">
import { reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
import { RULE_TYPE_LIST } from '../const/index'

const { isPh } = useWindowResize()
const { t } = useI18n()

const state = reactive({
	ruleModalVisible: false,
	ruleList: [] as any,
	ruleTitle: ''
})

const showModal = (type: number) => {
	if (type === RULE_TYPE_LIST.NEW_USER) {
		state.ruleTitle = t('kolActivity.text13')
		state.ruleList = [
			t('kolActivity.text14'),
			t('kolActivity.text15'),
			t('kolActivity.text16'),
			t('kolActivity.text17'),
			t('kolActivity.text18'),
			t('kolActivity.text19'),
			t('kolActivity.text20')
		]
	} else if (type === RULE_TYPE_LIST.DEPOSIT_AND_TRADE) {
		state.ruleTitle = t('kolActivity.text21')
		state.ruleList = [
			t('kolActivity.text22'),
			t('kolActivity.text23'),
			t('kolActivity.text24'),
			t('kolActivity.text25'),
			t('kolActivity.text26'),
			t('kolActivity.text27'),
			t('kolActivity.text28'),
			t('kolActivity.text29'),
			t('kolActivity.text30')
		]
	} else {
		state.ruleTitle = t('kolActivity.text31')
		state.ruleList = [
			t('kolActivity.text104'),
			t('kolActivity.text105'),
			t('kolActivity.text106'),
			t('kolActivity.text107'),
			t('kolActivity.text108'),
			t('kolActivity.text109'),
			t('kolActivity.text110')
		]
	}
	state.ruleModalVisible = true
}

const onClose = () => {
	state.ruleModalVisible = false
}

defineExpose({
	showModal
})
</script>
<style scoped lang="scss">
.ph-bg {
	background: rgba(0, 0, 0, 0.4);
}
</style>
