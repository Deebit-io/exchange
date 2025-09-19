<script setup lang="ts">
import { onMounted } from 'vue'
import MySideBar from '@/views/my/components/my-side-bar/index.vue'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import AccountSelect from '@/views/my/assets/components/accountSelect.vue'
import { useUserStore } from '@/store/modules/user/index.ts'
// import goAuthentication from '@/views/my/components/go-authentication.vue'
const appStore = useAppStore()
const userStore = useUserStore()

onMounted(() => {
	userStore.getUserKycInfo() // 获取用户kyc认证信息
})
</script>

<template>
	<!-- <goAuthentication /> -->
	<div class="flex ph:h-full pd:h-full">
		<my-side-bar v-if="appStore.mq === 'web'"></my-side-bar>
		<div
			:class="
				appStore.mq === 'web'
					? 'flex-1 flex justify-center pl-8 pr-6 overflow-hidden'
					: 'w-full overflow-hidden'
			">
			<AccountSelect v-if="appStore.mq !== 'web' && appStore.isScroll" />
			<router-view class="w-full"></router-view>
		</div>
	</div>
</template>

<style scoped lang="scss"></style>
