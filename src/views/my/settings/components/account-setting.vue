<template>
	<div class="copy-management web:pt-[24px]">
		<div class="">
			<div class="px-[16px] web:px-[24px] border-0 web:border border-border-gutter web:rounded-2xl">
				<h4
					class="text-text-primary py-[24px]"
					:class="[isWeb ? 'text-style-h-4-700' : 'text-style-h-6-700 pb-0']">
					{{ t(`my.text240`) }}
				</h4>
				<div>
					<div
						class="flex items-start justify-between py-[24px] web:py-[12px] web:border-0 border-b border-border-gutter">
						<div>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none">
								<g clip-path="url(#clip0_9649_47456)">
									<path
										d="M12 15C15.3137 15 18 12.3137 18 9C18 5.68629 15.3137 3 12 3C8.68629 3 6 5.68629 6 9C6 12.3137 8.68629 15 12 15Z"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M3 20.25C4.81594 17.1122 8.11406 15 12 15C15.8859 15 19.1841 17.1122 21 20.25"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
								</g>
								<defs>
									<clipPath id="clip0_9649_47456">
										<rect width="24" height="24" fill="white" />
									</clipPath>
								</defs>
							</svg>
						</div>
						<div class="flex-1 items-center justify-between web:flex ml-[12px]">
							<div>
								<div class="text-style-body-500 text-text-primary">{{ t(`my.text241`) }}</div>
								<div class="text-text-tertiary text-style-small-400">{{ t(`my.text242`) }}</div>
							</div>
							<div class="flex items-center justify-between pt-[16px] web:pt-0 web:justify-end">
								<div class="text-style-medium-400 text-text-primary mr-[32px]">
									<Avatar
										class="!cursor-default"
										:avatar="userStore.traderInfo?.profilePictureUrl || defaultAvatar"
										:avatar-size="36"
										:level-type="userStore.traderInfo?.levelType"
										:level-size="18"></Avatar>
									<!-- <img
										v-if="userStore.traderInfo.profilePictureUrl"
										:src="userStore.traderInfo.profilePictureUrl"
										class="w-[36px] h-[36px] rounded-full" />
									<base-icon
										v-else
										:size="36"
										fill-class="hover:text-link-default text-text-primary"
										name="header/trader-placeholder-avatar-icon"></base-icon> -->
								</div>
								<Button @click="state.avatarShow = true" class="min-w-[96px] web:min-w-[auto]">
									<div class="text-style-medium-500 text-text-primary">{{ t(`my.text64`) }}</div>
								</Button>
							</div>
						</div>
					</div>
					<div
						class="flex items-start justify-between py-[24px] web:py-[12px] web:border-0 border-b border-border-gutter">
						<div>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none">
								<g clip-path="url(#clip0_9649_48552)">
									<path
										d="M5.63281 19.4998C6.09741 18.1826 6.95917 17.042 8.09928 16.2352C9.2394 15.4284 10.6017 14.9951 11.9984 14.9951C13.3952 14.9951 14.7575 15.4284 15.8976 16.2352C17.0377 17.042 17.8995 18.1826 18.3641 19.4998"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M12 15C14.0711 15 15.75 13.3211 15.75 11.25C15.75 9.17893 14.0711 7.5 12 7.5C9.92893 7.5 8.25 9.17893 8.25 11.25C8.25 13.3211 9.92893 15 12 15Z"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M20.25 4.5H3.75C3.33579 4.5 3 4.83579 3 5.25V18.75C3 19.1642 3.33579 19.5 3.75 19.5H20.25C20.6642 19.5 21 19.1642 21 18.75V5.25C21 4.83579 20.6642 4.5 20.25 4.5Z"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
								</g>
								<defs>
									<clipPath id="clip0_9649_48552">
										<rect width="24" height="24" fill="white" />
									</clipPath>
								</defs>
							</svg>
						</div>
						<div class="flex-1 items-center justify-between web:flex ml-[12px]">
							<div>
								<div class="text-style-body-500 text-text-primary">{{ t(`my.text206`) }}</div>
								<div class="text-text-tertiary text-style-small-400 break-all">
									{{ t(`my.text216`) }}
								</div>
							</div>
							<div
								class="flex items-center web:justify-end ph:justify-between pd:justify-between ph:pt-[16px] pd:pt-[16px]">
								<div class="text-style-medium-400 text-text-primary mr-[32px]">
									{{ userStore.traderInfo.nickName }}
								</div>
								<Button @click="state.nickNameShow = true" class="min-w-[96px] web:min-w-[auto]">
									<div class="text-style-medium-500 text-text-primary">{{ t(`my.text64`) }}</div>
								</Button>
							</div>
						</div>
					</div>
					<div
						class="flex items-start justify-between py-[24px] web:py-[12px] web:border-0 border-b border-border-gutter">
						<div>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none">
								<g clip-path="url(#clip0_9649_48557)">
									<path
										d="M7.5 13.5C9.57107 13.5 11.25 11.8211 11.25 9.75C11.25 7.67893 9.57107 6 7.5 6C5.42893 6 3.75 7.67893 3.75 9.75C3.75 11.8211 5.42893 13.5 7.5 13.5Z"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M14.25 7.5H23.25"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M14.25 12H23.25"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M16.5 16.5H23.25"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M1.5 18C2.16562 15.4125 4.70438 13.5 7.5 13.5C10.2956 13.5 12.8344 15.4125 13.5 18"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
								</g>
								<defs>
									<clipPath id="clip0_9649_48557">
										<rect width="24" height="24" fill="white" />
									</clipPath>
								</defs>
							</svg>
						</div>
						<div class="flex-1 items-center justify-between web:flex ml-[12px]">
							<div>
								<div class="text-style-body-500 text-text-primary">{{ t(`home.text215`) }}</div>
								<div class="text-text-tertiary text-style-small-400">{{ t(`my.text244`) }}</div>
							</div>
							<div class="web:flex web:items-center web:justify-end ph:pt-[16px] pd:pt-[16px]">
								<div
									:class="isWeb ? 'max-w-[300px] mr-[32px]' : 'mb-[16px]'"
									class="text-style-small-400 text-text-primary truncate max-h-[32px] leading-[16px] pb-[16px] web:pb-0 overflow-hidden break-all text-ellipsis whitespace-normal line-clamp-2">
									{{ userStore?.traderInfo?.signatureInfo?.trim() }}
								</div>
								<div class="flex items-center justify-end web:justify-start">
									<Button
										@click="
											() => {
												state.signatureShow = true
												state.signature = userStore.traderInfo.signatureInfo
											}
										"
										class="min-w-[96px] web:min-w-[auto]">
										<div class="text-style-medium-500 text-text-primary">{{ t(`my.text64`) }}</div>
									</Button>
								</div>
							</div>
						</div>
					</div>
					<!-- <div class="flex items-start justify-between py-[24px] web:py-[12px] web:border-0 border-b border-border-gutter">
						<div>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none">
								<g clip-path="url(#clip0_9649_48623)">
									<path
										d="M18.75 12.75H23.25"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M21 10.5V15"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M10.125 15C13.2316 15 15.75 12.4816 15.75 9.375C15.75 6.2684 13.2316 3.75 10.125 3.75C7.0184 3.75 4.5 6.2684 4.5 9.375C4.5 12.4816 7.0184 15 10.125 15Z"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M2.25 18.75C4.17656 16.4578 6.89625 15 10.125 15C13.3537 15 16.0734 16.4578 18 18.75"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
								</g>
								<defs>
									<clipPath id="clip0_9649_48623">
										<rect width="24" height="24" fill="white" />
									</clipPath>
								</defs>
							</svg>
						</div>
						<div class="flex-1 items-center justify-between flex ml-[12px]">
							<div>
								<div class="text-style-body-500 text-text-primary">{{ t(`my.text245`) }}</div>
								<div class="text-text-tertiary text-style-small-400">{{ t(`my.text246`) }}</div>
							</div>
							<div class="flex items-center justify-end">
								<div
									v-for="item in logoInfoList"
									:key="item"
									class="px-[8px] py-[4px] text-style-small-500 text-text-primary mr-[8px] bg-background-tertiary rounded">
									{{ item }}
								</div>
								<Button @click="state.logoInfoShow = true">
									<div class="text-style-medium-500 text-text-primary">{{ t(`my.text64`) }}</div>
								</Button>
							</div>
						</div>
					</div> -->
				</div>
			</div>
		</div>
	</div>
	<base-popup
		:title="t(`my.text241`)"
		v-model="state.avatarShow"
		:comfirmText="t(`pay.text8`)"
		:left-footer="true"
		:show-footer="state.avatarDialogShowFooter"
		@close="handleAvatarShowClose"
		@comfirm="onAvatarSubmit"
		comfirmType="secondary">
		<div class="px-6 pb-2">
			<div>
				<p class="text-style-medium-400 mb-3 text-text-primary">{{ t(`my.text247`) }}</p>
				<n-tabs type="line" @update:value="handleTabNameChange" animated size="large">
					<n-tab-pane :tab="t('utils.txt22')" name="base">
						<div class="flex items-center flex-wrap justify-between">
							<div
								v-for="(item, index) in state.avatarList"
								:key="index"
								@click="state.updateAvatar = item"
								class="rounded-[8px] border-2 border-transparent hover:border-link-default mb-[20px] text-[0px]">
								<img
									:src="item"
									class="w-[60px] h-[60px] rounded-[8px]"
									:class="
										state.updateAvatar === item ? 'border-2 border-text-brand border-solid' : ''
									" />
							</div>
						</div>
					</n-tab-pane>
					<n-tab-pane
						v-if="assetsStore.isTrader || Number(userStore?.traderInfo?.levelType) === 4"
						:tab="t('utils.txt23')"
						name="custom">
						<avatar-cropper
							ref="avatarCropperRef"
							@update:select-img="handleImgSelect"></avatar-cropper>
						<div
							v-if="avatarCropperRef?.option?.img"
							class="h-[64px] px-[24px] flex items-center justify-end gap-[12px] border-t border-border-subtle">
							<base-button size="large" class="w-[92px]" @click="handleUnselectImg">
								{{ t('pay.text7') }}
							</base-button>
							<base-button
								size="large"
								class="w-[92px]"
								:type="'secondary'"
								@click="handleConfirmUpdate">
								{{ t('pay.text8') }}
							</base-button>
						</div>
					</n-tab-pane>
				</n-tabs>
			</div>
		</div>
	</base-popup>
	<base-popup
		:title="t(`my.text206`)"
		width="100%"
		class="web:!w-[400px] pd:!w-[400px] pd:mx-auto"
		v-model="state.nickNameShow"
		:comfirmDisabled="!state.nickName || !!nickNameError"
		:comfirmText="t(`pay.text8`)"
		:left-footer="true"
		@comfirm="setNickname"
		@close="nicknameEdited = false"
		comfirmType="secondary">
		<div class="web:px-6 pb-6 ph:px-[16px] pd:px-[16px]">
			<base-input
				v-model="state.nickName"
				type="text"
				:maxlength="60"
				:style="{ width: '100%' }"
				:title="t(`my.text206`)"
				:show-length="true"
				:trim="false"
				:search="false"
				:error="nickNameError"
				title-class="text-style-medium-400"
				subtitle=""
				@update:blur="nicknameEdited = true"
				:tip="t(`my.text216`)"></base-input>
		</div>
	</base-popup>

	<base-popup
		:title="t(`home.text215`)"
		v-model="state.signatureShow"
		:comfirmDisabled="!state.signature"
		:comfirmText="t(`pay.text8`)"
		:left-footer="true"
		@comfirm="setSignature"
		comfirmType="secondary">
		<div class="px-6 pb-6">
			<base-input
				v-model="state.signature"
				type="textarea"
				size="textarea"
				:clearable="false"
				inputClass="bg-background-input !pb-[30px]"
				:style="{ width: '100%' }"
				:title="t(`home.text215`)"
				:search="false"
				title-class="text-style-medium-400"
				subtitle=""
				:maxlength="1000"
				:show-length="true"
				show-count
				:trim="false"
				:tip="t(`my.text244`)"></base-input>
		</div>
	</base-popup>
	<base-popup
		:title="t(`my.text245`)"
		v-model="state.logoInfoShow"
		:comfirmDisabled="!state.logoInfo"
		:comfirmText="t(`pay.text8`)"
		:left-footer="true"
		@comfirm="setSignature"
		comfirmType="secondary">
		<div class="px-6 pb-6">
			<PersonLabel />
		</div>
	</base-popup>
</template>
<script setup lang="ts">
import Button from 'base/button/index.vue'
import { useUserStore } from '@/store/modules/user'
import BaseInput from '@/components/base/input/index.vue'
import BasePopup from '@/components/base/popup/index.vue'
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { updateNickName, updateSignature, getDefaultPictures, updateAvatar } from '@/api/settings'
import notice from '@/components/base/notice'
import PersonLabel from './person-label.vue'
import { useI18n } from 'vue-i18n'
import { NTabs } from 'naive-ui'
import AvatarCropper from '@/components/avatar-cropper/avatar-cropper.vue'
import BaseButton from 'base/button/index.vue'
import Avatar from '@/components/common/avatar.vue'
import defaultAvatar from '@/assets/img/copy-trade/avatar.svg'
import { useAssetsStore } from '@/store/modules/assets'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useRoute, useRouter } from 'vue-router'
const route = useRoute()
const router = useRouter()
const { isWeb } = useWindowResize()
const assetsStore = useAssetsStore()

const { t } = useI18n()
const userStore = useUserStore()
const state = reactive({
	nickNameShow: false,
	avatarShow: false,
	signatureShow: false,
	logoInfoShow: false,
	nickName: userStore.traderInfo.nickName || '',
	signature: userStore.traderInfo.signature || '',
	logoInfo: userStore.traderInfo.logoInfo || '',
	avatarList: [],
	updateAvatar: '',
	selectAvatarUrl: '',
	selectAvatarFile: null,
	uploading: false,
	avatarDialogShowFooter: true
})
const initChangeProfile = () => {
	if (route.query.changeProfile) {
		state.avatarShow = true
	}
}

// 昵称输入是否符合规则
const nicknameEdited = ref(false)
const nicknameRegex = /^[\u4e00-\u9fa5a-zA-Z0-9\s-@]{1,60}$/
const nickNameError = computed(() =>
	nicknameEdited.value && !nicknameRegex.test(state.nickName) ? t(`my.text465`) : ''
)

watch(
	() => state.avatarShow,
	(val) => {
		if (!val && route.query.changeProfile) {
			setTimeout(() => {
				router.back()
			}, 200)
		}
	}
)
initChangeProfile()
const logoInfoList = computed(() => userStore.traderInfo.logoInfo?.split(','))
const avatarCropperRef = ref()

const setNickname = async () => {
	nicknameEdited.value = false
	await updateNickName({ nickname: state.nickName })
	userStore.updateUserInfo()
	notice.success(t(`my.text205`))
}

const handleTabNameChange = (e: string) => {
	if (e === 'custom') {
		state.avatarDialogShowFooter = false
	} else {
		state.avatarDialogShowFooter = true
	}
}

const setSignature = async () => {
	await updateSignature({ signatureData: state.signature.trim() })
	userStore.updateUserInfo()
	notice.success(t(`my.text248`))
}
// 获取默认头像
const getDefaultAvatar = async () => {
	const avatarList = await getDefaultPictures()
	state.avatarList = avatarList.url
}
const onAvatarSubmit = async () => {
	// 如果没有选择头像，禁止发送修改请求
	if (!state.updateAvatar) return
	const params = {
		pictureUrl: state.updateAvatar
	}
	await updateAvatar(params)
	userStore.updateUserInfo()
	state.updateAvatar = ''
}

const handleAvatarShowClose = () => {
	state.uploading = false
	state.selectAvatarFile = ''
}

const handleUnselectImg = () => {
	avatarCropperRef.value.option.img = ''
}

const handleConfirmUpdate = async () => {
	const url = await avatarCropperRef.value.handleCutImg()
	const params = {
		pictureUrl: url
	}
	await updateAvatar(params)
	userStore.updateUserInfo()
	state.avatarShow = false
}

const handleImgSelect = (url: string) => {
	console.log(url)
}

const handleContentInput = (e) => {
	console.log(111, e)
}
onMounted(() => {
	getDefaultAvatar()
	userStore.updateUserInfo()
})
</script>
