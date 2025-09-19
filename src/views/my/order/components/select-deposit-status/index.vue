<script setup lang="ts">
import SelectDropdown from '@/components/common/select-dropdown/index.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const options = computed(() => {
	return [
		{
			label: t(`spot.text40`),
			value: ''
		},
		{
			label: t(`my.text183`),
			value: 0
		},
		{
			label: t(`my.text171`),
			value: 1
		},
		{
			label: t(`my.text184`),
			value: 2
		}
	]
})
defineProps({
	clear: {
		type: Boolean,
		default: false
	}
})
const emits = defineEmits(['update:selectOption', 'update:selectAll'])

const handleSelectOption = (option) => {
	emits('update:selectOption', option.value)
}
const handleSelectAll = () => {
	emits('update:selectAll')
}
</script>

<template>
	<select-dropdown
		@update:select-option="handleSelectOption"
		@update:select-all="handleSelectAll"
		:options="options"
		:clear="clear"
		:need-all="false"
		:auto-with="true"
		:content-fit="true"
		v-bind="$attrs"></select-dropdown>
</template>

<style scoped lang="scss"></style>
