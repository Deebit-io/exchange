<template>
	<div class="web:min-w-[480px] min-h-[500px] px-10">
		<template v-if="state.startToAssociation">
			<h2 class="text-style-h-2-700 text-text-primary">{{ t('login.text68') }}</h2>
			<div class="text-style-body-400 text-text-tertiary mt-2">{{ t('login.text68') }}</div>
			<div class="mt-6">
				<div class="text-text-primary text-style-medium-400 mb-[4px]">
					{{ t(`login.text1`) }}
				</div>
				<div :class="showCountryCode && 'flex'">
					<country-select
						v-show="showCountryCode"
						class="mr-2"
						:display-key="'id'"
						popup-width="480px"
						v-model:model-value="loginInfo.countryCode"></country-select>
					<base-input
						class="flex-1"
						:search="false"
						:minlength="6"
						needAutoComplete
						:maxlength="isPhoneNum ? 16 : 255"
						:error="stateAccountError"
						:style="{ width: '100%' }"
						v-model="loginInfo.mobileNumber"
						@focus="setFocus"
						@blur="handleAccountBlur"
						type="text"></base-input>
				</div>
			</div>
			<div class="mt-6">
				<base-input
					v-model="loginInfo.loginPword"
					type="password"
					:style="{ width: '100%' }"
					:title="t(`login.text3`)"
					:search="false"
					needAutoComplete
					:maxlength="16"
					title-class="text-style-medium-400"
					:subtitle="t(`login.text4`) + '?'"
					subtitle-class="text-style-medium-400 cursor-pointer"
					@keyup.enter.stop="handleLogin"
					@sub-click="handleForgetPwd"
					:error="passwordError"
					@blur="passwordBlur"
					@focus="passwordFocus"
					tip=""></base-input>
			</div>

			<div id="html_element" />
			<base-button
				@click="handleLogin"
				type="link"
				class="mt-8 w-full"
				:class="
					loginValid
						? 'bg-function-brand hover:bg-function-brand-hover'
						: '!bg-background-disabled cursor-not-allowed'
				"
				size="large">
				<span
					class="text-style-medium-500 block text-center h-[40px] py-[10px]"
					:class="loginValid ? 'text-always-white' : 'text-text-disabled'">
					{{ t(`login.text5`) }}
				</span>
			</base-button>
		</template>
		<template v-else>
			<h2 class="text-style-h-2-700 text-text-primary">{{ t('login.text68') }}</h2>
			<div class="text-style-body-400 text-text-tertiary mt-2">
				{{ t('login.text73') }}{{ auth_type }}{{ t('home.text27') }}
			</div>
			<div class="text-style-medium-400 text-link-default mt-4">{{ maskEmail(email) }}</div>
			<div
				class="w-full h-[52px] bg-function-brand cursor-pointer mt-8 rounded-[4px] py-4 px-6 text-style-medium-400 text-always-black text-center"
				@click="handleAssociation">
				{{ t('login.text70') }}
			</div>
			<div
				class="w-full h-[52px] border border-[#D29102] mt-6 cursor-pointer rounded-[4px] py-4 px-6 text-style-medium-400 text-link-default text-center"
				@click="goToRegister">
				{{ t('login.text71') }}
			</div>

			<div class="flex mt-8">
				<div class="text-style-medium-400 text-text-tertiary">{{ t('login.text75') }}</div>
				<div class="text-style-medium-400 text-link-default cursor-pointer" @click="goToRegister">
					{{ t('login.text72') }}
				</div>
			</div>
		</template>
	</div>
</template>
<script setup lang="ts">
import { reactive, watch, ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import CountrySelect from '@/components/common/country-select/country-select.vue'
// import InputCode from '@/components/base/input-code/index.vue'
// import ForgetPassword from './components/forgetPassword.vue'
import BaseInput from '@/components/base/input/index.vue'
import BaseButton from '@/components/base/button/index.vue'
import { maskEmail } from '@/utils/format'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const props = defineProps({
	email: {
		type: String,
		default: ''
	},
	auth_type: {
		type: String,
		default: ''
	},
	canLogin: {
		type: Boolean,
		default: true
	},
	isPhoneNum: {
		type: Boolean,
		default: true
	},
	showCountryCode: {
		type: Boolean,
		default: false
	},
	accountError: {
		type: String,
		default: ''
	},
	loginInfo: {
		type: Object
	}
})
watch(
	() => props.email,
	(val: string) => {
		if (val && props.loginInfo) {
			props.loginInfo.mobileNumber = val
		}
	}
)
const initInfo = () => {
	if (props.email && props.loginInfo) {
		props.loginInfo.mobileNumber = props.email
	}
}
initInfo()
const state = reactive({
	startToAssociation: false,
	verifyReady: false,
	verifyCodeDialog: false,
	leftAdvertUrl: '',
	jumpAdvertUrl: ''
})
const emits = defineEmits(['onLogin', 'onForgetPwd'])

const handleLogin = () => {
	emits('onLogin')
}

const handleForgetPwd = () => {
	console.log('handleForgetPwd')
	emits('onForgetPwd')
}

const handleAssociation = () => {
	state.startToAssociation = true
	props.loginInfo.mobileNumber = ''
}

const goToRegister = () => {
	let query = ''
	if (props.loginInfo?.auth_type) {
		query = `authType=${props.loginInfo?.auth_type}`
	}
	if (props.loginInfo?.email_auth) {
		query = `${query}&emailAuth=${props.loginInfo?.email_auth}`
	}
	if (props.loginInfo?.mobile_auth) {
		query = `${query}&mobileAuth=${props.loginInfo?.mobile_auth}`
	}
	if (route.query.inviteCode) {
		router.push(`/register/${route.query.inviteCode}?${query}`)
	} else {
		router.push(`/register?${query}`)
	}
}

const stateAccountError = ref('')
const accountFocus = () => {
	stateAccountError.value = ''
}
const accountBlur = () => {
	const reg = /^(\d{6,16}|[\w\.-]+@[a-zA-Z\d\.-]+\.[a-zA-Z]{2,255})$/
	if (reg.test(props.loginInfo?.mobileNumber)) {
		stateAccountError.value = ''
	} else {
		stateAccountError.value = t('login.text67')
	}
}
const isFocus = ref(false)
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

const passwordError = ref('')
const passwordFocus = () => {
	passwordError.value = ''
}
const passwordBlur = () => {
	if (!props.loginInfo?.loginPword) {
		passwordError.value = t('login.text39')
	}
}
const loginValid = computed(() => {
	return (
		!(stateAccountError.value || passwordError.value) &&
		props.loginInfo?.mobileNumber &&
		props.loginInfo?.loginPword
	)
})
</script>
