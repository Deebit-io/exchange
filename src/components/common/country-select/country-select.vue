<template>
	<div ref="target" class="base-select" :style="{ width }">
		<div class="relative overflow-visible">
			<div
				class="flex justify-between items-center rounded-full bg-background-input border transition-all text-text-primary truncate cursor-pointer"
				:class="[sizeClass, borderClass, inputClass]"
				@click="_show = !_show">
				{{ text }}
				<base-icon
					name="down"
					class="text-text-tertiary text-sm duration-300"
					:size="10"
					:class="{
						'rotate-180': _show
					}"></base-icon>
			</div>
			<transition
				v-if="appStore.mq !== 'ph'"
				enter-active-class="animate__animated animate__fadeIn"
				leave-active-class="animate__animated animate__fadeOut">
				<div
					v-show="_show"
					class="absolute overflow-y-scroll z-[1] h-[260px] -bottom-[4px] rounded translate-y-full bg-background-tertiary border border-border-strong shadow text-left"
					:class="`w-[${props.popupWidth || '480px'}]`">
					<div class="px-2 py-1">
						<base-input
							maxLength="100"
							class="w-full"
							width="100%"
							v-model="state.searchText"></base-input>
					</div>
					<template v-if="countryList.length">
						<div
							v-for="item in countryList"
							:key="item.text"
							class="flex items-center cursor-pointer hover:bg-border-strong justify-between"
							:class="[sizeClass, item.id === modelValue ? 'text-primary' : 'text-text-primary']"
							@click="onSelect(item)">
							<p>{{ item.showName }}</p>
							<p>{{ item.dialingCode }}</p>
						</div>
					</template>
					<template v-else>
						<div class="flex justify-center items-center h-[calc(100%-56px)]">
							{{ $t(`home.text156`) }}
						</div>
					</template>
				</div>
			</transition>
			<n-drawer
				v-else
				v-model:show="_show"
				width="100%"
				placement="bottom"
				default-height="90vh"
				:show-mask="false"
				:to="props.selfDrawerContainer ? '#countryContainer' : '#myCenterContainer'">
				<n-drawer-content>
					<div class="bg-background-mask">
						<div @click="_show = false" class="h-[84px]"></div>
						<div
							class="bg-background-primary flex justify-between items-center px-[16px] pt-[16px] pb-[20px] border-t border-border-subtle !rounded-t-[8px]">
							<base-input
								maxLength="100"
								class="w-full"
								width="100%"
								v-model="state.searchText"></base-input>
							<div
								@click="_show = false"
								class="text-text-primary text-style-medium-400 ml-[16px] min-w-[28px] whitespace-nowrap">
								{{ t('pay.text7') }}
							</div>
						</div>
						<template v-if="countryList.length">
							<div class="h-[720PX] bg-background-primary overflow-y-auto">
								<div
									v-for="item in countryList"
									:key="item.id"
									class="px-[16px] py-[10px] flex items-center cursor-pointer hover:bg-border-strong justify-between"
									:class="[
										sizeClass,
										item.id === modelValue ? 'text-primary' : 'text-text-primary'
									]"
									@click="onSelect(item)">
									<p>{{ item.showName }}</p>
									<p>{{ item.dialingCode }}</p>
								</div>
							</div>
						</template>
						<template v-else>
							<div
								class="flex justify-center items-center bg-background-primary h-[calc(100%-56px)]">
								{{ $t(`home.text156`) }}
							</div>
						</template>
					</div>
				</n-drawer-content>
			</n-drawer>
		</div>
		<div
			class="custom-header-change-lang-drawer fixed bottom-0 z-50 left-0 w-full web:hidden block bg-background-primary"
			id="countryContainer"></div>
	</div>
</template>

<script setup lang="ts">
import { onMounted, reactive } from 'vue'
import { getCountryInfo } from '@/api/login.ts'
import { useVModel } from '@vueuse/core'
import BaseIcon from 'base/icon/index.vue'
import { ref, watch, computed } from 'vue'
import { onClickOutside } from '@vueuse/core'
import BaseInput from 'base/input/index.vue'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { getDialingCode } from '@/api/login'
const appStore = useAppStore()
const { locale, t } = useI18n()
interface Item {
	id: string
	text: string
	cnName: string
	enName: string
	showName: string
	dialingCode: string
	numberCode: string
}

const state = reactive({
	countryList: [],
	countryCode: '',
	searchText: ''
})
const props = defineProps({
	modelValue: {
		type: [String, Number],
		required: true
	},
	modelCode: {
		type: [String, Number]
	},
	modelName: {
		type: String,
		default: ''
	},
	width: {
		type: String,
		default: '88px'
	},
	popupWidth: {
		type: String,
		default: '88px'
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
	displayKey: {
		type: String,
		default: 'text'
	},
	selfDrawerContainer: {
		type: Boolean,
		default: false
	},
	inputClass: {
		type: String,
		default: 'bg-background-input'
	}
})

const emits = defineEmits([
	'update:modelValue',
	'update:modelCode',
	'update:modelName',
	'select',
	'update:show'
])
const modelValue = useVModel(props, 'modelValue', emits)
const modelCode = useVModel(props, 'modelCode', emits)
const modelName = useVModel(props, 'modelName', emits)
const init = async () => {
	// console.log(props)
	const list = await getCountryInfo()

	// 过滤中国大陆
	const filteredList = list.countryList.filter((i: any) => i.dialingCode != '+86')
	state.countryList = filteredList.map((item: { [key: string]: string }) => ({
		id: item.dialingCode,
		text: `${item.showName}  ${item.dialingCode}`,
		...item
	}))
	if (props.modelValue) {
		modelValue.value = props.modelValue || state.countryList[0]?.[props.displayKey]
		modelCode.value = props.modelCode || state.countryList[0]?.numberCode

		let filterItem = state.countryList.find((item) => item[props.displayKey] === props.modelValue)
		modelName.value = filterItem?.showName || state.countryList[0]?.showName
	} else {
		let code = ''
		const localCountryCode = window.localStorage.getItem('countryCode')
		if (localCountryCode) {
			code = localCountryCode
		} else {
			try {
				const result = await getDialingCode()
				if (result?.dialingCode) {
					code = result.dialingCode
				}
			} catch (err) {
				console.log(err)
			}
		}
		setTimeout(() => {
			const filterItem = state.countryList.find((item) => item.dialingCode === code) || {}
			if (filterItem.dialingCode) {
				modelValue.value = filterItem.dialingCode
				modelCode.value = filterItem.numberCode
				modelName.value = filterItem.showName
			} else {
				// 默认改为+93
				modelValue.value = '+93'
				// modelValue.value = '+39'
			}
		}, 500)
	}
}

watch(
	() => locale.value,
	() => init()
)

onMounted(() => {
	init()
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

const borderClass = computed(() => {
	if (_show.value) {
		return 'border-border-input'
	} else {
		return 'border-border-strong'
	}
})

const countryList = computed(() => {
	return state.countryList
		.map((item: { [key: string]: string }) => ({
			id: item.dialingCode,
			text: `${item.showName}  ${item.dialingCode}`,
			...item
		}))
		.filter((item: { [key: string]: string }) => {
			const searchText = state.searchText.toUpperCase().trim() // 统一转成大写，去除多余空格

			// 检查是否为电话区号搜索（例如，"+250" 或 "250"）
			const isDialingCodeSearch = /^[+]?(\d+)$/.test(searchText)

			if (isDialingCodeSearch) {
				// 匹配 dialingCode，不区分 "+" 开头
				return item['dialingCode'].replace('+', '').includes(searchText.replace('+', ''))
			} else {
				// 非电话区号搜索，模糊匹配 showName 中的国家或地区名称
				return item['showName'].toUpperCase().includes(searchText)
			}
		})
		.filter(
			(item: any, index: number, self: any) =>
				index === self.findIndex((t: any) => t.showName === item.showName)
		) // 去重
})

const _show = ref(false)

const target = ref(null)

const text = computed(() => {
	// if (!state.countryList.length) return t('my.choosecountry')
	// 默认改为+93
	if (!state.countryList.length) return '+93'
	if (modelName.value) return modelName.value
	return modelValue.value
		? state.countryList.filter((item) => item[props.displayKey] === props.modelValue)[0]?.[
				props.displayKey
			]
		: '+93'
	// return modelValue.value
	// 	? state.countryList.filter((item) => item[props.displayKey] === props.modelValue)[0]?.[
	// 			props.displayKey
	// 		]
	// 	: t('my.choosecountry')
})

const onSelect = (val: Item) => {
	modelValue.value = val[props.displayKey as keyof Item]
	setTimeout(() => {
		localStorage.setItem('countryCode', modelValue.value)
	}, 500)
	emits('select', val)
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

onClickOutside(target, () => {
	if (appStore.mq !== 'ph') onClose()
})
</script>
