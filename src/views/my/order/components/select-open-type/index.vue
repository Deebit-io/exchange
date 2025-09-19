<script setup lang="ts">
import SelectDropdown from '@/components/common/select-dropdown/index.vue'
const props = defineProps({
	clear: {
		type: Boolean,
		default: false
	},
	needLimit: {
		type: Boolean,
		default: true
	},
	typeOptions: {
		type: Array<any>,
		default: () => []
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
		:options="props.typeOptions"
		:clear="clear"
		:default-class="'min-w-[200px]'"
		v-bind="$attrs"></select-dropdown>
</template>

<style scoped lang="scss"></style>
