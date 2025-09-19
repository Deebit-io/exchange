<template>
	<div class="base-input" :style="{ width }">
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
				class="flex-1 w-1 bg-transparent outline-none text-text-primary inputText pl-[10px]"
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
				@keydown="onKeydown($event)"
				@input="onChange" />

			<span
				v-if="modelValue && showLength"
				class="absolute bottom-[8px]"
				:class="clearable ? 'right-[28px]' : 'right-[8px]'">
				{{ modelValue.length }} / {{ $props.maxlength }}
			</span>
			<base-icon
				v-show="clearable && modelValue"
				name="clear"
				class="mr-2"
				:size="26"
				@click.stop.prevent="onClear"
				v-if="clear"></base-icon>
			<base-icon
				v-if="passwordIcon"
				class="ml-1"
				:name="passwordIcon"
				@click.stop="passVisiable = !passVisiable"></base-icon>
			<router-link
				v-if="appendFix && isWeb"
				to="#"
				class="btn inline-block text-center px-[40px] h-[60px] bg-text-brand hover:bg-function-brand-hover py-[15px] flex items-center !text-always-white rounded-full cursor-pointer mx-auto"
				@click.prevent="submitClick">
				{{ appendFix }}
			</router-link>
		</div>
		<router-link
			v-if="!isWeb"
			to="#"
			class="isPh-btn inline-block text-center bg-text-brand hover:bg-function-brand-hover flex items-center !text-always-white rounded-full cursor-pointer mx-auto"
			@click.prevent="submitClick">
			{{ appendFix }}
		</router-link>
		<!-- <div class="m-h-[16px] text-style-small-400" v-show="error || tip">
			<div v-if="error" class="text-text-error">{{ error }}</div>
			<div v-else-if="tip" class="text-text-tertiary">{{ tip }}</div>
		</div> -->
	</div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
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
	isWeb: {
		type: Boolean,
		default: true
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
	inputClass: {
		type: String,
		default: 'bg-background-input'
	},
	inputFontClass: {
		type: String,
		default: 'text-style-medium-500'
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
	},
	clear: {
		type: Boolean,
		default: true
	}
})
const router = useRouter()
const emits = defineEmits(['update:modelValue', 'update:focus', 'update:blur', 'subClick'])

const inputRef = ref()
const _focus = ref(false)
const handleInputFocus = () => {
	inputRef.value.focus()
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

const prCLass = computed(() => {
	if (props.showLength) {
		return 'pr-[54px]'
	}
})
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

const onFocus = () => {
	_focus.value = true
	emits('update:focus', true)
}

const onBlur = () => {
	_focus.value = false
	emits('update:blur', false)
}
const onChange = (event: any) => {
	let value = event.target.value

	// 去除前后空格
	value = value.trim()

	// 如果需要禁止中文
	if (props.isZh) {
		value = value.replace(/[\u4e00-\u9fa5]/g, '')
	}

	// 赋值回输入框（防止用户粘贴空格）
	event.target.value = value

	// 派发更新事件
	emits('update:modelValue', value)
}

const onClear = () => {
	emits('update:modelValue', '')
}
const onKeydown = (event: KeyboardEvent) => {
	if (event.key === 'Enter') {
		submitClick()
	}
}
onMounted(() => {
	if (props.needFocus) {
		handleInputFocus()
	}
})

// 确认按钮
let submitClick = () => {
	// 将邮箱号带往注册页面
	router.push({
		name: 'registerIndex',
		query: {
			stop: 1,
			email: props.modelValue
		}
	})
}
</script>
<style lang="scss" scoped>
.btn {
	font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
	font-size: 18px;
	font-style: normal;
	font-weight: 600;
	line-height: 24px;
}

.isPh-btn {
	width: 200px;
	margin: 32px auto;
	display: flex;
	height: 48px;
	min-width: 200px;
	padding: 0px 40px;
	justify-content: center;
	align-items: center;
	gap: 10px;
	border-radius: 100px;
	text-align: center;

	font-family: 'Roboto', 'HarmonyOS Sans SC Medium', 'Arial', sans-serif;
	font-size: 16px;
	font-style: normal;
	font-weight: 600;
	line-height: 24px;
}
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
