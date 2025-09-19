<template>
	<div class="pl-[11px]">
		<div class="w-[180px] h-[180px] relative">
			<Image
				:imgClass="`w-full h-full rounded-[8px] ${state.status == CODE_STATUS.NO_SCAN_CODE ? 'opacity-100' : 'opacity-10'}`"
				:src="state.qrCodeUrl"
				:fallbackSrc="state.fallbackSrc" />
			<div
				class="w-full h-full left-0 top-0 flex flex-col items-center justify-center absolute z-1">
				<template v-if="state.status == CODE_STATUS.SCAN_CODE">
					<base-icon :size="32" class="text-text-success" name="login/success-icon" />
					<div class="text-style-medium-400 text-text-primary mt-2 text-center">
						{{ t('login.text93') }}
					</div>
				</template>
				<template
					v-else-if="state.status == CODE_STATUS.AUTH || state.status == CODE_STATUS.ACCEPTED">
					<div class="text-style-medium-700 text-text-success text-center">
						{{ t('login.text92') }}
					</div>
				</template>
				<template v-else-if="state.status == CODE_STATUS.EXPIRED">
					<div class="text-style-medium-700 text-text-error text-center">
						{{ t('login.text94') }}
					</div>
					<div
						class="bg-background-inverse-primary px-[16px] py-[6px] rounded-full text-style-medium-700 text-text-inverse-primary cursor-pointer mt-2"
						@click="handleRefreshCode">
						{{ t('upgrade.txt4') }}
					</div>
				</template>
			</div>
		</div>
		<div class="text-style-body-700 text-text-primary mt-2">{{ t('login.text90') }}</div>
		<div class="text-style-small-400 text-text-primary mt-2" v-html="desc"></div>
	</div>
</template>
<script setup lang="ts">
import { reactive, defineEmits, onMounted, onUnmounted } from 'vue'
import lodashGet from 'lodash/get'
import { useI18n } from 'vue-i18n'
import { getLoginQrcode, getLoginQrcodeStatus } from '@/api/login.ts'
import BaseIcon from 'base/icon/index.vue'
import Image from '@/components/common/image.vue'
import defaultImg from '@/assets/img/login/login-qr-code.gif'

const CODE_STATUS = {
	NO_SCAN_CODE: 0, // 未扫码
	SCAN_CODE: 1, // 已扫码
	AUTH: 2, // 已授权登录
	EXPIRED: 3, // 已过期
	ACCEPTED: 4, // 生成token中
	CANCEL: 5 // 生成token中
}

const emits = defineEmits(['onConfirmScanLogin'])
const { t } = useI18n()
const state = reactive({
	qrCodeUrl: '',
	fallbackSrc: defaultImg,
	qrcodeId: '',
	status: CODE_STATUS.NO_SCAN_CODE,
	countDownTimer: 0
})
const desc = t('login.text91', {
	app: `<span class="text-link-default">${t('login.text95')}</span>`
})

const handleLoginQrcode = () => {
	getLoginQrcode().then((res) => {
		console.log('res = ', res)
		setTimeout(() => {
			state.qrCodeUrl = lodashGet(res, 'qrcode', '')
		}, 1000 * 2)
		state.qrcodeId = lodashGet(res, 'qrcodeId', '')
		state.status = CODE_STATUS.NO_SCAN_CODE
		state.countDownTimer = 0
		startGetQRCodeStatus()
	})
}

const startGetQRCodeStatus = () => {
	if (!state.countDownTimer) {
		state.countDownTimer = setInterval(handleLoginQrcodeStatus, 1000)
	}
}

const handleLoginQrcodeStatus = () => {
	getLoginQrcodeStatus({
		qrcodeId: state.qrcodeId
	}).then((res) => {
		console.log('res = ', res)
		const status = lodashGet(res, 'status', 0)
		const token = lodashGet(res, 'token', '')
		state.status = status
		// 已经授权，停止轮询，并去登录
		if (status == CODE_STATUS.AUTH) {
			clearInterval(state.countDownTimer)
			emits('onConfirmScanLogin', token)
			return
		}
		// 已经过期，需要停止轮询
		if (status == CODE_STATUS.EXPIRED) {
			clearInterval(state.countDownTimer)
			return
		}
		// APP取消，重新刷新二维码
		if (status == CODE_STATUS.CANCEL) {
			clearInterval(state.countDownTimer)
			state.qrCodeUrl = ''
			handleLoginQrcode()
			return
		}
	})
}

const handleRefreshCode = () => {
	state.qrCodeUrl = ''
	handleLoginQrcode()
}

onMounted(() => {
	handleLoginQrcode()
})

onUnmounted(() => {
	if (state.countDownTimer) {
		clearInterval(state.countDownTimer)
	}
})
</script>
