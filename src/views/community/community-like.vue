<script lang="ts" setup>
import CommunityContent from './community-content.vue'
import CommunityHeader from './community-header.vue'
import { useCommunityStore } from '@/store/modules/community'
import { CommunityAction } from '@/enums/community-enum.ts'
const communityStore = useCommunityStore()
const handleBack = () => {
	// router.back()
	communityStore.setCurrentActon(CommunityAction.publish)
}
defineProps({
	hideNav: {
		type: Boolean,
		default: false
	},
	route: {
		type: String,
		default: 'community-collect'
	}
})
defineOptions({
	name: 'community-like'
})
</script>
<template>
	<div
		v-if="!hideNav"
		class="web:hidden h-[46px] flex items-center py-2.5 border-b border-solid border-border-gutter">
		<div class="p-1.5" @click="handleBack">
			<base-icon class="text-text-primary" name="community/left-arrow-icon" :size="20"></base-icon>
		</div>
		<h4 class="ml-4 text-style-h-4-700 text-text-primary">
			{{ $t(`community.text36`) }}
		</h4>
	</div>
	<CommunityHeader hideNav :class="[!hideNav && 'web:absolute z-20']" />
	<CommunityContent
		:data-route="route"
		class="border-l border-r border-b border-border-gutter web:mt-[66px]" />
</template>
