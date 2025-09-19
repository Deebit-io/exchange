<template>
	<n-modal v-model:show="userStore.isModal">
		<div class="w-full h-full flex flex-col items-center justify-center shadow-none ph:mx-4">
			<base-icon
				:name="theme.value === 'light' ? 'login/illustration' : 'login/illustration_dark'"
				class="!cursor-default"
				:size="340"></base-icon>
			<h4 class="text-style-h-4-700 text-always-white mt-4">{{ $t('welfareCenter.text64') }}</h4>
			<h4 class="text-style-h-2-700 text-text-brand">{{ t('home.text240') }}</h4>
			<div
				@click="router.push('/welfare-center')"
				class="w-[380px] ph:w-full h-[48px] rounded-full py-3 my-6 flex items-center justify-center text-style-body-500 text-always-white bg-function-brand hover:bg-function-brand-hover cursor-pointer">
				{{ $t('welfareCenter.text65') }}
			</div>
			<base-icon
				@click="userStore.isModal = false"
				name="header/circleClose"
				:size="32"></base-icon>
		</div>
	</n-modal>
</template>

<script setup>
import { ref } from 'vue'
import BaseIcon from '@/components/base/icon/index.vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/store/modules/theme'
import { useUserStore } from '@/store/modules/user'
const theme = useThemeStore()
const { t } = useI18n()
const router = useRouter()
const userStore = useUserStore()
</script>

<style scoped></style>
