<script setup lang="ts">
import BaseIcon from '@/components/base/icon/index.vue'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
defineProps({
	sort: {
		type: String,
		default: ''
	},
	content: {
		type: String,
		default: ''
	},
	containerClass: {
		type: String,
		default: ''
	}
})

const emits = defineEmits(['updateChangeSort'])

const handleChangeSort = (sort: string) => {
	emits('updateChangeSort', sort)
}
</script>

<template>
	<div class="flex items-center" :class="containerClass">
		<div class="text-style-small-2-400 text-text-tertiary">{{ content }}</div>
		<base-icon
			v-if="sort === 'asc'"
			:size="12"
			class="min-w-3"
			@click="handleChangeSort('desc')"
			:fill-class="'text-text-tertiary'"
			:name="`table-header-sort-asc-icon-${theme.value}`"></base-icon>
		<base-icon
			v-else-if="sort === 'desc'"
			:size="12"
			class="min-w-3"
			@click="handleChangeSort('')"
			:fill-class="'text-text-tertiary'"
			:name="`table-header-sort-desc-icon-${theme.value}`"></base-icon>
		<base-icon
			v-else
			:size="12"
			class="min-w-3"
			@click="handleChangeSort('asc')"
			:fill-class="'text-text-tertiary'"
			name="table-header-sort-icon"></base-icon>
	</div>
</template>

<style scoped lang="scss"></style>
