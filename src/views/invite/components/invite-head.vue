<script setup lang="ts">
import { useWindowResize } from '@/hooks/useWindowResize'
import { computed, onMounted, ref } from 'vue'
import PopupShare from './popup-share.vue'
import * as inviteApi from '@/api/invite'
import dayjs from 'dayjs'
import { useCountdown } from '../useCountdown'
import { useUserStore } from '@/store/modules/user'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const userStore = useUserStore()
const router = useRouter()
const info = ref({
	startTime: 0,
	currentTime: 0,
	remain: 0,
	endTime: 0
})
const isShare = ref(false)
const formatted = ref()
const isExpired = computed(() => {
	const unTime = info.value.currentTime && info.value.currentTime > info.value.endTime
	return info.value.currentTime && (unTime || info.value.remain <= 0)
})
const getInviteInfo = () => {
	inviteApi.inviteInfo().then((res) => {
		info.value = res

		const countdown = useCountdown(res.endTime || 0, res.currentTime || 0)
		info.value.remain = countdown.remain
		formatted.value = countdown.formatted
	})
}
const handelShare = () => {
	if (userStore.isLogin) {
		isShare.value = true
	} else {
		router.push('/login')
	}
}
const init = () => {
	getInviteInfo()
}
onMounted(() => {
	init()
})
const { isWeb } = useWindowResize()

const onClosePop = () => {
	isShare.value = false
}
const scroll = (el: string) => {
	window.document.getElementById(el)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
	<div v-if="isWeb" class="web-container flex justify-between mb-4">
		<div class="py-[100px]">
			<div class="py-5 w-[640px] relative">
				<div class="text-text-tertiary text-style-body-400">
					{{ t('invite.text226') }}
				</div>
				<div class="text-text-primary text-style-large-700">{{ t('invite.text227') }}</div>
				<div class="text-text-primary text-style-body-400 mt-2">
					{{ t('invite.text228') }} 2025-05-15 10:00 (UTC) ～ 2025-05-22 10:00 (UTC)
					<!-- {{
						t('invite.text228') +
						' ' +
						(info.startTime ? dayjs(info.startTime).format('YYYY-MM-DD') : '') +
						' ～ ' +
						(info.endTime ? dayjs(info.endTime).format('YYYY-MM-DD') : '')
					}} -->
				</div>
				<div class="py-8 flex items-center">
					<div class="text-text-secondary text-style-body-400">{{ t('invite.text230') }}</div>
					<h4
						class="text-text-primary text-style-h-4-700 rounded-[8px] bg-border-subtle w-10 h-10 flex items-center justify-center mx-2">
						{{ formatted?.value?.days }}
					</h4>
					<div class="text-text-secondary text-style-body-400 mr-2">{{ 'D' }}</div>
					<div
						class="text-text-primary text-style-h-4-700 rounded-[8px] bg-border-subtle w-10 h-10 flex items-center justify-center mr-2">
						{{ formatted?.value?.hours }}
					</div>
					<div class="text-text-secondary text-style-body-400 mr-2">{{ 'H' }}</div>
					<div
						class="text-text-primary text-style-h-4-700 rounded-[8px] bg-border-subtle w-10 h-10 flex items-center justify-center mr-2">
						{{ formatted?.value?.minutes }}
					</div>
					<div class="text-text-secondary text-style-body-400 mr-2">{{ 'M' }}</div>
					<div
						class="text-text-primary text-style-h-4-700 rounded-[8px] bg-border-subtle w-10 h-10 flex items-center justify-center mr-2">
						{{ formatted?.value?.seconds }}
					</div>
					<div class="text-text-secondary text-style-body-400 mr-2">{{ 'S' }}</div>
				</div>
				<div
					v-if="!userStore.isLogin"
					@click="$router.push('/login')"
					class="text-always-white text-style-body-500 flex justify-center py-4 px-6 rounded-full bg-function-brand w-[240px] mb-6 cursor-pointer">
					{{ t('home.text15') }}
				</div>
				<div class="flex">
					<div class="flex items-center mr-8 cursor-pointer hover:text-link-default">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none">
							<g clip-path="url(#clip0_47227_41189)">
								<path
									d="M19.5 3H4.5C4.10218 3 3.72064 3.15804 3.43934 3.43934C3.15804 3.72064 3 4.10218 3 4.5V19.5C3 19.8978 3.15804 20.2794 3.43934 20.5607C3.72064 20.842 4.10218 21 4.5 21H14.6897C14.8867 21.0003 15.0818 20.9616 15.2638 20.8862C15.4458 20.8107 15.611 20.7 15.75 20.5603L20.5603 15.75C20.7 15.611 20.8107 15.4458 20.8862 15.2638C20.9616 15.0818 21.0003 14.8867 21 14.6897V4.5C21 4.10218 20.842 3.72064 20.5607 3.43934C20.2794 3.15804 19.8978 3 19.5 3ZM9 8.25H15C15.1989 8.25 15.3897 8.32902 15.5303 8.46967C15.671 8.61032 15.75 8.80109 15.75 9C15.75 9.19891 15.671 9.38968 15.5303 9.53033C15.3897 9.67098 15.1989 9.75 15 9.75H9C8.80109 9.75 8.61032 9.67098 8.46967 9.53033C8.32902 9.38968 8.25 9.19891 8.25 9C8.25 8.80109 8.32902 8.61032 8.46967 8.46967C8.61032 8.32902 8.80109 8.25 9 8.25ZM12 15.75H9C8.80109 15.75 8.61032 15.671 8.46967 15.5303C8.32902 15.3897 8.25 15.1989 8.25 15C8.25 14.8011 8.32902 14.6103 8.46967 14.4697C8.61032 14.329 8.80109 14.25 9 14.25H12C12.1989 14.25 12.3897 14.329 12.5303 14.4697C12.671 14.6103 12.75 14.8011 12.75 15C12.75 15.1989 12.671 15.3897 12.5303 15.5303C12.3897 15.671 12.1989 15.75 12 15.75ZM9 12.75C8.80109 12.75 8.61032 12.671 8.46967 12.5303C8.32902 12.3897 8.25 12.1989 8.25 12C8.25 11.8011 8.32902 11.6103 8.46967 11.4697C8.61032 11.329 8.80109 11.25 9 11.25H15C15.1989 11.25 15.3897 11.329 15.5303 11.4697C15.671 11.6103 15.75 11.8011 15.75 12C15.75 12.1989 15.671 12.3897 15.5303 12.5303C15.3897 12.671 15.1989 12.75 15 12.75H9ZM15 19.1897V15H19.1906L15 19.1897Z"
									fill="currentColor" />
							</g>
							<defs>
								<clipPath id="clip0_47227_41189">
									<rect width="24" height="24" fill="white" />
								</clipPath>
							</defs>
						</svg>
						<a class="ml-1 text-style-body-500" href="javascript:;" @click="scroll('rules')">
							{{ t('welfareCenter.text20') }}
						</a>
					</div>
					<div
						class="flex items-center cursor-pointer hover:text-link-default"
						@click="handelShare">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none">
							<g clip-path="url(#clip0_47227_41183)">
								<path
									d="M19.8767 18.7507C19.8767 19.2433 19.7689 19.7299 19.5609 20.1764C19.3529 20.6229 19.0496 21.0185 18.6724 21.3354C18.2952 21.6522 17.8533 21.8826 17.3775 22.0105C16.9018 22.1383 16.4039 22.1605 15.9187 22.0754C15.4335 21.9903 14.9728 21.8 14.5689 21.5179C14.1651 21.2358 13.8279 20.8687 13.581 20.4424C13.3342 20.0162 13.1836 19.541 13.1399 19.0503C13.0963 18.5597 13.1605 18.0654 13.3282 17.6022L8.35947 14.41C7.88492 14.8755 7.28347 15.1905 6.63058 15.3155C5.97769 15.4404 5.30243 15.3698 4.68953 15.1125C4.07662 14.8551 3.55335 14.4225 3.18537 13.8689C2.8174 13.3153 2.62109 12.6654 2.62109 12.0007C2.62109 11.3359 2.8174 10.686 3.18537 10.1324C3.55335 9.57877 4.07662 9.14616 4.68953 8.88882C5.30243 8.63148 5.97769 8.56086 6.63058 8.68583C7.28347 8.8108 7.88492 9.12579 8.35947 9.59128L13.3282 6.40378C13.0437 5.62195 13.0572 4.76269 13.3662 3.9902C13.6752 3.21771 14.258 2.58614 15.0032 2.21618C15.7484 1.84623 16.6038 1.76382 17.4059 1.9847C18.2081 2.20559 18.9007 2.71428 19.3515 3.41358C19.8022 4.11288 19.9796 4.95375 19.8495 5.77552C19.7195 6.59729 19.2912 7.34234 18.6466 7.8683C18.0019 8.39427 17.1861 8.66427 16.3549 8.62671C15.5238 8.58916 14.7356 8.24668 14.141 7.66472L9.17228 10.8569C9.44082 11.599 9.44082 12.4117 9.17228 13.1538L14.141 16.346C14.6154 15.8817 15.2162 15.5676 15.8682 15.443C16.5202 15.3184 17.1944 15.3889 17.8066 15.6455C18.4188 15.9022 18.9417 16.3336 19.3099 16.8859C19.678 17.4382 19.8752 18.0869 19.8767 18.7507Z"
									fill="currentColor" />
							</g>
							<defs>
								<clipPath id="clip0_47227_41183">
									<rect width="24" height="24" fill="white" />
								</clipPath>
							</defs>
						</svg>
						<div class="ml-1 text-style-body-500 hover:text-link-default">
							{{ t('home.text125') }}
						</div>
					</div>
				</div>

				<img
					v-if="isExpired"
					src="@/assets/img/invite/endIcon.svg"
					class="w-[160px] h-[160px] absolute top-[110px] left-[360px]" />
			</div>
		</div>
		<div>
			<img src="@/assets/img/invite/bg.svg" class="w-[560px] h-[560px]" />
		</div>
	</div>
	<div v-else>
		<div class="py-6">
			<img src="@/assets/img/invite/bg.svg" class="w-[70%] block mx-auto" />
		</div>
		<div class="px-4 relative">
			<div class="text-text-tertiary text-style-small-400">
				{{ t('invite.text226') }}
			</div>
			<h2 class="text-text-primary text-style-h-2-700 my-1">{{ t('invite.text227') }}</h2>
			<div class="text-text-primary text-style-medium-400 mb-6 mt-2">
				{{ t('invite.text228') }} 2025-05-15 10:00 (UTC) ～ 2025-05-22 10:00 (UTC)
				<!-- {{
					t('invite.text228') +
					' ' +
					(info.startTime ? dayjs(info.startTime).format('YYYY-MM-DD') : '') +
					' ～ ' +
					(info.endTime ? dayjs(info.endTime).format('YYYY-MM-DD') : '')
				}} -->
			</div>
			<div class="text-text-secondary text-style-body-400">{{ t('invite.text230') }}</div>
			<div class="pb-6 flex items-center">
				<div
					class="text-text-primary text-style-h-4-700 rounded-[8px] bg-border-subtle w-10 h-10 flex items-center justify-center mr-2">
					{{ formatted?.value?.days }}
				</div>
				<div class="text-text-secondary text-style-body-400 mr-2">{{ 'D' }}</div>
				<div
					class="text-text-primary text-style-h-4-700 rounded-[8px] bg-border-subtle w-10 h-10 flex items-center justify-center mr-2">
					{{ formatted?.value?.hours }}
				</div>
				<div class="text-text-secondary text-style-body-400 mr-2">{{ 'H' }}</div>
				<div
					class="text-text-primary text-style-h-4-700 rounded-[8px] bg-border-subtle w-10 h-10 flex items-center justify-center mr-2">
					{{ formatted?.value?.minutes }}
				</div>
				<div class="text-text-secondary text-style-body-400 mr-2">{{ 'M' }}</div>
				<div
					class="text-text-primary text-style-h-4-700 rounded-[8px] bg-border-subtle w-10 h-10 flex items-center justify-center mr-2">
					{{ formatted?.value?.seconds }}
				</div>
				<div class="text-text-secondary text-style-body-400 mr-2">{{ 'S' }}</div>
			</div>
			<div
				v-if="!userStore.isLogin"
				@click="$router.push('/login')"
				class="text-always-white text-style-body-500 flex justify-center py-4 px-6 rounded-full bg-function-brand mb-6 cursor-pointer">
				{{ t('home.text15') }}
			</div>
			<div class="flex pb-10">
				<div class="flex items-center mr-8 cursor-pointer">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none">
						<g clip-path="url(#clip0_47227_41189)">
							<path
								d="M19.5 3H4.5C4.10218 3 3.72064 3.15804 3.43934 3.43934C3.15804 3.72064 3 4.10218 3 4.5V19.5C3 19.8978 3.15804 20.2794 3.43934 20.5607C3.72064 20.842 4.10218 21 4.5 21H14.6897C14.8867 21.0003 15.0818 20.9616 15.2638 20.8862C15.4458 20.8107 15.611 20.7 15.75 20.5603L20.5603 15.75C20.7 15.611 20.8107 15.4458 20.8862 15.2638C20.9616 15.0818 21.0003 14.8867 21 14.6897V4.5C21 4.10218 20.842 3.72064 20.5607 3.43934C20.2794 3.15804 19.8978 3 19.5 3ZM9 8.25H15C15.1989 8.25 15.3897 8.32902 15.5303 8.46967C15.671 8.61032 15.75 8.80109 15.75 9C15.75 9.19891 15.671 9.38968 15.5303 9.53033C15.3897 9.67098 15.1989 9.75 15 9.75H9C8.80109 9.75 8.61032 9.67098 8.46967 9.53033C8.32902 9.38968 8.25 9.19891 8.25 9C8.25 8.80109 8.32902 8.61032 8.46967 8.46967C8.61032 8.32902 8.80109 8.25 9 8.25ZM12 15.75H9C8.80109 15.75 8.61032 15.671 8.46967 15.5303C8.32902 15.3897 8.25 15.1989 8.25 15C8.25 14.8011 8.32902 14.6103 8.46967 14.4697C8.61032 14.329 8.80109 14.25 9 14.25H12C12.1989 14.25 12.3897 14.329 12.5303 14.4697C12.671 14.6103 12.75 14.8011 12.75 15C12.75 15.1989 12.671 15.3897 12.5303 15.5303C12.3897 15.671 12.1989 15.75 12 15.75ZM9 12.75C8.80109 12.75 8.61032 12.671 8.46967 12.5303C8.32902 12.3897 8.25 12.1989 8.25 12C8.25 11.8011 8.32902 11.6103 8.46967 11.4697C8.61032 11.329 8.80109 11.25 9 11.25H15C15.1989 11.25 15.3897 11.329 15.5303 11.4697C15.671 11.6103 15.75 11.8011 15.75 12C15.75 12.1989 15.671 12.3897 15.5303 12.5303C15.3897 12.671 15.1989 12.75 15 12.75H9ZM15 19.1897V15H19.1906L15 19.1897Z"
								fill="currentColor" />
						</g>
						<defs>
							<clipPath id="clip0_47227_41189">
								<rect width="24" height="24" fill="white" />
							</clipPath>
						</defs>
					</svg>
					<a class="text-style-body-500" href="javascript:;" @click="scroll('rules')">
						{{ t('welfareCenter.text20') }}
					</a>
				</div>
				<div class="flex items-center cursor-pointer" @click="handelShare">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none">
						<g clip-path="url(#clip0_47227_41183)">
							<path
								d="M19.8767 18.7507C19.8767 19.2433 19.7689 19.7299 19.5609 20.1764C19.3529 20.6229 19.0496 21.0185 18.6724 21.3354C18.2952 21.6522 17.8533 21.8826 17.3775 22.0105C16.9018 22.1383 16.4039 22.1605 15.9187 22.0754C15.4335 21.9903 14.9728 21.8 14.5689 21.5179C14.1651 21.2358 13.8279 20.8687 13.581 20.4424C13.3342 20.0162 13.1836 19.541 13.1399 19.0503C13.0963 18.5597 13.1605 18.0654 13.3282 17.6022L8.35947 14.41C7.88492 14.8755 7.28347 15.1905 6.63058 15.3155C5.97769 15.4404 5.30243 15.3698 4.68953 15.1125C4.07662 14.8551 3.55335 14.4225 3.18537 13.8689C2.8174 13.3153 2.62109 12.6654 2.62109 12.0007C2.62109 11.3359 2.8174 10.686 3.18537 10.1324C3.55335 9.57877 4.07662 9.14616 4.68953 8.88882C5.30243 8.63148 5.97769 8.56086 6.63058 8.68583C7.28347 8.8108 7.88492 9.12579 8.35947 9.59128L13.3282 6.40378C13.0437 5.62195 13.0572 4.76269 13.3662 3.9902C13.6752 3.21771 14.258 2.58614 15.0032 2.21618C15.7484 1.84623 16.6038 1.76382 17.4059 1.9847C18.2081 2.20559 18.9007 2.71428 19.3515 3.41358C19.8022 4.11288 19.9796 4.95375 19.8495 5.77552C19.7195 6.59729 19.2912 7.34234 18.6466 7.8683C18.0019 8.39427 17.1861 8.66427 16.3549 8.62671C15.5238 8.58916 14.7356 8.24668 14.141 7.66472L9.17228 10.8569C9.44082 11.599 9.44082 12.4117 9.17228 13.1538L14.141 16.346C14.6154 15.8817 15.2162 15.5676 15.8682 15.443C16.5202 15.3184 17.1944 15.3889 17.8066 15.6455C18.4188 15.9022 18.9417 16.3336 19.3099 16.8859C19.678 17.4382 19.8752 18.0869 19.8767 18.7507Z"
								fill="currentColor" />
						</g>
						<defs>
							<clipPath id="clip0_47227_41183">
								<rect width="24" height="24" fill="white" />
							</clipPath>
						</defs>
					</svg>
					<div class="text-style-body-500 hover:text-link-default">{{ t('home.text125') }}</div>
				</div>
			</div>

			<img
				v-if="isExpired"
				src="@/assets/img/invite/endIcon.svg"
				class="w-[160px] h-[160px] absolute bottom-0 right-4" />
		</div>
	</div>

	<PopupShare v-if="isShare" :isShow="isShare" @onClose="onClosePop" />
</template>
