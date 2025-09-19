<template>
	<n-modal v-model:show="isShow" v-if="isWeb">
		<div
			class="w-[600px] h-[360px] p-[24px] border border-border-subtle bg-background-primary rounded-[8px]">
			<div class="flex justify-between items-center">
				<span class="text-style-h-5-700 text-text-primary">{{ t('my.text413') }}</span>
				<base-icon
					@click="isShow = false"
					class="text-text-tertiary"
					:size="24"
					name="trade/close"></base-icon>
			</div>
			<div class="text-style-medium-400 text-text-description my-[16px]">{{ t('my.text415') }}</div>
			<div
				@click="router.push('/buy-coin/quick/buy'), (isShow = false)"
				class="flex justify-between items-center cursor-pointer p-[12px] border border-border-strong rounded-[8px]">
				<div>
					<div class="text-style-body-700 text-text-primary">{{ t('my.text416') }}</div>
					<div class="text-style-small-400 text-text-description">{{ t('my.text417') }}</div>
				</div>
				<base-icon
					class="-rotate-90"
					:size="24"
					:fill-class="'text-text-primary'"
					name="header/header-down-icon"></base-icon>
			</div>
			<div
				@click="router.push('/deposit?coinName=USDT'), (isShow = false)"
				class="flex justify-between items-center cursor-pointer p-[12px] my-[16px] border border-border-strong rounded-[8px]">
				<div>
					<div class="text-style-body-700 text-text-primary">{{ t('my.text418') }}</div>
					<div class="text-style-small-400 text-text-description">{{ t('my.text419') }}</div>
				</div>
				<base-icon
					class="-rotate-90"
					:size="24"
					:fill-class="'text-text-primary'"
					name="header/header-down-icon"></base-icon>
			</div>
			<div
				@click="toTransfer"
				class="flex justify-between items-center cursor-pointer p-[12px] border border-border-strong rounded-[8px]">
				<div>
					<div class="text-style-body-700 text-text-primary">{{ t('pay.text1') }}</div>
					<div class="text-style-small-400 text-text-description">{{ t('my.text420') }}</div>
				</div>
				<base-icon
					class="-rotate-90"
					:size="24"
					:fill-class="'text-text-primary'"
					name="header/header-down-icon"></base-icon>
			</div>
		</div>
	</n-modal>
	<n-drawer
		v-if="!isWeb"
		v-model:show="isShow"
		placement="bottom"
		height="394px"
		class="border-t border-border-subtle !rounded-t-[8px] bg-background-primary">
		<n-drawer-content>
			<div class="w-full h-full px-4">
				<div class="flex justify-between items-center py-4">
					<span class="text-style-h-5-700 text-text-primary">{{ t('my.text413') }}</span>
					<base-icon
						@click="isShow = false"
						class="text-text-tertiary"
						:size="24"
						name="trade/close"></base-icon>
				</div>
				<div class="w-full text-style-medium-400 text-text-description mb-3">
					{{ t('my.text415') }}
				</div>
				<div
					@click="router.push('/buy-coin/quick/buy')"
					class="flex justify-between items-center cursor-pointer p-[12px] border border-border-strong rounded-[8px]">
					<div>
						<div class="text-style-body-700 text-text-primary">{{ t('my.text416') }}</div>
						<div class="text-style-small-400 text-text-description">{{ t('my.text417') }}</div>
					</div>
					<base-icon
						class="-rotate-90"
						:size="24"
						:fill-class="'text-text-primary'"
						name="header/header-down-icon"></base-icon>
				</div>
				<div
					@click="router.push('/deposit?coinName=USDT')"
					class="flex justify-between items-center cursor-pointer p-[12px] my-[12px] border border-border-strong rounded-[8px]">
					<div>
						<div class="text-style-body-700 text-text-primary">{{ t('my.text418') }}</div>
						<div class="text-style-small-400 text-text-description">{{ t('my.text419') }}</div>
					</div>
					<base-icon
						class="-rotate-90"
						:size="24"
						:fill-class="'text-text-primary'"
						name="header/header-down-icon"></base-icon>
				</div>
				<div
					@click="toTransfer"
					class="flex justify-between items-center cursor-pointer p-[12px] border border-border-strong rounded-[8px]">
					<div>
						<div class="text-style-body-700 text-text-primary">{{ t('pay.text1') }}</div>
						<div class="text-style-small-400 text-text-description">{{ t('my.text420') }}</div>
					</div>
					<base-icon
						class="-rotate-90"
						:size="24"
						:fill-class="'text-text-primary'"
						name="header/header-down-icon"></base-icon>
				</div>
			</div>
		</n-drawer-content>
	</n-drawer>
</template>

<script setup>
import BaseIcon from '@/components/base/icon/index.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
const { t } = useI18n()
const { isWeb } = useWindowResize()
const router = useRouter()

const isShow = defineModel('isShow', { type: Boolean, default: false })

const emits = defineEmits(['toTransfer'])
const toTransfer = () => {
	isShow.value = false
	emits('toTransfer')
}
</script>

<style lang="scss" scoped>
:deep(.n-drawer-body-content-wrapper) {
	padding: 0 !important;
}
</style>
