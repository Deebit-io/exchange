<template>
	<div>
		<div
			class="base-input-amount flex items-center rounded border transition-all"
			:class="[
				borderClass,
				sizeClass,
				disabled ? 'bg-background-input  cursor-not-allowed' : 'bg-background-primary',
				error ? 'border-text-error' : 'border-border-strong'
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
				class="flex-1 w-1 bg-transparent outline-none text-style-medium-500 placeholder:text-text-disabled placeholder:text-style-medium-400"
				:value="modelValue"
				:placeholder="placeholder"
				v-bind="$attrs"
				:disabled="disabled"
				@focus="onFocus"
				@blur="onBlur"
				@keydown="onKeydown"
				@input="onInput" />
			<div class="h-[14px] w-[1px] mx-[12px] rounded-[9px] border-r border-border-subtle"></div>
			<div v-if="isWeb">
				<base-dropdown
					v-if="currencyList.length"
					search
					type="hover"
					:showIcon="true"
					popoverContainerClass="!bottom-0 -right-[10px] pt-3"
					:modelValue="currency"
					:options="currencyList"
					:width="width"
					v-slot="{ data }"
					@update:show="onDropdownChange"
					@select="onCurrencyChange">
					<div class="flex items-center cursor-pointer text-text-primary">
						<div class="flex items-center text-style-medium-500">
							<img :src="data?.icon" alt="" class="rounded-full h-[20px] w-[20px] mr-[8px]" />
							{{ data?.text }}
						</div>
						<base-icon
							:class="[
								showDropdown
									? 'transition-transform duration-300  rotate-180'
									: 'transition-transform duration-300'
							]"
							name="down-arrow"
							color="text-text-primary"
							:size="24"></base-icon>
					</div>
				</base-dropdown>
				<div
					v-else
					class="ml-[8px]"
					:class="[disabled ? 'text-text-disabled' : 'text-text-primary']">
					{{ currency }}
				</div>
			</div>
			<div
				v-else
				@click="showCurrencyDrawer = true"
				class="ml-[8px] flex items-center cursor-pointetext-text-primary">
				<div class="flex items-center">
					<img
						:src="currencyList.find((item) => item.text === currency)?.icon"
						alt=""
						class="rounded-full h-6 w-6 mr-2" />
					{{ currency }}
				</div>
				<base-icon
					:name="showDropdown ? 'header/arrow-up-icon' : 'header/arrow-down-icon'"
					class="ml-[5px]"></base-icon>
			</div>
			<div
				v-if="rigthBtn"
				@click="onRightClick"
				class="text-style-medium-400 text-link-default ml-[16px] cursor-pointer">
				{{ rigthBtn }}
			</div>
		</div>
		<div v-if="error && error !== 'noShowTip'" class="text-text-error text-style-small-400 mt-1">
			{{ error }}
		</div>
	</div>
	<n-drawer
		v-if="!isWeb"
		v-model:show="showCurrencyDrawer"
		width="100%"
		placement="bottom"
		height="760px"
		class="border border-solid border-t border-border-subtle !rounded-t-[8px] bg-background-primary">
		<n-drawer-content class="py-0 px-0">
			<div>
				<div class="flex justify-between items-center pb-[16px]">
					<h5 class="text-style-h-5-700">{{ $t('c2c.text65') }}</h5>
					<base-icon
						@click="showCurrencyDrawer = false"
						class="text-text-tertiary"
						:size="24"
						name="header/close-drawer-icon"></base-icon>
				</div>
				<div class="pt-[16px] pb-[20px]">
					<div
						class="h-[40px] pl-[12px] flex items-center rounded-[4px] bg-background-input border border-border-strong">
						<base-icon name="search" :size="20" class="text-text-tertiary"></base-icon>
						<input
							class="ml-[4px] flex-1 w-1 bg-transparent outline-none text-text-primary text-style-medium-500"
							:placeholder="$t('sfutures.text154')"
							@input="onSerach"
							type="text" />
					</div>
				</div>
				<div
					v-for="(item, index) in showCurrencyList"
					:key="index"
					@click="onCurrencyChange(item)"
					class="flex justify-between items-center py-[10px]">
					<div class="flex items-center">
						<img :src="item.icon" alt="" class="w-[24px] h-[24px] rounded-full" />
						<span class="text-style-body-400 text-text-primary ml-[12px]">{{ item.text }}</span>
					</div>
					<base-icon
						v-if="currency === item.text"
						class="text-text-brand"
						fillClass="text-text-primary"
						:size="24"
						name="header/lang-selected-icon"></base-icon>
				</div>
			</div>
		</n-drawer-content>
	</n-drawer>
</template>

<script lang="ts" setup>
import BaseIcon from '../icon/index.vue'
import BaseDropdown from '../dropdown/index.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { ref, computed, watch } from 'vue'
const { isWeb } = useWindowResize()

const props = defineProps({
	modelValue: {
		type: String,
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
	placeholder: {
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
const showCurrencyDrawer = ref(false)
const showCurrencyList = ref<any[]>([])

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

const onBlur = (event: any) => {
	_focus.value = false
	emits('update:blur', false)
	emits('update:modelValue', event.target.value)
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

const onInput = (event: any) => {}
const onRightClick = () => {
	emits('update:rightClick')
}
const onCurrencyChange = (val: any) => {
	emits('update:currency', val.id)
	showCurrencyDrawer.value = false
}

const showDropdown = ref(false)
const onDropdownChange = (val: any) => {
	showDropdown.value = val
}

const onSerach = (event: any) => {
	const arr = props.currencyList.filter((item: any) =>
		item.text.toLocaleUpperCase().includes(event.target.value.toLocaleUpperCase())
	)
	showCurrencyList.value = arr
}

watch(
	() => props.currencyList,
	() => {
		showCurrencyList.value = props.currencyList
	},
	{
		immediate: true
	}
)
</script>
