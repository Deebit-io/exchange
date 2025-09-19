<template>
	<div :class="appStore.mq !== 'ph' ? 'w-[480px]' : 'w-full px-[24px]'">
		<h2
			class="text-style-h-2-700 text-text-primary"
			:class="{ 'text-style-h-3-700 mt-[40px]': appStore.mq === 'ph' }">
			{{ t(`login.text42`) }}
		</h2>
		<div class="text-style-body-400 text-text-primary mt-[8px]">{{ t(`login.text43`) }}</div>
		<div v-if="!state.checkForgetVerify" :class="appStore.mq !== 'ph' ? 'mt-[24px]' : 'mt-[32px]'">
			<div>
				<div class="text-text-primary text-style-medium-400 mb-2">{{ t(`login.text1`) }}</div>
				<div :class="forgetPwsshowCountryCode && 'flex'">
					<country-select
						v-show="forgetPwsshowCountryCode"
						class="mr-2"
						display-key="id"
						popup-width="480px"
						v-model:model-value="state.accountInfo.countryCode"></country-select>
					<base-input
						class="flex-1"
						:search="false"
						:error="accountError"
						@blur="accountBlur"
						@focus="accountFocus"
						:style="{ width: '100%' }"
						:maxlength="accountMaxLength"
						v-model="state.accountInfo.mobileNumber"
						type="text"></base-input>
				</div>
			</div>
		</div>
		<div v-else :class="appStore.mq !== 'ph' ? 'mt-[24px]' : 'mt-[32px]'">
			<div>
				<div :class="appStore.mq !== 'ph' ? 'mt-6' : ''">
					<base-input
						v-model="state.accountInfo.password"
						type="password"
						:style="{ width: '100%' }"
						:title="t(`login.text3`)"
						:placeholder="t(`login.text40`)"
						:search="false"
						:maxlength="maxPasswordLength"
						:error="passwordError"
						title-class="text-style-medium-400"
						tip=""></base-input>
				</div>
				<div :class="appStore.mq !== 'ph' ? 'mt-6' : 'mt-[24px]'">
					<base-input
						v-model="state.accountInfo.confirmPassword"
						type="password"
						:style="{ width: '100%' }"
						:placeholder="t(`login.text23`)"
						:title="t(`login.text23`)"
						:maxlength="maxPasswordLength"
						:search="false"
						:error="confirmError"
						title-class="text-style-medium-400"
						tip=""></base-input>
				</div>
			</div>
		</div>
		<div id="html_element" />
		<base-button
			@click="handleNextStep"
			class="mt-8 w-full bg-function-brand hover:bg-function-brand-hover"
			:class="{ 'mt-[32px]': appStore.mq === 'ph' }"
			:disabled="!state.accountInfo.mobileNumber || !!accountError"
			size="large">
			<span
				class="text-style-medium-500"
				:class="state.accountInfo.mobileNumber ? 'text-always-white' : 'text-text-disabled'">
				{{ !state.checkForgetVerify ? t(`login.text25`) : t(`login.text44`) }}
			</span>
		</base-button>
	</div>
	<base-popup
		:show-footer="false"
		:title="t(`login.text7`)"
		v-model="state.verifyCodeDialog"
		comfirmDisabled>
		<div class="px-6 pb-6">
			<input-code
				v-if="!isPhoneNum"
				@resend="handleSendEmailCode"
				@complete="submitAuthCode"
				:send-target="state.accountInfo.mobileNumber"></input-code>
			<input-code
				v-else
				@resend="handleSendPhoneCode"
				@complete="submitAuthCode"
				:send-target="
					state.accountInfo.countryCode + ' ' + state.accountInfo.mobileNumber
				"></input-code>
		</div>
	</base-popup>
</template>
<script setup lang="ts">
import CountrySelect from '@/components/common/country-select/country-select.vue'
import BaseInput from '@/components/base/input/index.vue'
import BaseButton from '@/components/base/button/index.vue'
import BasePopup from '@/components/base/popup/index.vue'
import InputCode from '@/components/base/input-code/index.vue'
import { Setting_Send_Code, Setting_Send_Email_Code } from '@/enums/user-enum'
import {
	resetPasswordRegAccount,
	resetPasswordRegAccountTwo,
	resetPasswordRegAccountThree,
	getSMSAuthCode,
	sendEmailVerifyCode
} from '@/api/login'
import { computed, reactive, watch, ref } from 'vue'
import { getIsPhoneStatus } from '@/utils'
import notice from '@/components/base/notice'
import { REG_RULE } from '@/utils/Constant'
import { useI18n } from 'vue-i18n'
import { googleCaptcha } from '@/utils/captcha'
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()
const maxPasswordLength = ref(16)
const accountMaxLength = ref(50)

const { t, locale } = useI18n()
defineProps({
	modelValue: {
		type: Boolean,
		default: false
	}
})
const emits = defineEmits(['update:modelValue'])
const state = reactive({
	captchaObj: Object,
	verifyInfo: {},
	verifyReady: false,
	checkForgetVerify: false,
	verifyCodeDialog: false,
	accountInfo: {
		countryCode: '',
		loginPword: '',
		mobileNumber: '',
		password: '',
		confirmPassword: ''
	},
	isPhoneAuth: 0,
	isGoogleAuth: 0,
	resetToken: ''
})
const isPhoneNum = computed(() => getIsPhoneStatus(state.accountInfo.mobileNumber))
const accountError = ref('')
watch(locale, () => {
	accountBlur()
})
const accountFocus = () => {
	accountError.value = ''
}
const accountBlur = () => {
	const reg = /^(\d{6,16}|[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,255})$/
	console.log(reg.test(state.accountInfo.mobileNumber))
	if (reg.test(state.accountInfo.mobileNumber)) {
		accountError.value = ''
	} else {
		accountError.value = t('login.text67')
	}
}
// const accountError = computed(() => {
// 	const reg = /^\d+$|^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
// 	return state.accountInfo.mobileNumber
// 		? reg.test(state.accountInfo.mobileNumber)
// 			? ''
// 			: t('login.text67')
// 		: ''
// })
const passwordError = computed(() => {
	// const reg = /^[a-z0-9]+$/i
	return state.accountInfo.password
		? !REG_RULE.PassWord.test(state.accountInfo.password)
			? t('login.text40')
			: ''
		: ''
})
const confirmError = computed(
	() =>
		state.accountInfo.confirmPassword
			? !REG_RULE.PassWord.test(state.accountInfo.confirmPassword)
				? t('login.text40')
				: state.accountInfo.password !== state.accountInfo.confirmPassword
					? t(`my.text105`)
					: ''
			: ''
	// state.accountInfo.password !== state.accountInfo.confirmPassword ? t(`my.text105`) : ''
)
// 大于等于三位且纯数字
const forgetPwsshowCountryCode = computed(() => /^\d{3,}$/.test(state.accountInfo.mobileNumber))
const handleNextStep = async () => {
	//
	if (state.checkForgetVerify) {
		// notice.error(t(`login.text40`))
		if (!REG_RULE.PassWord.test(state.accountInfo.password)) return
		if (state.accountInfo.password !== state.accountInfo.confirmPassword)
			return notice.error(t(`login.text46`))
		// const params = isPhoneNum.value
		//   ? { ...state, areaCode: state.area?.substring(1) }
		//   : {
		//       loginPword: state.password,
		//       token: state.resetToken
		//     }
		const params = {
			loginPword: state.accountInfo.password,
			token: state.resetToken
		}
		await resetPasswordRegAccountThree(params)
		notice.success(t(`login.text47`))
		emits('update:modelValue', false)
	} else {
		googleCaptcha(verifySuccessCallback, 'RESETPASSWORD')
	}
}
const handleSendPhoneCode = async () => {
	await getSMSAuthCode({
		token: state.resetToken,
		operationType: Setting_Send_Code.FORGOTPWD
	})
}

const handleSendEmailCode = async () => {
	await sendEmailVerifyCode({
		token: state.resetToken,
		operationType: Setting_Send_Email_Code.FINDPASSWORD
	})
}
const submitAuthCode = async (code: string) => {
	let params = {
		token: state.resetToken
	}
	if (isPhoneNum.value) {
		params.smsCode = code
	} else {
		params.emailCode = code
	}
	const resetTwoResult = await resetPasswordRegAccountTwo(params)
	if (resetTwoResult) {
		state.checkForgetVerify = true
		state.verifyCodeDialog = false
	}
}
const verifySuccessCallback = async (googleVerify: any) => {
	try {
		const params = isPhoneNum.value
			? {
					countryCode: state.accountInfo.countryCode,
					mobileNumber: state.accountInfo.mobileNumber,
					token: state.resetToken,
					...state.verifyInfo,
					...googleVerify
				}
			: {
					email: state.accountInfo.mobileNumber,
					token: state.resetToken,
					...state.verifyInfo,
					...googleVerify
				}
		const regAccountResult = await resetPasswordRegAccount(params)
		state.isGoogleAuth = Number(regAccountResult.isGoogleAuth)
		state.isPhoneAuth = Number(regAccountResult.isCertificateNumber)
		// userStore.setLoginToken(regAccountResult.token)
		state.resetToken = regAccountResult.token
		state.verifyCodeDialog = true
		if (isPhoneNum.value) {
			await handleSendPhoneCode()
		} else {
			await handleSendEmailCode()
		}
	} catch (error) {
		if (error.code === '10003') {
			googleCaptcha(verifySuccessCallback, 'LOGIN', true)
		} else {
			grecaptcha.enterprise.reset()
		}
	}
}
</script>
