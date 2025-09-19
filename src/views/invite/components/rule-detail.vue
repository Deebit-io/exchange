<script setup lang="ts">
import HelpProblem from '@/components/common/help-problem/index.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { ref, computed } from 'vue'
import dayjs from 'dayjs'
import { useI18n } from 'vue-i18n'
import utc from 'dayjs/plugin/utc'
dayjs.extend(utc)
const { t } = useI18n()
const { isWeb } = useWindowResize()
const props = defineProps({
	info: {
		type: Object,
		default: () => ({})
	}
})
const rules = computed(() => [
	{
		id: 1,
		text: t('invite.text259')
	},
	{
		id: 2,
		text: t('invite.text260')
	},
	{
		id: 3,
		text: t('invite.text261')
	},
	{
		id: 4,
		text: t('invite.text262')
	},
	{
		id: 5,
		text: t('invite.text263')
	},
	{
		id: 6,
		text: t('invite.text264')
	},
	{
		id: 7,
		text: t('invite.text265')
	},
	{
		id: 8,
		text: t('invite.text266')
	},
	{
		id: 9,
		text: t('invite.text267')
	},
	{
		id: 10,
		text: t('invite.text268')
	},
	{
		id: 11,
		text: t('invite.text269')
	}
])
</script>
<template>
	<div :class="isWeb ? 'py-20' : 'py-10'" id="ruleDetail">
		<div :class="isWeb ? 'w-[880px] mx-auto' : 'mx-4'">
			<h3
				class="text-text-primary"
				:class="isWeb ? 'text-style-h-3-700 mb-10' : 'text-style-h-4-700 mb-6'">
				{{ t('invite.text270') }}
			</h3>
			<div class="text-style-medium-400 text-text-tertiary mb-4" v-if="info.startTime">
				{{
					t('invite.text271', {
						startTime: dayjs.utc(info.startTime).format('YYYY-MM-DD' + ' HH:mm'),
						endTime: dayjs.utc(info.endTime).format('YYYY-MM-DD' + ' HH:mm')
					})
				}}
			</div>
			<div
				class="text-style-medium-400 text-text-tertiary flex items-start"
				v-for="rule in rules"
				:key="rule.id">
				<div class="w-[22px] flex-shrink-0 text-right mr-1">{{ rule.id }}.</div>
				<div>{{ rule.text }}</div>
			</div>
		</div>
	</div>
</template>
