<script setup lang="ts">
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router'
import { onMounted, reactive, watch, ref } from 'vue'
import BaseIcon from '@/components/base/icon/index.vue'
import { communityPostDetail } from '@/api/comunity.ts'
import CommunityListItem from '@/views/community/community-list-item.vue'
import { CommunityDetailDisplayMode, CommunityAction } from '@/enums/community-enum.ts'
import CommunityCommentList from '@/views/community/community-comment/comment-list.vue'
import { useI18n } from 'vue-i18n'
import { useCommunityStore } from '@/store/modules/community'
const communityStore = useCommunityStore()
const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const state = reactive({
	detail: {}
})
const topicNo = ref(route.params.topicNo as string)
const fetchData = async () => {
	topicNo.value = route.params.topicNo as string
	if (!topicNo.value) return
	const body = await communityPostDetail({ topicNo: topicNo.value || communityStore.state.topicNo })
	if (body) {
		state.detail = body
		communityStore.setMemberId(body.memberId)
	}
}

const handleBack = () => {
	if (window.history.length > 1) {
		router.back()
		communityStore.setCurrentActon(CommunityAction.publish)
	} else {
		router.push('/')
	}
}
watch(
	() => state.detail,
	() => {
		document.title = t('home.text167', {
			name: state.detail?.topicTitle
		})
	}
)
const handleUpdateItemDetail = async (postItem: { topicNo: string }) => {
	const body = await communityPostDetail({ topicNo: postItem.topicNo })
	if (body) {
		const updatePostItem = state.detail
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

onMounted(() => {
	fetchData()
})
watch(route, () => {
	fetchData()
})
</script>

<template>
	<div class="flex justify-center w-full">
		<div class="flex-1">
			<div
				class="web:h-[56px] ph:h-10 pd:h-10 flex items-center px-6 web:w-[600px] web:absolute bg-background-primary web:z-20">
				<div class="p-1.5" @click="handleBack">
					<base-icon
						class="text-text-tertiary"
						name="community/left-arrow-icon"
						:size="20"></base-icon>
				</div>
				<!-- <h4 class="ph:hidden pd:hidden ml-4 text-style-h-4-700 text-text-secondary">
					{{ $t(`community.text3`) }}
				</h4> -->
			</div>
			<div class="web:mt-[72px]">
				<CommunityListItem
					v-if="state.detail.topicNo"
					@update:post-item-detail="handleUpdateItemDetail"
					:displayMode="CommunityDetailDisplayMode.detail"
					:item="state.detail" />
			</div>
			<div class="mt-6">
				<community-comment-list
					:topic-no="topicNo || (state.detail.topicNo as string)"
					:topic-member-id="state.detail.memberId"
					:commentNum="state.detail.commentNum"
					@update:detail="fetchData"></community-comment-list>
			</div>
		</div>
	</div>
</template>

<style scoped lang="scss"></style>
