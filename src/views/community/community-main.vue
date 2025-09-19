<script lang="ts" setup>
import communityPublish from './community-publish/index.vue'
import CommunityContent from './community-content.vue'
import CommunityHeader from './community-header.vue'
import { useUserStore } from '@/store/modules/user'
const userStore = useUserStore()
import { useWindowResize } from '@/hooks/useWindowResize'
import { USERLEVER } from '@/enums/user-enum'
const { isWeb } = useWindowResize()
defineOptions({
	name: 'community-main'
})
</script>
<template>
	<CommunityHeader :class="isWeb && 'absolute z-20'" class="web:w-[600px]" />
	<div :class="isWeb && 'mt-[56px]'">
		<communityPublish
			v-if="
				(userStore.isLogin && isWeb && userStore.isTrader) ||
				(userStore.isLogin && isWeb && userStore.traderInfo.levelType === USERLEVER.kol)
			"
			is-modal
			quot />
		<CommunityContent data-route="community-main" />
	</div>
</template>
