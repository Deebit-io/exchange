<script lang="ts" setup>
import { computed, ref, watch, onUnmounted, onMounted } from 'vue'
import CommunityContent from './community-content.vue'
import CommunityHeader from './community-header.vue'
import { CommunityAction, CommunityHeadTabEnum } from '@/enums/community-enum'
import { useCommunityStore } from '@/store/modules/community'
import communityPublish from './community-publish/index.vue'
import { getTalkingPointByName, talkingPointList } from '@/api/comunity'
import useScrollBottom from '@/hooks/useScrollBottom.ts'
const { scrollTop } = useScrollBottom()
import { useI18n } from 'vue-i18n'
import { useRouter, useRoute } from 'vue-router'
import { insertTalkingPointNode } from '@/views/community/community-publish/components/prosemirror-editor/editor.ts'
import { useWindowResize } from '@/hooks/useWindowResize'
const router = useRouter()
const route = useRoute()
const { isWeb } = useWindowResize()
const { t } = useI18n()
const communityStore = useCommunityStore()
const back = () => {
	communityStore.setCurrentActon(CommunityAction.topic)
	router.back()
}
const info = ref({})
const talkingList = ref([])
const getList = async () => {
	const list = await talkingPointList()
	talkingList.value = list.talkingPointList.map((item, index) => {
		return { ...item, sort: index + 1 }
	})
}
const initDetail = () => {
	let talkingPoint = `#${router.currentRoute.value.params.topicNo}`
	console.log(router.currentRoute.value, 'router.currentRoute.value.params.topicNo')
	talkingPoint = talkingPoint.trim()
	communityStore.setKeywords(talkingPoint)
	getTalkingPointByName({ talkingPoint }).then((res) => {
		if (res.talkingPointInfo) {
			info.value = res.talkingPointInfo
		}
	})
}

initDetail()
const detail = computed(() => {
	const currentInfo = communityStore.state.hotDetailItem?.name
		? communityStore.state.hotDetailItem
		: {}
	if (info.value?.name && talkingList.value?.length) {
		return talkingList.value.find((item) => item.name === info.value.name) || info.value
	}
	return currentInfo
})
const publishShow = ref(false)
const publishShowChange = async () => {
	publishShow.value = true
}
watch(
	() => router.currentRoute.value.params,
	() => {
		initDetail()
	}
)
watch(
	() => communityStore.state.forceRefresh,
	() => {
		if (communityStore.state.forceRefresh) {
			initDetail()
			setTimeout(() => {
				communityStore.state.forceRefresh = false
			}, 100)
		}
	}
)
watch([detail, publishShow], ([val, show]) => {
	if (val?.name && show) {
		setTimeout(() => {
			insertTalkingPointNode(`#${val?.name} `)
		}, 500)
	}
})

const handleModalClose = () => {
	communityStore.setQuoteTopic({})
}
const handleToHotList = () => {
	communityStore.setCurrentActon(CommunityAction.topic)
	router.push(`/community/topics`)
}

onMounted(() => {
	getList()
	if (route.name === 'community-topic-detail') {
		communityStore.tabActive = CommunityHeadTabEnum.hot
		communityStore.setCurrentActon(CommunityAction.hotDetail)
	}
})
onUnmounted(() => {
	communityStore.setKeywords('')
})
defineOptions({
	name: 'community-topic-detail'
})
</script>
<template>
	<div>
		<div :class="isWeb && 'bg-background-primary absolute  z-[12] w-[600px]'">
			<div
				class="px-0 web:px-6"
				:class="[
					scrollTop > 200 && 'border-b border-border-subtle',
					scrollTop <= 200 && 'topic-title-bg'
				]">
				<div :class="!isWeb && 'mx-4'" class="py-3 web:py-4 flex items-center">
					<base-icon
						@click="back"
						class="text-text-primary"
						name="community/left-arrow-icon"
						:size="20"></base-icon>
					<div class="text-style-h-5-700 text-text-primary pl-4" v-show="scrollTop > 200">
						{{ `#${$route.params?.topicNo || ''}` }}
					</div>
				</div>
				<div :class="isWeb ? 'my-4' : 'mx-4'" class="flex" v-show="scrollTop < 200">
					<base-icon name="community/topic-icon-2" :size="24"></base-icon>
					<div class="ml-3">
						<div class="text-style-h-4-700 text-text-primary">
							{{ `#${$route.params?.topicNo || ''}` }}
						</div>
						<div :class="isWeb ? 'mt-3' : 'my-3'" class="flex items-center mb-6">
							<div
								class="mr-[12px] py-[2px] px-1 content-center justify-center flex items-center rounded-full bg-function-brand-light2-background cursor-pointer text-style-small-500 text-function-brand-active"
								@click="handleToHotList">
								<base-icon name="community/community-hot-icon" :size="12"></base-icon>
								Top {{ detail?.sort }}
								<base-icon name="arrow" :size="12" fill="text-link-default"></base-icon>
							</div>
							<div class="mr-3 text-style-small-400">
								<span class="text-text-primary mr-[2px]">{{ detail?.pageViewNum }}</span>
								<span class="text-text-tertiary">{{ t('community.text45') }}</span>
							</div>
							<div class="text-style-small-400">
								<span class="text-text-primary mr-[2px]">{{ detail?.quoteNum }}</span>
								<span class="text-text-tertiary">{{ t('community.text46') }}</span>
							</div>
						</div>
						<div
							@click="publishShowChange"
							class="bg-function-brand px-2.5 py-1.5 rounded-full text-style-medium-500 text-always-black text-center cursor-pointer inline-block">
							{{ t('community.text303') }}
						</div>
					</div>
				</div>
			</div>
			<CommunityHeader />
		</div>
		<CommunityContent data-route="community-topic-detail" :class="isWeb && 'pt-[286px]'" />
	</div>
	<n-modal
		@afterLeave="handleModalClose"
		v-model:show="publishShow"
		transform-origin="center"
		class="bg-background-primary">
		<div class="w-[600px] pb-4 rounded-lg border border-border-gutter">
			<div class="pt-2 pb-[6px] px-2 flex justify-end">
				<div
					class="cursor-pointer rounded-full bg-background-secondary p-[5px]"
					@click="publishShow = false">
					<base-icon name="close" class="text-text-tertiary" :size="24" />
				</div>
			</div>
			<communityPublish bodyCss="h-[235px] overflow-y-auto" is-modal @close="publishShow = false" />
		</div>
	</n-modal>
</template>
<style lang="scss" scoped>
.topic-title-bg {
	background: linear-gradient(180deg, rgba(48, 90, 243, 0.1) 0%, rgba(48, 90, 243, 0) 100%);
}
</style>
