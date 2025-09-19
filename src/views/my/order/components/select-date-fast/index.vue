<script setup lang="ts">
import { computed } from 'vue'
import SelectDropdown from '@/components/common/select-dropdown/index.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const currentTime = +new Date()

defineProps({
	clear: {
		type: Boolean,
		default: false
	}
})
const genDaySeconds = (days: number) => {
	return 1000 * 60 * 60 * 24 * days
}

const options = computed(() => {
	return [
		{
			label: t(`my.text179`),
			value: [currentTime - genDaySeconds(1), currentTime]
		},
		{
			label: t(`my.text180`),
			value: [currentTime - genDaySeconds(7), currentTime]
		},
		{
			label: t(`my.text181`),
			value: [currentTime - genDaySeconds(30), currentTime]
		},
		{
			label: t(`my.text182`),
			value: [currentTime - genDaySeconds(90), currentTime]
		}
	]
})

const emits = defineEmits(['update:selectOption', 'update:selectAll'])

const handleSelectOption = (option) => {
	emits('update:selectOption', option)
}
</script>

<template>
	<select-dropdown
		@update:select-option="handleSelectOption"
		:need-all="false"
		:options="options"
		:clear="clear"
		:auto-with="true"
		:content-fit="true"
		v-bind="$attrs"></select-dropdown>
</template>

<style scoped lang="scss"></style>
