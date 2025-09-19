<script lang="ts" setup>
import CommunityInterested from './community-interested.vue'
import communityPubPh from './community-pub-ph.vue'
import communityTab from './community-tab.vue'
import communityHot from './community-hot.vue'
import communityFear from './community-fear.vue'
import communityGet from './community-get.vue'
import communityMain from './community-main.vue'
import communityDetail from './community-detail.vue'
import communityTalkDetail from './community-talking-detail.vue'
import communityNotify from './community-notify.vue'
import communityLike from './community-like.vue'
import communityHotDeatil from './community-hot-detail.vue'
import communityMoreTopic from './community-moreTopic.vue'
import CustomerCarousel from '@/components/common/customer-carousel.vue'
import { useUserStore } from '@/store/modules/user'
import { onMounted, ref, computed, watch } from 'vue'
import { useCommunityStore } from '@/store/modules/community'
import { CommunityAction, CommunityHeadTabEnum } from '@/enums/community-enum'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { useMarketStore } from '@/store/modules/market'

import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const communityStore = useCommunityStore()
const marketStore = useMarketStore()
const route = useRoute()
// import { useI18n } from 'vue-i18n'
// import { useThemeStore } from '@/store/modules/theme'
// const theme = useThemeStore()
const { t } = useI18n()
const userStore = useUserStore()
const tab = ref(1)
const initTab = () => {
	if (
		!(
			route.name === 'community-topics' ||
			route.name === 'community-topic-detail' ||
			route.name === 'community-detail'
		)
	) {
		communityStore.setKeywords('')
	}
	if (route.query.topicNo) {
		communityStore.setCuTopicNo(route.query.topicNo)
		communityStore.setCurrentActon(CommunityAction.detail)
	} else if (route.name === 'community-message') {
		tab.value = 2
	} else if (route.name === 'community-collect') {
		tab.value = 4
		communityStore.state.cuAction = CommunityAction.like
	} else if (route.name === 'community-main') {
		tab.value = 1
		communityStore.setKeywords('')
		communityStore.state.cuAction = CommunityAction.publish
		communityStore.setCuTopicNo('')
		if (
			![CommunityHeadTabEnum.comment, CommunityHeadTabEnum.follow].includes(
				communityStore.tabActive
			)
		) {
			communityStore.tabActive = CommunityHeadTabEnum.comment
		}
	} else {
		tab.value = 1
	}
}
onMounted(async () => {
	initTab()
	if (userStore.isLogin) {
		userStore.getIsTrader()
	}
	// 链接ws
	if (!marketStore.pertualMarketList?.length) {
		await marketStore.fetchPerpetuaContract()
		await marketStore.listenerPerpetuaWebWorker()
	}
})
const cuAction = computed(() => communityStore.state.cuAction)
const currentRender = computed(() => {
	if (cuAction.value === CommunityAction.publish) {
		communityStore.setKeywords('')
		return communityMain
	} else if (cuAction.value === CommunityAction.topic) {
		communityStore.setKeywords('')
		return communityHot
	} else if (cuAction.value === CommunityAction.detail) {
		communityStore.setKeywords('')
		return communityDetail
	} else if (cuAction.value === CommunityAction.talk) {
		communityStore.setKeywords('')
		return communityTalkDetail
	} else if (cuAction.value === CommunityAction.notify) {
		communityStore.setKeywords('')
		return communityNotify
	} else if (cuAction.value === CommunityAction.like) {
		communityStore.setKeywords('')
		return communityLike
	} else if (cuAction.value === CommunityAction.hotDetail) {
		tab.value = 1
		return communityHotDeatil
	}
})
// 如果为true就是路由模式，为false就是以前的store模式。主要是为了兼容修改，后面逐渐替换优化store
const debug = ref(true)
watch(route, () => {
	communityStore.setQuoteTopic({})
	initTab()
})
const init = () => {
	communityStore.setQuoteTopic({})
}
init()
defineOptions({
	name: 'community-index'
})
</script>
<template>
	<div class="web:w-[1200px] min-h-screen justify-between mx-auto pb-40 flex">
		<!-- Left Sidebar -->
		<div class="relative w-[240px] mt-6 mr-6 ph:hidden pd:hidden">
			<div class="sticky top-0">
				<div class="h-auto max-h-screen">
					<communityTab
						class="w-[240px] mt-6 mr-6 hidden web:block fixed top-[66px] bg-background-primary"
						v-model:model-value="tab" />
				</div>
			</div>
		</div>

		<!-- Main Content -->
		<div class="flex-1 flex overflow-hidden">
			<div class="flex-1 h-full" :class="isWeb && 'border-x border-b border-border-subtle'">
				<component v-if="!debug" :is="currentRender" />
				<router-view v-else v-slot="{ Component }">
					<keep-alive :include="['community-main']">
						<component :is="Component" />
					</keep-alive>
				</router-view>
			</div>
		</div>

		<!-- Right Sidebar -->
		<div class="relative w-[296px] ml-10 mt-6 ph:hidden pd:hidden">
			<div class="sticky top-20">
				<div class="max-h-screen overflow-y-auto scrollHidden">
					<div class="w-[296px] web:block mb-40">
						<div class="mb-4 w-full"><CustomerCarousel position="10" :cuClass="'w-full'" /></div>
						<router-view v-if="debug" name="right" />
						<template v-else>
							<div v-if="cuAction !== CommunityAction.detail">
								<communityGet
									v-if="!userStore.isLogin"
									class="border border-border-gutter rounded-xl mb-6" />
								<communityHot
									:showBack="false"
									v-if="communityStore.state.cuAction !== CommunityAction.topic"
									class="border border-border-gutter rounded-xl" />
								<!-- <communityFear
									v-if="cuAction !== CommunityAction.notify"
									class="border border-border-gutter rounded-xl mb-6" /> -->
								<div class="mb-6"></div>
								<CommunityInterested v-if="cuAction !== CommunityAction.notify" />
							</div>
							<div v-else class="w-full">
								<communityMoreTopic />
							</div>
						</template>
					</div>
				</div>
			</div>
		</div>
		<communityPubPh v-if="!isWeb && userStore.isLogin" />
	</div>
</template>
