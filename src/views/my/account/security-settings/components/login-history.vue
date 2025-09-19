<template>
	<div
		v-if="modelValue"
		class="ph:hidden pd:hidden fixed top-[64px] w-full h-[calc(100%-40px)] bg-background-primary z-[9] left-0 flex items-start justify-center overflow-auto pb-[40px]">
		<div class="w-[960px]">
			<h5 class="flex items-center h-[80px] text-style-h-5-700 text-text-tertiary" @click="goBack">
				<base-icon :size="20" name="my/my-identity-arrow-left" class="mr-[16px]"></base-icon>
				{{ t(`my.text70`) }}
			</h5>
			<div>
				<base-table
					:options="tableOptions"
					:data="tableData"
					:pagination="true"
					@page-change="changePage"
					@page-size-change="changePageSize"
					:total="pageInfo.total"
					:page="pageInfo.page"
					:page-size="pageInfo.pageSize">
					<template #formatLgInTimestamp="{ data }">
						<div>
							{{ dateTimeFormat(data.formatLgInTimestamp) }}
						</div>
					</template>
					<template #lgStatus="{ data }">
						<div :class="data.lgStatus === 1 ? 'text-text-success' : 'text-text-error'">
							{{ (data as any).lgStatus === 1 ? t(`my.text125`) : t(`my.text126`) }}
						</div>
					</template>
				</base-table>
			</div>
		</div>
	</div>
	<!-- 手机视窗  -->
	<div
		v-if="modelValue"
		ref="el"
		class="web:hidden w-full fixed top-[64px] h-[calc(100%-40px)] bg-background-primary z-[9] left-0 overflow-auto pb-[40px]">
		<div
			class="flex items-center py-[11px] px-[16px] text-style-body-700 text-text-primary border-b border-border-gutter"
			@click="goBack">
			<base-icon :size="20" name="my/my-identity-arrow-left" class="mr-[10px]"></base-icon>
			{{ t('login.text57') }}
		</div>
		<h6 class="px-[16px] pt-[24px] pb-[16px] text-style-h-6-700 text-text-primary">
			{{ t('my.text70') }}
		</h6>
		<div class="px-[16px]">
			<div
				v-for="(item, index) in tableData"
				:key="index"
				class="py-[16px] border-b border-border-gutter">
				<div class="text-text-primary text-style-medium-700 mb-[8px]">{{ item.lgPlatform }}</div>
				<div class="flex justify-between items-center">
					<div class="text-style-medium-400 text-text-tertiary">{{ t(`my.text127`) }}</div>
					<div class="text-style-medium-500 text-text-primary">
						{{ dateTimeFormat(item.formatLgInTimestamp) }}
					</div>
				</div>
				<div class="flex justify-between items-center">
					<div class="text-style-medium-400 text-text-tertiary my-[8px]">{{ t(`my.text129`) }}</div>
					<div class="text-style-medium-500 text-text-primary">{{ item.lgIp }}</div>
				</div>
				<div class="flex justify-between items-center">
					<div class="text-style-medium-400 text-text-tertiary">{{ t(`sfutures.text103`) }}</div>
					<div
						class="text-style-medium-500 text-text-primary"
						:class="item.lgStatus === 1 ? 'text-text-success' : 'text-text-error'">
						{{ item.lgStatus === 1 ? t(`my.text125`) : t(`my.text126`) }}
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import BaseTable from '@/components/base/table/index.vue'
import { onMounted, ref, computed } from 'vue'
import { getLoginHistory } from '@/api/settings'
import { useI18n } from 'vue-i18n'
import { useInfiniteScroll } from '@vueuse/core'
import { dateTimeFormat } from '@/utils/date'

const { t } = useI18n()
defineProps({
	modelValue: {
		type: Boolean,
		default: false
	}
})
const emits = defineEmits(['update:modelValue', 'update:firstLogin'])
const goBack = () => {
	emits('update:modelValue', false)
}
const pageInfo = ref({
	page: 1,
	pageSize: 10,
	total: 0
})
const tableOptions = computed(() => {
	return [
		{ label: t(`my.text127`), slot: 'formatLgInTimestamp' },
		{ label: t(`my.text128`), prop: 'lgPlatform' },
		{ label: t(`my.text129`), prop: 'lgIp' },
		{ label: t(`sfutures.text103`), slot: 'lgStatus' }
	]
})

const tableData = ref([])
const changePage = (val: number) => {
	pageInfo.value.page = val
	getList()
}
const changePageSize = (val: number) => {
	pageInfo.value.page = 1
	pageInfo.value.pageSize = val
	getList()
}
const getList = async () => {
	const result = await getLoginHistory(pageInfo.value)
	tableData.value = result?.historyLoginList
	pageInfo.value.total = result?.count
	emits('update:firstLogin', tableData.value[0])
}
const el = ref<HTMLElement | null>(null)
const hasMoreData = ref(true)
useInfiniteScroll(
	el,
	async () => {
		if (!hasMoreData.value) return
		// load more
		pageInfo.value.page++
		const result = await getLoginHistory(pageInfo.value)
		if (result.historyLoginList.length > 0) {
			tableData.value = [...tableData.value, ...result?.historyLoginList]
		} else {
			hasMoreData.value = false
		}
	},
	{ distance: 10 }
)

onMounted(() => {
	getList()
})
</script>
