<script setup lang="ts">
import { ref } from 'vue'
import { setItem } from '@/utils/storage'
import Preference from './components/preference.vue'
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()
import BaseButton from '@/components/base/button/index.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const show = ref(false)
const cookieTipShowChange = () => {
	appStore.cookieTipShow = 1
	setItem('cookieTipShow', 1)
}
const onClose = () => {
	show.value = false
}
</script>
<template>
	<div
		class="w-full fixed bottom-0 bg-background-primary border-t border-border-strong z-[1000000] text-text-primary text-style-medium-400">
		<div class="max-w-[1200px] px-4 py-6 ph:pt-4 mx-auto">
			<div class="text-style-body-700 text-text-primary">{{ t('cookie.text20') }}</div>
			<div class="text-style-medium-400 text-text-primary mt-1">{{ t('cookie.text19') }}</div>
			<div class="flex items-center justify-between ph:hidden mt-4">
				<div class="text-style-small-400-underline cursor-pointer" @click="show = true">
					{{ t('cookie.text4') }}
				</div>
				<div class="flex">
					<base-button type="secondary" size="large" class="mr-4" @click="cookieTipShowChange">
						{{ t('cookie.text5') }}
					</base-button>
					<base-button type="secondary" size="large" @click="cookieTipShowChange">
						{{ t('cookie.text6') }}
					</base-button>
				</div>
			</div>
			<div class="hidden ph:block">
				<base-button type="secondary" size="large" class="w-full mt-4" @click="cookieTipShowChange">
					{{ t('cookie.text5') }}
				</base-button>
				<base-button type="secondary" size="large" class="w-full mt-4" @click="cookieTipShowChange">
					{{ t('cookie.text6') }}
				</base-button>
				<div
					class="text-style-small-400-underline cursor-pointer text-center mt-4"
					@click="show = true">
					{{ t('cookie.text4') }}
				</div>
			</div>
		</div>
	</div>
	<n-modal :show="show" :on-mask-click="onClose" v-if="appStore.mq !== 'ph'" z-index="1000001">
		<Preference v-model:model-value="show" />
	</n-modal>
	<n-drawer v-model:show="show" placement="bottom" height="100%" z-index="1000001" v-else>
		<n-drawer-content body-class="bg-background-primary">
			<Preference v-model:model-value="show" />
		</n-drawer-content>
	</n-drawer>
</template>
<style scoped lang="scss">
:deep(.n-drawer-body-content-wrapper) {
	padding: 0 !important;
}
</style>
