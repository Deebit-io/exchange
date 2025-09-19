<script setup lang="ts">
import HelpProblem from '@/components/common/help-problem/index.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const list = computed(() => {
	return [
		{
			problem: t('invite.text215'),
			answer: t('invite.text216')
		},
		{
			problem: t('invite.text217'),
			answer: t('invite.text218')
		},
		{
			problem: t('invite.text219'),
			answer: t('invite.text220')
		},
		{
			problem: t('invite.text221'),
			answer: t('invite.text222')
		},
		{
			problem: t('invite.text223'),
			answer: t('invite.text224')
		}
	]
})
const { isWeb } = useWindowResize()
</script>
<template>
	<div :class="isWeb ? 'py-20' : 'py-10'">
		<div :class="isWeb ? 'w-[880px] mx-auto' : 'mx-4'">
			<HelpProblem :list="list" />
		</div>
	</div>
</template>
