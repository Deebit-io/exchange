<template>
	<div class="base-pagination flex items-center text-text-tertiary" v-if="isWeb">
		<div class="flex items-center">
			{{ t('utils.txt10') }} {{ total }} {{ t('utils.txt11') }}
			<base-select
				class="ml-[12px]"
				width="128px"
				size="small"
				:options="pageListComputed"
				:modelValue="pageSize"
				@select="pageSizeChange"></base-select>
		</div>
		<div class="ml-[20px] flex items-center">{{ t('utils.txt12') }}</div>
		<input
			class="ml-[6px] w-[56px] h-[32px] text-center outline-none text-text-primary text-style-medium-500 rounded-full bg-background-input border border-border-strong relative"
			type="text"
			@change="goTo" />
		<div class="flex-1"></div>
		<n-pagination
			:page="page"
			:page-count="pageCount"
			:page-slot="5"
			:on-update:page="pageChange" />
	</div>
	<div v-else class="flex items-center justify-center base-pagination">
		<n-pagination
			:page="page"
			:page-count="pageCount"
			:page-slot="5"
			:on-update:page="pageChange" />
	</div>
</template>

<script lang="ts" setup>
import BaseSelect from '../select/index.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const { t } = useI18n()
const props = defineProps({
	page: {
		type: Number,
		default: 1
	},
	pageSize: {
		type: Number,
		default: 10
	},
	total: {
		type: Number,
		default: 0
	},
	pageList: {
		type: Array,
		default: () => [10, 20, 50, 100]
	},
	mobile: {
		type: Boolean,
		default: false
	}
})

const emits = defineEmits(['pageChange', 'pageSizeChange'])

const pageListComputed = computed(() =>
	props.pageList.map((item) => ({ id: item as number, text: item + ' / ' + t('utils.txt21') }))
)

const pageCount = computed(() => Math.ceil(props.total / props.pageSize))

const pageChange = (val: number) => emits('pageChange', val)

const goTo = (event: any) => emits('pageChange', +event.target.value)

const pageSizeChange = (val: number) => emits('pageSizeChange', val)
</script>

<style lang="scss" scoped>
.base-pagination {
	:deep(.n-pagination-item--button) {
		background-color: transparent !important;
	}
	:deep(.n-pagination-item) {
		&:hover {
			background-color: var(--color-border-strong) !important;
		}
	}
	:deep(.n-pagination-item--active) {
		background-color: var(--color-border-strong) !important;
		border-radius: 9999px;
	}
}
</style>
