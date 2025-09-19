<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
import BaseButton from '@/components/base/button/index.vue'
import { computed } from 'vue'
import { routeTo } from '@/utils/routeTo'
import { useUserStore } from '@/store/modules/user'
const userStore = useUserStore()
const communityNewList = computed(() => {
	const menuList = [
		{
			value: 'involvement',
			label: t('community.text39')
		},
		{
			value: 'interactive',
			label: t('community.text41')
		},
		{
			value: 'interested',
			label: t('community.text42')
		}
	]
	return menuList
})
</script>
<template>
	<div class="py-4 px-6">
		<h6 class="text-text-primary text-style-h-6-700">{{ t('community.text38') }}</h6>
		<div class="pt-4 pb-1">
			<div
				class="flex item items-center text-text-primary text-style-medium-400 mb-3"
				v-for="item in communityNewList"
				:key="item.value">
				<div class="min-w-5 min-h-5">
					<base-icon :name="`community/${item.value}`" :size="20" />
				</div>
				<span class="ml-2">{{ item.label }}</span>
			</div>
		</div>
		<!-- 注册 登录按钮 -->
		<div class="pt-4">
			<base-button size="large" type="primary" class="w-full" @click="routeTo('/register')">
				{{ t('futures.txt59') }}
			</base-button>
			<base-button size="large" class="w-full mt-4" @click="routeTo('/login')">
				{{ t('futures.txt60') }}
			</base-button>
		</div>
	</div>
</template>
