<template>
	<div
		v-if="modelValue"
		class="fixed top-[64px] w-full h-[calc(100%-40px)] bg-background-primary z-[999] left-0 flex items-start justify-center overflow-auto pb-[40px]">
		<div class="w-[960px]">
			<div class="flex items-center h-[80px] text-style-h5-700 text-text-tertiary" @click="goBack">
				<base-icon :size="20" name="my/my-identity-arrow-left" class="mr-[16px]"></base-icon>
				{{ t(`login.text57`) }}
			</div>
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
						class="w-[340px] mt-[24px]"
						:class="
							submitDisabled
								? 'bg-background-disabled text-text-deisabled'
								: 'bg-function-brand text-link-default'
						"
						:disabled="submitDisabled"
						@click="submit">
						<div class="text-style-medium-500 text-always-black">{{ t(`login.text44`) }}</div>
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
import { computed, reactive } from 'vue'
import { useUserStore } from '@/store/modules/user'
import { getSMSAuthCode } from '@/api/user'
import notice from '@/components/base/notice'
import { useI18n } from 'vue-i18n'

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
	oldError: ''
})
const submitDisabled = computed(() => {
	return (
		!state.oldPwd ||
		!state.password ||
		state.password !== state.confirmPassword ||
		oldPwdError.value ||
		passwordError.value ||
		(isPhoneAuth.value && !state.mobileCode) ||
		(isGoogleAuth.value && !state.googleCode)
	)
})
const oldPwdError = computed(() => {
	const reg = /^[a-z0-9]+$/i
	return state.oldError
		? state.oldError
		: state.oldPwd
			? !reg.test(state.oldPwd)
				? t('my.oldPwdError')
				: ''
			: ''
})
const passwordError = computed(() => {
	const reg = /^[a-z0-9]+$/i
	return state.password ? (!reg.test(state.password) ? t('my.oldPwdError') : '') : ''
})
const emits = defineEmits(['update:modelValue'])
const isPhoneAuth = computed(() => userStore.traderInfo.isOpenMobileCheck)
const isGoogleAuth = computed(() => userStore.traderInfo.googleStatus)
const goBack = () => {
	emits('update:modelValue', false)
}
const confirmError = computed(() =>
	state.password !== state.confirmPassword ? t(`my.text105`) : ''
)
const checkPwd = async () => {
	try {
		await checkOldPassword({
			loginPword: state.oldPwd
		})
		state.oldError = ''
	} catch (error) {
		state.oldError = t(`my.text106`)
	}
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
	const { mobileCode, googleCode } = state

	if (isPhoneAuth.value && !mobileCode) return notice.error(t(`my.text107`))
	if (isGoogleAuth.value && !googleCode) return notice.error(t(`login.text8`))
	const params = {
		smsAuthCode: mobileCode,
		googleCode: googleCode,
		loginPword: state.oldPwd,
		newLoginPword: state.password
	}
	await changePassword(params)
	notice.success(t(`my.text108`))
	goBack()
	setTimeout(() => {
		userStore.logOut()
	}, 1000)
}
</script>
