<script setup lang="ts">
import SelectDropdown from '@/components/common/select-dropdown/index.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const options = computed(() => {
	return [
		{ label: t(`my.text187`), value: 'BUY' },
		{ label: t(`my.text188`), value: 'SELL' }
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
		:default-class="'min-w-[200px]'"
		v-bind="$attrs"></select-dropdown>
</template>

<style scoped lang="scss"></style>
