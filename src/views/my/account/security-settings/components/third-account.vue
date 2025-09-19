<template>
	<div
		v-if="modelValue"
		class="ph:hidden pd:hidden fixed top-[64px] w-full h-[calc(100%-40px)] bg-background-primary z-[9] left-0 flex items-start justify-center overflow-auto pb-[40px]">
		<div class="w-[960px]">
			<h5 class="flex items-center h-[80px] text-style-h-5-700 text-text-tertiary" @click="goBack">
				<base-icon :size="20" name="my/my-identity-arrow-left" class="mr-[16px]"></base-icon>
				{{ t('login.text57') }}
			</h5>
			<div class="w-full flex items-center justify-center">
				<div
					class="w-[422px] p-[40px] max-w-[960px] border-solid border-[1px] border-border-strong rounded-2xl">
					<h4 class="text-style-h-4-700 text-text-primary">{{ t('login.text76') }}</h4>
					<div class="text-style-medium-400 text-text-tertiary mt-[8px] mb-[24px]">
						{{ t('login.text77') }}
					</div>
					<div class="flex items-center justify-center">
						<base-icon
							:size="21"
							:class="
								theme.value === 'dark'
									? 'text-background-inverse-primary mr-4'
									: 'text-text-primary mr-4'
							"
							name="my/apple"></base-icon>
						<div class="flex-1">
							<div class="text-style-medium-400 text-text-primary">Apple ID</div>
							<div class="text-style-small-400 text-text-tertiary">
								{{ maskEmail(state.appleAccount) || t('login.text78') }}
							</div>
						</div>
						<div
							v-if="!state.appleAccount"
							class="w-auto min-w-[62px] bg-background-tertiary rounded-[4px] cursor-pointer text-style-medium-500 text-text-primary py-[6px] px-[10px]"
							@click="handleBindAppleAccount">
							{{ t('login.text79') }}
						</div>
						<div
							v-else
							class="w-auto min-w-[62px] cursor-pointer text-style-medium-500 text-link-default py-[6px] px-[10px]"
							@click="handleUnbindAppleAccount">
							{{ t('login.text80') }}
						</div>
					</div>

					<div class="flex items-center justify-center mt-10">
						<img class="w-[21px] h-[21px] mr-4" src="@/assets/img/login/google.png" />
						<div class="flex-1">
							<div class="text-style-medium-400 text-text-primary">Google</div>
							<div class="text-style-small-400 text-text-tertiary">
								{{ maskEmail(state.googleAccount) || t('login.text78') }}
							</div>
						</div>
						<div
							v-if="!state.googleAccount"
							class="w-auto min-w-[62px] bg-background-tertiary rounded-[4px] cursor-pointer text-style-medium-500 text-text-primary py-[6px] px-[10px]"
							@click="handleBindGoogleAccount">
							{{ t('login.text79') }}
						</div>
						<div
							v-else
							class="w-auto min-w-[62px] cursor-pointer text-style-medium-500 text-link-default py-[6px] px-[10px]"
							@click="handleUnbindGoogleAccount">
							{{ t('login.text80') }}
						</div>
					</div>

					<!-- <div class="flex items-center justify-center mt-10">
						<img class="w-[21px] h-[21px] mr-4" src="@/assets/img/login/tg.png" />
						<div class="flex-1">
							<div class="text-style-medium-400 text-text-primary">Telegram</div>
							<div class="text-style-small-400 text-text-tertiary">
								{{ state.telegramAccount ? '' : t('login.text78') }}
							</div>
						</div>
						<div
							v-if="!state.telegramAccount"
							class="w-auto min-w-[62px] bg-background-tertiary rounded-[4px] cursor-pointer text-style-medium-500 text-text-primary py-[6px] px-[10px]"
							@click="handleBindTelegramAccount">
							{{ t('login.text79') }}
						</div>
						<div
							v-else
							class="w-auto min-w-[62px] cursor-pointer text-style-medium-500 text-link-default py-[6px] px-[10px]"
							@click="handleUnbindTelegramAccount">
							{{ t('login.text80') }}
						</div>
					</div> -->
				</div>
			</div>
		</div>
	</div>
	<!-- 手机视窗 -->
	<div
		v-if="modelValue"
		class="web:hidden absolute top-[64px] left-0 w-full bg-background-primary z-[9]">
		<div class="w-full h-full">
			<div
				class="flex items-center px-[16px] h-[46px] text-style-body-700 text-text-primary border-b border-border-gutter"
				@click="goBack">
				<base-icon :size="20" name="my/my-identity-arrow-left" class="mr-[10px]"></base-icon>
				{{ t('login.text57') }}
			</div>
			<div class="w-full px-[16px]">
				<div class="w-full pt-[24px]">
					<h6 class="text-style-h-6-700 text-text-primary">{{ t('login.text76') }}</h6>
					<div class="text-style-medium-400 text-text-tertiary mt-[8px] mb-[32px]">
						{{ t('login.text77') }}
					</div>
					<div class="flex items-center justify-center">
						<base-icon
							:size="20"
							:class="
								theme.value === 'dark'
									? 'text-background-inverse-primary mr-4'
									: 'text-text-primary mr-4'
							"
							name="my/apple"></base-icon>
						<div class="flex-1">
							<div class="text-style-medium-400 text-text-primary">Apple ID</div>
							<div class="text-style-small-400 text-text-tertiary">
								{{ maskEmail(state.appleAccount) || t('login.text78') }}
							</div>
						</div>
						<div
							v-if="!state.appleAccount"
							class="w-auto min-w-[62px] bg-background-tertiary rounded-[4px] cursor-pointer text-style-medium-500 text-text-primary py-[6px] px-[10px]"
							@click="handleBindAppleAccount">
							{{ t('login.text79') }}
						</div>
						<div
							v-else
							class="w-auto min-w-[62px] cursor-pointer text-style-medium-500 text-link-default py-[6px] px-[10px]"
							@click="handleUnbindAppleAccount">
							{{ t('login.text80') }}
						</div>
					</div>

					<div class="flex items-center justify-center mt-10">
						<img class="w-[21px] h-[21px] mr-4" src="@/assets/img/login/google.png" />
						<div class="flex-1">
							<div class="text-style-medium-400 text-text-primary">Google</div>
							<div class="text-style-small-400 text-text-tertiary">
								{{ maskEmail(state.googleAccount) || t('login.text78') }}
							</div>
						</div>
						<div
							v-if="!state.googleAccount"
							class="w-auto min-w-[62px] bg-background-tertiary rounded-[4px] cursor-pointer text-style-medium-500 text-text-primary py-[6px] px-[10px]"
							@click="handleBindGoogleAccount">
							{{ t('login.text79') }}
						</div>
						<div
							v-else
							class="w-auto min-w-[62px] cursor-pointer text-style-medium-500 text-link-default py-[6px] px-[10px]"
							@click="handleUnbindGoogleAccount">
							{{ t('login.text80') }}
						</div>
					</div>

					<!-- <div class="flex items-center justify-center mt-10">
						<img class="w-[21px] h-[21px] mr-4" src="@/assets/img/login/tg.png" />
						<div class="flex-1">
							<div class="text-style-medium-400 text-text-primary">Telegram</div>
							<div class="text-style-small-400 text-text-tertiary">
								{{ maskPhoneNum(state.telegramAccount) || t('login.text78') }}
							</div>
						</div>
						<div
							v-if="!state.telegramAccount"
							class="w-auto min-w-[62px] bg-background-tertiary rounded-[4px] cursor-pointer text-style-medium-500 text-text-primary py-[6px] px-[10px]"
							@click="handleBindTelegramAccount">
							{{ t('login.text79') }}
						</div>
						<div
							v-else
							class="w-auto min-w-[62px] cursor-pointer text-style-medium-500 text-link-default py-[6px] px-[10px]"
							@click="handleUnbindTelegramAccount">
							{{ t('login.text80') }}
						</div>
					</div> -->
				</div>
			</div>
		</div>
	</div>
	<base-popup
		:show-footer="false"
		:title="t(`login.text7`)"
		v-model="state.verifyCodeDialog"
		comfirmDisabled>
		<div class="px-4 web:px-6 pb-4 web:pb-6">
			<template v-if="isGoogleAuth">
				<input-code
					@complete="handleConfirmUnbind"
					:need-right-title="false"
					:no-need-count-down="true"
					:need-paste="true"
					send-target=""></input-code>
				<div class="text-style-small-400 text-text-tertiary">{{ t('my.text101') }}</div>
			</template>
			<template v-if="isPhoneAuth">
				<input-code
					@resend="handleSendPhoneCode"
					@complete="handleConfirmUnbind"
					:init-count-down="mobileCountDown"
					:send-target="userInfo.mobileNumber"></input-code>
				<!-- <div class="text-style-small-400 text-text-tertiary">
					{{ t('login.text12') }} {{ maskPhoneNum(userInfo.mobileNumber) }}
				</div> -->
			</template>
			<template v-if="isEmailAuth">
				<input-code
					@resend="handleSendEmailCode"
					@complete="handleConfirmUnbind"
					:init-count-down="emailCountDown"
					:send-target="userInfo.email"></input-code>
				<!-- <div class="text-style-small-400 text-text-tertiary">
					{{ t('login.text12') }} {{ maskEmail(userInfo.email) }}
				</div> -->
			</template>
		</div>
	</base-popup>
	<ChangeAccountModal ref="changeAccountModalRef" @onConfirm="handleConfirmChangeAccount" />
	<BindAccountModal ref="bindAccountModalRef" />
</template>
<script setup lang="ts">
import axios from 'axios'
import { onMounted, reactive, computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/store/modules/theme'
import { UserVerifyType } from '@/enums/user-enum.ts'
import { Setting_Send_Code, Setting_Send_Email_Code } from '@/enums/index'
import { getEmailCode, getSMSAuthCode } from '@/api/user'
import { userAuthBindInfo, userAuthBind, userAuthUnbind, userAuthIsAuth } from '@/api/login'
import ChangeAccountModal from './change-account-modal.vue'
import BindAccountModal from './bind-account-modal.vue'
import { useUserStore } from '@/store/modules/user'
import BasePopup from '@/components/base/popup/index.vue'
import InputCode from '@/components/base/input-code/index.vue'
import BaseIcon from 'base/icon/index.vue'
import { maskEmail, maskPhoneNum } from '@/utils/format'
import {
	GOOGLE_CLIENT_ID,
	GOOGLE_CLIENT_SECRET,
	GOOGLE_TOKEN_URL,
	GOOGLE_INFO_BY_TOKEN_URL,
	APPLE_CLIENT_ID,
	TELEGRAM_BOT_ID,
	AUTH_TYPE
} from '@/constants'

const { t } = useI18n()
const userStore = useUserStore()
const theme = useThemeStore()
const userInfo = computed(() => userStore.traderInfo)

const emits = defineEmits(['update:modelValue', 'submitClick'])
const props = defineProps({
	modelValue: {
		type: Boolean,
		default: false
	}
})

const state = reactive({
	appleAccount: '',
	googleAccount: '',
	telegramAccount: '',

	verifyReady: false,
	verifyCodeDialog: false,

	unbindAuthType: ''
})

const authActive = ref('a')
const isGoogleAuth = ref(false)
const isPhoneAuth = ref(false)
const isEmailAuth = ref(false)
const changeAccountModalRef = ref()
const bindAccountModalRef = ref()

const getUserBindInfo = () => {
	userAuthBindInfo({}).then((res) => {
		console.log('res = ', res)
		state.appleAccount = res?.apple?.userAccount || ''
		state.googleAccount = res?.google?.userAccount || ''
		state.telegramAccount = res?.telegram?.userAccount || ''
	})
}

onMounted(() => {
	getUserBindInfo()
})

// eslint-disable-next-line no-undef
AppleID.auth.init({
	clientId: APPLE_CLIENT_ID, //苹果后台注册的客户端ID
	scope: 'name email', //访问权限
	redirectURI: window.location.href, //登录成后的重定向地址
	// redirectURI: `https://www-dev.tradevert.co:9999`, //登录成后的重定向地址
	// state: '[STATE]', //透传字段
	usePopup: true //Popup方式打开
})

const goBack = () => {
	console.log('goBack')
	emits('update:modelValue', false)
}

const handleUserIsAuth = (data: {
	auth_type: string
	// google三方登录邮箱
	email_auth: string
	// apple三方登录token
	auth_token: string
	// tg三方登录手机
	mobile_auth: string
}) => {
	userAuthIsAuth({
		email_auth: data?.email_auth,
		auth_type: data?.auth_type,
		mobile_auth: data?.mobile_auth
	}).then((res) => {
		console.log('res = ', res)
		const isAuth = res?.isAuth
		// 已经绑定，去弹窗
		if (isAuth === 'true') {
			console.log('已经绑定，去弹窗')
			bindAccountModalRef.value.showModal({
				modalType: 0,
				...data
			})
			// emits('onThirdPartLogin', data)
			return
		}
		// 未绑定,去绑定
		userAuthBind({
			email_auth: data?.email_auth,
			auth_type: data?.auth_type,
			mobile_auth: data?.mobile_auth
		}).then(() => {
			getUserBindInfo()
			bindAccountModalRef.value.showModal({
				modalType: 1,
				...data
			})
		})
	})
}

const getGoogleInfoByToken = (token: string) => {
	axios.get(`${GOOGLE_INFO_BY_TOKEN_URL}${token}`, {}).then((result) => {
		console.log('result = ', result)
		console.log('email = ', result?.data?.email)
		const email = result?.data?.email
		if (email) {
			// handleUserIsAuth(email, AUTH_TYPE.GOOGLE)
			handleUserIsAuth({
				auth_type: AUTH_TYPE.GOOGLE,
				email_auth: email,
				auth_token: '',
				mobile_auth: ''
			})
		}
	})
}

const getGoogleTokenByCode = (code: string) => {
	axios
		.post(GOOGLE_TOKEN_URL, {
			client_id: GOOGLE_CLIENT_ID,
			client_secret: GOOGLE_CLIENT_SECRET,
			code: code,
			grant_type: 'authorization_code',
			// 域名+端口
			// redirect_uri: 'http://localhost:9999'
			redirect_uri: window.location.origin
		})
		.then((res) => {
			console.log('res = ', res)
			const access_token = res?.data?.access_token
			console.log('access_token = ', access_token)
			getGoogleInfoByToken(access_token)
		})
}

//监听登陆回调
const appleIDSignInOnSuccess = (data: any) => {
	console.log('appleIDSignInOnSuccess')
	//解析token的用户信息，也可把token给服务端让服务去解析
	const getAppleDataFromToken = (token: any) => {
		let base64Url = token.split('.')[1]
		let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
		let jsonPayload = decodeURIComponent(
			atob(base64)
				.split('')
				.map(function (c) {
					return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
				})
				.join('')
		)
		return JSON.parse(jsonPayload)
	}
	const token = data.detail?.authorization?.id_token
	const appleUserData = getAppleDataFromToken(token)
	console.log('appleUserData = ', appleUserData)
	console.log('appleUserData.email = ', appleUserData.email)
	const email = appleUserData.email
	if (email) {
		handleUserIsAuth({
			auth_type: AUTH_TYPE.APPLE,
			email_auth: email,
			auth_token: '',
			mobile_auth: ''
		})
	}
}

const appleSignInOnFailure = () => {
	console.log('appleSignInOnFailure')
}

const handleUnbindAppleAccount = () => {
	console.log('handleUnbindAppleAccount = ', handleUnbindAppleAccount)
	changeAccountModalRef.value.showModal(state.appleAccount, 'Apple')
}

const handleBindAppleAccount = () => {
	console.log('handleApple')
	window.document.addEventListener('AppleIDSignInOnSuccess', appleIDSignInOnSuccess)
	window.document.addEventListener('AppleIDSignInOnFailure', appleSignInOnFailure)
	// eslint-disable-next-line no-undef
	AppleID.auth
		.signIn()
		.then(function (response: any) {
			console.log(response)
			const authorizationCode = response.authorization.code
			console.log('authorizationCode = ', authorizationCode)
			window.document.removeEventListener('AppleIDSignInOnSuccess', appleIDSignInOnSuccess)
			window.document.removeEventListener('AppleIDSignInOnFailure', appleSignInOnFailure)
		})
		.catch(function (error: any) {
			console.error('Sign in with Apple failed:', error)
			window.document.removeEventListener('AppleIDSignInOnSuccess', appleIDSignInOnSuccess)
			window.document.removeEventListener('AppleIDSignInOnFailure', appleSignInOnFailure)
		})
}

const handleUnbindGoogleAccount = () => {
	console.log('handleUnbindGoogleAccount')
	changeAccountModalRef.value.showModal(state.googleAccount, 'Google')
}

const handleBindGoogleAccount = () => {
	console.log('handleGoogle = ', window.location.href)
	//请求code，服务端通过code拿到想要的用户信息
	// eslint-disable-next-line no-undef
	const client = google.accounts.oauth2.initCodeClient({
		client_id: GOOGLE_CLIENT_ID,
		ux_mode: 'popup',
		auto_prompt: false,
		context: 'signin',
		redirect_uri: window.location.href,
		scope: 'https://www.googleapis.com/auth/userinfo.email',
		callback: (response: any) => {
			console.log('google auth:', response)
			const code = response.code
			getGoogleTokenByCode(code)
		}
	})
	client.requestCode()
}

const telegramLoginCb = (data: any) => {
	console.log('data = ', data)
	// // auth_date\first_name\hash\id\last_name
	const tgId = data?.id
	handleUserIsAuth({
		auth_type: AUTH_TYPE.TELEGRAM,
		email_auth: '',
		auth_token: '',
		mobile_auth: `${tgId}`
	})
}

const handleBindTelegramAccount = () => {
	console.log('handleTelegramAccount')
	// eslint-disable-next-line no-undef
	window.Telegram.Login.auth(
		{ bot_id: TELEGRAM_BOT_ID, request_access: 'write', embed: 1 },
		(data: any) => {
			console.log(data, '这是回调数据') //这里的data和之前返回的user数据和格式无差异
			if (!data) {
				//失败时你需要做的逻辑
				console.log('error')
			}
			//电报登录成功你需要做的逻辑（这里我是直接写了一个函数去调用登录成功后的业务逻辑）
			telegramLoginCb(data)
		}
	)
}

const handleUnbindTelegramAccount = () => {
	console.log('handleUnbindTelegramAccount')
	changeAccountModalRef.value.showModal(state.telegramAccount, 'Telegram')
}

const mobileCountDown = ref(0)
const isMobileCounting = ref(false)
let mobileTimer: ReturnType<typeof setInterval> | null | ReturnType<typeof setTimeout> = null
const handleSendPhoneCode = async () => {
	let countDown = Number(localStorage.getItem('mobileCount')) || 60
	mobileTimer && clearInterval(mobileTimer)
	try {
		await getSMSAuthCode({
			token: '',
			operationType: Setting_Send_Code.AUTH_UNBIND
		})
		mobileTimer = setInterval(() => {
			countDown--
			mobileCountDown.value = countDown
			isMobileCounting.value = true
			localStorage.setItem('mobileCount', String(countDown))
			if (countDown === 0 && mobileTimer !== null) {
				clearInterval(mobileTimer)
				mobileCountDown.value = 0
				localStorage.removeItem('mobileCount')
				isMobileCounting.value = false
			}
		}, 1000)
	} catch (error) {
		mobileCountDown.value = 0
	}
}
const emailCountDown = ref(0)
let emailTimer: ReturnType<typeof setInterval> | null | ReturnType<typeof setTimeout> = null
const isEmailCounting = ref(false)
const handleSendEmailCode = async () => {
	try {
		await getEmailCode({
			operationType: Setting_Send_Email_Code.AUTH_UNBIND,
			token: ''
		})
		let countDown = Number(localStorage.getItem('emailCount')) || 60
		emailTimer = setInterval(() => {
			countDown--
			emailCountDown.value = countDown
			isEmailCounting.value = true
			localStorage.setItem('emailCount', String(countDown))
			if (countDown === 0 && emailTimer !== null) {
				clearInterval(emailTimer)
				emailCountDown.value = 0
				localStorage.removeItem('emailCount')
				isEmailCounting.value = false
			}
		}, 1000)
	} catch (error) {
		emailCountDown.value = 0
	}
}

const handleConfirmChangeAccount = (data: { email: string; authType: string }) => {
	console.log('handleConfirmChangeAccount = ', data)
	state.unbindAuthType = data.authType

	changeAccountModalRef.value.closeModal()
	if (userInfo.value.googleStatus) {
		authActive.value = UserVerifyType.google
		isGoogleAuth.value = true
	} else if (userInfo.value.mobileNumber) {
		authActive.value = UserVerifyType.phone
		isPhoneAuth.value = true
		handleSendPhoneCode()
	} else {
		authActive.value = UserVerifyType.email
		isEmailAuth.value = true
		handleSendEmailCode()
	}
	state.verifyCodeDialog = true
}

const handleConfirmUnbind = (authCode: string) => {
	console.log('authCode = ', authCode)
	const params = {
		smsAuthCode: '',
		emailAuthCode: '',
		googleCode: ''
	}
	if (isGoogleAuth.value) {
		params.googleCode = authCode
	} else if (isPhoneAuth.value) {
		params.smsAuthCode = authCode
	} else {
		params.emailAuthCode = authCode
	}

	userAuthUnbind({
		auth_type: state.unbindAuthType,
		...params
	}).then(() => {
		getUserBindInfo()
		changeAccountModalRef.value.closeModal()
		state.verifyCodeDialog = false
		// if (state.unbindAuthType === AUTH_TYPE.APPLE) {
		// 	handleBindAppleAccount()
		// 	return
		// }
		// if (state.unbindAuthType === AUTH_TYPE.GOOGLE) {
		// 	handleBindGoogleAccount()
		// 	return
		// }
		// handleBindTelegramAccount()
	})
}
</script>
