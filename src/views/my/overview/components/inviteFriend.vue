<template>
	<div
		v-if="isWeb"
		class="p-6 flex items-start justify-between border border-border-subtle rounded-[12px] select-none">
		<div class="min-w-[459px]">
			<div
				@click="$router.push('/my/rebate')"
				class="inline-block py-2 px-3 bg-function-brand-light2-background text-always-white hover:text-link-hover rounded-full cursor-pointer mb-3 text-style-meidium-500">
				{{ $t('home.text125') }}
			</div>
			<div class="text-style-body-500 text-text-secondary mb-4">{{ $t('home.text232') }}</div>
			<div class="mb-4">
				<h3 class="text-style-h-3-700">{{ agentInfo.userCount || 0 }}</h3>
				<div class="text-style-medium-400 text-text-secondary">{{ $t('my.text228') }}</div>
			</div>
			<div>
				<div class="bg-background-secondary rounded-full p-3 flex items-center justify-between">
					<div class="text-style-small-500 text-text-primary flex-1">{{ inviteUrl }}</div>
					<base-icon
						@click="handleCopyInviteUrl"
						:fill-class="'text-text-primary'"
						:size="20"
						name="my/overview/my-copy-icon"></base-icon>
				</div>
			</div>
		</div>
		<div class="w-[213px] h-[200px]">
			<img
				v-if="theme.value === 'light'"
				src="@/assets/icon/my/overview/overview-invite-light.svg"
				class="h-full w-full"
				alt="" />
			<img
				v-else
				src="@/assets/icon/my/overview/overview-invite-dark.svg"
				class="h-full w-full"
				alt="" />
		</div>
	</div>
	<div v-else class="w-full border border-border-subtle rounded-[12px] p-6 my-10">
		<div
			@click="$router.push('/my/rebate')"
			class="inline-block py-2 px-3 bg-function-brand-light2-background text-always-white rounded-full cursor-pointer mb-3">
			<div class="text-style-meidium-500">{{ $t('home.text125') }}</div>
		</div>
		<div class="text-style-body-500 text-text-secondary mb-4">{{ $t('home.text232') }}</div>
		<div class="mb-4">
			<h3 class="text-style-h-3-700 text-text-primary">{{ agentInfo.userCount || 0 }}</h3>
			<div class="text-style-medium-400 text-text-secondary">{{ $t('my.text228') }}</div>
		</div>
		<div>
			<div class="bg-background-secondary rounded-full p-3 flex items-center justify-between">
				<div class="text-style-small-500 text-text-primary flex-1 truncate mr-3">
					{{ inviteUrl }}
				</div>
				<base-icon
					@click="handleCopyInviteUrl"
					:fill-class="'text-text-primary'"
					:size="20"
					name="my/overview/my-copy-icon"></base-icon>
			</div>
		</div>
	</div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { getNewAgentInfo } from '@/api/rebate'
import { useUserStore } from '@/store/modules/user'
import { useThemeStore } from '@/store/modules/theme'
import { useWindowResize } from '@/hooks/useWindowResize'
import { copyTextToClipboard } from '@/utils'
import notice from '@/components/base/notice'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const { isWeb } = useWindowResize()
const theme = useThemeStore()
const userStore = useUserStore()

const agentInfo = ref({})
const initAgentInfo = async () => {
	const info = await getNewAgentInfo()
	if (info) {
		agentInfo.value = info
	}
}
initAgentInfo()
const inviteUrl = computed(() => {
	return `${location.origin}/register?inviteCode=${userStore.traderInfo.inviteCode}`
})
const handleCopyInviteUrl = () => {
	console.log(notice)
	copyTextToClipboard(inviteUrl.value, {
		cb: () => {
			notice.success(t(`home.text134`))
		}
	})
}
</script>

<style scoped></style>
