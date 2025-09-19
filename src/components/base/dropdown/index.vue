<template>
	<div
		ref="target"
		:class="width && 'w-fit'"
		class="base-dropdown relative overflow-visible"
		@mouseover="showOver"
		@mouseleave="showLeave">
		<div :class="slotContainerClass" @click="showChange">
			<slot :data="data"></slot>
		</div>
		<transition
			enter-active-class="animate__animated animate__fadeIn"
			leave-active-class="animate__animated animate__fadeOut">
			<div class="absolute z-[20] -bottom-[4px] translate-y-full" :class="popoverContainerClass">
				<div
					v-show="_show"
					class="rounded bg-background-secondary w-full border border-border-strong shadow text-left"
					:style="{ width }">
					<div
						v-if="search"
						class="m-[8px] h-[40px] px-[8px] flex items-center rounded bg-background-input border border-border-strong">
						<base-icon name="search" :size="20" class="text-text-tertiary"></base-icon>
						<input
							class="ml-[4px] flex-1 w-1 bg-transparent outline-none text-text-primary text-style-medium-500 placeholder:text-text-disabled placeholder:text-style-medium-400"
							:placeholder="t('sfutures.text154')"
							@input="onSerach"
							type="text" />
					</div>
					<div class="scroll max-h-[200px] overflow-y-auto">
						<div v-if="showList.length">
							<div v-if="!multiSelect">
								<div
									v-for="item in showList"
									:key="item.id"
									class="flex items-center cursor-pointer hover:bg-background-tertiary text-style-medium-500 items"
									:class="[
										sizeClass,
										item.id === modelValue ? 'text-link-default' : 'text-text-primary'
									]"
									@click="onSelect(item)">
									<img
										:src="item.icon"
										v-if="showIcon"
										alt=""
										class="rounded-full h-[20px] w-[20px] mr-[8px]" />
									{{ item.text }}
									<span
										class="text-text-tertiary text-style-small-400 ml-[6px] p-0.5 rounded"
										v-if="item.remark">
										{{ item.remark }}
									</span>
								</div>
							</div>
							<div v-else>
								<div
									v-for="(item, index) in showList"
									:key="item.id"
									class="flex items-center cursor-pointer hover:bg-background-tertiary text-style-medium-400 text-text-primary items"
									:class="[sizeClass]"
									@click="onMultiSelect(item, index)">
									<n-checkbox size="small" :checked="item.checked" />
									<div
										class="w-[3px] h-[10px] rounded-[9px] ml-[8px] mr-[4px]"
										:class="item.id === 'all' ? 'bg-link-default' : ''"
										:style="{ background: getPaymentColor(item.id) }"></div>
									{{ item.text }}
									<span
										class="text-text-tertiary text-style-small-400 ml-[6px] p-0.5 rounded"
										v-if="item.remark">
										{{ item.remark }}
									</span>
								</div>
							</div>
						</div>
						<Empty class="h-[200px] !py-0" :iconType="8" :text="t('home.text241')" v-else />
					</div>
				</div>
			</div>
		</transition>
	</div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { onClickOutside } from '@vueuse/core'
import { getPaymentColor } from '@/utils'
import Empty from '@/components/common/empty.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
export interface DropdownType {
	id: string | number
	text: string
}

const props = defineProps({
	modelValue: {
		type: [String, Number, Array],
		required: true
	},
	width: {
		type: String,
		default: '100%'
	},
	popoverContainerClass: {
		type: String,
		default: ''
	},
	slotContainerClass: {
		type: String,
		default: ''
	},
	size: {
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
	search: {
		type: Boolean,
		default: false
	},
	type: {
		type: String,
		default: 'click'
	},
	// 是否
	disabled: {
		type: Boolean,
		default: false
	},
	showIcon: {
		type: Boolean,
		default: false
	},
	multiSelect: {
		type: Boolean,
		default: false
	}
})

const emits = defineEmits(['update:modelValue', 'select', 'update:show', 'update:text', 'search'])

const sizeClass = computed(() => {
	if (props.size === 'large') {
		return 'min-h-[48px] py-1 px-[12px] text-[14px]'
	} else if (props.size === 'small') {
		return 'min-h-[32px] py-1 px-[8px] text-[12px]'
	} else {
		return 'min-h-[40px] py-1 px-[10px] text-[14px]'
	}
})
const showList = ref<any[]>([])
const data = computed(() => {
	if (props.options.length) {
		if (!props.multiSelect) {
			return props.options.find((item) => item.id === props.modelValue)
		} else {
			return props.options.filter((item) => props.modelValue.includes(item.id))
		}
	}
	return null
})

const _show = ref(false)
const searchText = ref('')
const target = ref(null)

const onSelect = (item: DropdownType) => {
	if (props.disabled) return
	emits('update:modelValue', item.id)
	emits('update:text', item.text)
	emits('select', item)
	onClose()
}
const selection = ref<any[]>(props.modelValue)
const onMultiSelect = (item: DropdownType, index: number) => {
	if (props.disabled) return

	if (selection.value.length === 1 && selection.value[0] === item.id) return
	showList.value[index].checked = !showList.value[index].checked
	if (item.id !== 'all') {
		const allItemIndex = showList.value.findIndex((listItem) => listItem.id === 'all')
		if (allItemIndex !== -1) showList.value[0].checked = false
	} else {
		showList.value.forEach((listItem) => {
			if (listItem.id !== 'all') listItem.checked = false
		})
	}
	selection.value = showList.value.filter((item: any) => item.checked).map((item) => item.id)
	emits('select', selection.value)
}

const onClose = () => {
	if (_show.value) {
		_show.value = false
	}
}

const onSerach = (event: any) => {
	emits('search', event.target.value)
	searchText.value = event.target.value
	getShowList()
}
const getShowList = () => {
	if (searchText.value) {
		showList.value = props.options.filter((item: any) =>
			item.text.toLocaleUpperCase().includes(searchText.value.toLocaleUpperCase())
		)
	} else {
		showList.value = props.options
	}
}
watch(
	() => _show.value,
	(val) => emits('update:show', val)
)
watch(
	() => props.options,
	() => {
		getShowList()
		props.multiSelect &&
			showList.value.forEach((item: any) => {
				if (props.modelValue.includes(item.id)) {
					item.checked = true
				}
			})
	},
	{
		immediate: true
	}
)
const showChange = () => {
	if (props.disabled) return
	if (props.type === 'click') {
		_show.value = !_show.value
	}
}
const showOver = () => {
	if (props.type === 'hover') {
		_show.value = true
	}
}
const showLeave = () => {
	if (props.type === 'hover') {
		_show.value = false
	}
}
onClickOutside(target, () => {
	if (props.type === 'click') {
		onClose()
	}
})
</script>
<style lang="scss" scoped>
.scroll::-webkit-scrollbar {
	width: 7px !important;
	height: 47px !important;
}
.scroll::-webkit-scrollbar-button {
	display: none !important;
}
.scroll::-webkit-scrollbar-thumb {
	background: #8e8e92 !important;
	border-radius: 14px !important;
}
.items {
	&:hover {
		span {
			background: var(--color-background-secondary);
		}
	}
}
.scroll {
	scrollbar-width: thin;
	scrollbar-color: #8e8e92 transparent;
}
</style>
