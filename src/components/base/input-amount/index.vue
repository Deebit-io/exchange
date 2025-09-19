<template>
	<base-popover
		trigger="hover"
		placement="top-end"
		:tipShow="false"
		:show="!!popoverText && _focus">
		<template #trigger>
			<div>
				<div
					class="base-input-amount flex items-center rounded-full border transition-all"
					:class="[
						borderClass,
						sizeClass,
						disabled ? 'bg-background-input  cursor-not-allowed' : 'bg-background-input',
						error ? 'border-text-error' : 'border-background-input'
					]"
					:style="{ width }">
					<div
						class="mr-[8px]"
						:class="[disabled ? 'text-text-disabled' : 'text-text-tertiary']"
						v-if="title">
						{{ title }}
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
					<base-dropdown
						v-if="currencyList.length"
						:modelValue="currency"
						:options="currencyList"
						:popoverContainerClass="popoverContainerClass"
						:width="dropWidth"
						v-slot="{ data }"
						@select="onCurrencyChange">
						<div class="ml-[8px] flex items-center cursor-pointer text-text-primary">
							<div>
								{{ data?.text }}
							</div>
							<base-icon name="down-2" class="ml-[5px]"></base-icon>
						</div>
					</base-dropdown>
					<div
						v-else
						class="ml-[8px]"
						:class="[disabled ? 'text-text-disabled' : 'text-text-primary']">
						{{ currency }}
					</div>
					<div
						v-if="rigthBtn"
						class="w-[1px] h-[20px] rounded-[9px] border border-border-subtle mx-[8px]"></div>
					<div
						v-if="rigthBtn"
						@click="onRightClick"
						class="text-style-medium-400 text-link-default cursor-pointer">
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
		type: String,
		required: true
	},
	width: {
		type: String,
		default: '200px'
	},
	dropWidth: {
		type: String,
		default: '80px'
	},
	size: {
		type: String,
		default: ''
	},
	title: {
		type: String,
		default: ''
	},
	currency: {
		type: String,
		default: ''
	},
	currencyList: {
		type: Array<any>,
		default: () => []
	},
	popoverText: {
		type: String,
		default: ''
	},
	popoverContainerClass: {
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
	}
})

const emits = defineEmits([
	'update:modelValue',
	'update:currency',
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
		return 'h-[40px] px-[8px] text-[14px]'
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
		let len: any = 0
		if (key === '.' && value?.indexOf('.') !== -1) {
			flag = true
		}
		// 不输入小数点
		if (props.adecimalFix === 0 && key === '.') {
			flag = true
		}
		const arr = value?.split('.')
		// 校验鼠标的小数点后面 鼠标焦点
		if (arr!.length > 1) {
			const iFocusS: any = inputRef.value?.selectionStart
			len = value?.length
			const staFu: any = arr![0].length + 1
			if (staFu < iFocusS && iFocusS <= len) {
				if (arr![1].length >= props.adecimalFix) {
					flag = true
				}
			}
		}
	} else {
		flag = true
	}

	if (flag) {
		event.preventDefault()
	}
}

const onInput = (event: any) => {
	const value = event.target.value
	let filteredValue = value.replace(/[^0-9.]/g, '') // 移除非数字和小数点的字符

	filteredValue = filteredValue.replace(/^(0\d+)/, function (s) {
		return s.slice(1)
	}) // 以0开头的数字，移除开头的0
	// 如果包含多个小数点，保留第一个小数点，移除其他小数点
	const dotIndex = filteredValue.indexOf('.')
	if (dotIndex !== -1) {
		filteredValue =
			filteredValue.slice(0, dotIndex + 1) + filteredValue.slice(dotIndex + 1).replace(/\./g, '')
	}
	// 如果包含小数点，根据props.adecimalFix限制小数点后的精度
	if (filteredValue.includes('.')) {
		if (props.adecimalFix === 0) {
			// 如果不允许输入小数，移除小数点
			filteredValue = filteredValue.split('.')[0]
		} else {
			const parts = filteredValue.split('.')
			const integerPart = parts[0]
			let decimalPart = parts[1]

			// 限制小数位数
			if (decimalPart.length > props.adecimalFix) {
				decimalPart = decimalPart.slice(0, props.adecimalFix)
			}
			filteredValue = `${integerPart}.${decimalPart}`
		}
	}

	event.target.value = filteredValue // 同步输入框展示
	emits('update:modelValue', filteredValue) // 同步组件参数
}
const onRightClick = () => {
	emits('update:rightClick')
}
const onCurrencyChange = (val: any) => emits('update:currency', val.id)
</script>
