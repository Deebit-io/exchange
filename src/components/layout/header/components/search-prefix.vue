<template>
	<div class="h-[520px] py-[10px] overflow-auto">
		<functionItem :headerList="searchFunction" />
		<div
			class="flex items-center py-1.5 text-text-primary text-style-medium-500 px-4 hover:bg-background-tertiary"
			@click="handleClick">
			<div
				class="flex items-center justify-center border border-border-strong bg-background-disabled rounded-md p-2 mr-2">
				<component :is="fetchComponents('search-icon')" />
			</div>
			{{ value }}
		</div>
	</div>
</template>
<script setup lang="ts">
import FunctionItem from './functionItem.vue'
import { useI18n } from 'vue-i18n'
import { defineAsyncComponent, markRaw, ref } from 'vue'
const { t } = useI18n()
const props = defineProps({
	value: {
		type: String,
		defalut: ''
	},
	searchFunction: {
		type: Array,
		default: () => {
			return
		}
	}
})

const modules = import.meta.glob('../svgs/*.vue')
const fetchComponents = (e: string) => {
	const link: any = modules[`../svgs/${e}.vue`]
	return markRaw(defineAsyncComponent(link))
}

const emits = defineEmits(['update:handleFetch'])
const handleClick = () => {
	emits('update:handleFetch')
}
</script>
