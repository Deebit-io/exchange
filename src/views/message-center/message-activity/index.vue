<script setup lang="ts">
import { useRoute } from 'vue-router'
import { computed, onMounted, reactive } from 'vue'
import BaseIcon from 'base/icon/index.vue'
import { noticeInfoList } from '@/api/message-center.ts'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const state = reactive({
	list: [
		// {
		// 	title: '超级返佣计划',
		// 	activateIcon: 'message-center/message-activity-icon-activate',
		// 	inactivateIcon: 'message-center/message-activity-icon-inactivate',
		// 	time: '2024-04-18 12:00:12',
		// 	havaDetail: false
		// }
	],
	phList: [],
	noMore: false,
	loading: false,
	currentPage: 1
})

const paginationReactive = reactive({
	count: 0,
	page: 1,
	pageSize: 10,
	showSizePicker: true,
	pageSizes: [10, 20, 30]
})

const onChange = (page: number) => {
	paginationReactive.page = page
	fetchNoticeList()
}
const onUpdatePageSize = (pageSize: number) => {
	paginationReactive.pageSize = pageSize
	paginationReactive.page = 1
	fetchNoticeList()
}

const route = useRoute()

const finished = computed(() => state.noMore)
const loading = computed(() => state.loading)
const fetchNoticeList = async () => {
	if (state.loading) return
	state.loading = true
	const res = await noticeInfoList({
		page: paginationReactive.page,
		pageSize: paginationReactive.pageSize,
		type: 2
	})

	if (res.noticeInfoList && res.noticeInfoList.length) {
		paginationReactive.count = res.count
		state.list = res.noticeInfoList
		state.phList = state.phList.concat(res.noticeInfoList)
	}
	if (res.noticeInfoList.length < paginationReactive.pageSize) {
		state.noMore = true
	}
	state.loading = false
}
const onLoad = () => {
	onChange(state.currentPage)
	state.currentPage++
}

const handleToBulletinDetail = (item) => {
	console.log(item)
}

onMounted(() => {
	void fetchNoticeList()
})
</script>

<template>
	<div class="mt-6 border border-border-gutter rounded-2xl ph:hidden">
		<div class="p-6">{{ t(route.meta.title) }}</div>
		<div
			@click="handleToBulletinDetail"
			:key="i"
			v-for="(item, i) in state.list"
			class="p-4 hover:bg-background-secondary border-b flex border-border-gutter">
			<div class="mr-3">
				<base-icon :size="24" :name="'message-center/message-activity-icon-activate'"></base-icon>
			</div>
			<div class="flex-1">
				<div class="flex justify-between mb-2 flex-1">
					<div class="text-style-body-500">{{ item.title }}</div>
					<div class="flex items-center">
						<div class="text-style-medium-400 text-text-tertiary">{{ item.time }}</div>
						<div class="ml-2 text-text-tertiary">
							<base-icon :size="16" :name="'message-center/message-to-detail-icon'"></base-icon>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="py-1 flex justify-end">
			<n-pagination
				class="custom-pagination-class"
				:selectProps="{
					menuProps: {
						class: 'custom-pagination-select-menu-class'
					}
				}"
				@update-page="onChange"
				@update-page-size="onUpdatePageSize"
				v-model:page="paginationReactive.page"
				v-model:page-size="paginationReactive.pageSize"
				:item-count="paginationReactive.count"
				show-size-picker />
		</div>
	</div>
	<div class="web:hidden">
		<n-infinite-scroll class="h-full" :distance="50" @load="onLoad">
			<div class="w-full">
				<div
					:key="i"
					@click="handleToBulletinDetail(item)"
					v-for="(item, i) in state.phList"
					class="py-[9px] hover:bg-background-secondary flex">
					<div class="mr-3">
						<base-icon
							:size="20"
							:name="'message-center/message-bulletin-icon-activate'"></base-icon>
					</div>
					<div class="flex-1">
						<div class="flex-1 w-full">
							<div
								class="text-style-medium-500 text-text-primary truncate line-clamp-2 whitespace-normal">
								{{ item.title }}
							</div>
							<div class="text-style-small-400 text-text-tertiary mt-[2px]">
								{{ item.time }}
							</div>
						</div>
					</div>
				</div>
			</div>
			<div v-if="loading" class="text-text-tertiary text-center my-10">
				{{ $t(`home.text142`) }}
			</div>
			<div v-if="finished" class="text-text-tertiary text-center my-10">
				{{ $t(`home.text143`) }}
			</div>
		</n-infinite-scroll>
	</div>
</template>

<style scoped lang="scss"></style>
