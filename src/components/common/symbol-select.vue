<template>
	<div ref="target" class="base-select" :style="{ width }">
		<div class="flex justify-between text-style-medium-400">
			<div class="text-text-primary">{{ title }}</div>
			<div class="text-primary">{{ subtitle }}</div>
		</div>
		<div class="mt-[4px] relative overflow-visible">
			<div
				class="flex justify-between items-center rounded-full bg-background-input border transition-all text-text-primary"
				:class="[sizeClass, borderClass]"
				@click="_show = !_show">
				<div class="flex items-center justify-start">
					<img
						v-if="icon || modelValue"
						:src="icon || getCoin(modelValue)"
						alt=""
						class="w-[24px] h-[24px] mr-[8px]" />
					<p>{{ text || modelValue }}</p>
					<div
						v-if="!text && !modelValue"
						:class="isWeb ? 'text-style-body-400' : 'text-style-medium-400'"
						class="text-text-tertiary">
						{{ t('pay.text15') }}
					</div>
				</div>
				<base-icon
					name="down"
					class="text-text-tertiary text-sm duration-300"
					:size="10"
					:class="{
						'rotate-180': _show
					}"></base-icon>
			</div>
			<transition
				v-if="isWeb"
				enter-active-class="animate__animated animate__fadeIn"
				leave-active-class="animate__animated animate__fadeOut">
				<div
					v-show="isWeb && _show"
					:class="selectContentContainerClass"
					class="absolute z-[1] h-[256px] overflow-y-auto -bottom-[4px] rounded translate-y-full bg-background-tertiary w-full border border-border-strong shadow text-left">
					<div class="px-2 py-1">
						<base-input
							maxLength="100"
							class="w-full"
							width="100%"
							v-model="state.searchText"></base-input>
					</div>
					<template v-if="symbolList.length">
						<div
							v-for="item in symbolList"
							:key="item.coinSymbol"
							class="flex items-center cursor-pointer hover:bg-border-strong"
							:class="[
								sizeClass,
								optionClass,
								item.coinSymbol === modelValue ? 'text-primary' : 'text-text-primary'
							]"
							@click="onSelect(item)">
							<img :src="item.icon" alt="" class="w-[20px] h-[20px] mr-[8px]" />
							{{ item.coinSymbol }}
						</div>
					</template>
					<template v-else>
						<div class="flex justify-center items-center h-[calc(100%-56px)]">
							{{ $t(`home.text154`) }}
						</div>
					</template>
				</div>
			</transition>
		</div>
		<n-drawer v-if="!isWeb" v-model:show="_show" placement="bottom" height="calc(100% - 84px)">
			<n-drawer-content>
				<div class="h-full flex flex-col justify-between px-[16px] pt-[16px]">
					<div>
						<div class="w-full flex items-center justify-between pb-4">
							<h5 class="text-style-h-5-700 text-text-primary">{{ t('pay.text15') }}</h5>
							<base-icon name="close" class="text-text-tertiary" :size="24" @click="onClose" />
						</div>
						<div class="pt-4 pb-[8px]">
							<base-input
								maxLength="100"
								class="w-full"
								width="100%"
								:placeholder="t('sfutures.text154')"
								v-model="state.searchText"></base-input>
						</div>
					</div>
					<div class="flex-1 overflow-auto pt-[12px]">
						<template v-if="symbolList.length">
							<div
								v-for="item in symbolList"
								:key="item.coinSymbol"
								class="flex items-center cursor-pointer hover:bg-border-strong py-[10px]"
								:class="[item.coinSymbol === modelValue ? 'text-primary' : 'text-text-primary']"
								@click="onSelect(item)">
								<img :src="item.icon" alt="" class="w-[24px] h-[24px] mr-[12px]" />
								{{ item.coinSymbol }}
							</div>
						</template>
						<template v-else>
							<div class="flex justify-center items-center">
								{{ $t(`home.text154`) }}
							</div>
						</template>
					</div>
				</div>
			</n-drawer-content>
		</n-drawer>
	</div>
</template>

<script setup lang="ts">
import { ref, watch, computed, reactive, onMounted } from 'vue'
import { depositOrWithdrwoSymbolList } from '@/api/pay'
import { onClickOutside } from '@vueuse/core'
import { getCoin } from '@/utils'
import BaseInput from 'base/input/index.vue'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useI18n } from 'vue-i18n'
export interface ConinItem {
	coinSymbol: string
	icon: string
}
const { t } = useI18n()
const { isWeb } = useWindowResize()
const appStore = useAppStore()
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
	show: {
		type: Boolean,
		default: false
	},
	selectContentContainerClass: {
		type: String,
		default: ''
	},
	type: {
		type: String,
		default: 'deposit'
	},
	optionClass: {
		type: String,
		default: ''
	}
})
const state = reactive({
	symbolList: [],
	countryCode: '',
	searchText: ''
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

const selectInfo = ref({} as ConinItem)
const text = computed(() => {
	return selectInfo.value.coinSymbol
})
const icon = computed(() => {
	return selectInfo.value.icon
})
const symbolList = computed(() => {
	return state.symbolList
		.map((item: { [key: string]: string }) => ({
			...item
		}))
		.filter((item: { [key: string]: string }) => {
			if (!state.searchText) return item
			return (
				item.coinSymbol &&
				item.coinSymbol.toLocaleLowerCase().includes(state.searchText.toLocaleLowerCase())
			)
		})
})
const onSelect = (item: any) => {
	selectInfo.value = item
	emits('update:modelValue', item.coinSymbol)
	emits('select', item)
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
const getList = async () => {
	const result = await depositOrWithdrwoSymbolList()
	const list: any[] = []
	Object.values(result).forEach((item: { depositOpen: any; withdrawOpen: any; isOpen: any }) => {
		// 这里都要判断这个币对是否开启(isOpen)
		if (props.type === 'deposit' && item.depositOpen && item.isOpen) {
			list.push(item)
		} else if (props.type === 'withdraw' && item.withdrawOpen && item.isOpen) {
			list.push(item)
		}
	})
	state.symbolList = list
}
onMounted(() => {
	getList()
})
</script>
<style lang="scss" scoped>
:deep(.n-drawer-body-content-wrapper) {
	padding: 0 !important;
	background: var(--color-background-primary);
}
</style>
