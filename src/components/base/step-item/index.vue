<template>
	<div class="base-step-item flex relative">
		<div
			v-if="value < total!"
			class="absolute z-[0] left-[11px] bottom-0 w-[2px] h-[calc(100%-16px)] border-r border-dashed"
			:class="
				value < props.step! ? 'border-background-inverse-primary' : 'border-border-strong'
			"></div>
		<div class="h-full flex items-center z-[1]">
			<div
				v-if="!isChecked"
				class="w-[24px] h-[24px] rounded-full flex justify-center items-center text-text-tertiary bg-border-strong text-style-medium-700"
				:class="customClass">
				{{ value }}
			</div>
			<BaseIcon
				v-if="isChecked"
				:size="24"
				name="pay/circleCheck"
				fillClass="bg-background-inverse-primary" />
		</div>
		<h5
			class="flex-1"
			:class="[isWeb ? 'text-style-h-5-700 ml-[40px]' : 'text-style-body-500 ml-[8px]']">
			<div :class="isActive ? 'text-text-primary' : 'text-text-disabled'">{{ title }}</div>
			<div class="pb-[40px]">
				<div>
					<slot name="alwayItem"></slot>
				</div>
				<div v-if="value === props.step">
					<slot name="formData"></slot>
				</div>
				<div v-else>
					<slot name="content"></slot>
				</div>
			</div>
		</h5>
	</div>
</template>

<script setup lang="ts">
import { inject, computed } from 'vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import BaseIcon from '@/components/base/icon/index.vue'
const { isWeb } = useWindowResize()
const props = defineProps({
	title: {
		type: String,
		default: ''
	},
	value: {
		type: Number,
		required: true
	},
	step: {
		type: Number,
		required: true
	},
	displayAll: {
		type: Boolean,
		default: false
	},
	isChecked: {
		type: Boolean,
		default: false
	},
	// custom step class
	customClass: {
		type: String,
		default: ''
	}
})
const total = inject<number>('total')

const isActive = computed(() => props.displayAll || props.step >= props.value)
</script>
