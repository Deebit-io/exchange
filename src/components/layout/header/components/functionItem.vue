<template>
	<div class="">
		<div
			v-for="item in headerList"
			:key="item.url"
			@click="handleGoLink(item)"
			class="flex items-center py-1.5 text-text-primary text-style-medium-500 px-4 hover:bg-background-tertiary">
			<div
				class="flex items-center justify-center border border-border-strong bg-background-disabled rounded-md p-2 mr-2">
				<component :is="fetchComponents(item.url)" />
			</div>
			{{ item.title }}
		</div>
	</div>
</template>
<script setup lang="ts">
import { defineAsyncComponent, markRaw } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
defineProps({
	data: {
		type: Object,
		default: () => {}
	},
	index: {
		type: Number,
		default: 0
	},
	ishot: {
		type: Boolean,
		default: false
	},
	headerList: {
		type: Array,
		default: () => []
	}
})
const modules = import.meta.glob('../svgs/*.vue')
const fetchComponents = (e: string) => {
	const link: any = modules[`../svgs/${e}.vue`]
	return markRaw(defineAsyncComponent(link))
}

const handleGoLink = (row: any) => {
	router.push(row.path)
}
</script>
