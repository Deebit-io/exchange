<template>
	<div
		ref="target"
		class="base-dropdown relative overflow-visible"
		@mouseover="showOver"
		@mouseleave="showLeave">
		<div :class="slotContainerClass" @click="showChange">
			<slot v-if="slotShow" :data="data"></slot>
			<div
				v-else
				:class="{ '!border-border-input': _show }"
				class="cursor-pointer px-2 h-10 w-full border border-border-strong bg-background-primary flex items-center justify-between rounded-full text-style-medium-400 text-text-primary">
				{{ data?.text }}
				<base-icon
					class="transform"
					:class="[
						_show
							? 'transition-transform duration-300 transform rotate-180'
							: 'transition-transform duration-300'
					]"
					name="down-arrow"
					color="var(--color-text-tertiary)"
					:size="18"></base-icon>
			</div>
		</div>
		<transition
			enter-active-class="animate__animated animate__fadeIn"
			leave-active-class="animate__animated animate__fadeOut">
			<div
				v-show="_show"
				class="absolute z-[20] -bottom-[4px] rounded translate-y-full w-full border border-border-strong shadow text-left"
				:class="popoverContainerClass"
				:style="{ width }"></div>
		</transition>

		<n-drawer
			v-model:show="_show"
			height="86%"
			width="100%"
			placement="bottom"
			class="!rounded-t-[16px]">
			<n-drawer-content
				body-class="bg-background-primary  relative w-full"
				body-content-class="!p-4 "
				footer-class="!pt-3 !px-4"
				header-class="bg-background-primary border-t border-border-subtle !border-b-0 !px-4 py-0 rounded-t-[16px]">
				<template #header>
					<div class="flex items-center justify-between" v-if="title">
						<div class="text-style-h-5-700 text-text-primary">{{ title }}</div>
						<base-icon
							name="close"
							:size="24"
							class="text-text-tertiary"
							@click="_show = false"></base-icon>
					</div>
					<div class="flex justify-between items-center flex-1 !w-full" v-if="search">
						<div
							class="m-[8px] h-[40px] px-[8px] flex flex-1 items-center rounded-full bg-background-input border border-border-strong">
							<base-icon name="search" :size="20" class="text-text-tertiary"></base-icon>
							<input
								v-model="searchValue"
								class="ml-[4px] flex-1 bg-transparent outline-none text-text-primary text-style-medium-500"
								:placeholder="t('sfutures.text154')"
								@input.stop="onSerach"
								type="text" />
						</div>
						<div class="text-style-primary text-style-medium-400" @click="_show = false">
							{{ t('pay.text7') }}
						</div>
					</div>
				</template>
				<div>
					<div class="overflow-y-auto">
						<div v-if="list.length">
							<div
								v-for="item in list"
								:key="item.id"
								class="flex items-center justify-between cursor-pointer hover:bg-border-strong"
								:class="[sizeClass, optionsClass]"
								@click="onSelect(item)">
								<span>{{ item.text }}</span>
								<base-icon
									v-if="item.id === modelValue"
									:size="20"
									:name="`common/check-fat-${theme.value}`"
									class="mr-[10px]"></base-icon>
							</div>
						</div>
						<Empty class="h-[200px] !py-0" :iconType="8" :text="t('home.text241')" v-else />
					</div>
				</div>
				<template #footer v-if="cancel">
					<base-button class="w-full" size="large" @click="_show = false">
						{{ $t('buycoin.user.txt33') }}
					</base-button>
				</template>
			</n-drawer-content>
		</n-drawer>
	</div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { onClickOutside } from '@vueuse/core'
import Empty from '@/components/common/empty.vue'
import BaseButton from '@/components/base/button/index.vue'
import BaseIcon from 'base/icon/index.vue'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
const { t } = useI18n()
export interface DropdownType {
	id: string | number
	text: string
}

const props = defineProps({
	modelValue: {
		type: [String, Number],
		required: true
	},
	title: {
		type: String,
		default: ''
	},
	cancel: {
		type: Boolean,
		default: false
	},
	width: {
		type: String,
		default: '100%'
	},
	popoverContainerClass: {
		type: String,
		default: ''
	},
	optionsClass: {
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
	slotShow: {
		type: Boolean,
		default: false
	}
})

const emits = defineEmits(['update:modelValue', 'select', 'update:show', 'update:text', 'search'])

const sizeClass = computed(() => {
	if (props.size === 'large') {
		return 'h-[48px] px-[12px] text-[14px]'
	} else if (props.size === 'small') {
		return 'h-[32px] px-[8px] text-[12px]'
	} else {
		return 'h-[40px] px-[10px] text-[14px]'
	}
})
const list = computed(() => {
	if (props.options.length && searchValue.value) {
		const reg = new RegExp(searchValue.value, 'gim')
		return props.options.filter((item: any) => item.text.match(reg))
	} else if (props.options.length && !searchValue.value) {
		return props.options
	} else {
		return []
	}
})
const data = computed(() => {
	if (props.options.length) {
		return props.options.find((item) => item.id === props.modelValue)
	}
	return null
})

const _show = ref(false)

const target = ref(null)

const searchValue = ref('')

const onSelect = (item: DropdownType) => {
	if (props.disabled) return
	emits('update:modelValue', item.id)
	emits('update:text', item.text)
	emits('select', item)
	onClose()
}

const onClose = () => {
	if (_show.value) {
		_show.value = false
	}
}

const onSerach = (event: any) => emits('search', event.target.value)

watch(
	() => _show.value,
	(val) => emits('update:show', val)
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
	if (props.type === 'click' && isWeb.value) {
		onClose()
	}
})
</script>

<style lang="scss" scoped>
:deep(.n-drawer-header__main) {
	width: 100%;
}
</style>
