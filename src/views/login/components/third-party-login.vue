<template>
	<div class="mt-8">
		<div class="relative flex items-center justify-center">
			<div class="absolute w-full h-[1px] bg-border-gutter top-[10px] left-[0px]"></div>
			<div
				class="z-1 relative w-fit bg-background-primary-m px-[10px] text-center text-style-medium-400 text-text-tertiary">
				{{ t('login.text74') }}
			</div>
		</div>
		<div class="my-4 w-full web:flex gap-x-4">
			<div
				class="ph:mb-4 pd:mb-4 h-12 flex justify-center items-center flex-1 cursor-pointer border border-border-strong rounded-full"
				@click="handleGoogle">
				<img class="w-5 h-5 mr-2" src="@/assets/img/login/google.png" />
				<div class="text-style-medium-400 text-text-primary">Google</div>
			</div>

			<div
				class="h-12 flex justify-center items-center flex-1 cursor-pointer border border-border-strong rounded-full"
				@click="handleApple">
				<base-icon
					:size="20"
					:class="
						theme.value === 'dark'
							? 'text-background-inverse-primary mr-2'
							: 'text-text-primary mr-2'
					"
					name="my/apple"></base-icon>
				<div class="text-style-medium-400 text-text-primary">Apple</div>
			</div>

			<!-- <div
				class="flex justify-center items-center flex-1 cursor-pointer border border-border-strong rounded-[4px]"
				@click="handleTg">
				<img class="w-5 h-5 mr-2" src="@/assets/img/login/tg.png" />
				<div class="text-style-medium-400 text-text-primary">Telegram</div>
			</div> -->
		</div>
		<div class="flex items-center justify-center mt-8" v-if="isLogin">
			<div class="text-style-medium-400 text-text-tertiary">{{ `${t('login.text75')}` }}</div>
			&nbsp;&nbsp;
			<div
				class="text-style-medium-400 text-link-default cursor-pointer"
				@click="router.push('/register')">
				{{ t('login.text72') }}
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import { useRouter } from 'vue-router'
import axios from 'axios'
import { useI18n } from 'vue-i18n'
import BaseIcon from 'base/icon/index.vue'
import { userAuthIsAuth } from '@/api/login.ts'
import { useThemeStore } from '@/store/modules/theme'
import {
	GOOGLE_CLIENT_ID,
	GOOGLE_CLIENT_SECRET,
	GOOGLE_TOKEN_URL,
	GOOGLE_INFO_BY_TOKEN_URL,
	APPLE_CLIENT_ID,
	TELEGRAM_BOT_ID,
	AUTH_TYPE
} from '@/constants'

const emits = defineEmits(['onThirdPartLogin', 'onThirdPartRegister', 'onThirdPartClick'])
const router = useRouter()
const { t } = useI18n()
const theme = useThemeStore()
defineProps({
	isLogin: {
		type: Boolean,
		default: true
	}
})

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
		if (isAuth === 'true') {
			console.log('go to login')
			emits('onThirdPartLogin', {
				email_auth: data?.email_auth,
				auth_type: data?.auth_type,
				mobile_auth: data?.mobile_auth
			})
			return
		}
		console.log('go to register')
		emits('onThirdPartRegister', data)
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
			redirect_uri: window.location.origin
		})
		.then((res) => {
			console.log('res = ', res)
			const access_token = res?.data?.access_token
			console.log('access_token = ', access_token)
			getGoogleInfoByToken(access_token)
		})
}

const handleGoogle = () => {
	emits('onThirdPartClick')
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
		// handleUserIsAuth(email, AUTH_TYPE.APPLE)
		handleUserIsAuth({
			auth_type: AUTH_TYPE.APPLE,
			email_auth: email,
			auth_token: token,
			mobile_auth: ''
		})
	}
}

const appleSignInOnFailure = () => {
	console.log('appleSignInOnFailure')
}

const initApple = () => {
	const href = window.location.href
	let path = '/login'
	if (href.indexOf('/register') > -1) {
		path = '/register'
	}
	AppleID.auth.init({
		clientId: APPLE_CLIENT_ID, //苹果后台注册的客户端ID
		scope: 'name email', //访问权限
		redirectURI: window.location.origin + path, //登录成后的重定向地址
		// redirectURI: 'https://test.deebit.top/login',
		// state: '[STATE]', //透传字段
		usePopup: true //Popup方式打开
	})
}
initApple()
const handleApple = () => {
	emits('onThirdPartClick')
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

const telegramLoginCb = (data: any) => {
	console.log('data = ', data)
	const tgId = data?.id
	handleUserIsAuth({
		auth_type: AUTH_TYPE.TELEGRAM,
		email_auth: '',
		auth_token: '',
		mobile_auth: `${tgId}`
	})
}

const handleTg = () => {
	console.log('handleTg')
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
</script>
