<script setup lang="ts">
import { useWindowResize } from '@/hooks/useWindowResize'
import PopupShare from './popup-share.vue'
import { useUserStore } from '@/store/modules/user'
import { useRouter } from 'vue-router'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const router = useRouter()
const userStore = useUserStore()
const { isWeb } = useWindowResize()
const inviteFriend = () => {
	if (userStore.isLogin) {
		isShare.value = true
	} else {
		router.push('/login')
	}
}
const isShare = ref(false)
const onClosePop = () => {
	isShare.value = false
}
</script>
<template>
	<div v-if="isWeb" class="py-20 bg-background-secondary">
		<div class="web-container">
			<h1 class="text-style-h-1-700 mb-10 text-center">{{ t('invite.text225') }}</h1>
			<div class="flex items-center justify-center">
				<div
					class="bg-function-brand inline-flex items-center justify-center py-4 px-6 min-w-[240px] rounded-full cursor-pointer"
					@click="inviteFriend">
					<div class="text-style-body-500 text-always-white">{{ t('home.text125') }}</div>
				</div>
			</div>
		</div>
	</div>
	<div v-else class="py-10">
		<h3 class="text-style-h-3-700 mb-10 text-center">{{ t('invite.text225') }}</h3>
		<div class="mx-4">
			<div
				class="bg-function-brand flex items-center justify-center py-4 px-6 rounded-full cursor-pointer"
				@click="inviteFriend">
				<div class="text-style-body-500 text-always-white !leading-[16px]">
					{{ t('home.text125') }}
				</div>
			</div>
		</div>
	</div>
	<PopupShare v-if="isShare" :isShow="isShare" @onClose="onClosePop" />
</template>
