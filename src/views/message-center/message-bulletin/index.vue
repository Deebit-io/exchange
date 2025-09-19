<script setup lang="ts">
import { useRoute } from 'vue-router'
import { computed, onMounted, reactive } from 'vue'
import BaseIcon from 'base/icon/index.vue'
import { noticeInfoDetail, noticeInfoList } from '@/api/message-center.ts'
import { formatDate } from '@/utils'

import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const state = reactive({
	list: [
		// {
		// 	title: '安全提醒',
		// 	activateIcon: 'message-center/message-bulletin-icon-activate',
		// 	inactivateIcon: 'message-center/message-bulletin-icon-inactivate',
		// 	content:
		// 		'您的帐号uxw****.com在非常用的IP地址100.156.230.92登录。若非您本人操作，请立即修改密码。如果是本人操作，请忽略。',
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
		type: 1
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

const handleToBulletinDetail = async ({ id, httpUrl }) => {
	if (httpUrl) {
		window.open(httpUrl)
	}
	const res = await noticeInfoDetail({ id })
	console.log(res)
}

onMounted(() => {
	void fetchNoticeList()
})
</script>

<template>
	<div class="mt-6 border border-border-gutter rounded-2xl ph:hidden">
		<div class="p-6">{{ t(`${route.meta.title}`) }}</div>
		<div
			:key="i"
			@click="handleToBulletinDetail(item)"
			v-for="(item, i) in state.list"
			class="p-4 hover:bg-background-secondary border-b flex border-border-gutter">
			<div class="mr-3">
				<base-icon :size="24" :name="'message-center/message-bulletin-icon-activate'"></base-icon>
			</div>
			<div class="flex-1">
				<div class="flex justify-between mb-2 flex-1">
					<div class="text-style-body-500">{{ item.title }}</div>
					<div class="flex items-center">
						<div class="text-style-medium-400 text-text-tertiary">
							{{ formatDate(item.timeLong) }}
						</div>
						<div class="ml-2 text-text-tertiary">
							<base-icon :size="16" :name="'message-center/message-to-detail-icon'"></base-icon>
						</div>
					</div>
				</div>
				<div class="text-style-small-400 text-text-tertiary">{{ item.contentText }}</div>
				<!-- <div v-if="item.httpUrl" class="mt-2 text-style-small-400-underline text-link-default">
					{{ $t(`community.text10`) }}
				</div> -->
			</div>
		</div>
		<div class="p-4 flex justify-end">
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
	<div class="web:hidden flex-1 !px-4">
		<n-infinite-scroll class="h-fit" :distance="50" @load="onLoad">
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
								{{ formatDate(item.timeLong) }}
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
