<script setup lang="ts">
import SelectDropdown from '@/components/common/select-dropdown/index.vue'
import { reactive, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
let props = defineProps({
	clear: {
		type: Boolean,
		default: false
	},
	type: {
		type: String,
		default: ''
	},
	// 是否显示CTC
	isCTC: {
		type: Boolean,
		default: false
	},
	// 是否显示返佣
	isRebate: {
		type: Boolean,
		default: false
	}
})

const options = computed(() => {
	const baseOptions = [
		{
			label: t(`home.text144`),
			value: 'deposit'
		},
		{
			label: t(`pay.text12`),
			value: 'withdraw'
		},
		{
			label: 'C2C',
			value: 'C2C'
		},
		{
			label: t('my.text289'),
			value: 'co_branch_bonus'
		},
		{
			label: t('my.text356'),
			value: 'present_coin'
		}
		// {
		// 	label: t('my.text357'),
		// 	value: 'co_follow_profit_settle_in'
		// }
	]
	// 如果 isCTC 为 true，则移除 C2C
	let filtered = props.isCTC ? baseOptions.filter((option) => option.value !== 'C2C') : baseOptions

	// 如果 isRebate 不为 true，则移除返佣
	filtered = !props.isRebate
		? filtered.filter((option) => option.value !== 'co_branch_bonus')
		: filtered

	return filtered
})

const emits = defineEmits(['update:selectOption', 'update:selectAll'])

const handleSelectOption = (option) => {
	emits('update:selectOption', option.value)
}
</script>

<template>
	<select-dropdown
		@update:select-option="handleSelectOption"
		:need-all="false"
		:options="options"
		:auto-with="true"
		:clear="clear"
		:default-selection="type"
		v-bind="$attrs"></select-dropdown>
</template>

<style scoped lang="scss"></style>
