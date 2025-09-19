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
const { t } = useI18n()
import { LocalLanguageEnum } from '@/enums/user-enum.ts'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const state = reactive({
	marketList: [
		{
			url: '/open/api/get_records',
			name: t('my.text317')
		},
		{
			url: '/open/api/get_ticker',
			name: t('my.text318')
		},
		{
			url: '/open/api/get_trades',
			name: t('my.text319')
		},
		{
			url: '/open/api/market_dept',
			name: t('my.text320')
		}
	]
})

const hanleGetCode = () => {
	const url = 'https://deebit.zendesk.com/hc/en-us/categories/21665773501842-API-DOC'
	window.open(url, '_blank')
}
</script>
