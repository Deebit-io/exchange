<script setup lang="ts">
import BaseIcon from '@/components/base/icon/index.vue'
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()
import BaseButton from '@/components/base/button/index.vue'
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
import { setItem } from '@/utils/storage'
const emits = defineEmits(['update:modelValue'])
const checked = ref(appStore.cookieCheckList)
const list = computed(() => {
	return [
		{ id: 1, text: t('cookie.text9'), title: t('cookie.text10'), desc: t('cookie.text11') },
		{ id: 2, text: t('cookie.text12'), title: t('cookie.text13'), desc: t('cookie.text14') },
		{ id: 3, text: t('cookie.text15'), title: t('cookie.text16'), desc: t('cookie.text17') }
	]
})
const saveCookieCheckList = () => {
	appStore.cookieCheckList = checked.value
	setItem('cookieCheckList', checked.value)
	onClose()
}
const onClose = () => {
	emits('update:modelValue', false)
}
</script>
<template>
	<div
		class="w-[600px] ph:w-full bg-background-primary border border-border-subtle rounded-lg ph:border-0">
		<!-- 标题 -->
		<div class="p-6 ph:p-4 flex justify-between items-center">
			<h5 class="text-style-h-5-700">{{ t('cookie.text7') }}</h5>
			<base-icon name="close" class="text-text-tertiary" :size="20" @click="onClose" />
		</div>
		<!-- 内容 -->
		<div class="px-6 ph:px-4 pb-6 ph:pb-4">
			<div>{{ t('cookie.text8') }}</div>
			<n-checkbox-group v-model:value="checked">
				<template v-for="item in list" :key="item.id">
					<n-checkbox :value="item.id" :label="item.text" class="mt-4" :disabled="item.id === 1" />
					<div class="my-1 text-style-small-400">{{ item.title }}</div>
					<div class="p-2 rounded-lg bg-background-secondary text-style-small-400">
						{{ item.desc }}
					</div>
				</template>
			</n-checkbox-group>
		</div>
		<!-- 按钮 -->
		<div class="flex border-t border-border-gutter px-6 py-3 justify-end">
			<base-button type="strong" size="large" class="mr-3 min-w-[88px]" @click="onClose">
				{{ t('pay.text7') }}
			</base-button>
			<base-button type="secondary" size="large" class="min-w-[88px]" @click="saveCookieCheckList">
				{{ t('cookie.text18') }}
			</base-button>
		</div>
	</div>
</template>
