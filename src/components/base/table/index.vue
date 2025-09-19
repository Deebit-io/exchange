<template>
	<table class="w-full text-left text-style-small-400" style="width: 100%; table-layout: fixed">
		<thead class="h-[32px]">
			<th
				class="text-text-tertiary"
				v-for="(item, index) in options"
				:key="index"
				:style="{ width: item?.width }"
				:class="item.headerClass">
				{{ item.label }}
			</th>
		</thead>
		<tbody>
			<tr
				class="h-[56px] border-t border-border-gutter"
				:class="rowClass"
				v-for="item in data"
				:key="item">
				<td v-for="(option, index) in options" :key="index">
					<div v-if="option.slot">
						<slot :name="option.slot" :data="item"></slot>
					</div>
					<div v-else class="text-text-secondary" :class="option.contentClass">
						{{ option.prop ? (item as any)[option.prop] : '' }}
					</div>
				</td>
			</tr>
		</tbody>
	</table>
	<base-pagination
		v-if="pagination"
		:page="page"
		:page-size="pageSize"
		:total="total"
		@page-change="onPageChange"
		@page-size-change="onPageSizeChange" />
</template>

<script setup lang="ts">
import BasePagination from '../pagination/index.vue'
export interface TableOptions {
	label: string
	prop?: string
	width?: string
	slot?: string
	headerClass?: string
	contentClass?: string
}
defineProps({
	options: {
		type: Array<TableOptions>,
		default: () => []
	},
	data: {
		type: Array<any>,
		default: () => []
	},
	pagination: {
		type: Boolean,
		default: false
	},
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
	rowClass: {
		type: String,
		default: ''
	}
})
const emits = defineEmits(['pageChange', 'pageSizeChange'])

const onPageChange = (val: number) => emits('pageChange', val)

const onPageSizeChange = (val: number) => emits('pageSizeChange', val)
</script>
