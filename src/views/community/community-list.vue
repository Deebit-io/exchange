<script lang="ts" setup>
import CommunityListItem from './community-list-item.vue'
import { computed, getCurrentInstance, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import {
	getPraiseList,
	communityPage,
	communityPostDetail,
	communitySuperTraderPostItemList,
	getFocusTopicList,
	communityMyCollectPostItemList
} from '@/api/comunity.ts'
import Empty from '@/components/common/empty.vue'
import useScrollBottom from '@/hooks/useScrollBottom.ts'
import communityFear from './community-fear.vue'
import CommunityInterested from './community-interested.vue'
import communityHot from './community-hot.vue'
import communityGet from './community-get.vue'
import { useCommunityStore } from '@/store/modules/community'
import { useUserStore } from '@/store/modules/user'
import { onBeforeRouteLeave, useRoute } from 'vue-router'
import LoadingIcon from '@/components/common/lottie-icon.vue'
import { CommunityAction } from '@/enums/community-enum'
import { useMarketStore } from '@/store/modules/market'
import { CommunityDetailDisplayMode } from '@/enums/community-enum.ts'
import { checkIsWeb } from '@/utils'
const marketStore = useMarketStore()
const communityStore = useCommunityStore()
const isWeb = checkIsWeb()
const { removeListener, loadMore, isLoading, isDone } = useScrollBottom()
const userStore = useUserStore()
const route = useRoute()
loadMore(() => {
	if (listLoading.value || state.pagination.currentPage > state.pagination.totalPage) return

	console.log('加载更多>>>>>>>>>>>>>>帖子', state.pagination.currentPage)
	if (current?.parent?.attrs['data-route'] === route.name) {
		fetchList()
	}
})

const props = defineProps({
	memberId: {
		type: String,
		default: () => null
	},
	isComment: {
		type: Boolean,
		default: true
	},
	isCollect: {
		type: Boolean,
		default: false
	},
	isLike: {
		type: Boolean,
		default: false
	},
	isHot: {
		type: Boolean,
		default: false
	},
	isNew: {
		type: Boolean,
		default: false
	},
	isFollow: {
		type: Boolean,
		default: false
	},
	displayMode: {
		type: String,
		default: CommunityDetailDisplayMode.list
	}
})

const initList = () => {
	state.pagination.currentPage = 1
	isDone.value = false
	state.list = []
	console.log('初始化帖子>>>>>>>>>>>>>')
	fetchList()
}

defineExpose({
	initList
})

const state = reactive({
	list: [],
	pagination: {
		totalPage: 0,
		currentPage: 1,
		pageSize: 10
	}
})
const list = computed(() => state.list)

const listLoading = ref(false)
const fetchList = async () => {
	isLoading(true)
	// console.log('before>>>>>>>>>>>>', listLoading.value)
	if (listLoading.value) return
	listLoading.value = true
	// console.log('after>>>>>>>>>>>>', listLoading.value)
	let list = []
	// console.log({
	// 	...props
	// })
	if (props.memberId) {
		// 表示在交易员页面使用，需要查询交易员的帖子
		list = await communitySuperTraderPostItemList({
			...state.pagination,
			memberId: props.memberId
		})
	} else {
		if (props.isCollect) {
			// 收藏页面使用
			list = await communityMyCollectPostItemList({
				...state.pagination,
				keyWords: communityStore.state.keywords
			})
		} else if (props.isLike) {
			// 点赞页面
			list = await getPraiseList({
				...state.pagination,
				keyWords: communityStore.state.keywords
			})
		} else if (props.isHot) {
			list = await communityPage({
				...state.pagination,
				sortType: 1,
				keyWords: communityStore.state.keywords
			})
		} else if (props.isNew) {
			list = await communityPage({
				...state.pagination,
				sortType: 2,
				keyWords: communityStore.state.keywords
			})
		} else if (props.isFollow) {
			list = await getFocusTopicList({
				...state.pagination,
				memberId: userStore.traderInfo.id,
				keyWords: communityStore.state.keywords
			})
		} else {
			list = await communityPage({
				...state.pagination,
				keyWords: communityStore.state.keywords
			})
		}
	}
	if (Array.isArray(list.data) && list.data.length) {
		if (state.pagination.currentPage === 1) {
			state.list = [...list.data]
		} else {
			state.list = [...state.list, ...list.data]
		}
	} else if (state.pagination.currentPage === 1 && !list.data?.length) {
		state.list = []
		isDone.value = true
	} else {
		// 表示加载完了
		isDone.value = true
	}
	if (list.total && state.list.length >= list.total) {
		isDone.value = true
	}
	state.pagination.totalPage = list.totalPage
	state.pagination.currentPage += 1
	listLoading.value = false
	isLoading(false)
}

const handleUpdateItemDetail = async (postItem) => {
	console.log(postItem)
	const body = await communityPostDetail({ topicNo: postItem.topicNo })
	if (body) {
		postItem.praiseFlag = body.praiseFlag
		postItem.collectFlag = body.collectFlag
		postItem.commentNum = body.commentNum
		postItem.praiseNum = body.praiseNum
		postItem.collectNum = body.collectNum
		postItem.picList = body.picList
		postItem.videoList = body.videoList
		postItem.coverInfo = body.coverInfo
		postItem.topicDate = body.topicDate
		postItem.topicDateTime = body.topicDateTime
		postItem.focusOn = body.focusOn
		postItem.topFlag = body.topFlag
		postItem.showFlag = body.showFlag
		postItem.votingOptions = body.votingOptions
		postItem.forwardNum = body.forwardNum
		postItem.lastVoteOption = body.lastVoteOption
		const updatePostItem = state.list.find((item: any) => item.topicNo === body.topicNo)

		if (updatePostItem) {
			updatePostItem.praiseFlag = body.praiseFlag
			updatePostItem.collectFlag = body.collectFlag
			updatePostItem.commentNum = body.commentNum
			updatePostItem.praiseNum = body.praiseNum
			updatePostItem.collectNum = body.collectNum
			updatePostItem.picList = body.picList
			updatePostItem.videoList = body.videoList
			updatePostItem.coverInfo = body.coverInfo
			updatePostItem.topicDate = body.topicDate
			updatePostItem.topicDateTime = body.topicDateTime
			updatePostItem.focusOn = body.focusOn
			updatePostItem.topFlag = body.topFlag
			updatePostItem.showFlag = body.showFlag
			updatePostItem.votingOptions = body.votingOptions
			updatePostItem.lastVoteOption = body.lastVoteOption
		}
	}
}
const resetData = () => {
	state.pagination = {
		currentPage: 1,
		pageSize: 10
	}
	isDone.value = false
	// state.list = []
	setTimeout(() => {
		fetchList()
	}, 10)
}
const current = getCurrentInstance()
watch(
	() => communityStore.tabActive,
	(val) => {
		// data-route的作用主要是为了防止多个缓存的组件触发多次请求
		if (current?.parent?.attrs['data-route'] === route.name && val) {
			resetData()
		}
	},
	{
		deep: true,
		immediate: false
	}
)
watch(
	() => communityStore.state.forceRefresh,
	(val: boolean) => {
		if (val && current?.parent?.attrs['data-route'] === route.name) {
			console.log('强制更新list---------------')
			resetData()
		}
	}
)

const handleDeletePost = async (item: { topicNo: string }) => {
	state.list = state.list.filter((post) => post.topicNo !== item.topicNo)
}

onUnmounted(() => {
	removeListener()
})
const init = () => {
	if (route.name === 'community-topic-detail') {
		communityStore.setKeywords('#' + route.params.topicNo)
	}
}
init()
onMounted(async () => {
	if (route.name !== 'community-detail') {
		// console.log('组件加载了...')
		fetchList()
	}
	if (userStore.isLogin) {
		userStore.getIsTrader()
	}
	if (!marketStore.pertualMarketList?.length) {
		await marketStore.fetchPerpetuaContract()
		await marketStore.listenerPerpetuaWebWorker()
	}
})
watch([() => route.params, () => route.name], () => {
	if (route.name === 'community-topic-detail') {
		communityStore.setKeywords('#' + route.params.topicNo)
	}
	if (route.name === 'community-topic-detail') {
		communityStore.state.cuAction = CommunityAction.hotDetail
	}
})
watch(
	() => communityStore.state.keywords,
	(val, old) => {
		if (val && route.name === 'community-topic-detail') {
			console.log('话题发生改变了', 'new---', val, 'old---', old)
			state.pagination = {
				currentPage: 1,
				pageSize: 10
			}
			isDone.value = false
			state.list = []
			fetchList()
		}
	}
)
// watch(() => props.memberId, (val) => {
// 	if (val) {
// 		state.pagination = {
// 			currentPage: 1,
// 			pageSize: 10
// 		}
// 		state.list = []
// 		fetchList()
// 	}
// })
const scrollTop = ref(0)
onBeforeRouteLeave(() => {
	// let y = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop
	let y = document.getElementById('app')?.scrollTop
	scrollTop.value = y
	if (route.path === '/community/index') {
		communityStore.setTop(y)
	}
})
// 关注后同一个用户的帖子进行关注操作
const updateSamePersonList = (memberId: any) => {
	state.list.forEach((item) => {
		if (item.memberId === memberId) {
			item.focusOn = true
		}
	})
}
</script>
<template>
	<div>
		<template v-if="state.pagination.currentPage === 1 && !state.list.length && !listLoading">
			<!-- <n-empty class="mb-4" :description="$t(`pay.text11`)"></n-empty> -->
			<empty :title="$t(`pay.text11`)" class="py-20" />
		</template>
		<div :key="i" v-for="(item, i) in list" v-else>
			<communityGet
				v-if="!userStore.isLogin && i === 0"
				class="border border-border-subtle rounded-xl mb-6 web:hidden" />
			<CommunityListItem
				:displayMode="props.displayMode"
				:member-id="memberId"
				@update:delete-post-item="handleDeletePost"
				@update:post-item-detail="handleUpdateItemDetail"
				@update:post-list="initList"
				@update:updateSamePersonList="updateSamePersonList"
				:item="item" />
			<!-- <communityFear
				v-if="i === 3"
				:class="!isWeb && 'mx-4'"
				class="border border-border-subtle rounded-xl mb-6 web:hidden" /> -->

			<div class="mb-6 web:hidden"></div>
			<communityHot
				:showBack="false"
				v-if="i === 5"
				:class="
					isWeb
						? 'border  border-border-subtle rounded-xl web:hidden'
						: 'border-y  py-3 border-border-subtle'
				"
				class="" />
			<CommunityInterested v-if="i === 10" class="web:hidden" />
		</div>
	</div>
	<div v-if="!listLoading && isDone && !list.length">
		<Empty />
	</div>
	<div
		v-if="!listLoading && isDone && list.length"
		class="text-style-small-400 text-center text-text-tertiary py-4">
		{{ $t('home.text143') + ' ~' }}
	</div>
	<div
		v-if="listLoading"
		class="flex items-center justify-center py-2"
		:class="state.pagination.currentPage === 1 ? 'h-[300px]' : ''">
		<LoadingIcon class="!w-[24px] !h-[24px]" />
	</div>
</template>
