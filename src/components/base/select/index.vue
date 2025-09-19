<template>
	<div ref="target" class="base-select" :style="{ width }">
		<div class="flex justify-between text-style-medium-400 mb-[4px]" v-if="title || subtitle">
			<div class="text-text-primary">{{ title }}</div>
			<div class="text-primary">{{ subtitle }}</div>
		</div>
		<div class="relative overflow-visible">
			<div
				class="flex justify-between items-center bg-background-input border transition-all text-text-primary rounded-full"
				:class="[sizeClass, borderClass]"
				@click="_show = !_show">
				<p class="text-style-medium-500">{{ text }}</p>
				<base-icon
					name="down"
					class="text-text-tertiary text-sm duration-300"
					:size="10"
					:class="{
						'rotate-180': _show
					}"></base-icon>
			</div>
			<transition
				v-if="!disabled"
				enter-active-class="animate__animated animate__fadeIn"
				leave-active-class="animate__animated animate__fadeOut">
				<div
					v-show="_show"
					:class="selectContentContainerClass"
					class="absolute z-[1] -bottom-[4px] rounded translate-y-full bg-background-tertiary w-full border border-border-strong shadow text-left">
					<div
						v-for="item in options"
						:key="item.id"
						class="flex items-center cursor-pointer hover:bg-border-strong"
						:class="[sizeClass, item.id === modelValue ? 'text-primary' : 'text-text-primary']"
						@click="onSelect(item.id)">
						{{ item.text }}
					</div>
				</div>
			</transition>
		</div>
	</div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { onClickOutside } from '@vueuse/core'

export interface DropdownType {
	id: string | number
	text: string
}

const props = defineProps({
	modelValue: {
		type: [String, Number],
		required: true
	},
	width: {
		type: String,
		default: '240px'
	},
	size: {
		type: String,
		default: ''
	},
	title: {
		type: String,
		default: ''
	},
	subtitle: {
		type: String,
		default: ''
	},
	options: {
		type: Array<DropdownType>,
		default: () => []
	},
	show: {
		type: Boolean,
		default: false
	},
	disabled: {
		type: Boolean,
		default: false
	},
	selectContentContainerClass: {
		type: String,
		default: ''
	}
})

const emits = defineEmits(['update:modelValue', 'select', 'update:show'])

const sizeClass = computed(() => {
	if (props.size === 'large') {
		return 'h-[48px] px-[12px] text-[14px]'
	} else if (props.size === 'small') {
		return 'h-[32px] px-[8px] text-[12px]'
	} else {
		return 'h-[40px] px-[10px] text-[14px]'
	}
})

const borderClass = computed(() => {
	if (_show.value) {
		return 'border-border-input'
	} else {
		return 'border-border-strong'
	}
})

const _show = ref(false)

const target = ref(null)

const text = computed(() => {
	if (props.options.length) {
		return props.options.find((item) => item.id === props.modelValue)?.text
	}
	return ''
})

const onSelect = (val: string | number) => {
	emits('update:modelValue', val)
	emits('select', val)
	onClose()
}

const onClose = () => {
	if (_show.value) {
		_show.value = false
	}
}

watch(
	() => _show.value,
	(val) => emits('update:show', val)
)

onClickOutside(target, () => onClose())
</script>
