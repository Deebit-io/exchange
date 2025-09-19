<template>
	<div v-if="route.name === 'overview'">
		<div
			class="w-full h-[56px] flex items-center justify-center bg-function-brand-light1-background py-3"
			v-if="isWeb && showBanner && !hasKyc">
			<BaseIcon
				:size="20"
				name="my/overview/verify"
				class="!cursor-default"
				fill-class="text-text-ochre" />
			<div class="ml-1 mr-6 text-style-body-500 text-text-ochre">{{ $t('my.text443') }}</div>
			<div
				@click="$router.push('/my/account/authentication')"
				class="text-text-inverse-primary bg-background-inverse-primary hover:bg-background-inverse-disabled rounded-full py-[6px] px-4 cursor-pointer text-style-medium-700">
				{{ $t('my.text210') }}
			</div>
			<BaseIcon
				:size="16"
				name="common/close"
				class="text-text-primary ml-4"
				@click.stop="showBanner = false" />
		</div>
		<div
			v-if="!isWeb && showBanner && !hasKyc"
			class="w-full h-auto bg-function-brand-light1-background py-2 px-4 flex items-center"
			@click="$router.push('/my/account/authentication')">
			<BaseIcon :size="20" name="my/overview/verify" fill-class="text-text-ochre" />
			<div class="mx-3 flex-1 text-style-small-500 text-text-ochre">{{ $t('my.text443') }}</div>
			<base-icon :size="20" name="common/arrow-right" fill-class="text-text-ochre"></base-icon>
		</div>
	</div>
</template>

<script lang="ts" setup>
import BaseIcon from '@/components/base/icon/index.vue'
import { ref, computed } from 'vue'
import { IdentityAuditStatus_Enum } from '@/enums/setting'
import { useUserStore } from '@/store/modules/user/index.ts'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useRoute } from 'vue-router'
const route = useRoute()
const { isWeb } = useWindowResize()
const userStore = useUserStore()

const showBanner = ref(true)
const hasKyc = computed(() => {
	return (
		userStore.kycInfo?.kycStatus !== IdentityAuditStatus_Enum.REVIEWFAILURE ||
		userStore.kycInfo?.authStatus === IdentityAuditStatus_Enum.REVIEWING
	) // 用户正在申请kyc2 或者 kyc1通过
})
</script>

<style scoped></style>
