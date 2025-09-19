<template>
	<div class="base-input" :style="{ width }">
		<div class="flex justify-between text-style-medium-400">
			<div class="text-text-primary" :class="titleClass">{{ title }}</div>
			<div
				class="text-link-default cursor-pointer hover:text-link-hover"
				:class="subtitleClass"
				@click="subOnClick">
				{{ subtitle }}
			</div>
		</div>
		<div
			class="flex items-center border transition-all relative"
			:class="[
				sizeClass,
				borderClass,
				inputClass,
				title ? 'mt-1' : '',
				error || tip ? 'mb-1' : '',
				computedType !== 'textarea' ? 'rounded-full' : 'rounded'
			]">
			<base-icon
				v-if="search"
				size="20"
				name="search"
				:class="iconClass"
				class="text-text-disabled mr-1 !cursor-default"
				@click.stop="handleInputFocus"></base-icon>
			<input
				v-if="computedType !== 'textarea'"
				ref="inputRef"
				class="flex-1 w-1 bg-transparent outline-none text-text-primary inputText pl-[16px]"
				:class="[inputFontClass, prCLass]"
				:type="computedType"
				:value="modelValue"
				:maxlength="maxlength"
				:name="modelValue"
				:placeholder="placeholder"
				autocomplete="new-password"
				v-bind="$attrs"
				@focus.stop.prevent="onFocus"
				@blur="onBlur"
				@keydown="onKeydown"
				@input="onChange" />
			<textarea
				v-else
				class="flex-1 w-1 bg-transparent outline-none text-text-primary text-style-medium-500 resize-none h-full relative"
				:placeholder="placeholder ? placeholder : t('utils.txt9')"
				rows="3"
				:type="computedType"
				:value="modelValue"
				:maxlength="maxlength"
				v-bind="$attrs"
				@focus="onFocus"
				@blur="onBlur"
				@keydown="onKeydown"
				@input="onChange"></textarea>

			<input
				v-if="!needAutoComplete"
				:value="modelValue"
				autocomplete="new-password"
				type="text"
				tabindex="100"
				class="w-[0] h-[0] overflow-hidden" />
			<input
				v-if="!needAutoComplete && showPwd"
				:value="modelValue"
				autocomplete="off"
				type="password"
				tabindex="101"
				class="w-[0] h-[0] overflow-hidden" />
			<span
				v-if="modelValue && showLength"
				class="absolute bottom-[8px]"
				:class="clearable ? 'right-[32px]' : 'right-[8px]'">
				{{ modelValue.length }} / {{ $props.maxlength }}
			</span>
			<base-icon
				v-show="clearable && modelValue"
				name="clear"
				:class="passwordIcon ? 'mr-[4px]' : 'mr'"
				:size="24"
				@click.stop.prevent="onClear"></base-icon>
			<base-icon
				v-if="passwordIcon"
				class="my-[14px] mr-[16px]"
				:name="passwordIcon"
				:size="24"
				@click.stop="passVisiable = !passVisiable"></base-icon>
			<span v-if="appendFix">
				{{ appendFix }}
			</span>
		</div>
		<div class="m-h-[16px] text-style-medium-400" v-show="error || tip">
			<div v-if="error" class="text-text-error flex items-center">
				<base-icon name="login/input-error" :size="20" class="mr-[4px]"></base-icon>
				{{ error }}
			</div>
			<div v-else-if="tip" class="text-text-tertiary">{{ tip }}</div>
		</div>
	</div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const props = defineProps({
	modelValue: {
		type: String,
		required: true
	},
	width: {
		type: String,
		default: '240px'
	},
	type: {
		type: String,
		default: ''
	},
	maxlength: {
		type: Number,
		default: 50
	},
	size: {
		type: String,
		default: ''
	},
	title: {
		type: String,
		default: ''
	},
	titleClass: {
		type: String,
		default: ''
	},
	subtitleClass: {
		type: String,
		default: ''
	},
	inputClass: {
		type: String,
		default: 'bg-background-input'
	},
	inputFontClass: {
		type: String,
		default: 'text-style-body-500'
	},
	subtitle: {
		type: String,
		default: ''
	},
	error: {
		type: String,
		default: ''
	},
	tip: {
		type: String,
		default: ''
	},
	clearable: {
		type: Boolean,
		default: true
	},
	search: {
		type: Boolean,
		default: true
	},
	trim: {
		type: Boolean,
		default: true
	},
	showLength: {
		type: Boolean,
		default: false
	},
	placeholder: {
		type: String,
		default: ''
	},
	adecimalFix: {
		type: Number,
		default: -1
	},
	appendFix: {
		type: String,
		default: ''
	},
	iconClass: {
		type: String,
		default: ''
	},
	needAutoComplete: {
		type: Boolean,
		default: false
	},
	needFocus: {
		type: Boolean,
		defalut: false
	},
	showPwd: {
		type: Boolean,
		defalut: true
	},
	// 是否校验中文
	isZh: {
		type: Boolean,
		default: false
	}
})
const emits = defineEmits(['update:modelValue', 'update:focus', 'update:blur', 'subClick'])

const inputRef = ref()
const _focus = ref(false)
const handleInputFocus = () => {
	inputRef.value.focus()
}

const onFocus = () => {
	_focus.value = true
	emits('update:focus', true)
}
const subOnClick = () => {
	emits('subClick')
}
const onBlur = () => {
	_focus.value = false
	emits('update:blur', false)
}

const sizeClass = computed(() => {
	if (props.size === 'large') {
		return 'h-[48px] px-[12px] text-[14px]'
	} else if (props.size === 'small') {
		return 'h-[32px] px-[8px] text-[12px]'
	} else if (props.size === 'textarea') {
		return 'h-[128px] px-[8px] py-[10px] text-[14px]'
	} else {
		return 'h-[40px] px-[8px] text-[14px]'
	}
})

const borderClass = computed(() => {
	if (props.error) {
		return 'border-text-error'
	} else if (_focus.value) {
		return 'border-border-input'
	} else {
		return 'border-border-strong'
	}
})

// const prCLass = computed(() => {
// 	if (props.showLength) {
// 		return 'pr-[54px]'
// 	}
// })
const prCLass = computed(() => (props.showLength ? 'pr-[54px]' : ''))

const computedType = computed(() => {
	if (props.type === 'password') {
		return passVisiable.value ? 'text' : 'password'
	}
	return props.type
})

const passVisiable = ref(false)

const passwordIcon = computed(() => {
	if (props.type === 'password') {
		return passVisiable.value ? 'open-eyes' : 'close-eyes'
	}
	return ''
})

const onChange = (event: any) => {
	let value = event.target.value

	// 只去除开头的空格
	if (props.trim) {
		value = value.replace(/^\s+/, '')
	}
	// 禁止输入中文
	if (props.isZh) {
		value = value.replace(/[\u4e00-\u9fa5]/g, '')
	}
	// 更新处理后的值
	event.target.value = value
	emits('update:modelValue', value)
}

const onClear = () => {
	emits('update:modelValue', '')
}
const onKeydown = (event: KeyboardEvent) => {
	if (props.adecimalFix >= 0) {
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
}
onMounted(() => {
	if (props.needFocus) {
		handleInputFocus()
	}
})
// 获得焦点
defineExpose({
	focus: handleInputFocus
})
</script>
<style lang="scss" scoped>
input::placeholder {
	color: var(--color-text-disabled);
}
textarea::placeholder {
	color: var(--color-text-disabled);
}
.inputText {
	-webkit-text-security: none !important;
}
</style>
