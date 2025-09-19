<template>
	<span v-html="html"></span>
</template>
<script lang="ts" setup>
import { computed } from 'vue'

const props = defineProps({
	text: {
		type: String,
		default: ''
	},
	keywords: {
		type: Array,
		default: []
	},
	highlightClass: {
		type: String,
		default: ''
	}
})
function escapeRegExp(string: string) {
	return string ? string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : string // 转义正则表达式中的特殊字符
}
const html = computed(() => {
	const escapedKeywords = props.keywords.map((keyword) => escapeRegExp(keyword))

	return props.text.replace(new RegExp(escapedKeywords.join('|'), 'g'), (match) => {
		return `<span class="${props.highlightClass}">${match}</span>`
	})
})
</script>
