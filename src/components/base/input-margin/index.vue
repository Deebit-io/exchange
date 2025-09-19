<template>
	<base-popover
		trigger="hover"
		:tipShow="false"
		placement="top-end"
		:show="!!popoverText && _focus">
		<template #trigger>
			<div>
				<div
					class="base-input-amount flex items-center rounded border transition-all"
					:class="[
						borderClass,
						sizeClass,
						disabled ? 'bg-background-input  cursor-not-allowed' : 'bg-background-input',
						error ? 'border-text-error' : 'border-background-input'
					]"
					:style="{ width }">
					<base-dropdown
						v-if="typeList.length"
						:popoverContainerClass="popoverContainerClass"
						:modelValue="typeValue"
						:options="typeList"
						:width="`140px`"
						v-slot="{ data }"
						@select="onCurrencyChange">
						<div class="ml-[8px] flex items-center w-full cursor-pointer text-text-primary">
							<div class="w-45 pr-6">
								{{ data?.text }}
							</div>
							<base-icon
								name="down-arrow"
								color="var(--color-text-tertiary)"
								:size="18"></base-icon>
						</div>
					</base-dropdown>
					<div
						v-else
						class="ml-[8px] w-45"
						:class="[disabled ? 'text-text-disabled' : 'text-text-primary']">
						{{ typeValue }}
					</div>

					<input
						ref="inputRef"
						type="text"
						:class="[
							disabled ? 'text-text-disabled  cursor-not-allowed' : 'text-text-primary',
							alignClass
						]"
						class="flex-1 w-1 bg-transparent outline-none text-style-medium-500"
						:value="modelValue"
						v-bind="$attrs"
						:disabled="disabled"
						@focus="onFocus"
						@blur="onBlur"
						@keydown="onKeydown"
						@input="onInput" />
					<div @click="handleMAX" class="text-link-default cursor-pointer pl-1">MAX</div>
					<div
						v-if="rigthBtn"
						@click="onRightClick"
						class="text-style-medium-400 text-link-default ml-[16px] cursor-pointer">
						{{ rigthBtn }}
					</div>
				</div>
				<div
					v-if="error && error !== 'noShowTip'"
					class="text-text-error text-style-small-400 mt-1">
					{{ error }}
				</div>
			</div>
		</template>
		<span class="text-style-small-400">{{ popoverText }}</span>
	</base-popover>
</template>

<script lang="ts" setup>
import BaseIcon from '../icon/index.vue'
import BaseDropdown from '../dropdown/index.vue'
import BasePopover from '../popover/index.vue'
import { ref, computed } from 'vue'
const props = defineProps({
	modelValue: {
		type: String || Number,
		required: true
	},
	width: {
		type: String,
		default: '200px'
	},
	size: {
		type: String,
		default: ''
	},
	typeValue: {
		// 选择类型
		type: String,
		default: ''
	},
	typeList: {
		// 类型列表
		type: Array<any>,
		default: () => []
	},
	popoverContainerClass: {
		type: String,
		default: ''
	},
	popoverText: {
		type: String,
		default: ''
	},
	disabled: {
		type: Boolean,
		default: false
	},
	adecimalFix: {
		type: Number,
		default: 2
	},
	textAlign: {
		type: String,
		default: 'right'
	},
	error: {
		type: String,
		default: ''
	},
	rigthBtn: {
		type: String,
		default: ''
	},
	max: {
		type: Number,
		default: null
	}
})

const emits = defineEmits([
	'update:modelValue',
	'update:typeValue',
	'update:focus',
	'update:blur',
	'update:rightClick'
])

const _focus = ref(false)

const borderClass = computed(() => {
	if (_focus.value) {
		return '!border-border-input'
	}
})

const sizeClass = computed(() => {
	if (props.size === 'large') {
		return 'h-[48px] px-[12px] text-[14px]'
	} else if (props.size === 'small') {
		return 'h-[32px] px-[8px] text-[12px]'
	} else {
		return 'h-[40px] px-[10px] text-[14px]'
	}
})

const alignClass = computed(() => {
	if (props.textAlign === 'right') {
		return 'text-right'
	} else if (props.size === 'left') {
		return 'text-left'
	} else {
		return ''
	}
})

const onFocus = () => {
	_focus.value = true
	emits('update:focus', true)
}

const onBlur = () => {
	_focus.value = false
	emits('update:blur', false)
}

const inputRef = ref<HTMLInputElement | null>(null)

const onKeydown = (event: KeyboardEvent) => {
	const { key } = event
	if (['Backspace', 'ArrowLeft', 'ArrowRight'].includes(key)) {
		return
	}
	const value = inputRef.value?.value
	let flag = false

	if (/[\d.]/.test(key)) {
		if (key === '.' && value?.indexOf('.') !== -1) {
			flag = true
		}
		// 不输入小数点
		if (props.adecimalFix === 0 && key === '.') {
			flag = true
		}
		const arr = value?.split('.')
		if (arr!.length > 1 && arr![1].length >= props.adecimalFix) {
			flag = true
		}
	} else {
		flag = true
	}

	if (flag) {
		event.preventDefault()
	}
}

const onInput = (event: any) => emits('update:modelValue', event.target.value)
const onRightClick = () => {
	emits('update:rightClick')
}
const onCurrencyChange = (val: any) => {
	emits('update:modelValue', null)
	emits('update:typeValue', val.id)
}
const handleMAX = () => {
	if (!props.max) return null
	emits('update:modelValue', props.max)
}
</script>
