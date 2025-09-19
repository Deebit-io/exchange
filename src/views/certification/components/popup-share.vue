<script lang="ts" setup>
import { useWindowResize } from '@/hooks/useWindowResize'
import { TshareList } from '@/types/invite-job/details'
import { computed, defineProps } from 'vue'
import LogoWhite from '@/assets/logo-white.svg'
import QrcodeVue from 'qrcode.vue'
import { useI18n } from 'vue-i18n'
import { ref } from 'vue'
import html2canvas from 'html2canvas'
import { copyTextToClipboard } from '@/utils'
import { message } from '@/utils/customNavieComponent'
import { getRebateUserInfo } from '@/api/rebate'
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import BaseLoading from '@/components/base/loading/index.vue'
import { useAppStore } from '@/store/modules/app/myPagesStore.ts'
const route = useRoute()
const { isPh } = useWindowResize()
const { t } = useI18n()
const shareUrl = computed(() => {
	return window.encodeURI(location.origin + `/register?inviteCode=${code.value}`)
})
const code = ref<string>()
const shareImage = ref<any>(null)
const downloadLoading = ref<boolean>(false)
const appStore = useAppStore()
// let linkTitle =
const shareList: Array<TshareList> = computed(() => {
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
			// url: `https://x.com/deebit_exchange`,
			// url: appStore?.links?.abountUs?.twitter,
			url: `https://x.com/intent/post?text=${t('reserve.text27')}${t('reserve.text28')}%0A${shareUrl.value}`,
			name: 'X'
		},
		{
			type: 'telegram',
			iconName: 'job/job_share_telegram',
			// url: 'https://t.me/Kola_official',
			// url: appStore?.links?.abountUs?.telegram,
			url: `https://t.me/share/url?url=https://example.com&text=${t('reserve.text27')}${t('reserve.text28')}${shareUrl.value}`,
			name: 'Telegram'
		},
		// {
		// 	type: 'discord',
		// 	iconName: 'job/job_share_discord',
		// 	url: `https://discord.gg/N7qvnHrv`,
		// 	name: 'Discord'
		// },
		{
			type: 'whatsapp',
			iconName: 'community/community_share_whats',
			name: 'Whatsapp',
			url: 'https://api.whatsapp.com/send?text=' + shareUrl.value
		}
	]
})
const handleOpenUri = async (item: any) => {
	console.log('🚀 ~ item', item)
	switch (item.type) {
		case 'download':
			downloadLoading.value = true
			setTimeout(() => {
				html2canvas(shareImage.value).then((canvas) => {
					downloadLoading.value = false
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
			dialogClass="w-[500px] bg-Background-pop-ups "
			:height="696"
			:show="props.isShow"
			type="alert">
			<img
				src="@/assets/icon/cross.svg"
				class="absolute right-6 top-6 cursor-pointer"
				@click="onCancel" />
			<div class="px-[76px]">
				<div
					ref="shareImage"
					class="w-[300px] h-[440px] overflow-hidden border border-black items-center mt-10">
					<div class="w-[300px] h-[356px] bg-black">
						<img :src="LogoWhite" class="mr-auto ml-auto mb-[15px] pt-[15px]" />
						<div class="text-style-h5-700 text-white text-center mx-[10px] text-[20px]">
							<!-- Check out deebit's <span class="text-text-brand">1:1</span>  fund savings commitment and trade with confidence -->
							{{ t('reserve.text27') }}
							<span class="text-text-brand">1:1</span>
							{{ t('reserve.text28') }}
						</div>
						<!-- Image -->
						<img
							src="@/assets/img/proof-of-reserve/main-dark.png"
							class="w-[221px] h-[170.14px] mr-auto ml-auto mt-[15px]" />
					</div>
					<div class="flex items-center py-[10px] px-4 bg-white">
						<qrcode-vue
							class="w-[54px] rounded"
							:value="mobileShareUrl"
							:size="64"
							level="H"
							:margin="2" />
						<div class="ml-2">
							<div class="text-style-medium-700 text-black">
								{{ t('reserve.text29') }}
							</div>
							<div class="text-style-small-500 text-black">
								{{ t('reserve.text30') }} {{ code }}
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="flex items-center self-center flex-wrap mt-10 mx-[15px]">
				<button
					v-for="shareItem in shareList"
					:key="shareItem.type"
					class="w-[105px] h-[60px] mt-4">
					<div
						class="p-2 rounded-full w-10 h-10 justify-center mx-auto"
						v-if="downloadLoading && shareItem.type === 'download'">
						<base-loading :size="24" />
					</div>
					<div
						v-else
						class="bg-background-secondary p-2 rounded-full w-10 h-10 mx-auto"
						@click="handleOpenUri(shareItem)">
						<base-icon
							class="text-text-secondary"
							:name="shareItem.iconName"
							:size="24"
							fill-class=""></base-icon>
					</div>
					<div class="text-text-secondary text-style-small-500 text-center mt-1">
						{{ shareItem.name }}
					</div>
				</button>
			</div>
			<template #footer></template>
		</Dialog>
	</div>
	<div v-else>
		<div class="absolute z-[700] justify-center left-[20%] right-[0%] bottom-[200px]">
			<div ref="shareImage" class="w-[80%] h-[440px] items-center bg-always-white" style="">
				<div class="w-[100%] h-[356px] bg-black">
					<img :src="LogoWhite" class="mr-auto ml-auto mb-[15px] pt-[15px]" />
					<div class="text-style-h5-700 text-white text-center mx-[10px]">
						<!-- Check out deebit's <span class="text-text-brand">1:1</span>  fund savings commitment and trade with confidence -->
						{{ t('reserve.text27') }}
						<span class="text-text-brand">1:1</span>
						{{ t('reserve.text28') }}
					</div>
					<!-- Image -->
					<img
						src="@/assets/img/proof-of-reserve/modal-web.svg"
						class="w-[221px] h-[170.14px] mr-auto ml-auto mt-[15px]" />
				</div>
				<div class="flex items-center my-[10px] mx-4">
					<qrcode-vue
						class="w-[54px] rounded"
						:value="mobileShareUrl"
						:size="64"
						level="H"
						:margin="2" />
					<div class="ml-2">
						<div class="text-style-medium-700 text-black">
							{{ t('reserve.text29') }}
						</div>
						<div class="text-style-small-500 text-black">{{ t('reserve.text30') }} {{ code }}</div>
					</div>
				</div>
			</div>
		</div>
		<Dialog
			:maskClose="false"
			dialogClass="bottom-0 h-[176px] w-full bg-Background-pop-ups"
			:show="props.isShow"
			type="alert">
			<div class="flex gap-[4%] -my-2 noScrollbar">
				<div v-for="shareItem in shareList" :key="shareItem.type" class="h-[60px] flex-[0_0_18.7%]">
					<div
						class="p-2 rounded-full w-10 h-10 justify-center mx-auto"
						v-if="downloadLoading && shareItem.type === 'download'">
						<base-loading :size="24" />
					</div>
					<div
						v-else
						class="bg-background-secondary p-2 rounded-full w-10 h-10 justify-center mx-auto"
						@click="handleOpenUri(shareItem)">
						<base-icon
							class="text-text-secondary"
							:name="shareItem.iconName"
							:size="24"
							fill-class=""></base-icon>
					</div>
					<div class="text-text-secondary text-style-small-500 text-center">
						{{ shareItem.name }}
					</div>
				</div>
			</div>
			<template #footer>
				<Button
					class="w-full rounded-full h-10 py-[10px] bg-background-tertiary"
					size="large"
					@click="onCancel">
					{{ t('reserve.text32') }}
				</Button>
			</template>
		</Dialog>
	</div>
</template>
<style lang="scss" scoped>
.dialog-footer {
	display: none;
}
.noScrollbar {
	overflow-x: auto; /* 启用横向滚动 */
	-ms-overflow-style: none; /* IE/Edge */
	scrollbar-width: none;
	&::-webkit-scrollbar {
		display: none; /* Chrome/Safari/Opera */
	}
}
</style>
