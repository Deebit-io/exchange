<template>
	<div
		v-if="modelValue"
		class="ph:hidden pd:hidden fixed top-[64px] w-full h-[calc(100%-40px)] bg-background-primary z-[9] left-0 flex items-start justify-center overflow-auto pb-[40px]">
		<div class="w-[960px]">
			<h5 class="flex items-center h-[80px] text-style-h-5-700 text-text-tertiary" @click="goBack">
				<base-icon :size="20" name="my/my-identity-arrow-left" class="mr-[16px]"></base-icon>
				{{ localText.backText }}
			</h5>
			<div class="w-full flex items-center justify-center">
				<div
					class="w-[422px] p-[40px] max-w-[960px] border-solid border-[1px] border-border-strong rounded-2xl">
					<h4 class="text-style-h-4-700 text-text-primary">{{ localText.title }}</h4>
					<div class="text-style-medium-400 text-text-warning mt-[8px] mb-[24px]">
						{{ localText.desc }}
					</div>
					<!-- 原邮箱验证 -->
					<div v-if="needEmailVerify" class="mt-[24px]">
						<div class="text-style-medium-400 text-text-primary">
							{{ needNewEmailVerify ? t(`login.text48`) : t(`login.text61`) }}
						</div>
						<h5 class="text-style-h-5-700 text-text-primary">
							{{ oldEmail || userStore.traderInfo.email }}
						</h5>
						<div class="mt-[24px]">
							<input-code
								:title="needNewEmailVerify ? t(`login.text52`) : t(`login.text53`)"
								send-title=" "
								:clear="originEmailClear"
								:no-need-start-count-down="false"
								@resend="resendOriginEmailCode"
								@complete="handleOriginEmailCodeConfirm"></input-code>
						</div>
					</div>
					<!-- 新邮箱验证 -->
					<div v-if="needNewEmailVerify" class="mt-[24px]">
						<div class="text-style-medium-400 text-text-primary">
							{{ needEmailVerify ? t(`login.text49`) : t(`login.text61`) }}
						</div>
						<h5 class="text-style-h-5-700 text-text-primary flex">
							<base-input
								class="flex-1"
								:search="false"
								:error="newEmailError"
								:style="{ width: '100%' }"
								v-model="state.newEmail"
								type="text"></base-input>
						</h5>
						<div class="mt-[24px]">
							<input-code
								:title="t(`login.text53`)"
								send-title=" "
								:clear="newEmailClear"
								:need-right-title="!!state.newEmail"
								:no-need-start-count-down="false"
								@resend="resendNewEmailCode"
								@complete="handleNewEmailCodeConfirm"></input-code>
						</div>
					</div>
					<!-- 原手机验证 -->
					<div v-if="needMobileVerify" class="mt-[24px]">
						<div class="text-style-medium-400 text-text-primary">
							{{ needNewMobileVerify ? t(`login.text50`) : t(`login.text62`) }}
						</div>
						<h5 class="text-style-h-5-700 text-text-primary">
							{{
								oldMobile ||
								userStore.traderInfo.countryCode + ' ' + userStore.traderInfo.mobileNumber
							}}
						</h5>
						<div class="mt-[24px]">
							<input-code
								:title="needNewMobileVerify ? t(`login.text54`) : t(`login.text63`)"
								send-title=" "
								:clear="originMobileClear"
								:no-need-start-count-down="false"
								@resend="resendOriginMobileCode"
								@complete="handleOriginMobileCodeConfirm"></input-code>
						</div>
					</div>
					<!-- 新手机验证 -->
					<div v-if="needNewMobileVerify" class="mt-[24px]">
						<div class="text-style-medium-400 text-text-primary">
							{{ needMobileVerify ? t(`login.text51`) : t(`my.text65`) }}
						</div>
						<h5 class="text-style-h-5-700 text-text-primary flex items-center justify-between">
							<country-select
								v-show="showCountryCode"
								class="mr-2"
								:display-key="'id'"
								popup-width="340px"
								v-model="state.newCountryCode"></country-select>
							<base-input
								class="flex-1"
								:search="false"
								input-class=""
								:style="{ width: '100%' }"
								:error="newMobileError"
								v-model="state.newMobileNumber"
								type="text"></base-input>
						</h5>
						<div class="mt-[24px]">
							<input-code
								:title="needMobileVerify ? t('login.text55') : t(`login.text63`)"
								send-title=" "
								:clear="newMobileClear"
								:need-right-title="!!state.newMobileNumber"
								:no-need-start-count-down="false"
								@resend="resendNewMobileCode"
								@complete="handleNewMobileCodeConfirm"></input-code>
						</div>
					</div>
					<!-- 谷歌验证 -->
					<div v-if="needGoogleVerify" class="mt-[24px]">
						<div class="mt-[24px]">
							<input-code
								:title="t(`login.text56`)"
								send-title=" "
								:clear="googleClear"
								:need-paste="true"
								:need-right-title="false"
								@complete="handleGoogleCodeConfirm"></input-code>
						</div>
					</div>
					<div id="html_element" />
					<Button
						class="w-[340px] h-[40px] mt-[24px] hover:bg-function-active hover:bg-function-brand-hover"
						:class="isDisabled ? 'bg-function-disabled' : 'bg-function-brand'"
						:disabled="isDisabled"
						@click="submit">
						<div
							class="text-style-medium-500"
							:class="isDisabled ? 'text-text-disabled' : 'text-always-white'">
							{{ localText.submitText }}
						</div>
					</Button>
				</div>
			</div>
		</div>
	</div>
	<!-- 手机视窗 -->
	<div
		v-if="modelValue"
		class="web:hidden top-[64px] w-full h-[calc(100%-40px)] bg-background-primary left-0 flex items-start justify-center overflow-auto pb-[40px]">
		<div class="w-full">
			<div
				class="flex items-center px-[16px] h-[46px] text-style-body-700 text-text-primary border-b border-border-gutter"
				@click="goBack">
				<base-icon :size="20" name="my/my-identity-arrow-left" class="mr-[10px]"></base-icon>
				{{ localText.backText }}
			</div>
			<div class="w-full px-[16px]">
				<div class="pb-[16px] pt-[24px]">
					<h5 class="text-style-h-6-700 text-text-primary">{{ localText.title }}</h5>
					<div class="text-style-medium-400 text-text-warning mt-[8px]">{{ localText.desc }}</div>
				</div>
				<!-- 原邮箱验证 -->
				<div v-if="needEmailVerify" class="w-full mt-[16px]">
					<div class="text-style-medium-400 text-text-primary">
						{{ needNewEmailVerify ? t(`login.text48`) : t(`login.text61`) }}
					</div>
					<h5 class="text-style-h-5-700 text-text-primary">
						{{ oldEmail || userStore.traderInfo.email }}
					</h5>
					<div class="w-full mt-[24px]">
						<input-code
							:title="needNewEmailVerify ? t(`login.text52`) : t(`login.text53`)"
							send-title=" "
							:no-need-start-count-down="false"
							@resend="resendOriginEmailCode"
							@complete="handleOriginEmailCodeConfirm"></input-code>
					</div>
				</div>
				<!-- 新邮箱验证 -->
				<div v-if="needNewEmailVerify" class="w-full mt-[24px]">
					<div class="text-style-medium-400 text-text-primary">
						{{ needEmailVerify ? t(`login.text49`) : t(`login.text61`) }}
					</div>
					<h5 class="text-style-h-5-700 text-text-primary flex">
						<base-input
							class="flex-1"
							:search="false"
							:error="newEmailError"
							:style="{ width: '100%' }"
							v-model="state.newEmail"
							type="text"></base-input>
					</h5>
					<div class="mt-[24px]">
						<input-code
							:title="t(`login.text53`)"
							send-title=" "
							:need-right-title="!!state.newEmail"
							:no-need-start-count-down="false"
							@resend="resendNewEmailCode"
							@complete="handleNewEmailCodeConfirm"></input-code>
					</div>
				</div>
				<!-- 原手机验证 -->
				<div v-if="needMobileVerify" class="mt-[16px]">
					<div v-if="needNewMobileVerify">
						<div class="text-style-medium-400 text-text-primary">
							{{ needNewMobileVerify ? t(`login.text50`) : t(`login.text62`) }}
						</div>
						<h5 class="text-style-h-5-700 text-text-primary">
							{{ oldMobile || userStore.traderInfo.mobileNumber }}
						</h5>
					</div>
					<div class="mt-[24px]">
						<input-code
							:title="needNewMobileVerify ? t(`login.text54`) : t(`login.text63`)"
							send-title=""
							:send-target="oldMobile || userStore.traderInfo.mobileNumber"
							:no-need-start-count-down="false"
							@resend="resendOriginMobileCode"
							@complete="handleOriginMobileCodeConfirm"></input-code>
					</div>
				</div>
				<!-- 新手机验证 -->
				<div v-if="needNewMobileVerify" class="mt-[24px]">
					<div class="text-style-medium-400 text-text-primary">
						{{ needMobileVerify ? t(`login.text51`) : t(`my.text65`) }}
					</div>
					<h5 class="text-style-h-5-700 text-text-primary flex items-center justify-between">
						<country-select
							v-show="showCountryCode"
							class="mr-2"
							:display-key="'id'"
							popup-width="340px"
							v-model="state.newCountryCode"></country-select>
						<base-input
							class="flex-1"
							:search="false"
							input-class=""
							:style="{ width: '100%' }"
							:error="newMobileError"
							v-model="state.newMobileNumber"
							type="text"></base-input>
					</h5>
					<div class="mt-[24px]">
						<input-code
							:title="needMobileVerify ? t('login.text55') : t(`login.text63`)"
							send-title=""
							:need-right-title="!!state.newMobileNumber"
							:no-need-start-count-down="false"
							@resend="resendNewMobileCode"
							@complete="handleNewMobileCodeConfirm"></input-code>
					</div>
				</div>
				<!-- 谷歌验证 -->
				<div v-if="needGoogleVerify" class="mt-[24px]">
					<div class="mt-[24px]">
						<input-code
							:title="t(`login.text56`)"
							send-title=" "
							:need-paste="true"
							:need-right-title="false"
							@complete="handleGoogleCodeConfirm"></input-code>
					</div>
				</div>
				<div id="html_element" />
				<Button
					class="w-full h-[40px] mt-[24px] py-[10px] text-[14px] active:bg-function-brand-active"
					:class="isDisabled ? 'bg-function-disabled' : 'bg-function-brand'"
					:disabled="isDisabled"
					@click="submit">
					<div
						class="!text-style-medium-500"
						:class="isDisabled ? 'text-text-disabled' : 'text-always-black'">
						{{ localText.submitText }}
					</div>
				</Button>
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import BaseIcon from 'base/icon/index.vue'
import Button from '@/components/base/button/index.vue'
import InputCode from '@/components/base/input-code/index.vue'
import BaseInput from '@/components/base/input/index.vue'
import CountrySelect from '@/components/common/country-select/country-select.vue'
import { getEmailCode, getSMSAuthCode } from '@/api/user'
import { useUserStore } from '@/store/modules/user'
import { computed, reactive, onMounted, watch, defineExpose, ref } from 'vue'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import notice from '../base/notice'
import { getCaptchaResponse } from '@/utils/captcha'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

const router = useRouter()
const { locale, t } = useI18n()

const userStore = useUserStore()
const props = defineProps({
	modelValue: {
		type: Boolean,
		default: false
	},
	backText: {
		type: String,
		default: ''
	},
	title: {
		type: String,
		default: ''
	},
	desc: {
		type: String,
		default: ''
	},
	oldEmail: {
		type: String,
		default: ''
	},
	oldMobile: {
		type: String,
		default: ''
	},
	emailOperationType: {
		type: String,
		default: ''
	},
	phoneOperationType: {
		type: String,
		default: ''
	},
	newPhoneOperationType: {
		type: String,
		default: ''
	},
	needEmailVerify: {
		type: Boolean,
		default: false
	},
	needNewEmailVerify: {
		type: Boolean,
		default: false
	},
	needMobileVerify: {
		type: Boolean,
		default: false
	},
	needNewMobileVerify: {
		type: Boolean,
		default: false
	},
	needGoogleVerify: {
		type: Boolean,
		default: false
	},
	token: {
		type: String,
		default: ''
	},
	submitText: {
		type: String,
		default: ''
	}
})
const originMobileClear = ref(false)
const newMobileClear = ref(false)
const originEmailClear = ref(false)
const newEmailClear = ref(false)
const googleClear = ref(false)
const state = reactive({
	newMobileNumber: '',
	newCountryCode: '',
	originMobileCode: '',
	newMobileCode: '',
	originEmailCode: '',
	newEmailCode: '',
	googleCode: '',
	newEmail: '',
	captchaInfo: {}
})
const resetFormData = () => {
	originMobileClear.value = true
	newMobileClear.value = true
	originEmailClear.value = true
	googleClear.value = true
	newEmailClear.value = true
	state.newMobileNumber = ''
	state.newCountryCode = ''
	state.newMobileCode = ''
	state.originMobileCode = ''
	state.originEmailCode = ''
	state.newEmailCode = ''
	state.googleCode = ''
	state.newEmail = ''
}
const requestDone = ref(false)
const resetCode = () => {
	originMobileClear.value = false
	newMobileClear.value = false
	googleClear.value = false
	originEmailClear.value = false
	newEmailClear.value = false
}
const emits = defineEmits(['update:modelValue', 'submitClick'])
// 大于等于三位且纯数字
const showCountryCode = computed(() => /^\d{3,}$/.test(state.newMobileNumber))
const newMobileError = computed(() => {
	const reg = /^\d+$/
	return state.newMobileNumber ? (reg.test(state.newMobileNumber) ? '' : t('login.text37')) : ''
})
const newEmailError = computed(() => {
	const reg = /\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*/
	return state.newEmail ? (reg.test(state.newEmail) ? '' : t('login.text36')) : ''
})
const goBack = () => {
	useAppStore().setIsScroll(true)
	resetFormData()
	emits('update:modelValue', false)
}
const sendEmailCode = (email?: string) => {
	const params = {
		operationType: props.emailOperationType,
		token: props.token,
		email: email,
		...state.captchaInfo
	}
	void getEmailCode(params)
}
const sendMobileCode = (mobileNumber?: string, countryCode?: string, type?: string) => {
	const params = {
		operationType: type || props.phoneOperationType,
		mobile: mobileNumber,
		countryCode: countryCode,
		token: props.token,
		...state.captchaInfo
	}
	void getSMSAuthCode(params)
}
// 重新发送原邮箱验证码
const resendOriginEmailCode = () => {
	//
	resetCode()
	sendEmailCode()
}
// 重新发送原手机验证码
const resendOriginMobileCode = () => {
	//
	resetCode()
	sendMobileCode()
}
// 重新发送新邮箱验证码
const resendNewEmailCode = () => {
	//
	if (!state.newEmail) return notice.error(t('utils.txt14'))
	resetCode()
	sendEmailCode(state.newEmail)
}
// 重新发送新手机验证码
const resendNewMobileCode = () => {
	//
	resetCode()
	sendMobileCode(state.newMobileNumber, state.newCountryCode, props.newPhoneOperationType)
}

const handleOriginEmailCodeConfirm = (code: string) => {
	//
	state.originEmailCode = code
}
const handleNewEmailCodeConfirm = (code: string) => {
	//
	state.newEmailCode = code
}
const handleNewMobileCodeConfirm = (code: string) => {
	//
	state.newMobileCode = code
}
const handleOriginMobileCodeConfirm = (code: string) => {
	//
	state.originMobileCode = code
}
const handleGoogleCodeConfirm = (code: string) => {
	//
	state.googleCode = code
}
const handleRespone = (success: Boolean, err?: string) => {
	if (success) {
		console.log('success')
		resetFormData()
		setTimeout(() => {
			resetCode()
		}, 500)
	} else {
		console.log('fail', err)
	}
	requestDone.value = false
}
defineExpose({ handleRespone })
const submit = () => {
	//
	if (!requestDone.value) {
		requestDone.value = true
		emits('submitClick', state)
		emits('update:modelValue', false)
	}
}

const localText = ref({
	backText: t(`login.text57`),
	title: t(`login.text58`),
	desc: t(`login.text59`),
	submitText: t(`login.text44`)
})
const syncDefaultProps = () => {
	localText.value.backText = props.backText || t(`login.text57`)
	localText.value.title = props.title || t(`login.text58`)
	localText.value.desc = props.desc || t(`login.text59`)
	localText.value.submitText = props.submitText || t(`login.text44`)
}

const isDisabled = computed(() => {
	return (
		(props.needEmailVerify && !state.originEmailCode) ||
		(props.needGoogleVerify && !state.googleCode) ||
		(props.needMobileVerify && !state.originMobileCode) ||
		(props.needNewEmailVerify && (!state.newEmail || !state.newEmailCode)) ||
		(props.needNewMobileVerify && (!state.newMobileNumber || !state.newMobileCode)) ||
		!!newMobileError.value ||
		!!newEmailError.value ||
		requestDone.value
	)
})

watch(
	[() => locale.value, props.backText, props.title, props.desc, props.submitText],
	() => syncDefaultProps(),
	{
		immediate: true
	}
)

onMounted(async () => {
	syncDefaultProps()
	// state.captchaInfo = await getCaptchaResponse(false, 'VERIFY')
})
</script>
