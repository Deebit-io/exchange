<template>
	<div class="mt-[80px] ph:mt-[40px]">
		<div class="text-style-h-4-700 text-[#0C0D0F]">{{ t('kolActivity.text12') }}</div>
		<div class="mt-[16px]">
			<template v-for="rule in ruleList" :key="rule">
				<div class="flex items-start">
					<div class="w-[5px] h-[5px] mt-[9px] rounded-full bg-[#57585C]"></div>
					<div class="flex-1 ml-[8px] text-style-body-400 text-[#57585C]" v-html="rule"></div>
				</div>
			</template>
		</div>
	</div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const ruleList = computed(() => {
	return [
		t('kolActivity.text5'),
		t('kolActivity.text6'),
		t('kolActivity.text7'),
		t('kolActivity.text8'),
		t('kolActivity.text11')
	]
})
</script>
