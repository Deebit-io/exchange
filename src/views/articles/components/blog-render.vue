<template>
	<div class="mx-auto">
		<div v-html="updatedHtmlContent" class="dynamic-content"></div>
	</div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'

const props = defineProps({
	htmlContent: {
		type: String,
		default: ''
	}
})
const emit = defineEmits(['getHeading'])

const headings = ref<any>([]) // Store extracted headings with their respective IDs
watch(headings, () => {
	emit('getHeading', headings.value)
})
const updatedHtmlContent = ref()

const extractHeadings = async () => {
	headings.value = [] // Clear previous headings
	// Create a temporary div element to modify the HTML content
	const tempDiv = document.createElement('div')
	tempDiv.innerHTML = props.htmlContent // Load the HTML content

	// Find all h1, h2, and h3 elements within the temporary div
	const headingElements = tempDiv.querySelectorAll('h1, h2, h3')

	headingElements.forEach((heading: any, index) => {
		// Extract the clean text content (without nested tags)
		const headingText = heading.textContent.trim()
		// Generate a unique id based on the heading tag and index
		const headingId = generateId(headingText, index, heading.tagName.toLowerCase())

		// Assign the id to the heading element (if it's h1, h2, or h3)
		heading.setAttribute('id', headingId)
		heading.classList.add('text-style-h-4-700', 'text-text-primary', 'mt-6', 'mb-3') // Adds the class

		// Push the heading text and id into the array of objects
		headings.value.push({
			title: headingText,
			id: headingId
		})
	})
	// Update the modified HTML with IDs back into the updatedHtmlContent ref
	updatedHtmlContent.value = tempDiv.innerHTML
	updatedHtmlContent.value = updatedHtmlContent.value
		.replace(/<p>/g, '<p class="py-[2px]">')
		.replace(/<a>/g, '<p class="hover:cursor-pointer text-link-default">')
		.replace(/<img>/g, '<img class="w-[768px] mb-4 mt-4">')
}

// Function to generate a unique id based on the heading text
const generateId = (text: string, index: number, tag: string) => {
	return (
		tag +
		'-' +
		text
			.toLowerCase()
			.replace(/\s+/g, '-') // Replace spaces with hyphens
			.replace(/[^\w-]+/g, '') // Remove non-word characters
			.substring(0, 30) +
		'-' +
		index
	) // Limit to 30 characters and add index for uniqueness
}

extractHeadings()
watch(
	() => props.htmlContent,
	(val) => {
		val && extractHeadings()
	}
)
</script>

<style lang="scss" scoped>
.dynamic-content {
	:deep(*) {
		background: transparent !important;
	}
	:deep(span) {
		color: var(--color-text-primary) !important;
	}
	:deep(a) {
		color: var(--color-link-default) !important;
	}
}
</style>
