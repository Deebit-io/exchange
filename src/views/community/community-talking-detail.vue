<script lang="ts" setup>
import CommunityContent from './community-content.vue'
import CommunityHeader from './community-header.vue'
import { useUserStore } from '@/store/modules/user'
import { useCommunityStore } from '@/store/modules/community'
import { CommunityAction } from '@/enums/community-enum'
const communityStore = useCommunityStore()
const userStore = useUserStore()
</script>
<template>
	<div>
		<base-icon
			@click="communityStore.setCurrentActon(CommunityAction.publish)"
			class="text-text-tertiary"
			name="community/left-arrow-icon"
			:size="20"></base-icon>
	</div>
	<CommunityHeader />
	<CommunityContent />
</template>
