<template>
	<div class="">
		<div class="text-text-tertiary text-style-small-400">{{ title }}</div>
		<div
			class="my-[8px] h-[40px] rounded-full flex justify-between items-center px-[8px] bg-background-input">
			<base-image src="minus.svg" @click="onMinus"></base-image>
			<div class="text-style-medium-500 text-text-primary">{{ modelValue }}x</div>
			<base-image src="plus.svg" @click="onPlus"></base-image>
		</div>
		<div class="relative">
			<n-slider
				style="color: var(--color-text-primary); font-size: 10px; line-height: 12px"
				:value="modelValue"
				:step="step"
				:min="min"
				:max="max"
				:marks="marks"
				:tooltip="false"
				class="custom-slider"
				@update:value="onSliderChange">
				<template #thumb>
					<base-icon name="slider" :size="12"></base-icon>
				</template>
			</n-slider>
		</div>
	</div>
</template>

<script setup lang="ts">
import BaseIcon from '@/components/base/icon/index.vue'
import BaseImage from '@/components/base/image/index.vue'
import { onMounted, watch, computed } from 'vue'
import { useI18n } from 'vue-i18n'
const { locale, t } = useI18n()
const props = defineProps({
	modelValue: {
		type: Number,
		required: true
	},
	title: {
		type: String,
		default: ''
	},
	step: {
		type: Number,
		default: 1
	},
	min: {
		type: Number,
		default: 1
	},
	max: {
		type: Number,
		default: 1
	}
})
const emits = defineEmits(['update:modelValue'])

const onMinus = () => {
	if (props.modelValue - props.step >= props.min) {
		emits('update:modelValue', props.modelValue - props.step)
	}
}

const onPlus = () => {
	if (props.modelValue + props.step <= props.max) {
		emits('update:modelValue', props.modelValue + props.step)
	}
}
const marks = computed(() => {
	let obj = <any>{}
	obj[props.min] = props.min + 'x'
	obj[Math.floor(props.max / 5)] = Math.floor(props.max / 5) + 'x'
	obj[Math.floor((props.max / 5) * 2)] = Math.floor((props.max / 5) * 2) + 'x'
	obj[Math.floor((props.max / 5) * 3)] = Math.floor((props.max / 5) * 3) + 'x'
	obj[Math.floor((props.max / 5) * 4)] = Math.floor((props.max / 5) * 4) + 'x'
	obj[props.max] = props.max + 'x'
	return obj
})
const onSliderChange = (val: number) => {
	emits('update:modelValue', val)
}

watch(
	() => locale.value,
	() => (props.title = t(`pay.text10`))
)
onMounted(() => {
	props.title = t(`pay.text10`)
})
</script>
<style lang="scss" scoped>
.custom-slider {
	:deep(.n-slider-handles) {
		height: 2px !important;
	}
	:deep(.n-slider-rail) {
		height: 2px !important;
	}
	:deep(.n-slider-rail) {
		background: var(--color-border-subtle);
	}
	padding: 0 4px;
	margin: 8px 0 16px 0;
	:deep(.n-slider-dot--active) {
		background-color: var(--color-text-primary);
	}
	:deep(.n-slider-marks) {
		top: 8px !important;
		margin-right: 8px;
	}
	:deep(.n-slider-dot) {
		background-color: var(--n-dot-color) !important;
	}
}
</style>
