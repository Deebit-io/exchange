<script setup lang="ts">
import { useWindowResize } from '@/hooks/useWindowResize'
import BasePopover from '@/components/base/popover/index.vue'
import highlight from '@/components/common/highlight.vue'
import * as inviteApi from '@/api/invite'
import { useUserStore } from '@/store/modules/user'
import Dialog from '@/components/common/dialog.vue'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatNum } from '@/utils/format'
import PopupShare from './popup-share.vue'
import Button from 'base/button/index.vue'
const isShare = ref(false)
const onClosePop = () => {
	isShare.value = false
}
const { t } = useI18n()
const userStore = useUserStore()
const { isWeb } = useWindowResize()
const getRank = computed(() => {
	return (index: number) => {
		if (index === 1) {
			return '🥇'
		} else if (index === 2) {
			return '🥈'
		} else if (index === 3) {
			return '🥉'
		} else if (index <= 100 && index > 0) {
			return index
		} else {
			return t('invite.text231')
		}
	}
})
const props = defineProps({
	id: {
		type: [String, Number],
		default: null
	}
})
const taskList = ref([
	{ day: '第一天', amount: '0' },
	{ day: '第二天', amount: '0' },
	{ day: '第三天', amount: '0' },
	{ day: '第四天', amount: '0' },
	{ day: '第五天', amount: '0' },
	{ day: '第六天', amount: '0' },
	{ day: '第七天', amount: '0' }
])
const totalAmount = ref(null)
// 邀请人数
const invitedNum = ref(null)
// 平均邀请一位奖励
const averageAmount = ref(null)
// 排名
const topListNum = ref(null)
const nextInviteNum = ref('-')
const nextInviteTimes = ref(null)
const nextGiftAmount = ref(null)
const nextGiftNum = ref(null)
const topInviteLevelTimes = ref(null)
const getData = () => {
	inviteApi.activityTask(props.id).then((res) => {
		totalAmount.value = res.totalAmount
		invitedNum.value = res.invitedNum
		averageAmount.value = res.averageAmount
		topListNum.value = res.topListNum
		nextInviteNum.value = res.nextInviteNum
		nextInviteTimes.value = res.nextInviteTimes
		nextGiftAmount.value = res.nextGiftAmount
		nextGiftNum.value = res.nextGiftNum
		topInviteLevelTimes.value = res.topInviteLevelTimes
		taskList.value = res.taskList.map((item: any) => {
			return {
				...item
			}
		})
	})
}
const list = computed(() => {
	const map = {
		1: t('invite.text232'),
		2: t('invite.text233'),
		3: t('invite.text234'),
		4: t('invite.text235'),
		5: t('invite.text236'),
		6: t('invite.text237'),
		7: t('invite.text238')
	}
	return taskList.value.map((item: any, index: number) => {
		return {
			...item,
			day: map[index + 1]
		}
	})
})
watch(
	() => props.id,
	(val) => {
		if (val !== null) {
			getData()
		}
	}
)
const showSuccess = ref(false)
const claimAmount = ref(0)
const getReward = (id, amount) => {
	if (!invitedNum.value || !amount) {
		return
	}
	inviteApi.receiveReward({ id, type: '0' }).then((res) => {
		showSuccess.value = true
		claimAmount.value = amount
		getData()
	})
}
const handleConfirm = () => {
	showSuccess.value = false
	getData()
}
const scroll = (el: string) => {
	window.document.getElementById(el)?.scrollIntoView({ behavior: 'smooth' })
}
</script>
<template>
	<div v-if="isWeb && userStore.isLogin" class="py-20">
		<div class="web-container bg-background-secondary py-10 px-8 rounded-[24px]">
			<h2 class="text-style-h-2-700 text-text-primary text-center mb-10">
				{{ t('invite.text239') }}
			</h2>
			<div class="flex items-start justify-between mb-10">
				<div>
					<h4 class="text-text-description text-style-h-4-400 mb-2">
						{{ t('invite.text240') }}
					</h4>
					<div class="flex items-center">
						<img src="@/assets/img/vip/usdt.png" class="w-8 h-8 rounded-full" />
						<h3 class="mx-2.5 text-style-h-3-700 text-text-primary">+{{ totalAmount }} USDT</h3>
						<base-popover trigger="hover" placement="bottom">
							<template #trigger>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="16"
									height="16"
									viewBox="0 0 16 16"
									fill="none">
									<g clip-path="url(#clip0_47808_5398)">
										<path
											d="M7.5 7.5C7.63261 7.5 7.75979 7.55268 7.85355 7.64645C7.94732 7.74021 8 7.86739 8 8V10.5C8 10.6326 8.05268 10.7598 8.14645 10.8536C8.24021 10.9473 8.36739 11 8.5 11"
											stroke="#8E8E92"
											stroke-width="1.33333"
											stroke-linecap="round"
											stroke-linejoin="round" />
										<path
											d="M7.75 5.875C8.09518 5.875 8.375 5.59518 8.375 5.25C8.375 4.90482 8.09518 4.625 7.75 4.625C7.40482 4.625 7.125 4.90482 7.125 5.25C7.125 5.59518 7.40482 5.875 7.75 5.875Z"
											fill="#8E8E92" />
										<path
											d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z"
											stroke="#8E8E92"
											stroke-width="1.33333"
											stroke-linecap="round"
											stroke-linejoin="round" />
									</g>
									<defs>
										<clipPath id="clip0_47808_5398">
											<rect width="16" height="16" fill="white" />
										</clipPath>
									</defs>
								</svg>
							</template>
							<div class="text-style-medium-400 text-text-secondary">{{ t('invite.text241') }}</div>
						</base-popover>
					</div>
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
				</div>
			</div>
			<div class="flex items-center justify-between">
				<div
					class="flex-1 border border-border-strong rounded-[24px] bg-background-top-tooltip py-6 px-3">
					<h4 class="text-style-h-4-700 text-text-primary mb-4 text-center">
						{{ t('invite.text242') }}
					</h4>
					<div class="text-style-body-400 text-text-tertiary text-center">
						{{ t('invite.text243') }}
					</div>
					<h3 class="text-style-h-3-700 text-text-primary text-center mb-4">
						{{ formatNum(invitedNum, '', 0, true) }}
					</h3>
					<h6 class="text-style-medium-400 text-text-primary text-center">
						<highlight
							:text="t('invite.text244', { num: averageAmount })"
							:keywords="[averageAmount + ' USDT']"
							highlight-class="text-function-buy text-style-h-6-700" />
					</h6>
				</div>
				<!-- 收益暴击礼 -->
				<div
					v-if="topInviteLevelTimes"
					class="flex-1 border border-border-strong rounded-[24px] bg-background-top-tooltip py-6 px-3 mx-6">
					<h4 class="text-style-h-4-700 text-text-primary mb-4 text-center">
						{{ t('invite.text245') }}
					</h4>
					<div class="text-style-body-400 text-text-tertiary text-center">
						{{ t('invite.text309') }}
					</div>
					<h3 class="text-style-h-3-700 text-function-trading-yel text-center mb-4">
						{{ t('invite.text310', { times: topInviteLevelTimes }) }}
					</h3>
					<div class="text-style-medium-400 text-text-primary text-center">
						{{ t('invite.text311') }}
					</div>
				</div>
				<div
					v-else
					class="flex-1 border border-border-strong rounded-[24px] bg-background-top-tooltip py-6 px-3 mx-6">
					<h4 class="text-style-h-4-700 text-text-primary mb-4 text-center">
						{{ t('invite.text245') }}
					</h4>
					<div class="text-style-body-400 text-text-tertiary text-center">
						{{ t('invite.text246') }}
					</div>
					<h3 class="text-style-h-3-700 text-text-primary text-center mb-4">
						{{ nextInviteNum }}
					</h3>
					<h6 class="text-style-medium-400 text-text-primary text-center">
						<highlight
							:text="t('invite.text247', { times: nextInviteTimes })"
							:keywords="[t('invite.text254', { times: nextInviteTimes })]"
							highlight-class="text-function-trading-yel text-style-h-6-700" />
					</h6>
				</div>
				<div
					class="flex-1 border border-border-strong rounded-[24px] bg-background-top-tooltip py-6 px-3">
					<h4 class="text-style-h-4-700 text-text-primary mb-4 text-center">
						{{ t('invite.text248') }}
					</h4>
					<div class="text-style-body-400 text-text-tertiary text-center">
						{{ t('invite.text249') }}
					</div>
					<h3 class="text-style-h-3-700 text-text-primary text-center mb-4">
						{{ getRank(topListNum) }}
					</h3>
					<h6 class="text-style-medium-400 text-text-primary text-center">
						<highlight
							v-if="topListNum === 1"
							:text="t('invite.text304', { amount: `${nextGiftAmount} USDT` })"
							:keywords="[`${nextGiftAmount} USDT`]"
							highlight-class="text-function-buy text-style-h-6-700" />
						<highlight
							v-else
							:text="t('invite.text250', { amount: nextGiftAmount, num: nextGiftNum })"
							:keywords="[`${nextGiftAmount} USDT`]"
							highlight-class="text-function-buy text-style-h-6-700" />
					</h6>
				</div>
			</div>
			<div class="py-10">
				<div
					class="py-4 px-6 rounded-full bg-function-brand cursor-pointer"
					@click="isShare = true">
					<h6 class="text-style-h-6-700 text-always-white text-center">
						{{ t('home.text125') }}
					</h6>
				</div>
			</div>
			<div class="grid grid-cols-7 gap-4">
				<div
					class="rounded-[16px] bg-function-brand-light2-background"
					v-for="(item, index) in list"
					:key="index">
					<div class="text-style-medium-400 text-center p-2">{{ item.day }}</div>
					<div class="pt-4 px-2 bg-background-BD-bd-10">
						<div class="min-h-16 mb-2">
							<img src="@/assets/img/invite/usdt.png" class="block mx-auto w-16" />
						</div>
						<h5 class="text-style-h-5-700 text-center">{{ item.amount }} USDT</h5>
						<div class="px-2 py-4">
							<div
								v-if="item.displayStatus == 0"
								class="px-4 py-2.5 bg-function-brand rounded-full"
								:class="
									invitedNum && item.amount ? 'cursor-pointer' : '!cursor-not-allowed opacity-15'
								"
								@click="getReward(item.taskId, item.amount)">
								<div class="text-style-medium-500 text-always-white text-center">
									{{ t('invite.text251') }}
								</div>
							</div>
							<div
								v-else-if="item.displayStatus == 1"
								class="px-4 py-2.5 rounded-full cursor-not-allowed">
								<div class="text-style-medium-500 text-text-disabled text-center">
									{{ t('invite.text252') }}
								</div>
							</div>
							<div
								v-else-if="item.displayStatus == 2"
								class="px-4 py-2.5 rounded-full cursor-not-allowed">
								<div class="text-style-medium-500 text-text-disabled text-center">
									{{ t('futures.txt111') }}
								</div>
							</div>
							<div
								v-else-if="item.displayStatus == 3"
								class="px-4 py-2.5 rounded-full cursor-not-allowed">
								<div class="text-style-medium-500 text-text-tertiary text-center">
									{{ t('invite.text253') }}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
	<div v-else-if="userStore.isLogin">
		<div class="py-10 px-4">
			<h3 class="text-style-h-3-700 text-text-primary text-center mb-10">
				{{ t('invite.text239') }}
			</h3>
			<div class="flex items-start justify-between mb-10">
				<div>
					<h5 class="text-text-description text-style-h-5-400 mb-2">
						{{ t('invite.text240') }}
					</h5>
					<div class="flex items-center">
						<img src="@/assets/img/vip/usdt.png" class="w-8 h-8 rounded-full" />
						<h4 class="mx-2.5 text-style-h-4-700 text-text-primary">+{{ totalAmount }} USDT</h4>
						<base-popover trigger="hover" placement="bottom">
							<template #trigger>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="16"
									height="16"
									viewBox="0 0 16 16"
									fill="none">
									<g clip-path="url(#clip0_47808_5398)">
										<path
											d="M7.5 7.5C7.63261 7.5 7.75979 7.55268 7.85355 7.64645C7.94732 7.74021 8 7.86739 8 8V10.5C8 10.6326 8.05268 10.7598 8.14645 10.8536C8.24021 10.9473 8.36739 11 8.5 11"
											stroke="#8E8E92"
											stroke-width="1.33333"
											stroke-linecap="round"
											stroke-linejoin="round" />
										<path
											d="M7.75 5.875C8.09518 5.875 8.375 5.59518 8.375 5.25C8.375 4.90482 8.09518 4.625 7.75 4.625C7.40482 4.625 7.125 4.90482 7.125 5.25C7.125 5.59518 7.40482 5.875 7.75 5.875Z"
											fill="#8E8E92" />
										<path
											d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14Z"
											stroke="#8E8E92"
											stroke-width="1.33333"
											stroke-linecap="round"
											stroke-linejoin="round" />
									</g>
									<defs>
										<clipPath id="clip0_47808_5398">
											<rect width="16" height="16" fill="white" />
										</clipPath>
									</defs>
								</svg>
							</template>
							<div class="text-style-medium-400 text-text-secondary">{{ t('invite.text241') }}</div>
						</base-popover>
					</div>
				</div>
				<div class="flex justify-end">
					<div class="flex items-center cursor-pointer">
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
				</div>
			</div>
			<!-- 收益礼 -->
			<div>
				<div
					class="flex-1 border border-border-strong rounded-[24px] bg-background-top-tooltip py-6 px-3">
					<h4 class="text-style-h-4-700 text-text-primary mb-4 text-center">
						{{ t('invite.text242') }}
					</h4>
					<div class="text-style-body-400 text-text-tertiary text-center">
						{{ t('invite.text243') }}
					</div>
					<h3 class="text-style-h-3-700 text-text-primary text-center mb-4">
						{{ formatNum(invitedNum, '', 0, true) }}
					</h3>
					<h6 class="text-style-medium-400 text-text-primary text-center">
						<highlight
							:text="t('invite.text244', { num: averageAmount })"
							:keywords="[averageAmount + ' USDT']"
							highlight-class="text-function-buy text-style-h-6-700" />
					</h6>
				</div>
				<div
					v-if="topInviteLevelTimes"
					class="flex-1 border border-border-strong rounded-[24px] bg-background-top-tooltip py-6 px-3 my-4">
					<h4 class="text-style-h-4-700 text-text-primary mb-4 text-center">
						{{ t('invite.text245') }}
					</h4>
					<div class="text-style-body-400 text-text-tertiary text-center">
						{{ t('invite.text309') }}
					</div>
					<h3 class="text-style-h-3-700 text-function-trading-yel text-center mb-4">
						{{ t('invite.text310', { times: topInviteLevelTimes }) }}
					</h3>
					<div class="text-style-medium-400 text-text-primary text-center">
						{{ t('invite.text311') }}
					</div>
				</div>
				<div
					v-else
					class="flex-1 border border-border-strong rounded-[24px] bg-background-top-tooltip py-6 px-3 my-4">
					<h4 class="text-style-h-4-700 text-text-primary mb-4 text-center">
						{{ t('invite.text245') }}
					</h4>
					<div class="text-style-body-400 text-text-tertiary text-center">
						{{ t('invite.text246') }}
					</div>
					<h3 class="text-style-h-3-700 text-text-primary text-center mb-4">
						{{ nextInviteNum }}
					</h3>
					<h6 class="text-style-medium-400 text-text-primary text-center">
						<highlight
							:text="t('invite.text247', { times: nextInviteTimes })"
							:keywords="[t('invite.text254', { times: nextInviteTimes })]"
							highlight-class="text-function-trading-yel text-style-h-6-700" />
					</h6>
				</div>
				<div
					class="flex-1 border border-border-strong rounded-[24px] bg-background-top-tooltip py-6 px-3">
					<h4 class="text-style-h-4-700 text-text-primary mb-4 text-center">
						{{ t('invite.text248') }}
					</h4>
					<div class="text-style-body-400 text-text-tertiary text-center">
						{{ t('invite.text249') }}
					</div>
					<h3 class="text-style-h-3-700 text-text-primary text-center mb-4">
						{{ getRank(topListNum) }}
					</h3>
					<h6 class="text-style-medium-400 text-text-primary text-center">
						<highlight
							v-if="topListNum === 1"
							:text="t('invite.text304', { amount: nextGiftAmount + ' USDT' })"
							:keywords="[`${nextGiftAmount} USDT`]"
							highlight-class="text-function-buy text-style-h-6-700" />
						<highlight
							v-else
							:text="t('invite.text250', { amount: nextGiftAmount, num: nextGiftNum })"
							:keywords="[`${nextGiftAmount} USDT`]"
							highlight-class="text-function-buy text-style-h-6-700" />
					</h6>
				</div>
			</div>
			<!-- 邀请好友 -->
			<div class="py-6">
				<div
					class="py-4 px-6 rounded-full bg-function-brand cursor-pointer"
					@click="isShare = true">
					<h6 class="text-style-h-6-700 text-always-white text-center">
						{{ t('home.text125') }}
					</h6>
				</div>
			</div>
			<div class="overflow-x-scroll">
				<div class="w-[1200px]">
					<div class="grid grid-cols-7 gap-4">
						<div
							class="rounded-[16px] bg-function-brand-light2-background"
							v-for="(item, index) in list"
							:key="index">
							<div class="text-style-medium-400 text-center p-2">{{ item.day }}</div>
							<div class="pt-4 px-2 bg-background-BD-bd-10">
								<div class="min-h-16 mb-2">
									<img src="@/assets/img/invite/usdt.png" class="block mx-auto w-16" />
								</div>
								<h5 class="text-style-h-5-700 text-center">{{ item.amount }} USDT</h5>
								<div class="px-2 py-4">
									<div
										v-if="item.displayStatus == 0"
										class="px-4 py-2.5 bg-function-brand rounded-full"
										:class="
											invitedNum && item.amount
												? 'cursor-pointer'
												: '!cursor-not-allowed opacity-15'
										"
										@click="getReward(item.taskId, item.amount)">
										<div class="text-style-medium-500 text-always-white text-center">
											{{ t('invite.text251') }}
										</div>
									</div>
									<div
										v-if="item.displayStatus == 1"
										class="px-4 py-2.5 rounded-full cursor-not-allowed">
										<div class="text-style-medium-500 text-text-disabled text-center">
											{{ t('invite.text252') }}
										</div>
									</div>
									<div
										v-if="item.displayStatus == 2"
										class="px-4 py-2.5 rounded-full cursor-not-allowed">
										<div class="text-style-medium-500 text-text-disabled text-center">
											{{ t('futures.txt111') }}
										</div>
									</div>
									<div
										v-if="item.displayStatus == 3"
										class="px-4 py-2.5 rounded-full cursor-not-allowed">
										<div class="text-style-medium-500 text-text-tertiary text-center">
											{{ t('invite.text253') }}
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
	<Dialog
		type="alert"
		v-model:show="showSuccess"
		:confirmText="t('invite.text255')"
		:maskClose="false"
		@confirm="$router.push('/my/assets/spot-account')"
		:cancelText="t(`my.text61`)">
		<div>
			<div>
				<div class="min-h-[80px]">
					<img src="@/assets/dialog/success.svg" class="block w-20 mx-auto" />
				</div>
				<div class="py-3">
					<div class="text-style-body-700 text-text-primary text-center">
						{{ t('invite.text306', { amount: claimAmount }) }}
					</div>
				</div>
				<div class="text-style-medium-400 text-text-primary text-center">
					{{ t('invite.text305') }}
				</div>
			</div>
		</div>
		<template #footer>
			<Button
				size="large"
				type="secondary"
				class="w-[100%] text-style-medium-500"
				@click="handleConfirm">
				{{ t('pay.text8') }}
			</Button>
		</template>
	</Dialog>

	<PopupShare v-if="isShare" :isShow="isShare" @onClose="onClosePop" />
</template>
