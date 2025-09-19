<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAttrs } from 'vue'
defineProps<{
	title?: string
}>()
const attrs = useAttrs()
const router = useRouter()
const handleBack = () => {
	if (attrs['onBack']) {
		if (typeof attrs['onBack'] === 'function') {
			attrs['onBack']()
		}
	} else {
		router.go(-1)
	}
}
</script>
<template>
	<div class="flex items-center py-[11px]">
		<div @click="handleBack" src="@/assets/img/common/back.svg" class="mr-[16px] cursor-pointer">
			<svg
				class="stroke-text-tertiary hover:stroke-text-primary transition-all transition-300"
				width="21"
				height="20"
				viewBox="0 0 21 20"
				fill="none"
				xmlns="http://www.w3.org/2000/svg">
				<g id="Phosphoricons line" clip-path="url(#clip0_9971_3670)">
					<path
						id="Vector"
						d="M17.375 10H3.625"
						stroke-width="1.66667"
						stroke-linecap="round"
						stroke-linejoin="round" />
					<path
						id="Vector_2"
						d="M9.25 4.375L3.625 10L9.25 15.625"
						stroke-width="1.66667"
						stroke-linecap="round"
						stroke-linejoin="round" />
				</g>
				<defs>
					<clipPath id="clip0_9971_3670">
						<rect width="20" height="20" fill="white" transform="translate(0.5)" />
					</clipPath>
				</defs>
			</svg>
		</div>
		<slot name="title" v-if="$slots.title"></slot>
		<div v-else class="flex-1 text-text-primary text-style-body-500">{{ title }}</div>
		<div>
			<slot name="right"></slot>
		</div>
	</div>
</template>
