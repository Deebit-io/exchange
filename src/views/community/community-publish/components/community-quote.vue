<script setup lang="ts">
import { useCommunityStore } from '@/store/modules/community'
import PlaceholderAvatar from '@/assets/icon/header/trader-placeholder-avatar-icon.svg'
import { calcDisplayTimeText } from '@/utils'
import { communityPostDetail } from '@/api/comunity.ts'
import { reactive, watch } from 'vue'
import { CommunityAction } from '@/enums/community-enum.ts'
import { useRouter, useRoute } from 'vue-router'
import { topicContentToHtml } from '@/utils'
import { useWindowResize } from '@/hooks/useWindowResize'
const router = useRouter()
const route = useRoute()
const { isWeb } = useWindowResize()
const props = defineProps({
	topicNo: {
		type: String,
		default: ''
	},
	canRoute: {
		type: Boolean,
		default: true
	}
})

const communityStore = useCommunityStore()

const state = reactive({
	quoteTopic: {}
})

const fetchData = async () => {
	const body = await communityPostDetail({ topicNo: props.topicNo })
	if (body) {
		state.quoteTopic = body
	}
}

watch(
	() => props.topicNo,
	() => {
		if (props.topicNo?.length) {
			fetchData()
		}
	},
	{
		immediate: true
	}
)

const handleToDetail = (item) => {
	if (props.canRoute) {
		communityStore.setCuTopicNo(item.topicNo)
		communityStore.setMemberId(item.memberId)
		communityStore.setCurrentActon(CommunityAction.detail)
		router.push({
			name: 'community-detail',
			params: {
				topicNo: item.topicNo
			}
		})
	}
}
const toTraderDetail = (item: { memberId: number }) => {
	if (!(item.memberId === Number(route.query.uid))) {
		router.push(`/trader-detail/${item.memberId}/overview`)
	}
}
</script>

<template>
	<template v-if="state.quoteTopic.topicNo">
		<div
			:class="isWeb && 'w-[480px]'"
			@click.stop="handleToDetail(state.quoteTopic)"
			class="px-3 cursor-pointer py-3 mt-2 rounded-lg border-solid border-border-strong border">
			<div class="flex cursor-auto">
				<img
					:src="state.quoteTopic.memberHeadUrl ? state.quoteTopic.memberHeadUrl : PlaceholderAvatar"
					alt=""
					@click.stop="toTraderDetail(state.quoteTopic)"
					class="w-[22px] mr-[11px] h-[22px] rounded-[100%] cursor-pointer" />
				<div class="flex justify-between w-full">
					<div>
						<span class="text-style-body-700 text-text-primary">
							{{ state.quoteTopic.memberName || '--' }}
						</span>
						<span class="text-style-medium-400 text-text-tertiary ml-[11px]">
							{{ calcDisplayTimeText(state.quoteTopic.topicDateTime) }}
						</span>
					</div>
				</div>
			</div>
			<h5 class="mt-1 text-style-h-5-700 text-text-primary whitespace-pre-wrap break-all">
				{{ state.quoteTopic.topicTitle }}
			</h5>
			<div
				v-html="topicContentToHtml(state.quoteTopic.topicContent)"
				class="mt-1 text-style-body-2-400 text-text-primary whitespace-pre-wrap break-all"></div>
		</div>
	</template>
</template>

<style scoped lang="scss"></style>
