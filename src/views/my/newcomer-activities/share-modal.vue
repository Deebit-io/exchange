<template>
	<n-modal
		:style="{
			'--n-padding-left': '40px',
			'--n-padding-bottom': '40px',
			'--n-border-radius': '8px'
		}"
		:trap-focus="false"
		:show="state.shareModalVisible">
		<n-card
			v-if="!isPh"
			style="width: fit-content"
			size="huge"
			:content-class="'relative'"
			:bordered="false">
			<div class="flex justify-between absolute right-6 top-6">
				<base-icon @click="state.shareModalVisible = false" name="close" :size="24"></base-icon>
			</div>
			<div class="min-w-[420px] ph:w-full">
				<div class="w-full flex justify-center flex-wrap">
					<div
						ref="shareImageRef"
						class="w-[280px] h-[440px] border-[1px] border-solid border-border-subtle">
						<div class="w-full h-[356px] pt-6 bg-always-black">
							<div class="flex justify-center">
								<img class="h-[32px] w-[106px]" :src="whiteLogo" alt="" />
							</div>
							<h5 class="pt-[15px] text-style-h-5-700 w-full text-always-white text-center">
								{{ name }}
							</h5>
							<h5 class="pb-[15px] text-style-h-5-700 w-full text-always-white text-center">
								{{ title }}
							</h5>
							<img class="w-[221px] my-0 mx-auto" :src="activityImg" alt="" />
						</div>
						<div class="w-full h-[82px] px-4 py-2.5 bg-always-white flex">
							<qrcode-vue class="ml-1 mt-1" :value="shareActivateUrl" :size="56" level="H" />
							<div class="ml-4 mt-3">
								<div class="text-style-medium-700 text-always-black">
									{{ t('newcomer.text9') }}
								</div>
								<div class="text-style-small-500 text-always-black">
									{{ t('my.text233') }} {{ inviteCode }}
								</div>
							</div>
						</div>
					</div>
				</div>
				<div class="flex w-full mt-10">
					<div class="flex w-[105px] justify-center flex-wrap" @click="handleCopy">
						<div
							class="w-10 cursor-pointer h-10 rounded-full bg-background-secondary flex justify-center items-center">
							<base-icon name="copy-link-icon" :size="24" />
						</div>
						<div class="w-full mt-1 text-center text-style-small-500 text-text-secondary">
							{{ t('community.text52') }}
						</div>
					</div>
					<div class="flex w-[105px] outline-0 justify-center flex-wrap" @click="handleGenShareImg">
						<div
							class="w-10 h-10 cursor-pointer rounded-full bg-background-secondary flex justify-center items-center">
							<base-icon v-if="!state.isGenShareImg" name="download-img-icon" :size="24" />
							<div class="w-4 h-4" v-else>
								<base-loading />
							</div>
						</div>
						<div class="w-full mt-1 text-center text-style-small-500 text-text-secondary">
							{{ t('newcomer.text8') }}
						</div>
					</div>
					<div class="flex w-[105px] justify-center flex-wrap" @click="handleX">
						<div
							class="w-10 h-10 cursor-pointer rounded-full bg-background-secondary flex justify-center items-center">
							<base-icon name="x-icon" :size="24" />
						</div>
						<div class="w-full mt-1 text-center text-style-small-500 text-text-secondary">X</div>
					</div>
					<div class="flex justify-center w-[105px] flex-wrap" @click="handleTelegram">
						<div
							class="w-10 h-10 cursor-pointer rounded-full bg-background-secondary flex justify-center items-center">
							<base-icon name="telegram-icon" :size="24" />
						</div>
						<div class="w-full mt-1 text-center text-style-small-500 text-text-secondary">
							Telegram
						</div>
					</div>
				</div>
			</div>
		</n-card>
		<div v-else class="bg-background-primary h-[100vh] w-[100vw]">
			<div class="w-full h-full">
				<div class="w-full h-full flex flex-col">
					<div class="flex-1 flex justify-center items-center">
						<div
							ref="shareImageRef"
							class="w-[280px] h-[440px] border-[1px] border-solid border-border-subtle">
							<div class="w-full h-[356px] pt-6 bg-always-black">
								<div class="flex justify-center">
									<img class="h-[32px] w-[106px]" :src="whiteLogo" alt="" />
								</div>
								<h5 class="pt-[15px] text-style-h-5-700 w-full text-always-white text-center">
									{{ name }}
								</h5>
								<h5 class="pb-[15px] text-style-h-5-700 w-full text-always-white text-center">
									{{ title }}
								</h5>
								<img class="w-[221px] my-0 mx-auto" :src="activityImg" alt="" />
							</div>
							<div class="w-full h-[82px] px-4 py-2.5 bg-always-white flex">
								<qrcode-vue class="ml-1 mt-1" :value="shareActivateUrl" :size="56" level="H" />
								<div class="ml-4 mt-3">
									<div class="text-style-medium-700 text-always-black">
										{{ t('newcomer.text9') }}
									</div>
									<div class="text-style-small-500 text-always-black">
										{{ t('my.text233') }} {{ inviteCode }}
									</div>
								</div>
							</div>
						</div>
					</div>

					<div class="w-full h-[208px] rounded-t-[8px] border-t-[1px] border-border-subtle">
						<div class="h-14 w-full flex justify-between p-4">
							<h5 class="flex-1 text-style-h-5-700 text-text-primary">分享</h5>
							<base-icon
								@click="state.shareModalVisible = false"
								name="close"
								:size="24"></base-icon>
						</div>
						<div class="flex">
							<div class="flex w-[105px] justify-center flex-wrap" @click="handleCopy">
								<div
									class="w-10 cursor-pointer h-10 rounded-full bg-background-secondary flex justify-center items-center">
									<base-icon name="copy-link-icon" :size="24" />
								</div>
								<div class="w-full mt-1 text-center text-style-small-500 text-text-secondary">
									{{ t('community.text52') }}
								</div>
							</div>
							<div
								class="flex w-[105px] outline-0 justify-center flex-wrap"
								@click="handleGenShareImg">
								<div
									class="w-10 h-10 cursor-pointer rounded-full bg-background-secondary flex justify-center items-center">
									<base-icon v-if="!state.isGenShareImg" name="download-img-icon" :size="24" />
									<div class="w-4 h-4" v-else>
										<base-loading />
									</div>
								</div>
								<div class="w-full mt-1 text-center text-style-small-500 text-text-secondary">
									{{ t('newcomer.text8') }}
								</div>
							</div>
							<div class="flex w-[105px] justify-center flex-wrap" @click="handleX">
								<div
									class="w-10 h-10 cursor-pointer rounded-full bg-background-secondary flex justify-center items-center">
									<base-icon name="x-icon" :size="24" />
								</div>
								<div class="w-full mt-1 text-center text-style-small-500 text-text-secondary">
									X
								</div>
							</div>
							<div class="flex justify-center w-[105px] flex-wrap" @click="handleTelegram">
								<div
									class="w-10 h-10 cursor-pointer rounded-full bg-background-secondary flex justify-center items-center">
									<base-icon name="telegram-icon" :size="24" />
								</div>
								<div class="w-full mt-1 text-center text-style-small-500 text-text-secondary">
									Telegram
								</div>
							</div>
						</div>
						<div class="h-17 w-full border-t-[1px] border-border-subtle px-4 py-3 mt-6">
							<div
								class="bg-background-tertiary w-full h-full px-4 py-2.5 text-center rounded-full"
								@click="state.shareModalVisible = false">
								{{ t('pay.text7') }}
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
// import leftWhiteBg from '@/assets/img/newcomer-activities/newcomer-activities-right-white-bg.png'
// import leftBlackBg from '@/assets/img/newcomer-activities/newcomer-activities-right-black-bg.png'
import whiteLogo from '@/assets/logo-white.svg'
import BaseLoading from '@/components/base/loading/index.vue'
import { useI18n } from 'vue-i18n'
import { useMessage } from 'naive-ui'
import QrcodeVue from 'qrcode.vue'
import html2canvas from 'html2canvas'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useThemeStore } from '@/store/modules/theme.ts'
import { copyTextToClipboard } from '@/utils'
import { DEFAULT_THEME } from '@/constants'

const themeStore = useThemeStore()
const { isPh } = useWindowResize()
const { t } = useI18n()
const message = useMessage()
const shareImageRef = ref()

const props = defineProps({
	name: {
		type: String,
		default: ''
	},
	title: {
		type: String,
		default: ''
	},
	shareActivateUrl: {
		type: String,
		default: ''
	},
	whiteImg: {
		type: String,
		default: ''
	},
	blackImg: {
		type: String,
		default: ''
	},
	inviteCode: {
		type: String,
		default: ''
	}
})

const state = reactive({
	shareModalVisible: false,
	shareModalImgUrl: '',
	isGenShareImg: false
})

const activityImg = computed(() => {
	return themeStore.value === DEFAULT_THEME ? props.blackImg : props.whiteImg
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

const handleCopy = () => {
	copyTextToClipboard(props.shareActivateUrl, {
		cb: () => {
			message.success(t(`home.text134`))
		}
	})
}

const handleX = () => {
	window.open(
		`https://twitter.com/intent/tweet?&text=${props.title}&url=${window.location.href}&hashtags=deebit`
	)
}

const handleTelegram = () => {
	window.open(`https://telegram.me/share/url?url=${window.location.href}&text=${props.title}`)
}

defineExpose({
	handleCloseModal,
	handleShowModal,
	handleGenShareImg
})
</script>
