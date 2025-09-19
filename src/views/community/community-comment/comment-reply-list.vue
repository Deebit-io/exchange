<script setup lang="ts">
import avatar from '@/assets/img/copy-trade/avatar.svg'
import { computed, h, reactive, ref } from 'vue'
import {
	communityDeletePostItemComment,
	communityPostCommentPage,
	updatePraiseComment,
	updateTopCommentOperator,
	communityReplyTranslate,
	getHotCommentList
} from '@/api/comunity.ts'
import { useUserStore } from '@/store/modules/user'
import { calcDisplayTimeText } from '../../../utils'
import BaseIcon from '@/components/base/icon/index.vue'
import { NDropdown } from 'naive-ui'
import PlaceholderAvatar from '@/assets/icon/header/trader-placeholder-avatar-icon.svg'
import { useI18n } from 'vue-i18n'
import Avatar from '@/components/common/avatar.vue'
import { useRouter } from 'vue-router'
import { setTraceUserRelation } from '@/api/follow'
import { watch } from 'vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useRoute } from 'vue-router'
import { useThemeStore } from '@/store/modules/theme'
const route = useRoute()

const { t } = useI18n()
const router = useRouter()

const { isWeb } = useWindowResize()
const theme = useThemeStore()
const userStore = useUserStore()
const state = reactive({
	list: [],
	pagination: {
		pageSize: 5,
		currentPage: 1,
		total: 0
	},
	isReplyActive: 'hot',
	secondReplyNo: '',
	moreEditDrawerShow: false
})

const copyList = ref([])
const props = defineProps({
	topicNo: {
		type: [String, Number],
		default: ''
	},
	topicMemberId: {
		type: [String, Number],
		default: ''
	},
	defaultList: {
		type: Array,
		default: () => []
	},
	hotOrNew: {
		type: String,
		default: 'hot'
	},
	// 父评论编号
	commentNo: {
		type: String,
		default: ''
	},
	// 子评论条数
	total: {
		type: Number,
		default: 0
	}
})
const emits = defineEmits(['scrollToReply', 'deleteReply'])
const isDone = ref(false)

watch(
	() => props.defaultList,
	() => {
		state.list = props.defaultList
		state.pagination.currentPage = 1
		isDone.value = false
		copyList.value = JSON.parse(JSON.stringify(props.defaultList))
	},
	{
		immediate: true
	}
)
watch(
	() => props.total,
	() => {
		if (props.total === props.defaultList?.length) {
			isDone.value = true
		}
	}
)

const fetchData = async () => {
	isDone.value = false
	const res = await communityPostCommentPage({
		...state.pagination,
		topicNo: props.topicNo || route.params.topicNo,
		preCommentNo: props.commentNo
	})
	if (Array.isArray(res.data) && res.data.length) {
		if (state.pagination.currentPage === 1) {
			state.list = [...res.data]
			copyList.value = JSON.parse(JSON.stringify(res.data))
		} else {
			state.list = [...state.list, ...res.data]
			copyList.value = JSON.parse(JSON.stringify([...copyList.value, ...res.data]))
		}
	}
	if (res.total <= state.list.length) {
		isDone.value = true
	}
	state.pagination.currentPage++
	state.pagination.total = res.total
}

const handleReplySomeReply = (comment: object) => {
	emits('scrollToReply', comment)
}

// 评论置顶
const updateToTop = async (id: any) => {
	await updateTopCommentOperator({ id: id })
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
		emits('deleteReply', 4, item)
	}
}
const handleOperateOptions = (item: any) => {
	let list = []
	if (userStore.traderInfo.id === item.memberId) {
		list.push({ key: 4, label: t('community.text2') })
	} else {
		list.push({ key: 3, label: t('copy.txt233') })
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
const getHotList = async () => {
	isDone.value = false

	const res = await getHotCommentList({
		...state.pagination,
		topicNo: props.topicNo || route.params.topicNo,
		preCommentNo: props.commentNo
	})
	if (res.data.length) {
		isDone.value = true
	}

	if (Array.isArray(res.data) && res.data.length) {
		if (state.pagination.currentPage === 1) {
			state.list = [...res.data]
			copyList.value = JSON.parse(JSON.stringify(res.data))
		} else {
			state.list = [...state.list, ...res.data]
			copyList.value = JSON.parse(JSON.stringify([...copyList.value, ...res.data]))
		}
	}

	if (res.total <= state.list.length) {
		isDone.value = true
	}
	state.pagination.total = res.total
	state.pagination.currentPage++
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
const list = computed(() => state.list)
const handleReplyTranslatePost = async (item: any) => {
	const replyItem = state.list.find((k) => k.commentNo === item.commentNo)
	const copyItem = copyList.value.find((k) => k.commentNo === item.commentNo)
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

const handleUpdataSecondReply = () => {
	if (props.hotOrNew === 'hot') {
		getHotList()
	} else {
		fetchData()
	}
}
const isPickUp = ref(false)
const handlePickUp = () => {
	isPickUp.value = !isPickUp.value
	if (isPickUp.value) {
		state.list = props.defaultList
	} else {
		state.list = copyList.value
	}
}
</script>

<template>
	<div>
		<div class="pl-[52px] py-2" v-for="(item, index) in list" :key="item.id">
			<div class="flex items-start">
				<Avatar
					:avatar="item.memberHeadUrl || PlaceholderAvatar"
					:avatar-size="40"
					:level-type="item.levelType"
					@click="$router.push(`/trader-detail/${item.memberId}/overview`)"
					:level-size="18"></Avatar>
				<div class="ml-2 text-style-medium-400 flex-1">
					<div class="flex items-center justify-between">
						<div class="flex items-center">
							<div class="text-text-primary mr-1 overflow1Ellipsis max-w-[160px]">
								{{ item.memberName }}
							</div>
							<div class="text-text-tertiary">{{ calcDisplayTimeText(item.createTimeTime) }}</div>
						</div>
						<div>
							<n-dropdown
								v-if="isWeb"
								@select="(option) => handlePostOperateSelect(option, item)"
								class="custom-dropdown-class community-custom-class"
								trigger="click"
								:render-icon="handleOptionsIcon"
								:options="handleOperateOptions(item)">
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
						v-if="item.topFlag"
						class="inline-flex items-center justify-around bg-function-brand-light1-background rounded px-2 py-1">
						<base-icon
							name="community/community_reply_toTop"
							fill-class="text-link-default"
							:size="16"></base-icon>
						<span class="text-style-small-500 text-link-default ml-1">
							{{ t('community.text311') }}
						</span>
					</div>
					<div class="mt-2">
						<template v-if="item.preCommentNo">
							<div class="text-text-primary inline text-nowrap">{{ $t(`community.text1`) }}</div>
							<div
								class="text-text-tertiary inline px-1 text-nowrap line-clamp-1 overflow1Ellipsis">
								@{{ item.preMemberName ? item.preMemberName : t('other.text25') }}
							</div>
						</template>
						<template v-if="+userStore.traderInfo.id !== item.memberId">
							<div class="text-text-primary break-all inline">
								{{ item.commentContent }}
							</div>
						</template>
						<template v-else>
							<div class="text-text-primary break-all inline">
								{{ item.commentContent }}
							</div>
						</template>
						<!-- <n-dropdown
							@select="(option) => handleCommentSelect(option, item)"
							class="custom-dropdown-class"
							trigger="hover"
							:options="[{ key: 0, label: $t(`community.text2`) }]"
							v-else>
							<div class="text-text-primary break-all inline">
								{{ item.commentContent }}
							</div>
						</n-dropdown> -->
					</div>
					<!-- <div
						@click.stop="handleReplyTranslatePost(item)"
						class="mt-2 cursor-pointer text-text-tertiary text-style-medium-400">
						{{ item?.listTranslateFlag ? t('community.text54') : t('community.text53') }}
					</div> -->
					<div class="flex items-center">
						<div class="flex items-center" @click="handleUpdatePraise(item)">
							<base-icon
								:size="20"
								:name="`community/${item.praiseFlag ? 'community_likes_icon_active' : 'community_likes_icon'}`"></base-icon>
							<span class="text-text-disabled ml-1 text-style-medium-2-500">
								{{ item.praiseNum }}
							</span>
						</div>
						<div class="p-1 flex items-center ml-7" @click="handleReplySomeReply(item)">
							<base-icon
								:size="20"
								class="text-text-disabled hover:text-link-default"
								name="community/community_replys_icon"></base-icon>
						</div>
					</div>
				</div>
			</div>
			<div
				class="pl-[48px] text-style-medium-400 text-link-default cursor-pointer"
				@click="handleUpdataSecondReply(item)"
				v-if="total > 2 && state.list.length && index === state.list.length - 1 && !isDone">
				{{ t('home.text30') }}
			</div>
			<div
				v-if="total > 2 && state.list.length && index === state.list.length - 1 && isDone"
				class="pl-[48px] text-style-medium-400 text-link-default cursor-pointer"
				@click="handlePickUp">
				{{ isPickUp ? t('home.text30') : t('pay.text55') }}
			</div>
			<n-drawer v-model:show="state.moreEditDrawerShow" placement="bottom" :height="200">
				<n-drawer-content>
					<div>
						<div
							v-for="editItem in handleOperateOptions(item)"
							:key="editItem.key"
							@click="handlePostOperateSelect(editItem.key, item)"
							class="flex items-center text-style-body-400 text-text-primary py-2.5">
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
								class="w-full bg-background-tertiary rounded text-center text-style-medium-500 text-text-primary px-4 py-2.5"
								@click="() => (state.moreEditDrawerShow = false)">
								{{ $t(`pay.text7`) }}
							</div>
						</div>
					</template>
				</n-drawer-content>
			</n-drawer>
		</div>
	</div>
</template>

<style scoped lang="scss"></style>
