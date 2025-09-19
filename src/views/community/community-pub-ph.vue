<script lang="ts" setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
import communityPublish from './community-publish/index.vue'
import BaseButton from '@/components/base/button/index.vue'

const publishShow = ref(false)
</script>
<template>
	<div
		class="fixed bottom-0 left-0 z-[100] w-[100%] p-4 bg-background-primary border border-border-gutter">
		<!-- <base-button block @click="router.push('/download')" size="large" type="primary">
			{{ $t('community.text55') }}
		</base-button> -->
	</div>
	<n-drawer
		v-model:show="publishShow"
		width="100%"
		placement="bottom"
		height="100%"
		class="bg-background-primary">
		<n-drawer-content body-class="!p-0" body-content-class="!p-0">
			<communityPublish :isPhDrawer="true" is-modal @close="publishShow = false" />
		</n-drawer-content>
	</n-drawer>
</template>
