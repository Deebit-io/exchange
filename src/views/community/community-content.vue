<script lang="ts" setup>
import CommunityList from './community-list.vue'
import CommunityFollow from './community-follow.vue'
import CommunityPost from './community-post.vue'
import { useUserStore } from '@/store/modules/user/index.ts'
import { useCommunityStore } from '@/store/modules/community'
import { CommunityHeadTabEnum } from '@/enums/community-enum'
import { reactive, ref, computed } from 'vue'
const communityStore = useCommunityStore()
const userStore = useUserStore()
const communityListRef = ref()

const state = reactive({})

const handlePostSuccess = () => {
	if (communityListRef.value) {
		communityListRef.value.initList()
	}
}
const show = computed(() => {
	return (
		communityStore.tabActive === CommunityHeadTabEnum.comment ||
		communityStore.tabActive === CommunityHeadTabEnum.collect ||
		communityStore.tabActive === CommunityHeadTabEnum.like ||
		communityStore.tabActive === CommunityHeadTabEnum.hot ||
		communityStore.tabActive === CommunityHeadTabEnum.new ||
		communityStore.tabActive === CommunityHeadTabEnum.follow
	)
})
</script>
<template>
	<div>
		<!-- <CommunityPost
			@update:post-success="handlePostSuccess"
			v-if="
				communityStore.tabActive === CommunityHeadTabEnum.comment &&
				userStore.isLogin &&
				userStore.isTrader
			" /> -->
		<CommunityList
			class="border border-border-gutter border-t-0 border-b-0"
			ref="communityListRef"
			:is-collect="communityStore.tabActive === CommunityHeadTabEnum.collect"
			:is-like="communityStore.tabActive === CommunityHeadTabEnum.like"
			:is-hot="communityStore.tabActive === CommunityHeadTabEnum.hot"
			:is-new="communityStore.tabActive === CommunityHeadTabEnum.new"
			:is-follow="communityStore.tabActive === CommunityHeadTabEnum.follow"
			:is-comment="communityStore.tabActive === CommunityHeadTabEnum.comment"
			v-if="show" />
		<!-- <CommunityList
			:is-collect="true"
			ref="communityListRef"
			v-if="communityStore.tabActive === CommunityHeadTabEnum.collect" />
		<CommunityList
			:is-like="true"
			ref="communityListRef"
			v-if="communityStore.tabActive === CommunityHeadTabEnum.like" />
		<CommunityList
			:is-hot="true"
			ref="communityListRef"
			v-if="communityStore.tabActive === CommunityHeadTabEnum.hot" />
		<CommunityList
			:is-new="true"
			ref="communityListRef"
			v-if="communityStore.tabActive === CommunityHeadTabEnum.new" />
		<CommunityList
			:is-follow="true"
			ref="communityListRef"
			v-if="communityStore.tabActive === CommunityHeadTabEnum.follow" /> -->
	</div>
</template>
