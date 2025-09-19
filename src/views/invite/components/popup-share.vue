<script lang="ts" setup>
import { useWindowResize } from '@/hooks/useWindowResize'
import { computed, defineProps } from 'vue'
import LogoBlack from '@/assets/logo-black.svg'
import QrcodeVue from 'qrcode.vue'
import { useI18n } from 'vue-i18n'
import { ref } from 'vue'
import html2canvas from 'html2canvas'
import BaseLoading from '@/components/base/loading/index.vue'
import { copyTextToClipboard } from '@/utils'
import { message } from '@/utils/customNavieComponent'
import { getRebateUserInfo } from '@/api/rebate'
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/store/modules/app/myPagesStore.ts'
const appStore = useAppStore()
const route = useRoute()
const { isPh } = useWindowResize()
const { t } = useI18n()
const shareUrl = computed(() => {
	return window.encodeURI(location.origin + `/register?inviteCode=${code.value}`)
})
const code = ref<string>()
const shareImage = ref<any>(null)
const downloadLoading = ref<boolean>(false)

const shareList = computed(() => {
	return [
		{
			type: 'copy',
			iconName: 'link',
			name: `${t('community.text52')}`
		},
		{
			type: 'download',
			iconName: 'header/download-icon',
			name: `${t('my.text237')}`
		},
		{
			type: 'X',
			iconName: 'job/job_share_x',
			// url: `https://x.com/deebit`,
			url: appStore?.links?.abountUs?.twitter,
			name: 'X'
		},
		{
			type: 'telegram',
			iconName: 'job/job_share_telegram',
			url: appStore?.links?.abountUs?.telegram,
			name: 'Telegram'
		}
	]
})
const handleOpenUri = async (item: any) => {
	console.log('🚀 ~ item', item)
	switch (item.type) {
		case 'download':
			downloadLoading.value = true
			setTimeout(() => {
				html2canvas(shareImage.value, {
					scale: 3,
					logging: false,
					useCORS: true,
					allowTaint: true
				}).then((canvas) => {
					downloadLoading.value = false
					const scaledCanvas = document.createElement('canvas')
					scaledCanvas.width = canvas.width
					scaledCanvas.height = canvas.height
					const ctx = scaledCanvas.getContext('2d')
					// 将高分辨率画布绘制到新的 canvas 上
					ctx.drawImage(canvas, 0, 0)

					const link = document.createElement('a')
					link.href = canvas.toDataURL()
					link.download = 'deebit'
					link.click()
				})
			}, 100)
			return
		case 'whatsapp':
			return window.open(item.url)
		case 'discord':
			return window.open(item.url)
		case 'telegram':
			return window.open(item.url)
		case 'X':
			return window.open(item.url)
		case 'copy':
			return copyTextToClipboard(shareUrl.value, {
				cb: () => {
					message.success(t(`home.text134`))
				}
			})
		default:
			break
	}
	// if (item.type === 'download') {
	// 	html2canvas(shareImage.value).then((canvas) => {
	// 		const link = document.createElement('a')
	// 		link.href = canvas.toDataURL()
	// 		link.download = 'deebit'
	// 		link.click()
	// 	})
	// }
}

const getRebate = async () => {
	if (route.query.inviteCode) {
		code.value = route.query.inviteCode as string
		return
	}
	const rebateUserInfo = await getRebateUserInfo()
	if (rebateUserInfo) {
		code.value = rebateUserInfo.inviteCode
	}
}
onMounted(() => {
	getRebate()
})

const emits = defineEmits(['onClose'])

const onCancel = () => {
	emits('onClose')
}
const props = defineProps({
	isShow: {
		type: Boolean,
		default: false
	}
})

const mobileShareUrl = computed(() => {
	return window.encodeURI(location.origin + `/register?inviteCode=${code.value}`)
})
</script>
<template>
	<div v-if="!isPh" class="mt-[80px] w-[1200px] mx-auto">
		<Dialog
			:maskClose="false"
			footerClass="hidden"
			dialogClass="w-[640px] bg-[#1c1d1f] border-0 "
			:height="696"
			:show="props.isShow"
			type="alert">
			<h5 class="text-style-h-5-700 absolute top-6 left-6 text-always-white">
				{{ t('reserve.text31') }}
			</h5>
			<img
				src="@/assets/icon/cross.svg"
				class="absolute right-6 top-6 cursor-pointer"
				@click="onCancel" />
			<div class="px-[76px] align-center">
				<div ref="shareImage" class="w-[320px] border-black items-center mt-8 mx-auto relative">
					<div class="invite-bg">
						<h5 class="absolute text-style-h5-700 text-white text-center p-5 text-[20px]">
							{{ t('invite.text258') }}
						</h5>
						<img src="@/assets/img/invite/invite-bg.png" />
					</div>
					<div class="flex items-center py-[10px] px-4 bg-white">
						<qrcode-vue
							class="w-[54px] rounded"
							:value="mobileShareUrl"
							:size="64"
							level="H"
							:margin="2" />
						<div class="ml-2 flex-1">
							<div class="text-style-medium-700 text-black">
								{{ t('reserve.text30') }}
							</div>
							<div class="text-style-small-500 text-black">
								{{ code }}
							</div>
						</div>
						<img :src="LogoBlack" class="w-[55px]" />
					</div>
				</div>
			</div>
			<div class="flex items-center self-center justify-center mt-6 mx-[15px]">
				<button
					v-for="shareItem in shareList"
					:key="shareItem.type"
					class="w-[105px] h-[60px] mt-4 text-white hover:text-link-default">
					<div
						class="p-2 rounded-full w-10 h-10 mx-auto"
						v-if="downloadLoading && shareItem.type === 'download'">
						<base-loading :size="24" />
					</div>
					<div v-else class="p-2 rounded-full w-10 h-10 mx-auto" @click="handleOpenUri(shareItem)">
						<base-icon :name="shareItem.iconName" :size="24" fill-class=""></base-icon>
					</div>
					<div class="text-style-small-500 text-center">
						{{ shareItem.name }}
					</div>
				</button>
			</div>
			<template #footer></template>
		</Dialog>
	</div>
	<div v-else>
		<div class="absolute z-[200] justify-center left-[0] right-[0] mx-auto bottom-[220px] z-[999]">
			<div
				ref="shareImage"
				class="relative w-[320px] items-center bg-always-white mx-auto"
				style="">
				<div class="invite-bg">
					<div class="absolute text-style-h5-700 text-white text-center p-5 text-[20px]">
						{{ t('invite.text258') }}
					</div>
					<img src="@/assets/img/invite/invite-bg.png" />
				</div>
				<div class="flex items-center py-[10px] mx-4">
					<qrcode-vue
						class="w-[54px] rounded"
						:value="mobileShareUrl"
						:size="64"
						level="H"
						:margin="2" />
					<div class="ml-2 flex-1">
						<div class="text-style-medium-700 text-black">
							{{ t('reserve.text30') }}
						</div>
						<div class="text-style-small-500 text-black">{{ code }}</div>
					</div>
					<img :src="LogoBlack" class="w-[55px]" />
				</div>
			</div>
		</div>
		<Dialog
			:maskClose="false"
			footerClass="hidden"
			dialogClass="bottom-0  bg-[#1c1d1f] border-0 w-full"
			:show="props.isShow"
			type="alert">
			<div class="flex flex-wrap mt-1 gap-[4%]">
				<div
					v-for="shareItem in shareList"
					:key="shareItem.type"
					class="h-[72px] w-[22%] text-white">
					<div
						class="p-2 rounded-full w-10 h-10 justify-center mx-auto"
						v-if="downloadLoading && shareItem.type === 'download'">
						<base-loading :size="24" />
					</div>
					<div
						v-else
						class="p-2 rounded-full w-10 h-10 justify-center mx-auto"
						@click="handleOpenUri(shareItem)">
						<base-icon :name="shareItem.iconName" :size="24"></base-icon>
					</div>
					<div class="text-style-small-500 text-center">
						{{ shareItem.name }}
					</div>
				</div>
			</div>
			<Button
				class="w-full rounded-full h-10 py-[10px] mt-3 text-disabled"
				size="large"
				@click="onCancel">
				{{ t('reserve.text32') }}
			</Button>
		</Dialog>
	</div>
</template>
<style lang="scss" scoped>
.dialog-footer {
	display: none;
}
.invite-bg {
	width: 320px;
	height: 350px;
	// background: url('@/assets/img/invite/invite-bg.png') no-repeat;
	// background-size: cover;
}
</style>
