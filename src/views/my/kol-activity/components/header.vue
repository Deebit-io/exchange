<template>
	<div class="bg-[#0C0D0F]">
		<div v-if="isPh" class="web-container web:block">
			<div class="w-full p-[16px] pt-[24px]">
				<h3 class="text-style-h-3-700 text-[#FFE5A6]">{{ t('kolActivity.text1') }}</h3>
				<div class="text-style-small-500 text-[#999999] mt-[8px]">{{ t('kolActivity.text2') }}</div>
				<div class="flex mt-[16px]">
					<div class="flex">
						<base-icon class="mr-1 mt-1" color="#999999" name="kol-activity/dollar" :size="20" />
						<div class="ml-[4px]">
							<h5 class="text-style-h-5-700 text-[#FFE5A6]">${{ randomValue }}</h5>
							<div class="text-style-small-400 text-[#999999]">{{ t('kolActivity.text4') }}</div>
						</div>
					</div>
					<div class="flex ml-[32px]">
						<base-icon class="mr-1 mt-1" color="#999999" name="kol-activity/users" :size="20" />
						<div class="ml-[4px]">
							<h5 class="text-style-h-5-700 text-[#FFE5A6]">{{ randomCount }}</h5>
							<div class="text-style-small-400 text-[#999999]">{{ t('kolActivity.text3') }}</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div v-else class="web-container web:block">
			<div class="flex">
				<div class="flex-1 mt-[48px]">
					<h1 class="text-style-large-2-700 text-[#FFE5A6]">{{ t('kolActivity.text1') }}</h1>
					<div class="text-style-body-500 text-[#999999] mt-[8px]">
						{{ t('kolActivity.text2') }}
					</div>
					<div class="flex mt-[24px]">
						<div class="flex">
							<base-icon class="mr-1 mt-1" color="#999999" name="kol-activity/dollar" :size="24" />
							<div class="ml-[4px]">
								<h4 class="text-style-h-4-700 text-[#FFE5A6]">${{ randomValue }}</h4>
								<div class="text-style-small-400 text-[#999999]">{{ t('kolActivity.text4') }}</div>
							</div>
						</div>
						<div class="flex ml-[32px]">
							<base-icon class="mr-1 mt-1" color="#999999" name="kol-activity/users" :size="24" />
							<div class="ml-[4px]">
								<h4 class="text-style-h-4-700 text-[#FFE5A6]">{{ randomCount }}</h4>
								<div class="text-style-small-400 text-[#999999]">{{ t('kolActivity.text3') }}</div>
							</div>
						</div>
					</div>
				</div>
				<img class="w-[600px] h-[300px]" src="@/assets/img/kol-activity/activity-bg.gif" />
			</div>
		</div>
	</div>
</template>
<script lang="ts" setup>
import { defineProps } from 'vue'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
import baseIcon from '@/components/base/icon/index.vue'

const { isPh } = useWindowResize()
const { t } = useI18n()

defineProps({
	randomCount: {
		type: Number,
		default: 0
	},
	randomValue: {
		type: Number,
		default: 0
	}
})
</script>
<style scoped lang="scss"></style>
