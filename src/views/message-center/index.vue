<script lang="ts" setup>
import dayjs from 'dayjs'
import { computed, reactive, ref, watch } from 'vue'
import BaseIcon from '@/components/base/icon/index.vue'
import { messageList, messageObtain, noticeInfoList } from '@/api/message-center'
import usePage from '@/hooks/usePage'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import empty from '@/components/common/empty.vue'
import Back from '@/components/common/back.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import LottieIcon from '@/components/common/lottie-icon.vue'
import bus from '@/utils/event-bus.ts'
import { IEventBusName } from '@/utils'
const { isWeb } = useWindowResize()
const { t, locale } = useI18n()
const router = useRouter()
const route = useRoute()

const handleClickMenu = (item: { id: number }) => {
	if (loading.value) {
		return
	}
	activeId.value = item.id
}
const tabs = computed(() => {
	let result = [
		// 公告
		{
			id: 115,
			title: 'router.txt35',
			activateIcon: 'message-center/message-bulletin-icon-activate',
			inactivateIcon: 'message-center/message-bulletin-icon-inactivate'
		},
		// 活动
		{
			id: 116,
			title: 'my.text266',
			activateIcon: 'message-center/message-activity-icon-activate',
			inactivateIcon: 'message-center/message-activity-icon-inactivate'
		},
		// 系统消息
		{
			id: 1,
			title: 'my.text264',
			activateIcon: 'message-center/system-icon',
			inactivateIcon: 'message-center/system-icon'
		},
		// 社区消息
		// {
		// 	id: 100,
		// 	title: 'home.text13',
		// 	activateIcon: 'message-center/community-icon',
		// 	inactivateIcon: 'message-center/community-icon'
		// },
		// 交易消息
		{
			id: 10,
			title: 'my.text7',
			activateIcon: 'message-center/trade-icon',
			inactivateIcon: 'message-center/trade-icon'
		},
		// 钱包消息
		{
			id: 2,
			title: 'my.text163',
			activateIcon: 'message-center/wallet-icon',
			inactivateIcon: 'message-center/wallet-icon'
		},
		// OTC消息
		{
			id: 7,
			title: 'community.text323',
			activateIcon: 'message-center/otc-icon',
			inactivateIcon: 'message-center/otc-icon'
		}
	]
	if (!isWeb.value) {
		result.unshift({
			id: 0,
			title: 'spot.text40',
			activateIcon: '',
			inactivateIcon: ''
		})
	}
	return result
})
const activeId = ref<Number>(route.query.tab ? Number(route.query.tab) || 0 : tabs.value[0].id)
const isTitle = computed(() => {
	return [115, 116].includes(activeId.value)
})
const title = computed(() => {
	return tabs.value.find((item) => item.id === activeId.value)?.title || ''
})
watch(
	() => route.query.tab,
	() => {
		activeId.value = route.query.tab ? Number(route.query.tab) : 0
	}
)
const formatStr = 'YYYY-MM-DD HH:mm:ss'
const conditions = reactive<{
	tid: number | null
	cancelWatch: boolean
}>({
	tid: null,
	cancelWatch: true
})
const initTypes = () => {
	messageObtain().then((res) => {
		console.log(res)
	})
}
const { data, page, pageSize, loading, total, getData } = usePage(messageList, conditions)
const init = () => {
	if (activeId.value === 100) {
		router.push(`/community/message`)
		return
	}
	if (isTitle.value) {
		getNoticeList()
	} else {
		conditions.tid = Number(activeId.value)
		getData()
	}
	if (!activeId.value) {
		getData()
	}
	// initTypes()
}
const getNoticeList = () => {
	loading.value = true
	const param = {
		page: page.value,
		pageSize: pageSize.value,
		type: 1
	}
	if (activeId.value === 116) {
		param.type = 2
	}
	noticeInfoList(param)
		.then(({ count, noticeInfoList }) => {
			data.value =
				noticeInfoList.map((item) => {
					item.messageType = activeId.value
					return item
				}) || []
			total.value = count
		})
		.finally(() => {
			loading.value = false
		})
}
init()
watch(activeId, () => {
	if (activeId.value === 100) {
		router.push(`/community/message`)
		return
	}
	resetData()
	router.replace({
		query: {
			tab: String(activeId.value || 0)
		}
	})
	conditions.tid = activeId
})

watch(loading, (val) => {
	if (!val) {
		bus.emit(IEventBusName.updateNoMessageCount)
	}
})
const resetData = () => {
	page.value = 1
	total.value = 0
	data.value = []
}
const onUpdatePageSize = (val: number) => {
	page.value = 1
	pageSize.value = val
}
const onUpdatePage = (val: number) => {
	page.value = val
}
watch([page, pageSize, activeId, locale], () => {
	if (isTitle.value) {
		getNoticeList()
	} else {
		conditions.tid = Number(activeId.value)
		getData()
	}
})
const dataList = computed(() => {
	return data.value.map((item) => {
		try {
			if (typeof item.extInfo === 'string') {
				item.extInfo = JSON.parse(item.extInfo)
			}
		} catch (err) {
			console.log(err)
		}
		return item
	})
})
const httpReg = /^https?/
const handleClick = (item: any) => {
	console.log(item.extInfo)
	if (item.messageContent?.match(httpReg)) {
		window.open(item.messageContent)
	} else if (item.httpUrl?.match(httpReg)) {
		window.open(item.httpUrl)
	} else if (item.extInfo?.topicNo) {
		router.push(`/community/detail/${item.extInfo.topicNo}`)
	}
	// else if (item.extInfo?.typeInt === 1 && item.extInfo?.symbol) {
	// 	router.push(`/stFuture/${item.extInfo.symbol}`)
	// }
	else if (item.extInfo?.symbol) {
		router.push(`/futures/${item.extInfo.symbol}`)
	} else if (item.extInfo?.userId) {
		router.push(`/trader-detail/${item.extInfo.userId}/overview`)
	} else if (item.extInfo?.code === 8 || item.extInfo?.key === 8) {
		router.push(`/my/my-order/wallet-history-record?tab=withdraw`)
	} else if (item.extInfo?.code === 9 || item.extInfo?.key === 9) {
		router.push(`/my/my-order/wallet-history-record?tab=deposit`)
	}
}
const showRight = (item: { messageType: number }) => {
	if (item.messageType === 1) {
		return false
	}
	return true
}
</script>
<template>
	<div class="h-full w-full ph:hidden pd:hidden">
		<div class="flex justify-center">
			<div class="w-[248px] mt-6">
				<template :key="item.id" v-for="item in tabs">
					<div
						:class="
							item.id === activeId
								? 'bg-background-secondary !text-text-primary'
								: 'text-text-tertiary'
						"
						@click="handleClickMenu(item)"
						class="px-6 py-3 flex mb-1 cursor-pointer text-style-body-500 items-center rounded-r-lg">
						<base-icon
							:class="
								item.id === activeId
									? 'bg-background-secondary !text-text-primary'
									: 'text-text-tertiary'
							"
							:name="(item.id === activeId ? item.activateIcon : item.inactivateIcon) || ''"
							:size="20" />
						<div class="ml-2">{{ $t(item.title) }}</div>
					</div>
				</template>
			</div>
			<div class="flex-1 pt-[24px] px-[40px] pb-[80px]">
				<div class="w-[960px] mx-auto border border-border-gutter rounded-[16px]">
					<h4 class="p-6 text-style-h-4-700">{{ t(title) }}</h4>
					<div
						v-if="loading && page === 1 && !dataList.length"
						class="w-full h-[500px] flex justify-center items-center">
						<LottieIcon :size="28" />
					</div>
					<div v-else-if="dataList?.length" class="min-h-[200px] relative">
						<div
							v-if="loading && dataList.length"
							class="w-full flex justify-center items-center absolute top-0 left-0 bottom-0 right-0 margin-[auto]">
							<div
								class="absolute top-0 left-0 bottom-0 right-0 bg-background-primary opacity-25"></div>
							<LottieIcon :size="28" />
						</div>
						<div class="min-h-[200px]">
							<div
								class="py-4 px-6 border-b border-border-gutter hover:bg-background-secondary"
								v-for="(item, index) in dataList"
								:key="index">
								<template v-if="isTitle">
									<div class="flex items-start justify-between" @click="handleClick(item)">
										<div
											class="text-style-body-500 flex-1 break-all"
											:class="{
												'cursor-pointer hover:text-text-brand':
													item.messageContent?.match(httpReg) || item.httpUrl?.match(httpReg)
											}">
											{{ item.title || item.messageContent }}
										</div>
										<div
											class="cursor-pointer text-text-secondary text-style-medium-400 flex items-center justify-end w-[200px]">
											<div>{{ dayjs(item.timeLong).format(formatStr) }}</div>
											<base-icon
												v-if="showRight(item)"
												class="stroke-text-secondary text-text-secondary"
												name="right"></base-icon>
										</div>
									</div>
								</template>
								<template v-else>
									<div class="flex items-center justify-between" @click="handleClick(item)">
										<div class="text-style-body-500 truncate flex-1">
											{{ item.title || item.messageContent }}
										</div>
										<div
											class="cursor-pointer text-text-secondary text-style-medium-400 flex items-center justify-end w-[200px]">
											<div>{{ dayjs(item.ctime).format(formatStr) }}</div>
											<base-icon
												v-if="showRight(item)"
												class="stroke-text-secondary text-text-secondary"
												name="right"></base-icon>
										</div>
									</div>
									<a
										v-if="item.messageContent?.match(httpReg) || item.httpUrl?.match(httpReg)"
										:href="item.messageContent || item.httpUrl"
										target="_blank"
										class="pt-[8px] text-text-secondary text-[12px] leading-[16px] break-all line-clamp-3 cursor-pointer">
										{{ item.messageContent || item.httpUrl }}
									</a>
									<div
										v-else
										class="pt-[8px] text-text-secondary text-[12px] leading-[16px] break-all line-clamp-3"
										v-html="item.messageContent"></div>
								</template>
							</div>
						</div>
						<div class="flex justify-end p-4" v-if="total">
							<n-pagination
								class="custom-pagination-class"
								v-model:page="page"
								v-model:page-size="pageSize"
								:item-count="total"
								show-size-picker
								@update-page-size="onUpdatePageSize"
								@update-page="onUpdatePage"
								:page-sizes="[10, 20, 30, 40]" />
						</div>
					</div>
					<div v-else>
						<empty />
					</div>
				</div>
			</div>
		</div>
	</div>
	<div class="web:hidden">
		<Back :title="t('home.text29')" />
		<div class="px-4">
			<n-tabs
				v-model:value="activeId"
				:style="{ '--n-tab-gap': '16px', '--n-pane-padding-top': '0' }"
				type="line"
				animated>
				<n-tab-pane v-for="(item, index) in tabs" :name="item.id" :tab="item.id" :key="index">
					<template #tab>
						<div
							class="text-style-body-500"
							:class="[activeId === item.id ? 'text-text-primary' : 'text-text-tertiary']">
							{{ t(item.title) }}
						</div>
					</template>
				</n-tab-pane>
			</n-tabs>
		</div>
		<div
			v-if="loading && page === 1 && !dataList.length"
			class="w-full h-[450px] flex justify-center items-center">
			<LottieIcon :size="28" />
		</div>
		<div v-else-if="dataList?.length" class="relative">
			<div
				v-if="loading && dataList.length"
				class="w-full flex justify-center items-center absolute top-0 left-0 bottom-0 right-0 margin-[auto]">
				<div class="absolute top-0 left-0 bottom-0 right-0 bg-background-primary opacity-25"></div>
				<LottieIcon :size="28" />
			</div>
			<div class="px min-h-[200px]">
				<div
					v-for="(item, index) in dataList"
					:key="index"
					class="py-2 px-4"
					@click="handleClick(item)">
					<div class="flex items-start">
						<base-icon
							:size="20"
							:name="
								item.messageType
									? tabs.find((item1) => item1.id === item.messageType)?.activateIcon || ''
									: ''
							" />
						<div class="ml-3 flex-1">
							<div class="text-style-medium-500 text-text-primary line-clamp-3 break-all">
								{{ item.title || item.messageContent }}
							</div>
							<div class="text-style-small-400 text-text-tertiary">
								{{ dayjs(item.timeLong).format(formatStr) }}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div v-else>
			<empty />
		</div>
		<div class="flex items-center justify-center pt-4 pb-6 break-all" v-if="total">
			<n-pagination
				class="custom-pagination-class"
				v-model:page="page"
				v-model:page-size="pageSize"
				:item-count="total"
				@update-page-size="onUpdatePageSize"
				:page-slot="5"
				@update-page="onUpdatePage"
				:page-sizes="[10, 20, 30, 40]" />
		</div>
	</div>
</template>
<style lang="scss" scoped>
.tabClass {
	:deep(.n-tabs-tab-pad) {
		width: 16px;
	}
}
.custome-pagination {
	flex-wrap: wrap;
}
</style>
