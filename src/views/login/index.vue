<template>
	<div
		v-if="isWeb"
		class="ph:hidden flex items-start justify-center"
		:style="{ height: 'calc(100vh - 64px)' }">
		<div class="w-[530px] pt-[5vh] pb-10">
			<a
				href="https://www.deebit.com/welfare-center"
				target="_blank"
				rel="noopener noreferrer"
				class="w-full h-[554px] rounded-[24px] bg-background-primary-m text-center pt-[46px] px-[40px] border border-border-subtle hover:scale-105 transition-all btn-show login-right !block">
				<base-icon
					:name="theme.value === 'light' ? 'login/illustration' : 'login/illustration_dark'"
					:size="297"
					class="mx-auto"></base-icon>
				<h3 class="text-style-h-3-700 mb-1 text-center mt-[20px]" v-html="$t('login.text203')"></h3>
				<div class="text-style-medium-400 mt-1 text-center">
					{{ t('login.text204') }}
				</div>
				<div class="text-style-medium-400 mt-1 text-center">
					{{ t('login.text206') }}
					<span class="text-style-medium-500 text-link-default">5,000+ USDT</span>
				</div>
				<div
					class="w-[240px] h-[48px] rounded-full border border-border-strong text-center text-style-body-500 text-text-primary mx-auto mt-[20px] cursor-pointer learn-more">
					{{ t('about.text26') }}
				</div>
			</a>
			<div
				class="w-full h-[150px] mt-8 rounded-[24px] bg-background-primary-m border border-border-subtle flex items-center justify-center px-[24px] py-[47px] hover:scale-105 transition-all tg-hover cursor-pointer login-right"
				@click="linkToTelegrame">
				<div
					class="rounded-full border border-border-subtle tg-icon w-[56px] h-[56px] flex items-center justify-center">
					<base-icon name="login/login-tg" :size="28"></base-icon>
				</div>
				<div class="flex-1 ml-[24px]">
					<h6 class="text-style-h-6-700 text-text-primary">{{ t('login.text104') }}</h6>
					<div class="text-style-small-400 text-text-primary mt-1">{{ t('login.text105') }}</div>
				</div>
			</div>
		</div>
		<div class="w-[630px] ml-10 pt-[5vh] flex justify-center items-start animate-box">
			<div
				class="w-[630px] h-[736px] pt-10 pb-10 border border-border-subtle rounded-[24px] bg-background-primary-m login-right">
				<div v-if="!state.isForgetPwd" class="flex justify-center w-full">
					<div class="w-full">
						<template v-if="!state.associationThirdParty">
							<div
								class="flex items-center justify-between w-full px-10"
								:class="showQr ? '' : 'mb-8'">
								<h1 class="text-style-h-2-700 text-text-primary">{{ t('home.text15') }}</h1>
								<base-popover placement="bottom-end">
									<template #trigger>
										<div
											@click="showQr = !showQr"
											class="p-1 rounded-[4px] hover:bg-background-tertiary">
											<base-icon name="qr" :size="32" />
										</div>
									</template>
									<div class="text-style-meidum-400">
										{{ t('other.text83') }}
									</div>
								</base-popover>
							</div>
							<div v-if="!showQr" class="px-10">
								<div class="relative">
									<div class="text-text-primary text-style-medium-400 mb-2">
										{{ t(`login.text1`) }}
									</div>
									<div :class="showCountryCode && 'flex'">
										<country-select
											v-show="showCountryCode"
											:input-class="'bg-background-primary h-[52px]'"
											class="mr-2"
											:display-key="'id'"
											popup-width="480px"
											v-model:model-value="state.loginInfo.countryCode"></country-select>
										<base-input
											id="userName"
											class="flex-1"
											:search="false"
											:minlength="6"
											needAutoComplete
											:input-class="'bg-background-primary h-[52px]'"
											:maxlength="maxInputLength"
											:error="accountError"
											:style="{ width: '100%' }"
											v-model="state.loginInfo.mobileNumber"
											:isZh="true"
											@focus="setFocus"
											@blur="handleAccountBlur"
											type="text"></base-input>
									</div>
									<div
										v-if="showAccounts"
										class="absolute top-[88px] left-0 right-0 w-full bg-background-primary border border-border-strong rounded-[4px] cursor-pointer z-[5]">
										<div
											class="text-style-small-400 py-[8px] px-[10px] hover:bg-background-tertiary text-text-secondary"
											v-for="item in accounts"
											:key="item"
											@click="handSelectAccounts(item)">
											{{ item }}
										</div>
									</div>
								</div>
								<div class="mt-[32px] mb-2">
									<base-input
										id="userPwd"
										v-model="state.loginInfo.loginPword"
										:input-class="'bg-background-primary h-[52px]'"
										type="password"
										:style="{ width: '100%' }"
										:title="t(`login.text3`)"
										:search="false"
										:isZh="true"
										needAutoComplete
										:maxlength="16"
										title-class="text-style-medium-400"
										:subtitle="t(`login.text4`) + '?'"
										subtitle-class="text-style-small-400 cursor-pointer text-text-secondary"
										@keyup.enter.stop="handleLogin"
										@sub-click="handleForgetPwd"
										tip=""
										:error="accountError2"></base-input>
								</div>
								<div id="html_element" />
								<div class="pt-8 w-full" v-if="errMsg">
									<div
										class="border border-text-error rounded-[20px] p-2.5 bg-function-sell-light-background">
										<div class="text-style-medium-400 text-text-error">{{ errMsg }}</div>
									</div>
								</div>
								<base-button
									@click="handleLogin"
									id="submitBtn"
									type="link"
									class="mt-8 w-full"
									:class="
										canLogin
											? 'bg-function-brand hover:bg-function-brand-hover'
											: '!bg-background-disabled cursor-not-allowed'
									"
									size="large">
									<span
										class="text-style-medium-500 block text-center h-[52px] py-[14px]"
										:class="canLogin ? 'text-always-white' : 'text-text-disabled'">
										{{ t(`login.text5`) }}
									</span>
								</base-button>
								<ThirdPartyLogin
									@onThirdPartClick="handleThirdPartClick"
									@onThirdPartLogin="handleThirdPartLogin"
									@onThirdPartRegister="handleThirdPartRegister" />
							</div>
							<div v-if="showQr" class="relative">
								<div class="mask fixed top-0 bottom-0 left-0 right-0" @click="showQr = false"></div>
								<div class="absolute top-[-6px] left-0 h-[428px] z-10">
									<img
										v-if="theme.value === 'dark'"
										src="@/assets/img/login/qr-bg-dark.png"
										class="w-full" />
									<img v-else src="@/assets/img/login/qr-bg-light.png" class="w-full" />
								</div>
								<div class="pt-[64px] px-[64px] flex items-start justify-between relative z-[10]">
									<div class="min-w-[200px]">
										<QRCode @onConfirmScanLogin="handleConfirmScanLogin" />
									</div>
									<div class="w-[240px]">
										<img
											v-if="theme.value === 'dark'"
											class="w-[240px]"
											src="@/assets/img/login/scan-bg-dark.png" />
										<img
											v-if="theme.value === 'light'"
											class="w-[240px]"
											src="@/assets/img/login/scan-bg-light.png" />
									</div>
								</div>
							</div>
						</template>
						<AccountAssociation
							v-else
							:email="state.loginInfo.email_auth"
							:auth_type="state.loginInfo.auth_type"
							:canLogin="!!canLogin"
							:isPhoneNum="isPhoneNum"
							:showCountryCode="showCountryCode"
							:accountError="accountError"
							:loginInfo="state.loginInfo"
							@onLogin="handleLogin"
							@onForgetPwd="handleForgetPwd" />
					</div>
				</div>
				<div v-else class="flex flex-col items-center justify-center">
					<div class="flex items-center justify-start w-full h-[80px] mb-[40px]">
						<div @click="state.isForgetPwd = false" class="flex items-center cursor-pointer">
							<div class="p-[6px] mx-[16px]">
								<base-icon name="common/back" :size="20" class="text-text-tertiary"></base-icon>
							</div>
							<h4 class="text-style-h-4-700 text-text-secondary">{{ t('my.text19') }}</h4>
						</div>
					</div>
					<ForgetPassword v-model:model-value="state.isForgetPwd" />
				</div>
			</div>
		</div>
	</div>
	<!-- 手机视窗 -->
	<div class="web:hidden">
		<div v-if="!state.isForgetPwd" class="flex justify-center">
			<div class="w-full px-[24px]">
				<template v-if="!state.associationThirdParty">
					<div class="text-style-h-3-700 text-text-primary mt-[40px] mb-[32px]">
						{{ t('home.text15') }}
					</div>
					<div>
						<div>
							<div class="relative">
								<div class="text-text-primary text-style-medium-400 mb-[4px]">
									{{ t(`login.text1`) }}
								</div>
								<div :class="showCountryCode && 'flex'">
									<country-select
										v-show="showCountryCode"
										class="mr-2"
										:display-key="'id'"
										popup-width="380px"
										v-model:model-value="state.loginInfo.countryCode"></country-select>
									<base-input
										class="flex-1"
										:search="false"
										:isZh="true"
										:minlength="6"
										:maxlength="maxInputLength"
										:error="accountError"
										:style="{ width: '100%' }"
										v-model="state.loginInfo.mobileNumber"
										@focus="setFocus"
										@blur="handleAccountBlur"
										type="text"></base-input>
								</div>
								<div
									v-if="showAccounts"
									class="absolute top-[68px] left-0 right-0 w-full bg-background-primary border border-border-strong rounded-[4px] cursor-pointer z-[5]">
									<div
										class="text-style-small-400 py-2 px-2.5 hover:bg-background-tertiary text-text-secondary"
										v-for="item in accounts"
										:key="item"
										@click="handSelectAccounts(item)">
										{{ item }}
									</div>
								</div>
							</div>
						</div>
						<div class="mt-[24px]">
							<base-input
								v-model="state.loginInfo.loginPword"
								type="password"
								:style="{ width: '100%' }"
								:title="t(`login.text3`)"
								:search="false"
								:isZh="true"
								needAutoComplete
								:maxlength="16"
								:error="accountError2"
								title-class="text-style-medium-400"
								:subtitle="t(`login.text4`) + '?'"
								subtitle-class="text-style-medium-400 cursor-pointer"
								@keyup.enter.stop="handleLogin"
								@sub-click="handleForgetPwd"
								tip=""></base-input>
						</div>
						<div id="html_element" />
						<div class="pt-8 max-w-[480px]" v-if="errMsg">
							<div
								class="border border-text-error rounded-[20px] p-2.5 bg-function-sell-light-background">
								<div class="text-style-medium-400 text-text-error">{{ errMsg }}</div>
							</div>
						</div>
						<div
							@click="handleLogin"
							ga-data="clickApplyRelease"
							class="mt-[32px] py-[10px] rounded-full text-center w-full text-style-medium-500 active:bg-function-brand-active"
							:class="
								canLogin
									? 'bg-function-brand text-always-black'
									: '!bg-background-disabled cursor-not-allowed text-text-disabled'
							">
							{{ t(`login.text5`) }}
						</div>
						<ThirdPartyLogin
							@onThirdPartClick="handleThirdPartClick"
							@onThirdPartLogin="handleThirdPartLogin"
							@onThirdPartRegister="handleThirdPartRegister" />
					</div>
				</template>
				<AccountAssociation
					v-else
					:email="state.loginInfo.email_auth"
					:auth_type="state.loginInfo.auth_type"
					:canLogin="!!canLogin"
					:loginInfo="state.loginInfo"
					:isPhoneNum="isPhoneNum"
					:showCountryCode="showCountryCode"
					:accountError="accountError"
					@onLogin="handleLogin"
					@onForgetPwd="handleForgetPwd" />
			</div>
		</div>
		<div v-else class="flex flex-col items-center justify-center">
			<div class="flex items-center justify-start w-full py-[11px] border-b border-border-gutter">
				<div @click="state.isForgetPwd = false" class="flex items-center cursor-pointer pl-[16px]">
					<base-icon name="common/back" :size="20" class="text-text-primary"></base-icon>
					<span class="text-style-body-500 text-text-primary ml-[12px]">
						{{ t('my.text19') }}
					</span>
				</div>
			</div>
			<ForgetPassword v-model:model-value="state.isForgetPwd" />
		</div>
	</div>
	<base-popup
		:show-footer="false"
		:title="t(`login.text7`)"
		v-model="state.verifyCodeDialog"
		comfirmDisabled>
		<div class="px-4 web:px-6 pb-4 web:pb-6">
			<n-tabs
				type="line"
				class="h-full"
				animated
				:value="authActive"
				:on-update:value="handleCheckChange"
				style="--n-pane-padding-top: 16px"
				size="medium">
				<n-tab-pane name="1" v-if="isGoogleAuth">
					<template #tab>
						<span class="text-style-medium-500">{{ t(`login.text9`) }}</span>
					</template>
					<input-code
						@complete="handleConfirmLogin"
						:need-right-title="false"
						:no-need-count-down="true"
						:only-number="true"
						:need-paste="true"
						send-target=""></input-code>
				</n-tab-pane>
				<n-tab-pane :tab="t(`login.text10`)" name="3" v-if="isEmailAuth">
					<template #tab>
						<span class="text-style-medium-500">{{ t(`login.text10`) }}</span>
					</template>
					<input-code
						@resend="handleSendEmailCode"
						@complete="handleConfirmLogin"
						:only-number="true"
						:init-count-down="emailCountDown"
						:send-target="state.loginInInfo.email"></input-code>
				</n-tab-pane>
				<n-tab-pane :tab="t(`login.text11`)" name="2" v-if="isPhoneAuth">
					<template #tab>
						<span class="text-style-medium-500">{{ t(`login.text11`) }}</span>
					</template>
					<input-code
						@resend="handleSendPhoneCode"
						@complete="handleConfirmLogin"
						:init-count-down="mobileCountDown"
						:only-number="true"
						:send-target="state.loginInInfo.mobilePhone"></input-code>
				</n-tab-pane>
			</n-tabs>
		</div>
	</base-popup>
</template>

<script lang="ts" setup>
import ForgetPassword from './components/forgetPassword.vue'
import BaseInput from '@/components/base/input/index.vue'
import BaseIcon from '@/components/base/icon/index.vue'
import { computed, onMounted, reactive, ref, watch } from 'vue'
import BaseButton from '@/components/base/button/index.vue'
import {
	confirmCodeLoginIn,
	confirmScanLogin,
	getLoginInInfo,
	sendEmailVerifyCode,
	getSMSAuthCode
} from '@/api/login.ts'
import { UserVerifyType } from '@/enums/user-enum.ts'
import BasePopup from '@/components/base/popup/index.vue'
import BasePopover from '@/components/base/popover/index.vue'
import InputCode from '@/components/base/input-code/index.vue'
import { Setting_Send_Code, Setting_Send_Email_Code } from '@/enums'
import { useUserStore } from '@/store/modules/user/index.ts'
import CountrySelect from '@/components/common/country-select/country-select.vue'
import ThirdPartyLogin from './components/third-party-login.vue'
import AccountAssociation from './components/account-association.vue'
import QRCode from './components/qr-code.vue'
import { getIsPhoneStatus, initCaptchaV3Script } from '@/utils'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { googleCaptcha } from '@/utils/captcha'
import { getBannerList } from '@/api'
import { useMessage } from 'naive-ui'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useThemeStore } from '@/store/modules/theme'
const maxInputLength = 50
const theme = useThemeStore()
const appStore = useAppStore()
const { isWeb } = useWindowResize()
const message = useMessage()
const { t, locale } = useI18n()

const router = useRouter()

const state = reactive({
	isForgetPwd: false,
	associationThirdParty: false,
	loginInfo: {
		countryCode: '',
		loginPword: '',
		mobileNumber: '',
		// '\'Apple\', \'Google\', \'Telegram\' 三方登录类型',
		auth_type: '',
		// google三方登录邮箱
		email_auth: '',
		// apple三方登录token
		auth_token: '',
		// tg三方登录手机
		mobile_auth: ''
	},
	loginInInfo: {
		type: '',
		token: '',
		mobilePhone: '',
		email: ''
	},
	verifyReady: false,
	verifyCodeDialog: false,
	leftAdvertUrl: '',
	jumpAdvertUrl: ''
})
const authActive = ref('a')
const isGoogleAuth = ref(false)
const isPhoneAuth = ref(false)
const isEmailAuth = ref(false)
const isThirdPartLogin = ref(false)
const canLogin = computed(() => {
	return state.loginInfo?.mobileNumber && state.loginInfo?.loginPword && !accountError.value
})
const isPhoneNum = computed(() => getIsPhoneStatus(state.loginInfo?.mobileNumber))
// 大于等于三位且纯数字
const showCountryCode = computed(() => /^\d{3,}$/.test(state.loginInfo?.mobileNumber))
// 用于监听账号输入框是否有值
let emailReq = ref(false)
watch(
	() => state.loginInfo.mobileNumber,
	(newValue, oldValue) => {
		if (newValue) {
			emailReq.value = false
		} else {
			emailReq.value = true
		}
	}
)
// 用于监听密码输入框是否有值
let pwdReq = ref(false)
watch(
	() => state.loginInfo.loginPword,
	(newValue, oldValue) => {
		if (newValue) {
			pwdReq.value = false
		} else {
			pwdReq.value = true
		}
	}
)
const accountError = ref('')
watch(locale, () => {
	accountBlur()
})
const accountFocus = () => {
	accountError.value = ''
}
const accountBlur = () => {
	const reg = /^(\d{6,16}|[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,255})$/
	if (reg.test(state.loginInfo.mobileNumber)) {
		accountError.value = ''
	} else {
		accountError.value = t('login.text67')
	}
}
// let accountError = computed(() => {
// 	const reg = /^(\d{6,16}|[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,255})$/
// 	if (emailReq.value) {
// 		return t('login.text67')
// 	}
// 	return state.loginInfo.mobileNumber
// 		? reg.test(state.loginInfo.mobileNumber)
// 			? ''
// 			: t('login.text67')
// 		: ''
// })
// 密码输入框mesg提示
let accountError2 = computed(() => {
	return pwdReq.value ? t('login.text106') : ''
})
const userStore = useUserStore()
const getAdvertUrl = async () => {
	const params = {
		position: '9',
		size: 0
	}
	const res = await getBannerList(params)
	const info = res.list[0]
	state.leftAdvertUrl = info?.comImgUrl
		? info?.comImgUrl
		: theme.value === 'light' && info?.whiteImgUrl
			? info?.whiteImgUrl
			: info?.imgUrl
	state.jumpAdvertUrl = info?.url
}
const errMsg = ref('')
watch([() => state.loginInfo.mobileNumber, () => state.loginInfo.loginPword], () => {
	errMsg.value = ''
})
const verifySuccessCallback = async (googleVerify: any) => {
	// 发送验证码
	const obj = {
		...state.loginInfo,
		...googleVerify,
		loginPword: isThirdPartLogin.value ? '' : state.loginInfo.loginPword,
		mobileNumber: isThirdPartLogin.value ? '' : state.loginInfo?.mobileNumber,
		countryCode: isPhoneNum.value ? state.loginInfo.countryCode : ''
	}
	const loginParams = Object.keys(obj).reduce((total, key) => {
		if (obj[key]) {
			return {
				...total,
				[key]: obj[key]
			}
		}
		return total
	}, {})

	try {
		state.loginInInfo = await getLoginInInfo({
			...loginParams,
			hideMsg: false
		}).catch((err) => {
			errMsg.value = err.msg || ''
		})
		// localStorage.setItem('account', state.account)
		// 1 谷歌验证码  2 手机验证码 3 邮箱验证码 "{\"2\":\"phone\",\"3\":\"email\"}"
		const authObj = JSON.parse(state.loginInInfo.typeList)
		isGoogleAuth.value = !!authObj[1]
		isEmailAuth.value = !!authObj[3]
		isPhoneAuth.value = !!authObj[2]
		authActive.value = state.loginInInfo?.type
		switch (state.loginInInfo?.type) {
			case UserVerifyType.email:
				void handleSendEmailCode()
				break
			case UserVerifyType.phone:
				void handleSendPhoneCode()
				break
			case UserVerifyType.google:
				isGoogleAuth.value = true
				break
		}
		state.verifyCodeDialog = true
		isThirdPartLogin.value = false
	} catch (error) {
		if (error.code === '10003') {
			googleCaptcha(verifySuccessCallback, 'LOGIN', true)
		} else {
			grecaptcha.enterprise.reset()
		}
		isThirdPartLogin.value = false
	}
}
const mobileCountDown = ref(0)
const isMobileCounting = ref(false)
let mobileTimer: ReturnType<typeof setInterval> | null | ReturnType<typeof setTimeout> = null
const handleSendPhoneCode = async () => {
	const oldAccount = localStorage.getItem('mobileAccount')
	if (oldAccount === state.loginInInfo.mobilePhone && isMobileCounting.value) return
	let countDown = Number(localStorage.getItem('mobileCount')) || 60
	mobileTimer && clearInterval(mobileTimer)
	if (oldAccount !== state.loginInInfo.mobilePhone) {
		mobileCountDown.value = 60
		countDown = 60
	}
	try {
		await getSMSAuthCode({
			token: state.loginInInfo.token,
			operationType: Setting_Send_Code.LOGINPHONE
		})
		localStorage.setItem('mobileAccount', state.loginInInfo.mobilePhone)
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
const isEmailCounting = ref(false)
let emailTimer: ReturnType<typeof setInterval> | null | ReturnType<typeof setTimeout> = null
const handleSendEmailCode = async () => {
	const oldAccount = localStorage.getItem('emailAccount')
	if (oldAccount === state.loginInInfo?.email && isEmailCounting.value) return
	let countDown = Number(localStorage.getItem('emailCount')) || 60
	emailTimer && clearInterval(emailTimer)
	if (oldAccount !== state.loginInInfo.email) {
		emailCountDown.value = 60
		countDown = 60
	}
	try {
		await sendEmailVerifyCode({
			token: state.loginInInfo.token,
			operationType: Setting_Send_Email_Code.EMAILLOGIN
		})
		localStorage.setItem('emailAccount', state.loginInInfo.email)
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
const initGrecaptcha = () => {
	if (!window.grecaptcha?.enterprise) {
		appStore.getCaptchaId()
	}
}
initGrecaptcha()
const handleLogin = async () => {
	// 判断账号是否为空
	if (state.loginInfo?.mobileNumber == '') {
		emailReq.value = true
	} else {
		emailReq.value = false
	}
	// 判断密码是否为空
	if (state.loginInfo.loginPword == '') {
		pwdReq.value = true
	} else {
		pwdReq.value = false
	}
	// 没有输入账号密码禁止点击
	if (!canLogin.value) return
	errMsg.value = ''
	// 暂时去掉google验证
	// if (!window.grecaptcha?.enterprise) {
	// 	message.error(t('home.text174'))
	// 	initCaptchaV3Script()
	// 	return
	// }
	// if (canLogin.value) {
	// 	await googleCaptcha(verifySuccessCallback, 'LOGIN')
	// 	setTimeout(() => {
	// 		window.grecaptcha.enterprise.execute()
	// 	}, 1000)
	// }
	const reg = /^(\d{6,16}|[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,255})$/
	if (!reg.test(state.loginInfo.mobileNumber)) {
		return
	}
	verifySuccessCallback({})
}
const loginSuccessResetTimer = () => {
	emailTimer && clearInterval(emailTimer)
	mobileTimer && clearInterval(mobileTimer)
	localStorage.removeItem('emailAccount')
	localStorage.removeItem('mobileAccount')
	localStorage.removeItem('emailCount')
	localStorage.removeItem('mobileCount')
}
const isFocus = ref(false)
const accounts = ref<string[]>([])
const initAccounts = () => {
	const str = localStorage.getItem('accounts')
	try {
		const accountArr = JSON.parse(str)
		if (accountArr?.length) {
			accounts.value = accountArr
		}
	} catch (error) {
		console.log(error)
	}
}
// 失去焦点事件
const handleAccountBlur = () => {
	setTimeout(() => {
		accountBlur()
		isFocus.value = false
	}, 300)
}
const setFocus = () => {
	accountFocus()
	isFocus.value = true
	setTimeout(() => {
		isFocus.value = true
	}, 350)
}
const handSelectAccounts = (item: string) => {
	console.log(item)
	state.loginInfo.mobileNumber = item
}
initAccounts()
const showAccounts = computed(() => {
	return isFocus.value && !state.loginInfo?.mobileNumber && accounts.value.length
})
const setAccounts = () => {
	if (!accounts.value.includes(state.loginInfo?.mobileNumber)) {
		accounts.value.unshift(state.loginInfo?.mobileNumber)
	}
	accounts.value = accounts.value.slice(0, 5)
	localStorage.setItem('accounts', JSON.stringify(accounts.value))
}
const loginLoading = ref(false)
const handleConfirmLogin = async (authCode: string) => {
	console.log(authCode, ' authCode============')
	if (loginLoading.value) return
	loginLoading.value = true
	if (state.loginInInfo.token) {
		const confirmLoginParams = {
			token: state.loginInInfo.token,
			authCode,
			checkType: state.loginInInfo.type
		}
		const confirmLoginInfo = await confirmCodeLoginIn(confirmLoginParams).finally(() => {
			loginLoading.value = false
		})
		// debugger
		loginSuccessResetTimer()
		console.log(confirmLoginInfo)
		state.verifyCodeDialog = false
		userStore.setLoginToken(state.loginInInfo.token)
		setAccounts()
		void userStore.login()
	}
}
const handleConfirmScanLogin = async (token: string) => {
	if (loginLoading.value) return
	loginLoading.value = true
	if (token) {
		const confirmLoginParams = {
			token: token
		}
		const confirmLoginInfo = await confirmScanLogin(confirmLoginParams).finally(() => {
			loginLoading.value = false
		})
		loginSuccessResetTimer()
		console.log(confirmLoginInfo)
		state.verifyCodeDialog = false
		userStore.setLoginToken(token)
		void userStore.login()
	}
}
const handleCheckChange = (active: string) => {
	switch (active) {
		case UserVerifyType.email:
			authActive.value = UserVerifyType.email
			state.loginInInfo.type = UserVerifyType.email
			void handleSendEmailCode()
			break
		case UserVerifyType.phone:
			authActive.value = UserVerifyType.phone
			state.loginInInfo.type = UserVerifyType.phone
			void handleSendPhoneCode()
			break
		case UserVerifyType.google:
			authActive.value = UserVerifyType.google
			state.loginInInfo.type = UserVerifyType.google
			break
		default:
			break
	}
}
const handleForgetPwd = () => {
	console.log('handleForgetPwd')
	state.isForgetPwd = true
}

const clickImg = () => {
	window.open(state.jumpAdvertUrl, '_blank')
}
const handleThirdPartClick = () => {
	accountError.value = ''
}
const handleThirdPartLogin = async (data: any) => {
	state.loginInfo = {
		...state.loginInfo,
		...data
	}
	// if (!window.grecaptcha?.enterprise) {
	// 	message.error(t('home.text174'))
	// 	return
	// }
	isThirdPartLogin.value = true
	verifySuccessCallback({})
	// await googleCaptcha(verifySuccessCallback, 'LOGIN')
	// setTimeout(() => {
	// 	window.grecaptcha.enterprise.execute()
	// }, 1000)
}

const handleThirdPartRegister = (data: any) => {
	console.log(data, 'data')
	state.associationThirdParty = true
	if (!data) return
	state.loginInfo = {
		...state.loginInfo,
		...data
	}
}
onMounted(() => {
	getAdvertUrl()
})

const handleGoToRegister = () => {
	let url = '/register'
	if (window.location.search) {
		url = `${url}${window.location.search}`
	}
	router.push(url)
}
const showQr = ref(false)
const inBox = ref(false)
const overQr = () => {
	inBox.value = true
}
const leaveQr = () => {
	showQr.value = false
	inBox.value = false
}
const leaveQrTitle = () => {
	setTimeout(() => {
		if (!inBox.value) {
			showQr.value = false
		}
	}, 500)
}
const linkToTelegrame = () => {
	// window.open(appStore.links?.abountUs?.telegram, '_blank')
}
// 注册三方登录
const route = useRoute()
watch(
	() => route.query,
	() => {
		const loginParams = localStorage.getItem('thirdLoginData')
		const registerParams = localStorage.getItem('thirdRegisterData')
		if (route.query.thirdLogin && loginParams) {
			handleThirdPartLogin(JSON.parse(loginParams))
		}
		if (route.query.thirdRegister && registerParams) {
			handleThirdPartRegister(JSON.parse(registerParams))
		}
	},
	{
		immediate: true
	}
)
</script>
<style lang="scss" scoped>
.login-right {
	box-shadow: 0px 3px 6px 0px rgba(24, 26, 32, 0.08);
}

.animate-box {
	display: inline-block;
	transform: scale(1);
	/* 初始大小 */
	transition: transform 120ms ease-in-out;
	/* 默认放大动画 */
}

.animate-box:hover {
	animation: zoom-in-out 440ms ease-in-out forwards;
	/* 总时间：120ms + 200ms + 120ms */
}

@keyframes zoom-in-out {
	0% {
		transform: scale(1);
		/* 初始大小 */
	}

	27% {
		transform: scale(1.05);
		/* 120ms 放大 */
	}

	72% {
		transform: scale(1.05);
		/* 等待 200ms */
	}

	100% {
		transform: scale(1);
		/* 120ms 恢复 */
	}
}

.btn-show {
	position: relative;
	overflow: hidden;
	/* 防止子元素溢出 */
	cursor: pointer;
}

.learn-more {
	padding: 12px 0;
	transform: translateY(100%);
	opacity: 0;
	/* 初始隐藏 */
	transition:
		transform 300ms ease-out,
		opacity 300ms ease-out;
	/* 平滑动画 */
}

.btn-show:hover .learn-more {
	transform: translateY(0);
	/* 移动到原位置 */
	opacity: 1;
	/* 显示子元素 */
}

.tg-icon-hover {
	display: none;
}

.tg-icon {
	background-color: transparent;
}

.tg-hover {
	&:hover {
		.tg-icon {
			background-color: #0088cc;
		}
	}
}
</style>
