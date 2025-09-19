<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAttrs } from 'vue'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
defineProps({
	title: {
		type: String
	},
	isH5: {
		type: Boolean,
		default: false
	}
})
const attrs = useAttrs()
const router = useRouter()
const handleBack = () => {
	if (attrs['onBack']) {
		if (typeof attrs['onBack'] === 'function') {
			attrs['onBack']()
		}
	} else {
		if (window.history.length > 1) {
			router.go(-1)
		} else {
			router.push('/')
		}
	}
}
</script>
<template>
	<div
		v-if="!isH5"
		v-bind="$attrs"
		class="flex items-center web:py-[24px] pd:py-[12px] ph:py-[12px] ph:border-b border-border-gutter ph:px-[16px] pd:px-[16px]"
		:class="$slots.center && 'relative'">
		<div
			@click="handleBack"
			src="@/assets/img/common/back.svg"
			class="web:mr-[16px] pd:mr-[16px] ph:mr-[12px] cursor-pointer relative z-[20]">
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
		<div
			v-else
			class="flex-1 relative z-[20]"
			:class="
				isWeb ? 'text-style-body-700 text-text-secondary' : 'text-style-body-500 text-text-primary'
			">
			{{ title }}
		</div>
		<slot name="center" />
		<div>
			<slot name="right"></slot>
		</div>
	</div>
	<div
		v-if="isH5"
		class="bg-background-tooltip rounded-[999px] px-2 py-[2px] inline-flex"
		@click="handleBack">
		<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
			<g clip-path="url(#clip0_33020_156733)">
				<path
					d="M16.875 10H3.125"
					stroke="white"
					stroke-width="1.66667"
					stroke-linecap="round"
					stroke-linejoin="round" />
				<path
					d="M8.75 4.375L3.125 10L8.75 15.625"
					stroke="white"
					stroke-width="1.66667"
					stroke-linecap="round"
					stroke-linejoin="round" />
			</g>
			<defs>
				<clipPath id="clip0_33020_156733">
					<rect width="20" height="20" rx="10" fill="white" />
				</clipPath>
			</defs>
		</svg>
	</div>
</template>
