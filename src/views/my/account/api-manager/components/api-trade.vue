<template>
	<div class="pb-6" :class="{ 'px-[16px]': !isWeb }">
		<div
			class="flex items-center cursor-pointer web:py-[24px] web:px-6 py-[16px] ph:border-b pd:border-b border-border-gutter"
			@click="hanleGetCode">
			<base-icon class="text-link-default" name="activity-rules-icon" :size="16"></base-icon>
			<div class="text-style-medium-400 text-link-default ml-1 hover:text-link-hover">
				{{ t('my.text305') }}
			</div>
		</div>
		<div>
			<div class="ph:hidden pd:hidden">
				<div class="flex items-center h-[32px] web:px-6 border-b border-border-gutter">
					<div class="flex flex-1 text-style-small-400 text-text-tertiary">
						{{ t('my.text306') }}
					</div>
					<div class="flex flex-1 text-style-small-400 text-text-tertiary">
						{{ t('my.text307') }}
					</div>
				</div>
				<div
					class="flex items-center h-[56px] web:px-6 border-b border-border-gutter"
					v-for="(item, index) in state.marketList"
					:key="index">
					<div class="flex flex-1 text-style-small-400 text-text-secondary">
						{{ item.url }}
					</div>
					<div class="flex flex-1 text-style-small-400 text-text-secondary">
						{{ item.name }}
					</div>
				</div>
				<div v-if="!state.marketList.length">
					<Empty />
				</div>
			</div>
			<div class="web:hidden py-[16px]">
				<div class="text-style-medium-700 text-text-primary">
					{{ t('my.text306') }}
				</div>
				<div class="mt-[12px]" v-for="(item, index) in state.marketList" :key="index">
					<div class="text-style-medium-500 text-text-primary">{{ item.url }}</div>
					<div class="mt-[4px] text-text-tertiary text-style-medium-500">{{ item.name }}</div>
				</div>
				<div v-if="!state.marketList.length">
					<Empty />
				</div>
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { reactive } from 'vue'
import { LocalLanguageEnum } from '@/enums/user-enum.ts'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const { t } = useI18n()
const state = reactive({
	marketList: [
		{
			url: '/open/api/all_order',
			name: t('my.text321')
		},
		{
			url: '/open/api/all_trade',
			name: t('my.text322')
		},
		{
			url: '/open/api/cancel_order',
			name: t('my.text323')
		},
		{
			url: '/open/api/common/symbols',
			name: t('my.text324')
		},
		{
			url: '/open/api/create_order',
			name: t('my.text325')
		},
		{
			url: '/open/api/market',
			name: t('my.text326')
		},
		{
			url: '/open/api/new_order',
			name: t('my.text327')
		},
		{
			url: '/open/api/order_info',
			name: t('my.text328')
		},
		{
			url: '/open/api/user/account',
			name: t('my.text329')
		}
	]
})

const hanleGetCode = () => {
	const localLang = localStorage.getItem('language')
	const url =
		localLang === LocalLanguageEnum.elGr
			? 'https://exdocs.gitbook.io/v/general-info'
			: 'https://exdocs.gitbook.io/v/v/english/general-info'
	window.open(url, '_blank')
}
</script>
