<script setup lang="ts">
import BaseIcon from '@/components/base/icon/index.vue'
import { NPopover } from 'naive-ui'
import BaseInput from '@/components/base/input/index.vue'
import { computed, defineComponent, reactive, watch } from 'vue'

import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const props = defineProps({
	placeholder: {
		type: String,
		default: ''
	},
	width: {
		type: String,
		default: '168'
	},
	search: {
		type: Boolean,
		default: false
	},
	options: {
		type: Array,
		default: () => []
	},
	labelKey: {
		type: String,
		default: 'label'
	},
	needAll: {
		type: Boolean,
		deafult: true
	},
	filter: {
		type: Function
	},
	defaultSelection: {
		type: String
	},
	autoWith: {
		type: Boolean,
		default: false
	},
	defaultClass: {
		type: [String, Object],
		default: ''
	},
	clear: {
		type: Boolean,
		default: false
	},
	contentFit: {
		type: Boolean,
		default: false
	},
	error: {
		type: String,
		default: ''
	}
})

const customOption = defineComponent((props) => {
	// use Composition API here like in <script setup>

	return (props) => {
		// render function or JSX
		return props.$attrs.renderFn()
	}
})

const emits = defineEmits(['update:selectOption', 'update:selectAll'])
watch(
	() => props.clear,
	() => {
		if (props.clear) {
			state.selectOption = { label: '' }
		}
	}
)
watch(
	() => props.defaultSelection,
	(newVal) => {
		if (newVal == 'deposit') {
			// 监听如果为充值，则选中充值(点击重置的时候defaultSelection会变成充值)
			state.selectOption = props.options.find((item) => item.value === newVal)
		}
	}
)

const filterOptions = computed(() => {
	let filterArr = []
	if (state.searchText) {
		filterArr = props.options.filter((item) => {
			if (props.filter) {
				if (typeof props.filter === 'function') {
					return props.filter(item, state.searchText)
				} else {
					throw new Error('Filter param type error, Must be function.')
				}
			} else {
				return `${item[props.labelKey]}`.includes(state.searchText.toUpperCase())
			}
		})
	} else {
		filterArr = [...props.options]
	}
	return filterArr
})
interface optionType {
	label: string
	value: string
}
const handleSelectOption = (option: optionType) => {
	state.selectOption = option
	emits('update:selectOption', option)
	state.show = false
}

const handleSelectAll = () => {
	state.selectOption = { [props.labelKey]: t('spot.text40') }
	emits('update:selectAll')
	state.show = false
}

const state = reactive({
	searchText: '',
	selectOption: {},
	filterOptions: [],
	show: false
})

const init = () => {
	if (props.defaultSelection) {
		state.selectOption = props.options.find((item) => item.value === props.defaultSelection) || {}
	}
}
init()
</script>

<template>
	<n-popover
		v-model:show="state.show"
		arrow-wrapper-class="hidden"
		:width="contentFit ? undefined : 'trigger'"
		placement="bottom-start"
		trigger="click"
		class="custom-select-dropdown">
		<template #trigger>
			<div>
				<div
					:style="!autoWith && { width: `${width}px` }"
					class="pl-3 justify-between flex text-text-tertiary items-center h-10 rounded-full border border-border-strong mr-[]"
					:class="defaultClass">
					<div class="mr-[20px]" v-if="placeholder">{{ placeholder }}</div>
					<div class="flex items-center" :class="{ 'flex-1': !placeholder }">
						<div
							class="text-text-primary text-style-medium-400"
							:class="{ 'flex-1': !placeholder }">
							{{ state.selectOption[props.labelKey] }}
						</div>
						<base-icon
							class="mx-1"
							fill-class="text-text-primary"
							name="header/header-down-icon"
							:size="16"></base-icon>
					</div>
				</div>
				<p class="text-text-error" v-if="error">{{ error }}</p>
			</div>
		</template>
		<div class="p-2" v-if="search">
			<base-input width="100%" v-model="state.searchText" />
		</div>
		<div class="max-h-[400px] overflow-y-auto cursor-pointer">
			<div
				v-if="props.needAll"
				@click="handleSelectAll()"
				class="px-2 py-2.5 text-style-medium-500 text-text-primary"
				:class="[
					state.selectOption[props.labelKey] === t('spot.text40') ? 'text-link-default' : ''
				]">
				{{ t('spot.text40') }}
			</div>
			<div
				@click="handleSelectOption(item)"
				:key="i"
				v-for="(item, i) in filterOptions"
				class="p-2 hover:bg-background-tertiary text-style-medium-500 text-text-primary">
				<template v-if="item.render">
					<custom-option :renderFn="item.render"></custom-option>
				</template>
				<div
					v-else
					:class="state.selectOption[props.labelKey] === item[labelKey] ? 'text-link-default' : ''">
					{{ item[labelKey] }}
				</div>
			</div>
		</div>
	</n-popover>
</template>

<style scoped lang="scss"></style>
