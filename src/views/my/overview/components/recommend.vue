<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useAssetsStore } from '@/store/modules/assets'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
const assetsStore = useAssetsStore()
const { t } = useI18n()
</script>
<template>
	<div class="mb-6" v-if="assetsStore.overViewInfo.totalBalanceSymbol">
		<h5 class="text-style-h-5-700 pb-6">{{ t('community.text7') }}</h5>
		<div
			class="bg-function-brand-light1-background rounded-[12px] p-6"
			v-if="Number(assetsStore.overViewInfo?.totalBalance) > 0">
			<div class="text-text-ochre pb-4">
				<h6 class="text-style-h-6-700">{{ t('home.text234') }}</h6>
			</div>
			<div class="text-style-medium-400 text-text-ochre pb-4">{{ t('home.text233') }}</div>
			<div class="rounded-full py-1.5 px-2.5 bg-background-inverse-primary cursor-pointer">
				<div
					class="text-style-medium-500 text-text-inverse-primary text-center"
					@click="$router.push('/copy-trade')">
					{{ t('copy.txt361') }}
				</div>
			</div>
		</div>
		<div v-else class="bg-background-blue-soft rounded-[12px] p-6">
			<div
				@click="$router.push('/proof-of-reserve')"
				class="bg-background-blue-hard text-style-medium-500 text-always-black py-2 px-3 rounded-full inline-block cursor-pointer">
				{{ t('my.text349') }}
			</div>
			<div class="pt-3 text-style-body-500 text-text-secondary pb-4">
				{{ t('home.text238') }}
			</div>
			<div class="flex items-start justify-between">
				<div
					@click="$router.push('/proof-of-reserve')"
					class="inline-flex py-2 px-6 bg-background-inverse-primary rounded-full cursor-pointer">
					<div class="text-style-medium-400 text-text-inverse-primary">{{ t('pay.text56') }}</div>
				</div>
				<div class="h-[120px]">
					<base-icon name="my/balance" :size="120" class="mx-auto"></base-icon>
				</div>
			</div>
		</div>
	</div>
	<div v-else class="mb-6 h-[204px]">
		<n-skeleton style="width: 100%; height: 204px; border-radius: 12px" type="text" />
	</div>
</template>
