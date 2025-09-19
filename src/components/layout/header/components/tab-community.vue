<template>
	<n-infinite-scroll
		:class="`${!isAll && 'web:h-[470px] ph:h-full'}`"
		:distance="10"
		@load="onLoad">
		<div class="w-full">
			<div v-for="(item, i) of rankList" :key="i" class="" @click="handleToDeatil(item)">
				<!-- 用户 -->
				<div
					class="px-4 flex items-center py-2 cursor-pointer hover:bg-background-tertiary"
					v-if="item?.type === 1">
					<Avatar
						class="cursor-pointer !w-[36px] mr-2"
						:avatar="item.memberUrl || avatar"
						:avatar-size="36"
						:level-type="item?.levelType"
						:level-size="16"></Avatar>
					<n-ellipsis :line-clamp="1" :tooltip="false" class="w-[90%]">
						<div class="text-style-body2-400 text-text-primary">
							<span v-html="DOMPurify.sanitize(getHighLightText(item.memberName))"></span>
						</div>
					</n-ellipsis>
				</div>
				<!-- 话题 -->
				<div
					class="px-4 flex items-center py-2 cursor-pointer hover:bg-background-tertiary"
					v-if="item?.type === 3">
					<base-icon name="header/topic-icon" :size="36" class="mr-2"></base-icon>
					<div class="text-style-medium-700 text-text-primary w-[90%] line-clamp-1">
						<span v-html="DOMPurify.sanitize(getHighLightText(item.title, 'community'))"></span>
					</div>
				</div>
				<!-- 帖子 -->
				<template v-if="item?.type === 2">
					<div class="px-4 py-2 cursor-pointer flex hover:bg-background-tertiary">
						<div>
							<Avatar
								class="cursor-pointer !w-[36px] mr-2"
								:avatar="item.memberUrl || avatar"
								:avatar-size="36"
								:level-type="item?.levelType"
								:level-size="16"></Avatar>
						</div>
						<div class="flex flex-col flex-1">
							<div class="text-style-medium-2-400 text-text-primary">
								<n-ellipsis :line-clamp="4" :tooltip="false">
									<div
										v-html="
											DOMPurify.sanitize(
												topicContentToHtml(getHighLightText(item.title + item.content, 'community'))
											)
										"
										class="text-style-medium-2-400 text-text-primary whitespace-pre-line"></div>
								</n-ellipsis>
								<div class="h-[162px] mb-1" v-if="item.mediaUrl">
									<n-image class="mt-1 h-[162px]" lazy :src="item.mediaUrl" />
								</div>
							</div>
							<p class="text-style-small-500 text-text-tertiary break-keep">
								<span>{{ item.memberName }}</span>
								<span>·</span>
								<span>{{ calcDisplayTimeText(item.pushTime) }}</span>
							</p>
						</div>
					</div>
				</template>
			</div>
		</div>
		<!-- <div v-if="!isAll && loading" class="text-text-tertiary text-center my-10">
			{{ $t(`home.text142`) }}
		</div> -->
		<div v-if="!isAll && finished" class="text-text-tertiary text-center my-10">
			{{ $t(`home.text143`) }}
		</div>
	</n-infinite-scroll>
</template>
<script setup lang="ts">
import { useSearchStore } from '@/store/modules/public-search/search'
import Avatar from '@/components/common/avatar.vue'
import avatar from '@/assets/img/copy-trade/avatar.svg'
import BaseIcon from 'base/icon/index.vue'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { calcDisplayTimeText, topicContentToHtml } from '../../../../utils'
import { setTraceUserRelation } from '@/api/follow'
import { useSearchKeyword } from '@/hooks/useSearchKeyword'
import DOMPurify from 'dompurify'
const { getHighLightText } = useSearchKeyword()
const router = useRouter()
const searchStore = useSearchStore()
const props = defineProps({
	isAll: {
		type: Boolean,
		default: false
	},
	data: {
		type: Object,
		default: () => {}
	}
})
const finished = computed(() => searchStore.noMore)
const loading = computed(() => searchStore.loading)
const rankList = computed(() => searchStore.result.community?.list)
const onLoad = () => {
	if (props.isAll || loading.value || finished.value) return
	searchStore.setPageInfo()
}
const handleToDeatil = (item: object) => {
	if (item.type === 1) {
		router.push({
			path: '/trader-detail/' + item.id + '/overview'
		})
	} else if (item.type === 2) {
		router.push({
			path: '/community/detail/' + item.id
		})
	} else {
		router.push(`/community/topic-detail/${item.title.trim().replace('#', '')}`)
	}
}

const handleFocusTrader = async (item: any) => {
	if (item.focusOn) {
		// 取消关注
		await setTraceUserRelation({ userId: item.memberId, types: 0, status: 0 })
	} else {
		// 关注
		await setTraceUserRelation({ userId: item.memberId, types: 0, status: 1 })
	}
	searchStore.resetPageInfo()
}
</script>
