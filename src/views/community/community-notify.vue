<script lang="ts" setup>
import { useCommunityStore } from '@/store/modules/community'
import { CommunityAction } from '@/enums/community-enum'
import { messageList } from '@/api/message-center'
import { calcDisplayTimeText } from '@/utils'
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import useScrollBottom from '@/hooks/useScrollBottom'
import Avatar from '@/components/common/avatar.vue'
import avatarIcon from '@/assets/img/copy-trade/avatar.svg'
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import LoadingIcon from '@/components/common/lottie-icon.vue'
const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const communityStore = useCommunityStore()
const { removeListener, loadMore, isLoading, loading, isDone } = useScrollBottom()
loadMore(() => {
	state.pagination.page += 1
	getMessageList()
})
const state = reactive({
	list: [],
	pagination: {
		page: 1,
		pageSize: 10
	}
})
const initList = () => {
	state.pagination.page = 1
	state.list = []
	getMessageList()
}

defineExpose({
	initList
})
const getMessageList = async () => {
	if (loading.value) return
	isLoading(true)
	const params = {
		...state.pagination,
		tid: 100
	}
	messageList(params)
		.then((result) => {
			if (result.records?.length) {
				state.list = [...state.list, ...result.records]
			} else {
				// 表示加载完了
				isDone.value = true
			}
		})
		.finally(() => {
			isLoading(false)
		})
}
onUnmounted(() => {
	removeListener()
})
onMounted(() => {
	getMessageList()
})
const list = computed(() => {
	return state.list.map((item: { extInfo: string | object }) => {
		if (typeof item.extInfo === 'string') {
			try {
				item.extInfo = JSON.parse(item.extInfo)
			} catch (error) {
				item.extInfo = {}
			}
		}
		return item
	})
})
const init = () => {
	if (route.name === 'community-message') {
		communityStore.setCurrentActon(CommunityAction.notify)
	}
}
onMounted(() => {
	init()
})
const toUser = (item) => {
	if (item.extInfo?.fromUserId) {
		router.push(`/trader-detail/${item.extInfo?.fromUserId}/overview`)
	}
}
const toTopic = (item) => {
	if (item.extInfo?.topicNo) {
		router.push(`/community/detail/${item.extInfo?.topicNo}`)
	}
}
defineOptions({
	name: 'community-message'
})
watch(
	() => route,
	() => {
		if (scrollTop.value) {
			setTimeout(() => {
				window.scrollTo({
					top: scrollTop.value
				})
			}, 100)
		}
	}
)
const scrollTop = ref(0)
onBeforeRouteLeave(() => {
	// let y = window.pageYOffset || document.documentElement.scrollTop || document.body.
	let y = document.getElementById('app')?.scrollTop
	scrollTop.value = y
	communityStore.setTop(y)
})
</script>
<template>
	<div class="web:border border-solid border-border-gutter">
		<p
			class="web:px-6 pdph:px-6 py-5 text-style-h-5-700 text-text-primary border-b border-solid border-border-gutter web:absolute web:w-[600px] bg-background-primary w-[600px] ml-[-0.5px] web:z-[10]">
			{{ t('community.text34') }}
		</p>
		<div v-if="list.length || loading" :size="18" class="min-h-[40px] web:pt-[74px] pdph:px-6">
			<div v-for="item in list" :key="item.id" @click="toTopic(item)">
				<!-- @ -->
				<template v-if="item.messageType === 104">
					<div class="web:px-6 py-4 flex">
						<div class="pt-1 mr-2">
							<base-icon name="community/community_@" :size="24"></base-icon>
						</div>
						<div>
							<Avatar
								:avatar="item.extInfo?.pictureUrl || avatarIcon"
								:avatar-size="32"
								:level-type="item.extInfo?.levelType"
								@click.stop="toUser(item)" />
							<div class="flex items-center my-1">
								<p class="text-style-medium-500 text-text-primary break-all line-clamp-3">
									{{ item.extInfo?.subject }}
								</p>
								<p class="text-style-small-400 text-text-tertiary ml-2 w-[100px]">
									{{ calcDisplayTimeText(item.ctime) }}
								</p>
							</div>
							<div
								v-if="item.extInfo?.title"
								class="text-style-small-400 text-text-secondary border-l border-text-disabled border-solid pl-[6px] break-all cursor-pointer">
								{{ item.extInfo?.title }}
							</div>
						</div>
					</div>
				</template>
				<!-- 引用 -->
				<template v-if="item.messageType === 106">
					<div class="web:px-6 py-4 flex">
						<div class="pt-1 mr-2">
							<base-icon name="community/community_quote" :size="24"></base-icon>
						</div>
						<div>
							<Avatar
								:avatar="item.extInfo?.pictureUrl || avatarIcon"
								:avatar-size="32"
								@click.stop="toUser(item)"
								:level-type="item.extInfo?.levelType" />
							<div class="flex items-start my-1">
								<p class="text-style-medium-500 text-text-primary break-all line-clamp-3">
									{{ item.extInfo?.subject }}
								</p>
								<p class="text-style-small-400 text-text-tertiary ml-2 w-[100px]">
									{{ calcDisplayTimeText(item.ctime) }}
								</p>
							</div>
							<div
								v-if="item.extInfo?.title"
								class="text-style-small-400 text-text-secondary pl-[6px] break-all cursor-pointer">
								{{ item.extInfo?.title }}
							</div>
							<div
								v-if="item.extInfo?.quotedTitle"
								class="text-style-small-400 text-text-secondary border-l border-text-disabled border-solid pl-[6px] break-all">
								{{ item.extInfo?.quotedTitle }}
							</div>
						</div>
					</div>
				</template>
				<!-- 回复 -->
				<template v-if="item.messageType === 101">
					<div class="web:px-6 py-4 flex">
						<div class="pt-1 mr-2">
							<base-icon name="community/community_reply" :size="24"></base-icon>
						</div>
						<div>
							<Avatar
								:avatar="item.extInfo?.pictureUrl || avatarIcon"
								:avatar-size="32"
								:level-type="item.extInfo?.levelType"
								@click.stop="toUser(item)" />
							<div class="flex items-start my-1 w-full">
								<p class="text-style-medium-500 text-text-primary break-all line-clamp-3">
									{{ item.title }}
								</p>
								<p class="text-style-small-400 text-text-tertiary ml-2 w-[100px]">
									{{ calcDisplayTimeText(item.ctime) }}
								</p>
							</div>
							<div class="text-style-medium-500 text-text-primary break-all line-clamp-3 mb-1">
								{{ item.extInfo?.replyContent }}
							</div>
							<div
								v-if="item.extInfo?.title"
								class="text-style-small-400 text-text-secondary border-l border-text-disabled border-solid pl-[6px] break-all cursor-pointer">
								{{ item.extInfo?.title }}
							</div>
						</div>
					</div>
				</template>
				<!-- 置顶 -->
				<template v-if="item.messageType === 102">
					<div class="web:px-6 py-4 flex">
						<div class="pt-1 mr-2">
							<base-icon name="community/community_ToTop" :size="24"></base-icon>
						</div>
						<div>
							<Avatar
								:avatar="item.extInfo?.pictureUrl || avatarIcon"
								:avatar-size="32"
								@click.stop="toUser(item)"
								:level-type="item.extInfo?.levelType" />
							<div class="flex items-center my-1">
								<p class="text-style-medium-500 text-text-primary break-all line-clamp-3">
									{{ item.extInfo?.subject }}
								</p>
								<p class="text-style-small-400 text-text-tertiary ml-2 w-[100px]">
									{{ calcDisplayTimeText(item.ctime) }}
								</p>
							</div>
							<div
								class="text-style-small-400 text-text-secondary border-l border-text-disabled border-solid pl-[6px] break-all cursor-pointer">
								{{ item.extInfo?.title }}
							</div>
						</div>
					</div>
				</template>
				<!-- 点赞 -->
				<template v-if="item.messageType === 103">
					<div class="web:px-6 py-4 flex">
						<div class="pt-1 mr-2">
							<base-icon name="community/community_like" :size="24"></base-icon>
						</div>
						<div>
							<Avatar
								:avatar="item.extInfo?.pictureUrl || avatarIcon"
								:avatar-size="32"
								@click.stop="toUser(item)"
								:level-type="item.extInfo?.levelType" />
							<div class="flex items-center my-1">
								<p class="text-style-medium-500 text-text-primary break-all line-clamp-3">
									{{ item.extInfo?.subject }}
								</p>
								<p class="text-style-small-400 text-text-tertiary ml-2 w-[100px]">
									{{ calcDisplayTimeText(item.ctime) }}
								</p>
							</div>
							<div
								class="text-style-small-400 text-text-secondary border-l border-text-disabled border-solid pl-[6px] break-all cursor-pointer">
								{{ item.extInfo?.title }}
							</div>
						</div>
					</div>
				</template>
				<!-- 投票 -->
				<template v-if="item.messageType === 105">
					<div class="web:px-6 py-4 flex">
						<div class="pt-1 mr-2">
							<base-icon name="community/community_vote" :size="24"></base-icon>
						</div>
						<div>
							<div class="flex items-center my-1">
								<p class="text-style-medium-500 text-text-primary break-all line-clamp-3">
									{{ item.title }}
								</p>
								<p class="text-style-small-400 text-text-tertiary ml-2 w-[100px]">
									{{ calcDisplayTimeText(item.ctime) }}
								</p>
							</div>
							<div
								class="text-style-small-400 text-text-secondary border-l border-text-disabled border-solid pl-[6px] break-all cursor-pointer">
								{{ item.extInfo?.title }}
							</div>
						</div>
					</div>
				</template>
			</div>
		</div>
		<div v-else-if="!loading && !list.length">
			<empty />
		</div>
		<div
			v-if="loading"
			class="flex items-center justify-center py-2"
			:class="state.pagination.page === 1 ? 'h-[400px]' : ''">
			<LoadingIcon class="!w-[24px] !h-[24px]" />
		</div>
		<div
			v-if="!loading && isDone && list.length"
			class="text-style-small-400 text-center text-text-tertiary py-4">
			{{ $t('home.text143') + ' ~' }}
		</div>
	</div>
</template>
