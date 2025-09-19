<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const currentTime = +new Date()

const genDaySeconds = (days: number) => {
	return 1000 * 60 * 60 * 24 * days
}
const emits = defineEmits(['update:selectOption', 'update:selectAll'])
const handleSelectOption = (option) => {
	emits('update:selectOption', option)
}

const handleSelectAll = () => {
	emits('update:selectAll')
}
const props = defineProps({
	clear: {
		type: Boolean,
		default: false
	}
})
const dateRang = ref(null)
watch(
	() => props.clear,
	() => {
		if (props.clear) {
			dateRang.value = null
		}
	}
)
const rangeShortcuts = computed(() => {
	return {
		[t(`my.text179`)]: [currentTime - genDaySeconds(1), currentTime] as const,
		[t(`my.text180`)]: [currentTime - genDaySeconds(7), currentTime] as const,
		[t(`my.text181`)]: [currentTime - genDaySeconds(30), currentTime] as const,
		[t(`my.text182`)]: [currentTime - genDaySeconds(90), currentTime] as const
	}
})
const disablePreviousDate = (ts: number) => {
	return ts > Date.now()
}
</script>

<template>
	<n-date-picker
		v-model:value="dateRang"
		type="daterange"
		size="large"
		class="w-[280px] !bg-background-primary border border-border-strong rounded-full text-text-primary"
		:start-placeholder="t(`sfutures.text69`)"
		:end-placeholder="t(`sfutures.text69`)"
		:shortcuts="rangeShortcuts"
		:is-date-disabled="disablePreviousDate"
		:confirm-text="t(`pay.text8`)"
		@confirm="handleSelectOption"
		@clear="handleSelectAll" />
</template>

<style scoped lang="scss"></style>
