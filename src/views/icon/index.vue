<template>
	<n-space vertical>
		<n-h1>SVG 图标预览</n-h1>
		<n-grid :cols="6" x-gap="16" y-gap="16" responsive="screen">
			<n-gi v-for="icon in icons" :key="icon.path">
				<n-card :title="icon.name" class="text-center" header-class="!text-xs">
					<div class="preview-icon-wrapper" v-html="icon.content" />
					<!-- <n-text size="small" class="block mt-2 text-gray-500">
						{{ icon.path }}
					</n-text> -->
				</n-card>
			</n-gi>
		</n-grid>
	</n-space>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { NCard, NSpace, NGrid, NGi, NText, NH1 } from 'naive-ui'

interface IconData {
	name: string
	path: string
	content: string
}

const icons = ref<IconData[]>([])

onMounted(async () => {
	if (import.meta.env.DEV) {
		const modules = import.meta.glob('../../assets/icon/**/*.svg', { as: 'raw' })
		const loaded: IconData[] = []

		for (const path in modules) {
			const content = await modules[path]()
			loaded.push({
				path,
				name: path.split('assets/icon/').pop()!.replace('.svg', ''),
				content
			})
		}

		icons.value = loaded
	}
})
</script>

<style>
.preview-icon-wrapper {
	width: 48px;
	height: 48px;
	margin: 0 auto;
}
.preview-icon-wrapper svg {
	width: 48px;
	height: 48px;
	fill: currentColor;
}
</style>
