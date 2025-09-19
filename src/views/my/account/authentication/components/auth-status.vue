<template>
	<div
		v-if="isWeb"
		:class="!isKyc1 ? 'border-function-buy-volume' : 'border-function-brand-light1-background'"
		class="w-full flex items-stretch border rounded-[16px]">
		<div
			class="w-[360px] px-6 py-10"
			:class="!isKyc1 ? 'bg-function-buy-light-background' : 'bg-function-brand-light1-background'">
			<h5 class="text-style-h-5-700 text-text-primary text-center">
				{{ !isKyc1 ? t('my.text452') : t('my.text453') }}
			</h5>
			<p class="text-style-medium-400 text-text-secondary text-center mt-2">
				{{ !isKyc1 ? t('my.text454') : t('my.text455') }}
			</p>
			<!-- 审核中 -->
			<div v-if="reviewing" class="w-full mt-6 flex flex-col items-center">
				<BaseIcon
					name="my/review-clock"
					fill-class="text-text-primary"
					class="!cursor-default"
					:size="40" />
				<h5 class="text-style-h-5-700 text-text-primary my-2">{{ t('c2c.text18') }}</h5>
				<p class="text-style-medium-400 text-text-secondary">{{ t('my.text14') }}</p>
			</div>
			<!-- 认证失败 -->
			<div v-if="failed" class="w-full mt-6 flex flex-col items-center">
				<BaseIcon
					name="my/review-failed"
					fill-class="text-text-error"
					class="!cursor-default"
					:size="40" />
				<h5 class="text-style-h-5-700 text-text-error my-2">{{ t(`my.text15`) }}</h5>
				<p class="text-style-medium-400 text-text-primary w-full">
					<span v-if="isKyc1">1.</span>
					{{ t(`my.text17`) }};
				</p>
				<p v-if="isKyc1" class="text-style-medium-400 text-text-primary w-full">
					2.{{ t(`my.text16`) }};
				</p>
			</div>
			<!-- 去认证按钮 -->
			<div
				v-if="!reviewing"
				@click="goToVerify"
				class="w-full rounded-full py-[10px] text-style-medium-500 bg-background-inverse-primary text-text-inverse-primary text-center mt-6 cursor-pointer hover:bg-background-inverse-disabled">
				{{ !isKyc1 ? t('my.text210') : t('my.text456') }}
			</div>
			<div v-if="!reviewing" class="flex items-center justify-center mt-[10px]">
				<BaseIcon name="my/guard" fill-class="text-text-secondary" :size="12" />
				<p class="text-style-small-400 text-text-secondary ml-1">
					{{ t('my.text457') }}
				</p>
			</div>
		</div>
		<div class="px-6 py-10">
			<AuthTable class="min-w-[800px] max-w-[1000px]" :is-kyc1="isKyc1" />
		</div>
	</div>
	<div v-else class="w-full">
		<div
			class="w-full px-4 py-6"
			:class="!isKyc1 ? 'bg-function-buy-light-background' : 'bg-function-brand-light1-background'">
			<h5 class="text-style-h-5-700 text-text-primary text-center">
				{{ !isKyc1 ? t('my.text452') : t('my.text453') }}
			</h5>
			<p class="text-style-medium-400 text-text-secondary text-center mt-2">
				{{ !isKyc1 ? t('my.text454') : t('my.text455') }}
			</p>
			<!-- 审核中 -->
			<div v-if="reviewing" class="w-full mt-6 flex flex-col items-center">
				<BaseIcon
					name="my/review-clock"
					fill-class="text-text-primary"
					class="!cursor-default"
					:size="40" />
				<h5 class="text-style-h-5-700 text-text-primary my-2">{{ t('c2c.text18') }}</h5>
				<p class="text-style-medium-400 text-text-secondary">{{ t('my.text14') }}</p>
			</div>
			<!-- 认证失败 -->
			<div v-if="failed" class="w-full mt-6 flex flex-col items-center">
				<BaseIcon
					name="my/review-failed"
					fill-class="text-text-error"
					class="!cursor-default"
					:size="40" />
				<h5 class="text-style-h-5-700 text-text-error my-2">{{ t(`my.text15`) }}</h5>
				<p class="text-style-medium-400 text-text-primary w-full">
					<span v-if="isKyc1">1.</span>
					{{ t(`my.text17`) }};
				</p>
				<p v-if="isKyc1" class="text-style-medium-400 text-text-primary w-full">
					2.{{ t(`my.text16`) }};
				</p>
			</div>
			<!-- 去认证按钮 -->
			<div
				v-if="!reviewing"
				@click="goToVerify"
				class="w-full rounded-full py-[10px] text-style-medium-500 bg-background-inverse-primary text-text-inverse-primary text-center mt-6 cursor-pointer hover:bg-background-inverse-disabled">
				{{ !isKyc1 ? t('my.text210') : t('my.text456') }}
			</div>
			<div v-if="!reviewing" class="flex items-center justify-center mt-[10px]">
				<BaseIcon name="my/guard" fill-class="text-text-secondary" :size="12" />
				<p class="text-style-small-400 text-text-secondary ml-1">
					{{ t('my.text457') }}
				</p>
			</div>
		</div>
		<div class="w-full px-4 py-6">
			<AuthTable :is-kyc1="isKyc1" />
		</div>
	</div>
</template>

<script lang="ts" setup>
import { defineProps } from 'vue'
import AuthTable from './auth-table.vue'
import BaseIcon from '@/components/base/icon/index.vue'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const { t } = useI18n()

defineProps({
	isKyc1: {
		type: Boolean,
		default: false
	},
	reviewing: {
		type: Boolean,
		default: false // 审核中
	},
	failed: {
		type: Boolean,
		default: false // 审核失败
	}
})

const emits = defineEmits(['goVerify'])

const goToVerify = () => {
	emits('goVerify')
}
</script>

<style scoped></style>
