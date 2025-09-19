<template>
	<div class="h-[520px] py-[10px] overflow-auto">
		<div
			class="px-[16px] py-[10px]"
			v-for="(item, i) in searchList"
			:key="i"
			@click="onBeforeSearch(item)">
			<p class="text-style-small-400 text-text-primary">{{ item }}</p>
		</div>
	</div>
</template>
<script setup lang="ts">
import { reactive, watch } from 'vue'
import { getPrompt } from '@/api/index'
import { computed } from 'vue'
import { onMounted } from 'vue'

const props = defineProps({
	value: {
		type: String,
		default: ''
	}
})
const state = reactive({
	searchList: []
})
const emits = defineEmits(['update:onSearch'])
const searchList = computed(() => state.searchList)
const getPromptList = async () => {
	const params = {
		keyword: props.value,
		size: 100
	}
	const list = await getPrompt(params)
	state.searchList = list
}
const onBeforeSearch = (value: string) => {
	emits('update:onSearch', value)
}
watch(
	() => props.value,
	() => {
		getPromptList()
	},
	{
		immediate: true
	}
)
onMounted(() => {
	getPromptList()
})
</script>
