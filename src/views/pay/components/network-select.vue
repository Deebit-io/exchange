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
				<div
					v-if="!text"
					:class="isWeb ? 'text-style-body-400' : 'text-style-medium-400'"
					class="text-text-tertiary">
					{{ t('pay.text49') }}
				</div>
				<p v-else>{{ text.name }}</p>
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
					class="absolute z-[1] -bottom-[4px] py-[8px] rounded translate-y-full bg-background-tertiary w-full border border-border-strong shadow text-left">
					<div class="w-full px-2">
						<div class="w-full p-[8px] flex items-start bg-background-input rounded">
							<div>
								<base-icon
									name="pay/pay-deposit-memo"
									:fill-class="'text-text-primary'"
									:size="16"
									class="mr-[4px]"></base-icon>
							</div>
							<div class="text-style-small-400 text-text-primary">
								{{ $t(`pay.text64`) }}
							</div>
						</div>
					</div>
					<div
						v-for="item in options"
						:key="item?.name"
						class="cursor-pointer hover:bg-border-strong py-[12px] px-[16px]"
						:class="[sizeClass, item?.name === modelValue ? 'text-primary' : 'text-text-primary']"
						@click="onSelect(item?.name)"
						style="height: 100%">
						<div>{{ item?.name }}</div>
						<div v-if="item?.defaultFee">
							<span>{{ $t('other.text78') }}：</span>
							<span class="mx-[1px]">{{ item?.defaultFee }}</span>
							<span>{{ item?.newSymbol }}</span>
						</div>
					</div>
				</div>
			</transition>
		</div>
		<n-drawer
			v-if="!isWeb"
			v-model:show="_show"
			width="100%"
			placement="bottom"
			height="75%"
			class="border-t border-border-subtle !rounded-t-[8px] bg-background-primary">
			<n-drawer-content>
				<div class="h-full flex flex-col justify-between px-[16px]">
					<div>
						<div class="w-full flex items-center justify-between py-4">
							<p class="text-style-h-5-700 text-text-primary">{{ t('pay.text49') }}</p>
							<base-icon name="close" class="text-text-tertiary" :size="24" @click="onClose" />
						</div>
						<div
							class="w-full px-[8px] py-[10px] my-[16px] flex items-start bg-background-input rounded">
							<base-icon
								name="pay/pay-deposit-memo"
								:fill-class="'text-text-primary'"
								:size="16"
								class="mr-[4px]"></base-icon>
							<div class="text-style-small-400 text-text-primary w-[328px]">
								{{ $t(`pay.text64`) }}
							</div>
						</div>
					</div>
					<div class="flex-1 overflow-auto mb-[40px]">
						<div
							v-for="item in options"
							:key="item?.name"
							class="cursor-pointer hover:bg-border-strong py-[10px] text-style-body-400 py-[12px] px-[16px]"
							:class="[item?.name === modelValue ? 'text-primary' : 'text-text-primary']"
							@click="onSelect(item?.name)">
							<div>{{ item?.name }}</div>
							<div v-if="item?.defaultFee">
								<span>{{ $t('other.text78') }}：</span>
								<span class="mx-[1px]">{{ item?.defaultFee }}</span>
								<span>{{ item?.newSymbol }}</span>
							</div>
						</div>
					</div>
				</div>
			</n-drawer-content>
		</n-drawer>
	</div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { onClickOutside } from '@vueuse/core'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useI18n } from 'vue-i18n'
import { PropType } from 'vue'

const { t } = useI18n()
const { isWeb } = useWindowResize()
interface OptionItem {
	name: string // 网络
	defaultFee: string | number // 手续费
	newSymbol?: string // 币对
}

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
	options: {
		type: Array as PropType<OptionItem[]>,
		// type: Array<string>,
		default: () => []
	},
	show: {
		type: Boolean,
		default: false
	},
	selectContentContainerClass: {
		type: String,
		default: ''
	}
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

const text = computed(() => {
	if (props.options.length) {
		return props.options.find((item) => item.name === props.modelValue)
	}
	return ''
})

const onSelect = (val: string | number) => {
	emits('update:modelValue', val)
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

onClickOutside(target, () => onClose())
</script>
<style lang="scss" scoped>
:deep(.n-drawer-body-content-wrapper) {
	padding: 0 !important;
}
</style>
