<script lang="ts" setup>
import { useWindowResize } from '@/hooks/useWindowResize'
import { useThemeStore } from '@/store/modules/theme'
import PopupShare from './popup-share.vue'
import mainDark from '@/assets/img/proof-of-reserve/main-dark.png'
import shareDark from '@/assets/img/proof-of-reserve/share_dark.svg'
import shareLight from '@/assets/img/proof-of-reserve/share_light.svg'
import { useI18n } from 'vue-i18n'
import { ref } from 'vue'
import { useUserStore } from '@/store/modules/user'
import { useRouter, useRoute } from 'vue-router'
const { isPh } = useWindowResize()
const { t } = useI18n()
const theme = useThemeStore()
const isShare = ref<Boolean>(false)
const userStore = useUserStore()
const router = useRouter()
const route = useRoute()
const onClosePop = () => {
	isShare.value = false
}

const onShare = () => {
	if (!(userStore.isLogin || route.query.inviteCode)) {
		router.push('/login')
		return
	} else {
		isShare.value = true
	}
}
</script>
<template>
	<PopupShare v-if="isShare" :isShow="isShare" @onClose="onClosePop" />
	<div class="w-[1200px] pt-[86px] mx-auto" v-if="!isPh">
		<div class="flex justify-between">
			<div class="self-center">
				<h1 class="text-style-large-2-700 text-text-primary">
					<!-- Proof of Reserves -->
					{{ t('reserve.text16') }}
				</h1>
				<h5 class="text-style-h-5-400 text-text-secondary mt-6 mb-3">
					{{ t('reserve.text17') }}
				</h5>
				<div
					@click="onShare"
					class="w-[72px] h-12 py-3 px-6 rounded-full cursor-pointer flex items-center mt-10 justify-center bg-background-inverse-primary text-style-body-700 text-text-inverse-primary">
					<img :src="theme.value !== 'dark' ? shareDark : shareLight" class="w-6 h-6" />
				</div>
			</div>
			<img :src="mainDark" class="w-[251px] h-[209px]" />
		</div>
		<!-- Latest reserve ratio -->
	</div>

	<div class="px-4 py-6" v-else>
		<div class="block">
			<div class="flex justify-between">
				<div class="mr-20"></div>
				<div>
					<img
						:src="theme.value === 'dark' ? mainDark : mainLight"
						class="w-[156px] mr-auto ml-auto" />
				</div>
				<div
					@click="onShare"
					class="w-[68px] border border-border-subtle h-11 py-3 px-6 bg-background-primary rounded-full cursor-pointer flex items-center justify-center text-style-body-700">
					<img :src="theme.value === 'dark' ? shareDark : shareLight" class="w-6 h-6" />
				</div>
			</div>
		</div>
		<h4 class="text-style-h-4-700 text-text-primary mt-3">
			<!-- Proof of Reserves -->
			{{ t('reserve.text16') }}
		</h4>
		<div class="text-style-small-400 text-text-secondary mt-2 mb-3">
			{{ t('reserve.text17') }}
		</div>
	</div>
</template>
