<script setup lang="ts">
import { useWindowResize } from '@/hooks/useWindowResize'
import { useThemeStore } from '@/store/modules/theme'
import { useUserStore } from '@/store/modules/user'
import { inject } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import dayjs from 'dayjs'
const { t } = useI18n()
const { isPh, isWeb } = useWindowResize()
const theme = useThemeStore()
const router = useRouter()
const login = () => {
	router.push('/login')
}
const vipInfo = inject('vipInfo')
const vipLevelMap = {
	'0': t('my.text213'),
	'1': 'VIP 1',
	'2': 'VIP 2',
	'3': 'VIP 3',
	'4': 'VIP 4',
	'5': 'VIP 5',
	'6': 'SVIP'
} as any
</script>
<template>
	<div>
		<div v-if="!isPh" class="flex">
			<div class="flex-1 flex justify-center flex-col">
				<h1 class="text-style-large-700 text-text-primary mb-[24px]">{{ t('other.text15') }}</h1>
				<div class="flex w-[560px] h-[92px] p-[16px] rounded-[12px] bg-background-secondary">
					<img class="w-[24px] h-[24px] mr-[8px]" src="@/assets/img/vip/vip-icon-1.png" />
					<div class="flex-1">
						<h5 class="text-style-h-5-700 text-text-primary">
							{{ t('other.text42') }} {{ vipLevelMap[vipInfo.vipLevel] || '--' }}
						</h5>
						<div class="text-style-body-400 text-text-primary mt-[12px]">
							{{ t('other.text43') }}
							{{ vipInfo.validTime ? dayjs(vipInfo.validTime).format('YYYY-MM-DD') : '--' }}
						</div>
					</div>
					<div
						v-if="!useUserStore().isLogin"
						@click="login"
						class="flex justify-center items-center w-[100px] h-[40px] bg-background-inverse-primary rounded-full text-style-medium-500 text-text-inverse-primary cursor-pointer">
						{{ t('futures.txt60') }}
					</div>
				</div>
			</div>
			<img
				v-if="theme.value === 'light'"
				class="w-[430px] h-[320px]"
				src="@/assets/img/vip/vip-illustration.png" />
			<img
				v-if="theme.value === 'dark'"
				class="w-[430px] h-[320px]"
				src="@/assets/img/vip/vip-illustration-dark.png" />
		</div>
		<div v-if="isPh" class="py-[24px] px-[16px]">
			<h4 class="text-style-h-4-700 text-text-primary mb-[16px]">{{ t('other.text15') }}</h4>
			<div
				class="flex w-full p-[16px] rounded-[12px] border-1 border-border-subtle bg-background-secondary">
				<img class="w-[24px] h-[24px] mr-[8px]" src="@/assets/img/vip/vip-icon-1.png" />
				<div class="flex-1">
					<h5 class="text-style-h-5-700 text-text-primary">
						{{ t('other.text42') }} {{ vipLevelMap[vipInfo.vipLevel] || '--' }}
					</h5>
					<div class="text-style-body-400 text-text-primary my-[12px]">
						{{ t('other.text43') }}
						{{ vipInfo.validTime ? dayjs(vipInfo.validTime).format('YYYY-MM-DD') : '--' }}
					</div>
					<div
						v-if="!useUserStore().isLogin"
						@click="login"
						class="flex justify-center items-center w-full h-[40px] bg-background-inverse-primary rounded-full text-style-medium-500 text-text-inverse-primary">
						{{ t('futures.txt60') }}
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
