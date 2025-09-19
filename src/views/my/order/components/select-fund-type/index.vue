<script setup lang="ts">
import SelectDropdown from '@/components/common/select-dropdown/index.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const options = computed(() => {
	return [
		{ value: '', label: t('futures.txt141') },
		{ value: 1, label: t('futures.txt142') },
		{ value: 2, label: t('futures.txt143') },
		{ value: 3, label: t('futures.txt144') },
		{ value: 4, label: t('futures.txt145') },
		{ value: 5, label: t('futures.txt146') },
		{ value: 6, label: t('futures.txt147') },
		{ value: 7, label: t('futures.txt148') },
		{ value: 8, label: t('futures.txt149') },
		{ value: 9, label: t('futures.txt150') },
		{ value: 13, label: t('futures.text300') }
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
		:auto-with="true"
		:content-fit="true"
		:clear="clear"
		:default-class="'min-w-[120px]'"
		v-bind="$attrs"></select-dropdown>
</template>

<style scoped lang="scss"></style>
