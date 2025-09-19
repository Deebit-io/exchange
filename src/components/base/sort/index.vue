<template>
	<div class="base-sort inline-flex items-center cursor-pointer select-none" @click="onClick">
		<div
			class="text-text-tertiary"
			:class="[isWeb ? 'text-style-small-400' : 'text-style-small-2-400']">
			{{ title }}
		</div>
		<base-image class="ml-1 w-3 h-3" :src="`sort/${img}.svg`"></base-image>
	</div>
</template>

<script setup lang="ts">
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
import BaseImage from '@/components/base/image/index.vue'
import { computed } from 'vue'
const props = defineProps({
	title: {
		type: String,
		default: ''
	},
	modelValue: {
		type: String,
		default: ''
	}
})

const emits = defineEmits(['update:modelValue'])

const img = computed(() => {
	return props.modelValue ? `${theme.value}_${props.modelValue}` : 'none'
})

const onClick = () => {
	if (props.modelValue === '') {
		emits('update:modelValue', 'down')
	} else if (props.modelValue === 'down') {
		emits('update:modelValue', 'up')
	} else {
		emits('update:modelValue', '')
	}
}
</script>
