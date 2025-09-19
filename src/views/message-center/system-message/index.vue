<script setup lang="ts">
import { computed, onMounted, reactive, watch } from 'vue'
import BaseIcon from 'base/icon/index.vue'
import {
	deleteUserMessage,
	updateMessageStatus,
	userMessage,
	userMessageType
} from '@/api/message-center.ts'
import { NTabs } from 'naive-ui'
import { formatDate } from '../../../utils'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
const { t, locale } = useI18n()
const { isWeb } = useWindowResize()
const route = useRoute()
const fetchMessageType = async () => {
	const res = await userMessageType()
	if (res.typeList.length) {
		res.typeList.forEach((type: any) => {
			type['page'] = 1
			type['pageSize'] = 10
			type['list'] = []
			type['count'] = 0
			type['currentPage'] = 1
			type['phList'] = []
			type['finished'] = false
			type['loading'] = false
		})
		state.typeList = res.typeList
		const id = Number(route.query.messageType) || state.typeList[0].tid
		setTimeout(() => {
			state.curType = id
			state.active = id
			fetchUserMessage(state.typeList.find((item) => item.tid === id))
		}, 300)
	}
}

watch(
	() => locale.value,
	() => fetchMessageType()
)

const handleUpdateValue = (data: number) => {
	state.curType = data
	fetchUserMessage(state.typeList.find((item) => item.tid === data))
}

const fetchUserMessage = async (item) => {
	if (item.loading) return
	item.loading = true
	const res = await userMessage({
		page: item.page,
		pageSize: item.pageSize,
		messageType: item.tid
	})
	if (Array.isArray(res.userMessageList)) {
		item.list = res.userMessageList
		item.count = res.count
		item.phList = item.phList.concat(res.userMessageList)
	}

	if (res.userMessageList.length < item.pageSize) {
		item.finished = true
	}
	item.loading = false
}
const onLoad = () => {
	let item = state.typeList.find((k) => k.tid === state.active)
	fetchUserMessage(item)
	item.currentPage++
}
const state = reactive({
	typeList: [],
	curType: 0,
	list: [],
	active: 0
})
const active = computed(() => state.active)

const handleUpdateMessageStatus = async (message: { id: number }, isAll = 0) => {
	console.log(message)

	if (isAll) {
		await updateMessageStatus()
	} else {
		await updateMessageStatus({ id: message.id })
	}

	await refreshCurTypeTableList()
}

const refreshCurTypeTableList = async () => {
	const item = state.typeList.find((item) => item.tid === state.curType)
	item.phList = []
	await fetchUserMessage(item)
}

const handleDeleteUserMessage = async (message: { id: number }, isAll = 0) => {
	if (isAll) {
		await deleteUserMessage()
	} else {
		await deleteUserMessage({ ids: `${message.id}` })
	}

	await refreshCurTypeTableList()
}
const getOptionsIconType = (type: number) => {
	let name = ''
	if (type === 101) {
		name = 'community/community_reply'
	} else if (type === 102) {
		name = 'community/community_ToTop'
	} else if (type === 103) {
		name = 'community/community_like'
	} else if (type === 104) {
		name = 'community/community_@'
	} else if (type === 105) {
		name = 'community/community_vote'
	} else if (type === 106) {
		name = 'community/community_quote'
	} else {
		name = 'message-center/message-bulletin-icon-activate'
	}
	return name
}
const handleActiveChange = (active: any) => {
	state.active = active
	const typeInfo = state.typeList.find((item) => item.tid === active)
	fetchUserMessage(typeInfo)
}
const onChange = (page: number, item) => {
	item.page = page
	fetchUserMessage(item)
}
const onUpdatePageSize = (pageSize: number, item) => {
	item.pageSize = pageSize
	item.page = 1
	fetchUserMessage(item)
}

onMounted(() => {
	fetchMessageType()
	if (!isWeb.value) handleUpdateMessageStatus({ id: -1 }, 1)
})
</script>

<template>
	<div class="mt-6 border border-border-gutter rounded-2xl ph:hidden">
		<n-tabs
			type="line"
			v-if="state.typeList.length"
			:value="state.curType"
			animated
			@update-value="handleUpdateValue"
			size="large"
			:tabs-padding="24">
			<template #suffix>
				<div class="flex items-center cursor-pointer">
					<div
						class="text-style-medium-400 text-link-default"
						@click="handleUpdateMessageStatus({ id: -1 }, 1)">
						{{ $t(`my.text3`) }}
					</div>
					<div
						@click="handleDeleteUserMessage({ id: -1 }, 1)"
						class="text-style-medium-400 text-link-default ml-4">
						{{ $t(`my.text4`) }}
					</div>
				</div>
			</template>
			<n-tab-pane :key="item.tid" v-for="item in state.typeList" :tab="item.title" :name="item.tid">
				<div
					:key="i"
					@click="handleUpdateMessageStatus(item)"
					v-for="(message, i) in item.list"
					class="p-4 hover:bg-background-secondary cursor-pointer border-b flex border-border-gutter text-text-primary">
					<div class="mr-3">
						<base-icon
							:size="24"
							:class="message.status === 2 && 'text-text-tertiary'"
							:name="`${message.status === 1 ? 'message-center/system-message-icon-activate' : 'message-center/system-message-icon-inactivate'}`"></base-icon>
					</div>
					<div class="flex-1">
						<div class="flex justify-between mb-2 flex-1">
							<div
								class="text-style-body-500"
								:class="message.status === 2 && 'text-text-tertiary'">
								{{ message.messageContent }}
							</div>
							<div class="flex items-center" @click.stop="handleDeleteUserMessage(message)">
								<div class="text-style-medium-400 text-link-default">
									{{ $t(`community.text2`) }}
								</div>
							</div>
						</div>
						<div class="text-style-medium-400 text-text-tertiary">
							{{ formatDate(message.ctime) }}
						</div>
						<!--						<div class="text-style-small-400 text-text-tertiary">{{ item.content }}</div>-->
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
						@update-page="(page: number) => onChange(page, item)"
						@update-page-size="(pageSize: number) => onUpdatePageSize(pageSize, item)"
						v-model:page="item.page"
						v-model:page-size="item.pageSize"
						:item-count="item.count"
						show-size-picker />
				</div>
			</n-tab-pane>
		</n-tabs>
	</div>
	<div class="web:hidden h-full overflow-hidden relative px-4">
		<!-- <base-icon
			name="message-center/h5-message-right-icon"
			:size="20"
			class="rotate-180 absolute left-0 top-[12px] z-9999" /> -->
		<n-tabs type="line" :value="active" animated @update:value="handleActiveChange">
			<template v-for="item in state.typeList" :key="item.tid">
				<n-tab-pane :name="item.tid" :tab="item.title">
					<n-infinite-scroll class="h-[calc(100%-60px)]" :distance="50" @load="onLoad">
						<div class="w-full">
							<div
								:key="i"
								@click="handleDeleteUserMessage(item)"
								v-for="(child, i) in item?.phList"
								class="py-2.5 hover:bg-background-secondary border-b flex border-border-gutter">
								<div class="mr-3">
									<base-icon :size="24" :name="getOptionsIconType(child.messageType)"></base-icon>
								</div>
								<div class="text-style-small-400 text-text-tertiary mt-[2px]">
									{{ formatDate(child.ctime) }}
								</div>
							</div>
						</div>
						<div v-if="item.loading" class="text-text-tertiary text-center my-10">
							{{ $t(`home.text142`) }}
						</div>
						<div v-if="item.finished" class="text-text-tertiary text-center my-10">
							{{ $t(`home.text143`) }}
						</div>
					</n-infinite-scroll>
				</n-tab-pane>
			</template>
		</n-tabs>
		<!-- <base-icon
			name="message-center/h5-message-right-icon"
			:size="20"
			class="absolute right-0 top-[12px] z-9999" /> -->
	</div>
</template>

<style scoped lang="scss"></style>
