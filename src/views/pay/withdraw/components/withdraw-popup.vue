<template>
	<n-modal class="text-t-1" :show="modelValue" :on-mask-click="onClose">
		<div
			class="border-[1px] border-border-subtle border-solid rounded-[8px] bg-background-primary"
			:class="[isWeb ? 'w-[450px] p-[24px]' : 'w-[95%] max-w-[450px] p-[16px]']">
			<div class="flex justify-between items-center text-text-primary">
				<h5 class="text-style-h-5-700">{{ t('withdraw.text1') }}</h5>
				<base-icon name="close" class="text-text-tertiary" :size="24" @click="onClose" />
			</div>
			<p
				:class="isWeb ? 'my-[24px]' : 'my-[16px]'"
				class="text-style-medium-400 text-text-secondary">
				{{ t('withdraw.text2') }}
			</p>
			<h3 :class="isWeb ? 'mb-[24px]' : 'mb-[16px]'" class="text-style-h-3-700 text-text-primary">
				<span :class="state.finashVerify.length > 0 ? 'text-text-brand' : ''">
					{{ state.finashVerify.length }}
				</span>
			</h3>
			<p
				v-if="errorText && !state.finashVerify.length"
				class="mb-[24px] text-style-medium-400 text-text-error">
				{{ errorText }}
			</p>
			<div
				v-for="(item, index) in verifyList"
				:key="index"
				class="px-[12px] py-[16px] flex items-center justify-between mb-[12px] rounded-[4px]"
				:class="[
					item.isAuth
						? 'bg-background-primary border border-border-subtle'
						: 'bg-background-secondary',
					index === verifyList.length - 1 ? 'mb-0' : 'mb-[12px]'
				]"
				@click="onVerifyStart(item)">
				<div class="flex items-center">
					<img
						:src="item.icon"
						:class="isWeb ? 'w-[40px] h-[40px]' : 'w-[32px] h-[32px] px-[4px]'"
						alt="" />
					<p class="text-style-medium-400 text-text-primary ml-[8px]">{{ t(item.title) }}</p>
				</div>
				<div class="flex items-center cursor-pointer">
					<p v-if="!item.isBind" class="text-style-medium-400 text-text-error mr-[8px]">
						{{ t('withdraw.text3') }}
					</p>
					<img
						:src="
							item.isAuth
								? VerifySucIcon
								: theme.value === 'light'
									? LeftArrowIconDark
									: LeftArrowIcon
						"
						class="w-[24px] h-[24px]"
						alt="" />
				</div>
			</div>
		</div>
	</n-modal>
	<base-popup
		:show-footer="false"
		:title="t(`login.text7`)"
		v-model="state.verifyCodeDialog"
		:width="isWeb ? '400px' : '95%'"
		comfirmDisabled>
		<div :class="[isWeb ? 'px-6 pb-6' : 'p-[16px]']">
			<input-code
				v-if="state.active === verifyTypeEnum.google"
				@complete="submitAuthCode"
				:need-right-title="false"
				:no-need-count-down="true"
				:need-paste="true"
				send-title=" "></input-code>
			<input-code
				v-if="state.active === verifyTypeEnum.email"
				@resend="handleSendEmailCode"
				@complete="submitAuthCode"
				send-title=" "
				:init-count-down="state.emailTimer"></input-code>
			<input-code
				v-if="state.active === verifyTypeEnum.phone"
				@resend="handleSendPhoneCode"
				@complete="submitAuthCode"
				send-title=" "
				:init-count-down="state.phoneTimer"></input-code>
		</div>
	</base-popup>
</template>
<script lang="ts" setup>
import BasePopup from '@/components/base/popup/index.vue'
import InputCode from '@/components/base/input-code/index.vue'
import BaseIcon from '@/components/base/icon/index.vue'
import { computed, reactive, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { getSMSAuthCode, sendEmailVerifyCode } from '@/api/login'
import { Setting_Send_Code, Setting_Send_Email_Code, verifyTypeEnum } from '@/enums'
import EmailIcon from '@/assets/img/withdraw/withdraw-verify-icon-email.svg'
import PhoneIcon from '@/assets/img/withdraw/withdraw-verify-icon-phone.svg'
import GoogleIcon from '@/assets/img/withdraw/withdraw-verify-icon-google.svg'
import LeftArrowIcon from '@/assets/img/withdraw/withdraw-icon-left-arrow.svg'
import EmailIconDark from '@/assets/img/withdraw/withdraw-verify-icon-email-dark.svg'
import PhoneIconDark from '@/assets/img/withdraw/withdraw-verify-icon-phone-dark.svg'
import LeftArrowIconDark from '@/assets/img/withdraw/withdraw-icon-left-arrow-dark.svg'
import VerifySucIcon from '@/assets/img/withdraw/withdraw-icon-verify-suc.svg'
import { useUserStore } from '@/store/modules/user'
import { useRouter } from 'vue-router'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
const { isWeb } = useWindowResize()
const router = useRouter()
const userStore = useUserStore()
const { t } = useI18n()
const props = defineProps({
	modelValue: {
		type: Boolean,
		default: false
	},
	errorText: {
		type: String,
		default: ''
	}
})
const state = reactive({
	verifyCodeDialog: false,
	active: verifyTypeEnum.email,
	finashVerify: [] as any,
	verifyList: [
		{
			title: 'login.text61',
			type: verifyTypeEnum.email,
			icon: EmailIcon,
			isAuth: false,
			isBind: userStore.traderInfo.email
		},
		{
			title: 'login.text62',
			type: verifyTypeEnum.phone,
			icon: PhoneIcon,
			isAuth: false,
			isBind: userStore.traderInfo.isOpenMobileCheck
		},
		{
			title: 'withdraw.text4',
			type: verifyTypeEnum.google,
			icon: GoogleIcon,
			isAuth: false,
			isBind: userStore.traderInfo.googleStatus
		}
	],
	verifyInfo: {
		email: '',
		google: '',
		phone: ''
	},
	// 手机验证码倒计时状态
	phoneCooldown: false,
	phoneTimer: 60,
	phoneTimerId: null as ReturnType<typeof setInterval> | null,

	// 邮箱验证码倒计时状态
	emailCooldown: false,
	emailTimer: 60,
	emailTimerId: null as ReturnType<typeof setInterval> | null
})
const verifyList = computed(() => {
	return state.verifyList.map((item) => {
		if (item.type === verifyTypeEnum.email) {
			item.icon = theme.value === 'light' ? EmailIconDark : EmailIcon
		}
		if (item.type === verifyTypeEnum.phone) {
			item.icon = theme.value === 'light' ? PhoneIconDark : PhoneIcon
		}
		if (item.type === verifyTypeEnum.google) {
			item.icon = GoogleIcon
		}
		return item
	})
})
const emits = defineEmits(['update:modelValue', 'submitClick', 'resetErrTxt'])
const resetForm = () => {
	state.finashVerify = []
	state.verifyList.forEach((item) => (item.isAuth = false))
	state.verifyInfo = {
		email: '',
		google: '',
		phone: ''
	}
}
watch(
	() => props.errorText,
	() => {
		if (props.errorText) {
			resetForm()
		}
	}
)
const onVerifyStart = (item: { type: verifyTypeEnum; isAuth: Boolean; isBind: Boolean }) => {
	if (item.isAuth) return
	if (!item.isBind) {
		onClose()
		return router.push({
			path: '/my/account/security-settings',
			query: { type: item.type }
		})
	}
	state.active = item.type
	state.verifyCodeDialog = true
	if (state.active === verifyTypeEnum.email) {
		handleSendEmailCode()
	}
	if (state.active === verifyTypeEnum.phone) {
		handleSendPhoneCode()
	}
}
// 验证码倒计时
let CODE_COOLDOWN = 60
// 手机验证码
const startPhoneCooldown = () => {
	state.phoneCooldown = true
	state.phoneTimer = CODE_COOLDOWN

	state.phoneTimerId = setInterval(() => {
		state.phoneTimer--
		if (state.phoneTimer <= 0) {
			clearInterval(state.phoneTimerId!)
			state.phoneCooldown = false
			state.phoneTimerId = null
		}
	}, 1000)
}
// 邮箱验证码
const startEmailCooldown = () => {
	state.emailCooldown = true
	state.emailTimer = CODE_COOLDOWN

	state.emailTimerId = setInterval(() => {
		state.emailTimer--
		if (state.emailTimer <= 0) {
			clearInterval(state.emailTimerId!)
			state.emailCooldown = false
			state.emailTimerId = null
		}
	}, 1000)
}
// 获取手机验证码
const handleSendPhoneCode = async () => {
	if (state.phoneCooldown) return

	try {
		await getSMSAuthCode({
			operationType: Setting_Send_Code.WITHDRAWCASH
		})
		startPhoneCooldown()
	} catch (e) {
		console.error('发送手机验证码失败', e)
	}
}
// 获取邮箱验证码
const handleSendEmailCode = async () => {
	if (state.emailCooldown) return

	try {
		await sendEmailVerifyCode({
			operationType: Setting_Send_Email_Code.WITHDRAWCASH
		})
		startEmailCooldown()
	} catch (e) {
		console.error('发送邮箱验证码失败', e)
	}
}
// const handleSendPhoneCode = async () => {
// 	await getSMSAuthCode({
// 		operationType: Setting_Send_Code.WITHDRAWCASH
// 	})
// }

// const handleSendEmailCode = async () => {
// 	await sendEmailVerifyCode({
// 		operationType: Setting_Send_Email_Code.WITHDRAWCASH
// 	})
// }
const submitAuthCode = async (code: string) => {
	if (!state.finashVerify.includes(state.active)) {
		state.finashVerify.push(state.active)
	}
	state.verifyInfo[state.active] = code
	state.verifyList.forEach((item) => {
		if (item.type === state.active) {
			item.isAuth = true
		}
	})
	state.verifyCodeDialog = false
}
watch(
	() => state.finashVerify.length,
	() => {
		if (state.finashVerify.length === 2) {
			emits('submitClick', state.verifyInfo)
		}
	}
)
defineExpose({
	resetForm
})
const onClose = () => {
	//
	emits('update:modelValue', false)
	emits('resetErrTxt')
	resetForm()
}
</script>
<style lang="scss" scoped>
:deep(.n-modal-container) {
	.n-modal-body-wrapper {
		.n-modal-scroll-content {
			.n-modal-mask {
				backdrop-filter: blur(4px);
			}
		}
	}
}
</style>
