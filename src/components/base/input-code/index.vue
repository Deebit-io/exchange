<template>
	<div class="w-full base-input-code text-[14px] relative">
		<div class="flex justify-between text-style-medium-400">
			<div class="text-text-primary">{{ title || t('login.text13') }}</div>
			<div v-if="needRightTitle">
				<div
					v-if="(!noNeedCountDown && noNeedStartCountDown) || isCounting"
					class="text-link-default"
					:class="countDown > 0 ? 'cursor-not-allowed' : 'cursor-pointer hover:text-link-hover'"
					@click="onResend">
					{{ countDown > 0 ? `${countDown}${t(`login.text18`)}` : '' }} {{ t(`login.text14`) }}
				</div>
				<div
					v-if="!noNeedStartCountDown && !isCounting"
					class="text-link-default cursor-pointer hover:text-link-hover"
					@click="onResend">
					{{ t(`login.text15`) }}
				</div>
			</div>
			<div v-else-if="needPaste">
				<div class="text-link-default hover:text-link-hover cursor-pointer" @click="onPaste">
					{{ t(`login.text16`) }}
				</div>
			</div>
		</div>
		<div class="relative" v-click-outside="handleBlur">
			<div ref="inputListRef" class="my-[4px] flex w-full justify-between">
				<div
					v-for="index in 6"
					:key="index"
					v-bind:class="
						lightLineIndex + 1 === index ? 'border-border-input' : 'border-border-strong'
					"
					class="aaa w-[40px] h-[40px] rounded-[4px] bg-transparent border focus:border-border-input caret-border-input outline-none text-center text-[14px] text-text-primary transition-all"></div>
			</div>
			<div class="flex w-full justify-between absolute top-0 left-0">
				<div
					v-for="(item, index) in codeList"
					:key="index + '' + item"
					class="bbb w-[40px] h-[40px] bg-transparent text-center text-[14px] text-text-primary transition-all flex items-center justify-center">
					{{ item }}
				</div>
			</div>
			<input
				ref="codeInput"
				id="codeInput"
				autocomplete="off"
				:type="onlyNumber ? 'tel' : 'text'"
				class="bottom-0 absolute left-0 opacity-0 w-full text-transparent h-full invisible-input"
				maxlength="6"
				v-model="codeValue"
				@input="codeValueInput"
				@focus="handleFocus" />
		</div>
		<div v-if="error" class="text-text-error text-style-small-400 mt-1">
			{{ t(`login.text17`) }}
		</div>
		<div v-else class="text-text-tertiary text-style-small-400">
			<span v-if="showTarget && sendTarget">
				{{ sendTitle || t('login.text12') + ' ' + sendTarget }}
			</span>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { computed, ref, watch, onBeforeUnmount, onMounted } from 'vue'
import { countDownFn } from '@/hooks/useCountDown'
import { pasteText } from '@/utils'
import { useI18n } from 'vue-i18n'
import debounce from 'lodash-es/debounce'

const { t } = useI18n()

const props = defineProps({
	title: {
		type: String,
		default: ''
	},
	sendTitle: {
		type: String,
		default: ''
	},
	sendTarget: {
		type: String,
		default: ''
	},
	initCountDown: {
		type: Number,
		default: 60
	},
	error: {
		type: Boolean,
		default: false
	},
	noNeedCountDown: {
		type: Boolean,
		default: false
	},
	noNeedStartCountDown: {
		type: Boolean,
		default: true
	},
	needRightTitle: {
		type: Boolean,
		default: true
	},
	needPaste: {
		type: Boolean,
		default: false
	},
	clear: {
		type: Boolean,
		default: false
	},
	onlyNumber: {
		type: Boolean,
		default: false
	}
})
const codeValue = ref('')
const codeList = ref(['', '', '', '', '', ''])
const emits = defineEmits(['update:modelValue', 'update:countDown', 'complete', 'resend', 'focus'])

const { countDown, startCountDown, isCounting } = countDownFn()

const inputListRef = ref<HTMLInputElement>()
const codeInput = ref<HTMLInputElement | null>(null)
// const focusIndex = ref(-1)
const showTarget = ref(true)

let code: string

/**
 * 将长度为 n 的字符串转换成长度为 m 的数组
 * @param {string} str - 需要处理的字符串
 * @param {number} m - 目标数组的长度
 * @return {Array} - 转换后的数组
 */
const convertStringToArray = (str, m) => {
	let arr = str.split('') // 将字符串转换成字符数组
	if (m > arr.length) {
		// 如果 m > n，补齐空索引
		while (arr.length < m) {
			arr.push('')
		}
	} else if (m < arr.length) {
		// 如果 m < n，截取前 m 个字符
		arr = arr.slice(0, m)
	}
	return arr
}
const lightLineIndex = ref(0)

let isFirst = ref(true)
// 当前输入框输入到了第几位
let lightLineLeng = ref(0)
// 自定义指令，用于处理点击外部区域的事件
const clickOutside = {
	beforeMount(el, binding) {
		// 在元素上绑定一个事件监听器
		el.clickOutsideEvent = function (event) {
			// 判断点击事件是否发生在元素外部
			if (!(el === event.target || el.contains(event.target))) {
				// 如果是外部点击，则执行绑定的函数
				binding.value(event)
			}
		}
		// 在全局添加点击事件监听器
		document.addEventListener('click', el.clickOutsideEvent)
	},
	beforeUnmount(el) {
		// 在组件销毁前，移除事件监听器以避免内存泄漏
		document.removeEventListener('click', el.clickOutsideEvent)
	}
}

// 注册自定义指令
const vClickOutside = clickOutside

// 输入框失去焦点
const handleBlur = (event) => {
	// 移除输入框高亮
	isFirst.value = false
	lightLineIndex.value = 0
}
// 输入框获取焦点
const handleFocus = () => {
	emits('focus')
	if (lightLineLeng.value == 0) {
		// 如果输入框没东西，则全部高亮
		isFirst.value = true
	} else {
		isFirst.value = false
		// 获取输入框输入个数，用于高亮个数
		lightLineIndex.value = lightLineLeng.value
	}
}

onMounted(() => {
	codeInput.value?.focus()
})

// 确保在组件卸载前移除事件监听器
onBeforeUnmount(() => {
	// 这里其实指令内部已经处理了移除事件，这一步可省略，为了完整性保留
})

const codeValueInput = (event: KeyboardEvent) => {
	// 仅保留数字
	if (props.onlyNumber) codeValue.value = event?.target.value.replace(/\D/g, '')
	lightLineIndex.value = codeValue.value.split('').length
	// 保存输入框输入个数
	lightLineLeng.value = codeValue.value.split('').length

	if (lightLineLeng.value != 0) {
		isFirst.value = false
	} else {
		isFirst.value = true
	}
	if (codeValue.value.length >= 6) {
		setTimeout(() => {
			emits('complete', codeValue.value)
		}, 20)
	}
	codeList.value = convertStringToArray(codeValue.value, 6)
}
const onPaste = async () => {
	const pasteStr = await pasteText()
	code = pasteStr.substring(0, 6)
	codeValue.value = pasteStr
	code.split('').forEach((el, i) => {
		codeList.value[i] = el
	})
	emits('complete', code)
}

// 添加上防抖
const onResend = debounce(() => {
	if (countDown.value === 0 || countDown.value === 60) {
		try {
			showTarget.value = true
			emits('resend')
			startCountDown()
			codeList.value = ['', '', '', '', '', '']
		} catch (error) {}
	}
}, 1000)
watch(
	() => props.clear,
	() => {
		if (props.clear) {
			const inputList = Array.from(inputListRef.value!.children)
			inputList.forEach((item) => ((item as any).value = ''))
		}
	}
)
watch(
	() => props.initCountDown,
	() => {
		countDown.value = props.initCountDown
	}
)

!props.noNeedCountDown && props.noNeedStartCountDown && startCountDown(props.initCountDown)
</script>
<style lang="scss" scoped>
.invisible-input {
	position: absolute;
	left: 0;
	bottom: 0;
	width: 100%;
	height: 100%;
	opacity: 0;
	color: transparent;
	caret-color: transparent;
	background: transparent;
	border: none;
}
</style>
