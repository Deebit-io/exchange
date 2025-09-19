<script setup lang="ts">
import { useUserStore } from '@/store/modules/user'
import { useRoute } from 'vue-router'
import communityGet from './community-get.vue'
import communityHot from './community-hot.vue'
import communityFear from './community-fear.vue'
import CommunityInterested from './community-interested.vue'
const userStore = useUserStore()
const route = useRoute()
</script>
<template>
	<div v-if="route.name === 'community-topics'">
		<communityGet class="border border-border-subtle rounded-xl mb-6" v-if="!userStore.isLogin" />
		<div class="mb-6"></div>
		<!-- <communityFear class="border border-border-subtle rounded-xl mb-6" /> -->
		<CommunityInterested />
	</div>
	<div v-else>
		<communityGet class="border border-border-subtle rounded-xl mb-6" v-if="!userStore.isLogin" />
		<communityHot class="border border-border-subtle rounded-xl" :show-back="false" />
		<div class="mb-6"></div>
		<!-- <communityFear v-if="userStore.isLogin" class="border border-border-subtle rounded-xl mb-6" /> -->
		<CommunityInterested />
	</div>
</template>
