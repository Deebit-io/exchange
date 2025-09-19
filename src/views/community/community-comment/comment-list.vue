<script setup lang="ts">
import avatar from '@/assets/img/copy-trade/avatar.svg'
import { computed, h, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import {
	communityDeletePostItemComment,
	communityPostCommentPage,
	communityPostItemCommentAdd,
	getHotCommentList,
	updatePraiseComment,
	updateTopCommentOperator,
	communityReplyTranslate
} from '@/api/comunity.ts'
import { useUserStore } from '@/store/modules/user'
import { calcDisplayTimeText } from '../../../utils'
import BaseIcon from '@/components/base/icon/index.vue'
import BaseButton from '@/components/base/button/index.vue'
import Avatar from '@/components/common/avatar.vue'
import { NDropdown } from 'naive-ui'
import useScrollBottom from '@/hooks/useScrollBottom.ts'
import PlaceholderAvatar from '@/assets/icon/header/trader-placeholder-avatar-icon.svg'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { message } from '@/utils/customNavieComponent.ts'
import { setTraceUserRelation } from '@/api/follow'
import CommunityReplyList from './comment-reply-list.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import lottieIcon from '@/components/common/lottie-icon.vue'
import { useThemeStore } from '@/store/modules/theme'
import notice from '@/components/base/notice'
import { USERLEVER } from '@/enums/user-enum'

const { isWeb } = useWindowResize()
const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const { removeListener, loadMore, isLoading, isDone } = useScrollBottom()
const theme = useThemeStore()
loadMore(() => {
	state.pagination.currentPage += 1
	state.secondReplyNo = ''
	if (state.isReplyActive === 'hot') {
		getHotList()
	} else {
		fetchData()
	}
})

const userStore = useUserStore()

const commentInputRef = ref()
const replyFocus = ref(false)
const state = reactive({
	confirmDeleteShow: false,
	deleteSuccessShow: false,
	operateItem: {},
	list: [],
	copyList: [],
	pagination: {
		pageSize: 20,
		currentPage: 1,
		total: 0
	},
	replyPagination: {
		pageSize: 5,
		currentPage: 1,
		total: 0
	},
	replyContent: '',
	replyComment: null,
	replyPlaceholder: '',
	isReplyActive: 'hot',
	secondReplyNo: '',
	moreEditDrawerShow: false,
	replyModalShow: false
})

const t_replyPlaceholder = computed(() => t(`community.text22`))

const props = defineProps({
	topicNo: {
		type: [String, Number],
		default: ''
	},
	topicMemberId: {
		type: [String, Number],
		default: ''
	},
	commentNum: {
		type: Number,
		default: 0
	}
})
const emits = defineEmits(['update:detail'])
const handleReplyComment = async () => {
	let params
	if (!state.replyContent.trim()) return
	if (state.replyContent.trim().length < 3 || state.replyContent.trim().length > 100) {
		message.error(t(`community.replyCommentLimit`))
		return
	}
	if (state.replyComment) {
		// 回复某一条评论
		params = {
			topicNo: props.topicNo,
			commentContent: state.replyContent.trim(),
			preCommentNo: state.replyComment.commentNo
		}
	} else {
		// 评论帖子
		params = {
			topicNo: props.topicNo,
			commentContent: state.replyContent.trim()
		}
	}
	if (!state.replyContent.trim()) {
		return
	}
	await communityPostItemCommentAdd(params)
	message.success(state.replyComment ? t('community.comment') : t(`community.replay`))
	state.replyModalShow = false
	handleFinishComment()
}

const handleFinishComment = () => {
	commentInputRef.value.clear()
	state.replyContent = ''
	state.replyComment = null
	state.pagination.currentPage = 1
	state.replyPlaceholder = ''
	getHotList()
	emits('update:detail')
}
const commentLoading = ref(false)
const fetchData = async (replyNo?: number, comment?: any) => {
	isLoading(true)
	commentLoading.value = true
	const res = await communityPostCommentPage({
		...state.pagination,
		topicNo: props.topicNo,
		preCommentNo: replyNo
	})
	commentLoading.value = false
	if (replyNo) {
		const item = state.list.find((k) => k.id === comment.id)
		if (item) {
			item.childComments.data = [...item.childComments.data, ...res.data]
		}
	} else {
		if (Array.isArray(res.data) && res.data.length) {
			if (state.pagination.currentPage === 1) {
				state.list = res.data || []
			} else {
				state.list = [...state.list, ...res.data]
			}
			state.copyList = JSON.parse(JSON.stringify([...state.copyList, ...res.data]))
		} else {
			isDone.value = true
		}

		state.pagination.total = res.total
	}
	isLoading(false)
}
const list = computed(() => {
	return state.list
})

const handleReplySomeReply = (comment: object) => {
	state.replyComment = comment
	state.replyPlaceholder = `@${comment.memberName} `
	state.replyModalShow = true
}

// 评论置顶
const updateToTop = async (id: any) => {
	await updateTopCommentOperator({ id: id })
	state.pagination.currentPage = 1
	state.list = []
	if (state.isReplyActive) {
		getHotList()
	} else {
		fetchData()
	}
}

const getToTraderDetailPath = (item: any) => {
	if (item.levelType === USERLEVER.kol) {
		return `/kol/${item.memberId}/overview`
	} else {
		return `/trader-detail/${item.memberId}/overview`
	}
}
const handleConfirmDelPost = async () => {
	await communityDeletePostItemComment({ id: state.operateItem.id })
	handleFinishComment()
	state.confirmDeleteShow = false
	// state.deleteSuccessShow = true
	notice.success(t(`community.postItemDeleteSuccessText`))
	state.list = state.list.filter((k) => k.id !== state.operateItem.id)
}
const handleToLogin = () => {
	const redirect_url = window.btoa(location.href)
	router.push({ path: '/login', query: { redirect_url } })
}
const handlePostOperateSelect = async (key: number, item) => {
	if (!userStore.isLogin) {
		handleToLogin()
		return
	}
	if (key === 1) {
		// 置顶
		updateToTop(item.id)
	} else if (key === 3) {
		// 拉黑
		const params = {
			userId: item.memberId,
			status: 1,
			types: 1
		}
		await setTraceUserRelation(params)
		if (state.isReplyActive === 'hot') {
			getHotList()
		} else {
			fetchData()
		}
	} else if (key === 4) {
		// 删除
		state.confirmDeleteShow = true
		state.operateItem = item
	}
	state.moreEditDrawerShow = false
}
const handleSecondReplyDel = (key: number, item: any) => {
	handlePostOperateSelect(key, item)
}
const handleOperateOptions = (item: any) => {
	let list = []
	// 置顶取消置顶
	if (userStore.traderInfo.id === props.topicMemberId) {
		list.push({ key: 1, label: item.topFlag ? t('community.text310') : t('community.text311') })
	}
	if (userStore.traderInfo.id === item.memberId) {
		list.push({ key: 4, label: t('community.text2') }) // 删除
	} else {
		list.push({ key: 3, label: t('copy.txt233') }) // 拉黑
	}
	if (
		userStore.traderInfo.id === props.topicMemberId &&
		userStore.traderInfo.id !== item.memberId
	) {
		list.push({ key: 4, label: t('community.text2') }) // 删除
	}
	return list
}
const handleOptionsIcon = (row: any) => {
	let name = ''
	if (row.key === 1) {
		name = 'community/community_collect_icon'
	} else if (row.key === 2) {
		name = 'community/community_toTop_icon'
	} else if (row.key === 3) {
		name = 'community/community_block_icon'
	} else if (row.key === 4) {
		name = 'community/community_delete_icon'
	}
	return h(BaseIcon, { name: name, size: 16 })
}
// 获取更多下拉图标
const getOptionsIcon = (key: number) => {
	let name = ''
	if (key === 1) {
		name = 'community/community_collect_icon'
	} else if (key === 2) {
		name = 'community/community_toTop_icon'
	} else if (key === 3) {
		name = 'community/community_block_icon'
	} else if (key === 4) {
		name = 'community/community_delete_icon'
	}
	return name
}
// 热门最新评论切换
const handleChangeReplyActive = (type: string) => {
	state.pagination.currentPage = 1
	state.list = []
	if (type === 'hot') {
		state.isReplyActive = 'hot'
		getHotList()
	} else if (type === 'new') {
		state.isReplyActive = 'new'
		fetchData()
	}
}
// 请求热门评论
const getHotList = async (replyNo?: number, comment?: any) => {
	commentLoading.value = true
	isLoading(true)
	const res = await getHotCommentList({
		...state.pagination,
		topicNo: props.topicNo,
		preCommentNo: replyNo
	})
	commentLoading.value = false
	if (replyNo) {
		const item = state.list.find((k) => k.id === comment.id)
		if (item) {
			item.childComments.data = [...item.childComments.data, ...res.data]
		}
	} else {
		if (Array.isArray(res.data) && res.data.length) {
			if (state.pagination.currentPage === 1) {
				state.list = res.data || []
			} else {
				state.list = [...state.list, ...res.data]
			}
			state.copyList = JSON.parse(JSON.stringify([...state.copyList, ...res.data]))
		} else {
			isDone.value = true
		}
		state.pagination.total = res.total
	}

	isLoading(false)
}

// 评论点赞
const handleUpdatePraise = async (item: any) => {
	await updatePraiseComment({ commentNo: item.commentNo })
	const updateItem = state.list?.find((child) => child.id === item.id)
	if (updateItem) {
		updateItem.praiseFlag = !item.praiseFlag
		if (!item.praiseFlag) {
			updateItem.praiseNum -= 1
		} else {
			updateItem.praiseNum += 1
		}
	}
}

const handleUpdataSecondReply = (item: any, comment: any) => {
	state.secondReplyNo = item.commentNo
	if (state.isReplyActive) {
		getHotList(item.commentNo, comment)
	} else {
		fetchData(item.commentNo, comment)
	}
}
const handleReplyTranslatePost = async (item: any) => {
	const replyItem = state.list.find((k) => k.commentNo === item.commentNo)
	const copyItem = state.copyList.find((k) => k.commentNo === item.commentNo)
	if (item.listTranslateFlag && replyItem) {
		replyItem.commentContent = copyItem?.commentContent
		replyItem.listTranslateFlag = false
		return
	}
	// 帖子评论翻译
	const params = {
		commentNo: item.commentNo
	}
	const result = await communityReplyTranslate(params)
	if (replyItem) {
		replyItem.commentContent = result.translateContent
		replyItem.listTranslateFlag = true
	}
}

onUnmounted(() => {
	removeListener()
})

onMounted(() => {
	getHotList()
})
watch(route, () => {
	state.pagination.currentPage = 1
	state.pagination.total = 0
	state.list = []
	getHotList()
})
const changeFocus = () => {
	replyFocus.value = !replyFocus.value
}
const replyInput = (str) => {
	state.replyContent = str
}
</script>

<template>
	<div class="w-full">
		<div class="px-4 pb-4 border-b border-border-gutter">
			<div class="flex items-start">
				<Avatar
					:avatar="userStore.traderInfo?.profilePictureUrl || avatar"
					:avatar-size="40"
					:level-type="userStore.traderInfo?.levelType"
					:level-size="18"
					:round="false"
					:radius="8"></Avatar>
				<div class="flex-1 pl-2">
					<n-input
						id="replay"
						ref="commentInputRef"
						@keyup.enter="handleReplyComment"
						@focus="changeFocus"
						@blur="changeFocus"
						:placeholder="state.replyPlaceholder || t_replyPlaceholder"
						type="textarea"
						@input="replyInput"
						class="w-full !bg-transparent text-style-h-5-400 text-text-tertiary px-[10px] !border-none !outline-none"
						size="small"
						:autosize="{
							minRows: 1,
							maxRows: 4
						}" />
				</div>
				<div
					v-if="!replyFocus && !state.replyContent"
					@click="handleReplyComment"
					:class="
						state.replyContent && state.replyContent.match(/\S/g)
							? 'bg-function-brand text-always-black'
							: 'text-text-disabled bg-background-disabled !cursor-not-allowed'
					"
					class="px-2.5 rounded-full py-1.5 text-style-medium-500 cursor-pointer ml-[8px]">
					{{ $t(`community.text1`) }}
				</div>
			</div>
			<div v-if="replyFocus || state.replyContent" class="flex items-center justify-end mt-[8px]">
				<div
					@click="handleReplyComment"
					:class="
						state.replyContent && state.replyContent.match(/\S/g)
							? 'bg-function-brand text-always-black'
							: 'text-text-disabled bg-background-disabled !cursor-not-allowed'
					"
					class="px-2.5 rounded-full py-1.5 text-style-medium-500 cursor-pointer">
					{{ $t(`community.text1`) }}
				</div>
			</div>
		</div>
		<div class="flex items-center justify-between px-6 py-4">
			<p class="text-style-body-700 text-text-primary">
				{{ t('community.text1') }}({{ state.pagination.total }})
			</p>
			<div class="flex items-center justify-end">
				<div
					class="text-style-medium-500 cursor-pointer"
					:class="state.isReplyActive === 'hot' ? 'text-text-primary' : 'text-text-tertiary'"
					@click="handleChangeReplyActive('hot')">
					{{ t('community.text301') }}
				</div>
				<div
					class="text-style-medium-500 cursor-pointer ml-3"
					:class="state.isReplyActive === 'new' ? 'text-text-primary' : 'text-text-tertiary'"
					@click="handleChangeReplyActive('new')">
					{{ t('community.text314') }}
				</div>
			</div>
		</div>
		<div>
			<div
				:key="comment.id"
				v-for="comment in list"
				class="hover:bg-background-secondary px-6 py-2">
				<div class="flex">
					<router-link class="w-10 h-10" :to="getToTraderDetailPath(comment)">
						<!-- <img
							class="w-full h-full rounded-full"
							:src="comment.memberHeadUrl ? comment.memberHeadUrl : PlaceholderAvatar"
							alt="" /> -->
						<Avatar
							:avatar="comment.memberHeadUrl || PlaceholderAvatar"
							:avatar-size="40"
							:level-type="comment.levelType"
							:round="false"
							radius="8"
							:level-size="16"></Avatar>
					</router-link>
					<div class="ml-2 text-style-medium-400 flex-1">
						<div class="flex items-center justify-between">
							<div>
								<div class="text-text-primary mr-1 line-clamp-1 overflow1Ellipsis">
									<p>
										{{ comment.memberName ? comment.memberName : t('other.text25') }}
									</p>
								</div>
								<div class="text-text-tertiary">
									{{ calcDisplayTimeText(comment.createTimeTime) }}
								</div>
							</div>
							<div>
								<n-dropdown
									v-if="isWeb"
									@select="(option) => handlePostOperateSelect(option, comment)"
									class="custom-dropdown-class community-custom-class"
									trigger="click"
									:render-icon="handleOptionsIcon"
									:options="handleOperateOptions(comment)">
									<div class="p-1">
										<base-icon
											:name="
												theme.value === 'dark'
													? 'community/community_tabBar_more_dark'
													: 'community/community_tabBar_more'
											"
											:size="20"></base-icon>
									</div>
								</n-dropdown>
								<div v-else class="p-1" @click="() => (state.moreEditDrawerShow = true)">
									<base-icon
										:name="
											theme.value === 'dark'
												? 'community/community_tabBar_more_dark'
												: 'community/community_tabBar_more'
										"
										:size="20"></base-icon>
								</div>
							</div>
						</div>
						<div
							v-if="comment.topFlag"
							class="inline-flex items-center justify-around bg-function-brand-light1-background rounded px-2 py-1">
							<base-icon
								name="community/community_reply_toTop"
								fill-class="text-link-default"
								:size="16"></base-icon>
							<span class="text-style-small-500 text-link-default ml-1">
								{{ t('community.text311') }}
							</span>
						</div>
						<div class="inline-flex items-center mt-2">
							<template v-if="comment.preCommentNo">
								<div class="text-text-primary">{{ $t(`community.text1`) }}</div>
								<div class="text-text-tertiary px-1">@{{ comment.preMemberName }}</div>
							</template>
							<template v-if="+userStore.traderInfo.id !== comment.memberId">
								<div class="text-text-primary whitespace-pre-wrap break-all">
									{{ comment.commentContent }}
								</div>
							</template>
							<n-dropdown
								@select="(option) => handlePostOperateSelect(option, comment)"
								class="custom-dropdown-class"
								trigger="hover"
								:options="handleOperateOptions(comment)"
								v-else>
								<div class="text-text-primary whitespace-pre-wrap break-all">
									{{ comment.commentContent }}
								</div>
							</n-dropdown>
						</div>

						<!-- <div
							@click.stop="handleReplyTranslatePost(comment)"
							class="mt-2 cursor-pointer text-text-tertiary text-style-medium-400">
							{{ comment?.listTranslateFlag ? t('community.text54') : t('community.text53') }}
						</div> -->
						<div class="flex items-center">
							<div class="flex items-center" @click="handleUpdatePraise(comment)">
								<base-icon
									:size="20"
									:name="`community/${comment.praiseFlag ? 'community_likes_icon_active' : 'community_likes_icon'}`"></base-icon>
								<span class="text-text-disabled ml-1 text-style-medium-2-500">
									{{ comment.praiseNum }}
								</span>
							</div>
							<div class="p-1 flex items-center ml-7" @click="handleReplySomeReply(comment)">
								<base-icon
									:size="20"
									class="text-text-disabled hover:text-link-default"
									name="community/community_replys_icon"></base-icon>
								<span class="text-text-disabled ml-1 text-style-medium-2-500">
									{{ comment?.childComments?.total }}
								</span>
							</div>
						</div>
					</div>
				</div>
				<CommunityReplyList
					:default-list="comment?.childComments?.data"
					:total="comment?.childComments?.total"
					:commentNo="comment.commentNo"
					@scroll-to-reply="handleReplySomeReply"
					:hot-or-new="state.isReplyActive"
					:topic-member-id="props.topicMemberId"
					@delete-reply="handleSecondReplyDel" />
				<n-drawer v-model:show="state.moreEditDrawerShow" placement="bottom" :height="200">
					<n-drawer-content>
						<div>
							<div
								v-for="editItem in handleOperateOptions(comment)"
								:key="editItem.key"
								@click="handlePostOperateSelect(editItem.key, comment)"
								class="flex items-center text-style-body-400 text-text-primary py-2.5 cursor-pointer">
								<base-icon
									:name="getOptionsIcon(editItem.key)"
									class="mr-3"
									:size="24"
									fill-class=""></base-icon>
								{{ t(editItem.label) }}
							</div>
						</div>
						<template #footer>
							<div class="w-full">
								<div
									class="w-full bg-background-tertiary rounded text-center text-style-medium-500 text-text-primary px-4 py-2.5 cursor-pointer"
									@click="() => (state.moreEditDrawerShow = false)">
									{{ $t(`pay.text7`) }}
								</div>
							</div>
						</template>
					</n-drawer-content>
				</n-drawer>
			</div>
			<div
				v-if="commentLoading"
				class="relative flex items-center justify-center w-fulll"
				:class="state.pagination.currentPage === 1 ? 'h-[100px]' : ''">
				<lottieIcon size="24" />
			</div>
		</div>
	</div>
	<n-modal
		v-model:show="state.deleteSuccessShow"
		transform-origin="center"
		class="bg-background-primary">
		<div class="w-[352px] px-6">
			<div class="flex justify-center pt-10">
				<base-icon name="community/del-success-icon" :size="80"></base-icon>
			</div>
			<div class="text-style-body-700 mt-3 text-text-primary pb-10">
				{{ $t(`community.postItemDeleteSuccessText`) }}
			</div>
			<div class="flex py-3">
				<base-button
					size="large"
					@click="state.deleteSuccessShow = false"
					class="w-full !bg-background-inverse-primary !text-text-inverse-primary text-style-medium-500">
					{{ $t(`community.text15`) }}
				</base-button>
			</div>
		</div>
	</n-modal>
	<n-modal
		v-model:show="state.confirmDeleteShow"
		transform-origin="center"
		class="bg-background-primary">
		<div class="w-[352px] px-6">
			<div class="flex justify-center pt-10">
				<base-icon name="community/confirm-del-icon1" :size="80"></base-icon>
			</div>
			<div class="text-style-body-700 mt-3 text-text-primary pb-10">
				{{ $t(`community.text14`) }}
			</div>
			<div class="flex py-3">
				<base-button
					@click="state.confirmDeleteShow = false"
					size="large"
					class="mr-4 w-[170px] text-text-primary text-style-medium-500">
					{{ $t(`pay.text7`) }}
				</base-button>
				<base-button
					size="large"
					@click="handleConfirmDelPost"
					class="w-[170px] !bg-background-inverse-primary !text-text-inverse-primary text-style-medium-500">
					{{ $t(`pay.text8`) }}
				</base-button>
			</div>
		</div>
	</n-modal>
	<n-modal
		v-model:show="state.replyModalShow"
		transform-origin="center"
		class="bg-background-primary">
		<div class="w-[600px] p-4 rounded-xl border border-border-gutter border-solid">
			<div class="flex items-center justify-between py-4 px-4">
				<h5 class="text-style-h-5-700 text-text-primary">{{ $t(`community.text1`) }}</h5>
				<base-icon
					name="community/confirm-del-icon"
					:size="24"
					@click="() => (state.replyModalShow = false)"></base-icon>
			</div>
			<div class="flex items-center px-4 pb-4 mt-[24px]">
				<Avatar
					:avatar="state.replyComment?.memberHeadUrl || avatar"
					:avatar-size="40"
					:level-type="state.replyComment?.levelType"
					:level-size="18"
					:round="false"
					:radius="8"></Avatar>
				<div class="pl-2">
					<div class="flex items-center">
						<div class="text-text-primary text-style-body-700 mr-1">
							{{ state.replyComment?.memberName }}
						</div>
						<div class="text-text-tertiary ml-[16px] text-style-medium-400">
							{{ calcDisplayTimeText(state.replyComment?.createTimeTime) }}
						</div>
					</div>
					<div class="text-text-primary text-style-body-500">
						{{ state.replyComment?.commentContent }}
					</div>
				</div>
			</div>
			<div class="mb-[24px] h-[1px] bg-background-disabled"></div>
			<div class="px-4 pb-4">
				<div class="flex">
					<Avatar
						:avatar="userStore.traderInfo?.profilePictureUrl || avatar"
						:avatar-size="40"
						:level-type="userStore.traderInfo?.levelType"
						:level-size="18"
						:round="false"
						:radius="8"></Avatar>
					<div class="flex-1 pl-2">
						<n-input
							id="replay"
							ref="commentInputRef"
							@keyup.enter="handleReplyComment"
							:placeholder="state.replyPlaceholder || t_replyPlaceholder"
							type="textarea"
							@input="replyInput"
							class="w-full !bg-transparent text-style-h-5-400 text-text-tertiary px-[10px] !border-none !outline-none"
							size="small"
							:autosize="{
								minRows: 1,
								maxRows: 4
							}" />
					</div>
				</div>
			</div>
			<div class="flex items-center justify-end mt-[24px] mr-[16px] mb-[16px]">
				<div
					@click="handleReplyComment"
					:class="
						state.replyContent && state.replyContent.match(/\S/g)
							? 'bg-function-brand text-always-black'
							: 'text-text-disabled bg-background-disabled !cursor-not-allowed'
					"
					class="px-4 rounded py-2 text-style-medium-500 cursor-pointer">
					{{ $t(`community.text1`) }}
				</div>
			</div>
		</div>
	</n-modal>
</template>

<style scoped lang="scss">
:deep(.n-input) {
	border: none !important;
	--n-border: none !important;
}
</style>
