<template>
	<n-modal
		:style="{
			'--n-padding-left': '40px',
			'--n-padding-bottom': '40px',
			'--n-border-radius': '8px'
		}"
		:trap-focus="false"
		:show="state.shareModalVisible">
		<div v-if="isPh" class="ph-bg w-full h-[100vh]">
			<div class="bg-[#ffffff] p-[16px] w-full h-[85vh] mt-[15vh] flex flex-col rounded-t-[8px]">
				<div class="flex justify-between items-center text-text-primary">
					<h5 class="text-style-h-5-700 text-[#0C0D0F]">{{ t('kolActivity.text84') }}</h5>
					<base-icon name="close" class="text-text-tertiary" :size="24" @click="onClose" />
				</div>
				<div
					class="w-full flex flex-1 overflow-y-auto overflow-x-hidden flex-col mt-[16px] pb-[16px]">
					<div class="flex-1">
						<div class="w-full flex justify-center flex-wrap">
							<div
								ref="shareImageRef"
								class="w-[320px] h-[473px] rounded-[12px] border-[3px] border-solid border-[#FFE5A6] overflow-hidden">
								<div class="w-full relative h-[374px] pt-[16px] bg-[#000000]">
									<div class="flex items-center px-[16px]">
										<img class="h-[32px] w-[106px]" :src="whiteLogo" alt="" />
										<img
											v-if="kolName"
											class="ml-[4px] h-[24px] w-[24px]"
											src="@/assets/img/kol-activity/with.png"
											alt="" />
										<div
											v-if="kolName"
											class="ml-[4px] truncate text-style-medium-700 text-[#FFE5A6]">
											{{ kolName }}
										</div>
									</div>
									<h3 class="mt-[4px] px-[16px] text-style-h-3-700 w-full text-[#FFE5A6]">
										{{ t('kolActivity.text81') }}
									</h3>
									<div class="mt-[16px] px-[16px] text-style-small-500 w-full text-[#999999]">
										{{ t('kolActivity.text82') }}
									</div>
									<div class="flex mt-[16px] px-[16px]">
										<div class="flex flex-1 flex-col">
											<h5 class="text-style-h-5-700 text-[#FFE5A6]">${{ randomValue }}</h5>
											<div class="text-style-small-400 text-[#999999]">
												{{ t('kolActivity.text4') }}
											</div>
										</div>
										<div class="flex flex-1 flex-col ml-[32px]">
											<h5 class="text-style-h-5-700 text-[#FFE5A6]">{{ randomCount }}</h5>
											<div class="text-style-small-400 text-[#999999]">
												{{ t('kolActivity.text3') }}
											</div>
										</div>
									</div>
									<img
										class="w-fulln absolute bottom-0 my-0 mx-auto mt-[36px]"
										src="@/assets/img/kol-activity/activity-bg.png"
										alt="" />
								</div>
								<div class="w-full h-[94px] p-[16px] bg-[#FFF9E4] flex">
									<div class="flex-1 flex flex-col justify-center">
										<div class="text-style-small-400 text-[#0C0D0F]">
											{{ t('kolActivity.text83') }}
										</div>
										<div class="mt-[4px] text-style-medium-700 text-[#0C0D0F]">
											{{ t('my.text233') }}: {{ inviteCode }}
										</div>
									</div>
									<qrcode-vue :value="inviteUrl" :size="64" level="H" />
								</div>
							</div>
						</div>
					</div>

					<div class="w-full">
						<div class="mt-[32px] mb-[8px] text-style-body-400 text-[#57585C]">
							{{ t('my.text233') }}
						</div>
						<div
							class="flex justify-between items-center w-full h-[52px] rounded-full border-[1px] px-[24px] border-[#DEDFE0]">
							<div class="text-style-body-500 text-[#0C0D0F]">
								{{ inviteCode }}
							</div>
							<base-icon @click="handleCopyInviteCode" name="kol-activity/share-copy" :size="24" />
						</div>
						<div class="mt-[32px] mb-[8px] text-style-body-400 text-[#57585C]">
							{{ t('kolActivity.text80') }}
						</div>
						<n-input
							class="share-title !bg-transparent post-item-input rounded-[4px] border-[1px] border-[#DEDFE0] text-style-medium-400 text-[#0C0D0F]"
							type="textarea"
							row="6"
							:autosize="{
								minRows: 5,
								maxRows: 7
							}"
							maxlength="500"
							show-count
							v-model:value="state.shareTitle" />
					</div>
				</div>
				<div class="flex w-full mt-[16px]">
					<div class="flex w-[105px] justify-center flex-wrap" @click="handleCopy">
						<div
							class="w-10 cursor-pointer h-10 rounded-full bg-[#F3F3F5] flex justify-center items-center">
							<base-icon name="kol-activity/copy" :size="24" />
						</div>
						<div class="w-full mt-1 text-center text-style-small-400 text-[#57585C]">
							{{ t('community.text52') }}
						</div>
					</div>
					<div class="flex w-[105px] outline-0 justify-center flex-wrap" @click="handleGenShareImg">
						<div
							class="w-10 h-10 cursor-pointer rounded-full bg-[#F3F3F5] flex justify-center items-center">
							<base-icon v-if="!state.isGenShareImg" name="kol-activity/download" :size="24" />
							<div class="w-4 h-4" v-else>
								<base-loading />
							</div>
						</div>
						<div class="w-full mt-1 text-center text-style-small-400 text-[#57585C]">
							{{ t('newcomer.text8') }}
						</div>
					</div>
					<div class="flex w-[105px] justify-center flex-wrap" @click="handleX">
						<div
							class="w-10 h-10 cursor-pointer rounded-full bg-[#000000] flex justify-center items-center">
							<base-icon name="kol-activity/x" :size="24" />
						</div>
						<div class="w-full mt-1 text-center text-style-small-400 text-[#57585C]">X</div>
					</div>
					<div class="flex justify-center w-[105px] flex-wrap" @click="handleTelegram">
						<div class="w-10 h-10 cursor-pointer rounded-full flex justify-center items-center">
							<base-icon name="kol-activity/tg" :size="40" />
						</div>
						<div class="w-full mt-1 text-center text-style-small-400 text-[#57585C]">Telegram</div>
					</div>
				</div>
			</div>
		</div>
		<div v-else class="w-[1000px] ph:w-full p-[24px] ph:px-2 bg-[#ffffff] rounded-[12px]">
			<div class="flex justify-between items-center text-text-primary">
				<h5 class="text-style-h-5-700 text-[#0C0D0F]">{{ t('kolActivity.text84') }}</h5>
				<base-icon name="close" class="text-text-tertiary" :size="24" @click="onClose" />
			</div>
			<div class="flex mt-[16px]">
				<div class="flex-1">
					<div class="w-full flex justify-center flex-wrap">
						<div
							ref="shareImageRef"
							class="w-[320px] h-[473px] rounded-[12px] border-[3px] border-solid border-[#FFE5A6] overflow-hidden">
							<div class="w-full relative h-[374px] pt-[16px] bg-[#000000]">
								<div class="flex w-full items-center px-[16px]">
									<img class="h-[32px] w-[106px]" :src="whiteLogo" alt="" />
									<img
										v-if="kolName"
										class="ml-[4px] h-[24px] w-[24px]"
										src="@/assets/img/kol-activity/with.png"
										alt="" />
									<div
										v-if="kolName"
										class="flex-1 truncate ml-[4px] text-style-medium-700 text-[#FFE5A6]">
										{{ kolName }}
									</div>
								</div>
								<h3 class="mt-[4px] px-[16px] text-style-h-3-700 w-full text-[#FFE5A6]">
									{{ t('kolActivity.text81') }}
								</h3>
								<div class="mt-[16px] px-[16px] text-style-small-500 w-full text-[#999999]">
									{{ t('kolActivity.text82') }}
								</div>
								<div class="flex mt-[16px] px-[16px]">
									<div class="flex flex-1 flex-col">
										<h5 class="text-style-h-5-700 text-[#FFE5A6]">${{ randomValue }}</h5>
										<div class="text-style-small-400 text-[#999999]">
											{{ t('kolActivity.text4') }}
										</div>
									</div>
									<div class="flex flex-1 flex-col ml-[32px]">
										<h5 class="text-style-h-5-700 text-[#FFE5A6]">{{ randomCount }}</h5>
										<div class="text-style-small-400 text-[#999999]">
											{{ t('kolActivity.text3') }}
										</div>
									</div>
								</div>
								<img
									class="w-full absolute bottom-0 my-0 mx-auto mt-[36px]"
									src="@/assets/img/kol-activity/activity-bg.png"
									alt="" />
							</div>
							<div class="w-full h-[94px] p-[16px] bg-[#FFF9E4] flex">
								<div class="flex-1 flex flex-col justify-center">
									<div class="text-style-small-400 text-[#0C0D0F]">
										{{ t('kolActivity.text83') }}
									</div>
									<div class="mt-[4px] text-style-medium-700 text-[#0C0D0F]">
										{{ t('my.text233') }}: {{ inviteCode }}
									</div>
								</div>
								<qrcode-vue :value="inviteUrl" :size="64" level="H" />
							</div>
						</div>
					</div>
				</div>

				<div class="w-[390px]">
					<div class="mt-[32px] mb-[8px] text-style-body-400 text-[#57585C]">
						{{ t('my.text233') }}
					</div>
					<div
						class="flex justify-between items-center w-full h-[52px] rounded-full border-[1px] px-[24px] border-[#DEDFE0]">
						<div class="text-style-body-500 text-[#0C0D0F]">
							{{ inviteCode }}
						</div>
						<base-icon @click="handleCopyInviteCode" name="kol-activity/share-copy" :size="24" />
					</div>
					<div class="mt-[32px] mb-[8px] text-style-body-400 text-[#57585C]">
						{{ t('kolActivity.text80') }}
					</div>
					<n-input
						class="share-title !bg-transparent post-item-input rounded-[4px] border-[1px] border-[#DEDFE0] text-style-medium-400 text-[#0C0D0F]"
						type="textarea"
						row="6"
						:autosize="{
							minRows: 5,
							maxRows: 7
						}"
						maxlength="500"
						show-count
						v-model:value="state.shareTitle" />

					<div class="flex w-full mt-10">
						<div
							class="flex w-[105px] justify-center flex-wrap hover:opacity-80"
							@click="handleCopy">
							<div
								class="w-10 cursor-pointer h-10 rounded-full bg-[#F3F3F5] flex justify-center items-center">
								<base-icon name="kol-activity/copy" :size="24" />
							</div>
							<div class="w-full mt-1 text-center text-style-small-400 text-[#57585C]">
								{{ t('community.text52') }}
							</div>
						</div>
						<div
							class="flex w-[105px] outline-0 justify-center flex-wrap hover:opacity-80"
							@click="handleGenShareImg">
							<div
								class="w-10 h-10 cursor-pointer rounded-full bg-[#F3F3F5] flex justify-center items-center">
								<base-icon v-if="!state.isGenShareImg" name="kol-activity/download" :size="24" />
								<div class="w-4 h-4" v-else>
									<base-loading />
								</div>
							</div>
							<div class="w-full mt-1 text-center text-style-small-400 text-[#57585C]">
								{{ t('newcomer.text8') }}
							</div>
						</div>
						<div class="flex w-[105px] justify-center flex-wrap hover:opacity-80" @click="handleX">
							<div
								class="w-10 h-10 cursor-pointer rounded-full bg-[#000000] flex justify-center items-center">
								<base-icon name="kol-activity/x" :size="24" />
							</div>
							<div class="w-full mt-1 text-center text-style-small-400 text-[#57585C]">X</div>
						</div>
						<div
							class="flex justify-center w-[105px] flex-wrap hover:opacity-80"
							@click="handleTelegram">
							<div class="w-10 h-10 cursor-pointer rounded-full flex justify-center items-center">
								<base-icon name="kol-activity/tg" :size="40" />
							</div>
							<div class="w-full mt-1 text-center text-style-small-400 text-[#57585C]">
								Telegram
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</n-modal>
</template>
<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import whiteLogo from '@/assets/logo-white.svg'
import BaseLoading from '@/components/base/loading/index.vue'
import { useI18n } from 'vue-i18n'
import { useMessage } from 'naive-ui'
import QrcodeVue from 'qrcode.vue'
import html2canvas from 'html2canvas'
import { useWindowResize } from '@/hooks/useWindowResize'
import { copyTextToClipboard } from '@/utils'
import { useUserStore } from '@/store/modules/user'

const userStore = useUserStore()
const { isPh } = useWindowResize()
const { t } = useI18n()
const message = useMessage()
const shareImageRef = ref()

defineProps({
	kolName: {
		type: String,
		default: ''
	},
	randomCount: {
		type: Number,
		default: 0
	},
	randomValue: {
		type: Number,
		default: 0
	}
})

const state = reactive({
	shareModalVisible: false,
	shareModalImgUrl: '',
	isGenShareImg: false,
	shareTitle: `${t('kolActivity.text85')} ${userStore?.traderInfo?.inviteUrl}`
})

const inviteCode = computed(() => {
	return userStore?.traderInfo?.inviteCode
})

const inviteUrl = computed(() => {
	return userStore?.traderInfo?.inviteUrl
})

const handleCloseModal = () => {
	state.shareModalVisible = false
	state.isGenShareImg = false
}

const handleGenShareImg = () => {
	const dpr = window.devicePixelRatio || 1
	if (!state.shareModalImgUrl) {
		state.isGenShareImg = true
		console.log('state.isGenShareImg = ', state.isGenShareImg)
		setTimeout(() => {
			html2canvas(shareImageRef.value, {
				scale: dpr
			})
				.then(function (canvas) {
					state.shareModalImgUrl = canvas.toDataURL('image/png')
					const el = document.createElement('a')
					el.href = state.shareModalImgUrl
					el.download = 'share.png'
					const event = new MouseEvent('click')
					el.dispatchEvent(event)
					state.isGenShareImg = false
				})
				.catch(() => {
					console.log('error')
					state.isGenShareImg = false
				})
		}, 100)
	}
}

const handleShowModal = () => {
	state.shareModalVisible = true
}

const onClose = () => {
	state.shareModalVisible = false
}

const handleCopy = () => {
	copyTextToClipboard(userStore?.traderInfo?.inviteUrl, {
		cb: () => {
			message.success(t(`home.text134`))
		}
	})
}

const handleCopyInviteCode = () => {
	copyTextToClipboard(userStore?.traderInfo?.inviteCode, {
		cb: () => {
			message.success(t(`home.text134`))
		}
	})
}

const handleX = () => {
	window.open(
		`https://twitter.com/intent/tweet?&text=${state.shareTitle}&url=${userStore?.traderInfo?.inviteUrl}&hashtags=deebit`
	)
}

const handleTelegram = () => {
	window.open(
		`https://telegram.me/share/url?url=${userStore?.traderInfo?.inviteUrl}&text=${state.shareTitle}`
	)
}

defineExpose({
	handleCloseModal,
	handleShowModal,
	handleGenShareImg
})
</script>
<style scoped lang="scss">
:deep(.n-input__textarea-el) {
	font-family: HarmonyOS Sans SC;
	font-size: 14px;
	font-weight: 400;
	line-height: 20px !important;
	color: #0c0d0f !important;
}
:deep(.n-input__input-el) {
	font-family: HarmonyOS Sans SC;
	font-size: 16px;
	font-weight: 500;
	line-height: 24px !important;
	color: #0c0d0f !important;
}
</style>
