<template>
	<div
		v-if="modelValue"
		class="ph:hidden pd:hidden fixed top-[64px] w-full h-[calc(100%-40px)] bg-background-primary z-[999] left-0 flex items-start justify-center overflow-auto pb-[40px]">
		<div class="w-[960px]">
			<h5 class="flex items-center h-[80px] text-style-h-5-700 text-text-tertiary" @click="goBack">
				<base-icon :size="20" name="my/my-identity-arrow-left" class="mr-[16px]"></base-icon>
				{{ t(`login.text57`) }}
			</h5>
			<div class="w-full flex items-center justify-center">
				<div
					class="w-[422px] p-[40px] max-w-[960px] border-solid border-[1px] border-border-strong rounded-2xl">
					<h4 class="text-style-h-4-700 text-text-primary">{{ titleDefault }}</h4>
					<div class="text-style-medium-400 text-text-warning mt-[8px] mb-[24px]">
						{{ descDefault }}
					</div>
					<div class="mt-[24px]">
						<div class="mt-6">
							<base-input
								v-model="state.oldPwd"
								type="password"
								:style="{ width: '100%' }"
								:title="t(`my.text103`)"
								:search="false"
								:error="oldPwdError"
								:maxlength="maxPasswordLength"
								title-class="text-style-medium-400"
								@update:blur="checkPwd"
								tip=""></base-input>
						</div>
						<div class="mt-6">
							<base-input
								v-model="state.password"
								type="password"
								:style="{ width: '100%' }"
								:title="t(`login.text3`)"
								:maxlength="maxPasswordLength"
								:search="false"
								:error="passwordError"
								title-class="text-style-medium-400"
								tip=""></base-input>
						</div>
						<div class="mt-6">
							<base-input
								v-model="state.confirmPassword"
								type="password"
								:style="{ width: '100%' }"
								:title="t(`login.text23`)"
								:maxlength="maxPasswordLength"
								:search="false"
								:error="confirmError"
								title-class="text-style-medium-400"
								tip=""></base-input>
						</div>
					</div>
					<!-- 手机验证 -->
					<div class="mt-[24px]" v-if="isPhoneAuth">
						<div class="mt-[24px]">
							<input-code
								:title="t(`my.text104`)"
								:send-target="
									`${userStore.traderInfo.countryCode}` +
									' ' +
									`${userStore.traderInfo.mobileNumber}`
								"
								send-title=""
								:no-need-start-count-down="false"
								@resend="resendNewMobileCode"
								@complete="handleNewMobileCodeConfirm"></input-code>
						</div>
					</div>
					<!-- 谷歌验证 -->
					<div class="mt-[24px]" v-if="isGoogleAuth">
						<div class="mt-[24px]">
							<input-code
								:title="t(`login.text56`)"
								send-title=""
								:need-right-title="false"
								:need-paste="true"
								@complete="handleGoogleCodeConfirm"></input-code>
						</div>
					</div>
					<Button
						class="w-[340px] mt-[24px] hover:bg-function-brand-hover"
						:class="
							submitDisabled
								? 'bg-background-disabled text-text-deisabled'
								: 'bg-function-brand text-link-default'
						"
						:disabled="submitDisabled"
						@click="submit">
						<div class="text-style-medium-500 text-always-white">{{ t(`login.text44`) }}</div>
					</Button>
				</div>
			</div>
		</div>
	</div>
	<!-- 手机视窗  -->
	<div
		v-if="modelValue"
		class="web:hidden fixed top-[64px] w-full h-[calc(100%-40px)] bg-background-primary z-[999] left-0 overflow-auto pb-[40px]">
		<div class="w-full">
			<div
				class="flex items-center h-[46px] px-[16px] text-style-body-700 text-text-primary border-b border-border-gutter"
				@click="goBack">
				<base-icon :size="20" name="my/my-identity-arrow-left" class="mr-[10px]"></base-icon>
				{{ t(`login.text57`) }}
			</div>
			<div class="w-full flex items-center justify-center px-[16px]">
				<div class="w-full py-[24px]">
					<div class="text-style-h-6-700 text-text-primary">{{ titleDefault }}</div>
					<div class="text-style-medium-400 text-text-warning mt-[8px] mb-[16px]">
						{{ descDefault }}
					</div>
					<div class="mt-[24px]">
						<div class="mt-6">
							<base-input
								v-model="state.oldPwd"
								type="password"
								:style="{ width: '100%' }"
								:title="t(`my.text103`)"
								:maxlength="maxPasswordLength"
								:search="false"
								:error="oldPwdError"
								title-class="text-style-medium-400"
								@update:blur="checkPwd"
								tip=""></base-input>
						</div>
						<div class="mt-6">
							<base-input
								v-model="state.password"
								type="password"
								:style="{ width: '100%' }"
								:title="t(`login.text3`)"
								:maxlength="maxPasswordLength"
								:search="false"
								:error="passwordError"
								title-class="text-style-medium-400"
								tip=""></base-input>
						</div>
						<div class="mt-6">
							<base-input
								v-model="state.confirmPassword"
								type="password"
								:style="{ width: '100%' }"
								:title="t(`login.text23`)"
								:maxlength="maxPasswordLength"
								:search="false"
								:error="confirmError"
								title-class="text-style-medium-400"
								tip=""></base-input>
						</div>
					</div>
					<!-- 手机验证 -->
					<div class="mt-[24px]" v-if="isPhoneAuth">
						<div class="mt-[24px]">
							<input-code
								:title="t(`my.text104`)"
								:send-target="userStore.traderInfo.mobileNumber"
								send-title=""
								:no-need-start-count-down="false"
								@resend="resendNewMobileCode"
								@complete="handleNewMobileCodeConfirm"></input-code>
						</div>
					</div>
					<!-- 谷歌验证 -->
					<div class="mt-[24px]" v-if="isGoogleAuth">
						<div class="mt-[24px]">
							<input-code
								:title="t(`login.text56`)"
								send-title=""
								:need-right-title="false"
								:need-paste="true"
								@complete="handleGoogleCodeConfirm"></input-code>
						</div>
					</div>
					<Button
						class="w-full mt-[24px] h-[40px]"
						:class="
							submitDisabled
								? 'bg-background-disabled text-text-disabled'
								: 'bg-function-brand text-always-black'
						"
						:disabled="submitDisabled"
						@click="submit">
						<div class="text-style-medium-500">{{ t(`login.text44`) }}</div>
					</Button>
				</div>
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import BaseIcon from 'base/icon/index.vue'
import Button from '@/components/base/button/index.vue'
import InputCode from '@/components/base/input-code/index.vue'
import BaseInput from '@/components/base/input/index.vue'
import { changePassword, checkOldPassword } from '@/api/settings'
import { computed, reactive, ref } from 'vue'
import { useUserStore } from '@/store/modules/user'
import { getSMSAuthCode } from '@/api/user'
import notice from '@/components/base/notice'
import { REG_RULE } from '@/utils/Constant'
import { useI18n } from 'vue-i18n'
const maxPasswordLength = ref(16) // 密码最大长度
const { t } = useI18n()
const userStore = useUserStore()
const props = defineProps({
	modelValue: {
		type: Boolean,
		default: false
	},
	title: {
		type: String
		// default: ''
	},
	desc: {
		type: String
		// default: ''
	}
})
let titleDefault = computed(() => {
	return props.title || t(`my.text109`)
})
let descDefault = computed(() => {
	return props.desc || t(`my.text110`)
})
const state = reactive({
	oldPwd: '',
	password: '',
	confirmPassword: '',
	emailCode: '',
	mobileCode: '',
	googleCode: '',
	oldError: '',
	onQuery: false
})
const submitDisabled = computed(() => {
	return (
		!state.oldPwd ||
		!state.password ||
		state.password !== state.confirmPassword ||
		oldPwdError.value ||
		passwordError.value ||
		(isPhoneAuth.value && !state.mobileCode) ||
		(isGoogleAuth.value && !state.googleCode) ||
		state.onQuery
	)
})
const oldPwdError = computed(() => {
	// const reg = /^[a-z0-9]+$/i
	// return state.oldError
	// 	? state.oldError
	// 	: state.oldPwd
	// 		? !reg.test(state.oldPwd)
	// 			? t('my.oldPwdError')
	// 			: ''
	// 		: ''
	return ''
})
const passwordError = computed(() => {
	// const reg = /^[a-z0-9]+$/i
	return state.password ? (!REG_RULE.PassWord.test(state.password) ? t('my.oldPwdError') : '') : ''
})
const emits = defineEmits(['update:modelValue', 'showSuccess'])
const isPhoneAuth = computed(() => userStore.traderInfo.isOpenMobileCheck)
const isGoogleAuth = computed(() => userStore.traderInfo.googleStatus)
const goBack = () => {
	state.oldPwd = ''
	state.password = ''
	state.confirmPassword = ''
	emits('update:modelValue', false)
}
const confirmError = computed(
	() =>
		state.confirmPassword
			? !REG_RULE.PassWord.test(state.confirmPassword)
				? t('my.oldPwdError')
				: state.password !== state.confirmPassword
					? t(`my.text105`)
					: ''
			: ''
	// state.password !== state.confirmPassword ? t(`my.text105`) : ''
)
const checkPwd = async () => {
	console.log(state.oldPwd)
	if (!state.oldPwd) return
	// try {
	await checkOldPassword({
		loginPword: state.oldPwd
	}).then((res) => {
		if (res.succ === true) {
			state.oldError = ''
		} else {
			state.oldError = t(`my.text106`)
		}
	})
	// } catch (error) {
	// }
}
// 重新发送新手机验证码
const resendNewMobileCode = () => {
	//
	const params = {
		operationType: '5'
	}
	void getSMSAuthCode(params)
}
const handleNewMobileCodeConfirm = (code: string) => {
	//
	state.mobileCode = code
}
const handleGoogleCodeConfirm = (code: string) => {
	state.googleCode = code
}
const submit = async () => {
	//
	// await SETTINGS_API.resetPasswordHtttp({ ...state })
	if (!state.onQuery) {
		state.onQuery = true
		const { mobileCode, googleCode } = state

		if (isPhoneAuth.value && !mobileCode) return notice.error(t(`my.text107`))
		if (isGoogleAuth.value && !googleCode) return notice.error(t(`login.text8`))
		const params = {
			smsAuthCode: mobileCode,
			googleCode: googleCode,
			loginPword: state.oldPwd,
			newLoginPword: state.password
		}

		try {
			await changePassword(params)
			emits('showSuccess')
			goBack()
			setTimeout(() => {
				userStore.logOut()
			}, 1000)
		} catch (error) {
			console.log('change Password Fail', error)
		}
		state.onQuery = false
	}
}
</script>
