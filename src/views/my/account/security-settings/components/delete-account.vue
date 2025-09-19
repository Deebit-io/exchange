<template>
	<div
		v-if="modelValue"
		class="ph:hidden pd:hidden fixed top-[64px] w-full h-full bg-background-primary z-[9] left-0 flex items-start justify-center overflow-auto pb-[40px]">
		<div class="w-[960px]">
			<h5 class="flex items-center h-[80px] text-style-h-5-700 text-text-tertiary" @click="goBack">
				<base-icon :size="20" name="my/my-identity-arrow-left" class="mr-[16px]"></base-icon>
				{{ t(`my.text75`) }}
			</h5>
			<div class="w-full flex items-center justify-center">
				<div
					v-if="state.delStep === '1'"
					class="border-[1px] border-solid border-border-strong rounded-2xl px-[40px] py-[32px] m-auto w-[420px]">
					<h4 class="text-style-h-4-700 text-text-primary mb-[32px]">{{ t(`my.text111`) }}</h4>
					<p class="text-style-medium-400 text-text-secondary">
						{{ t(`my.text112`) }}
						<span class="text-link-default cursor-pointer" @click="linkToHelpCenter">
							{{ t(`my.text113`) }}
						</span>
						，{{ t(`my.text114`) }}。
					</p>
					<Button
						class="mt-[32px] bg-function-brand hover:bg-function-brand-hover px-[16px] w-[208px]"
						@click="handleDelVerify">
						<div class="text-style-medium-500 text-always-white">{{ t(`my.text115`) }}</div>
					</Button>
				</div>
				<div
					v-if="state.delStep === '2'"
					class="border-[1px] border-solid border-border-strong rounded-2xl px-[40px] py-[32px] m-auto w-[420px]">
					<h4 class="text-style-h-4-700 text-text-primary mb-[32px]">{{ t(`my.text116`) }}</h4>
					<n-radio-group v-model:value="state.delReason" name="radiogroup">
						<n-radio
							v-for="song in reasonList"
							:key="song.value"
							:value="song.value"
							:class="themeClass"
							class="w-full bg-background-tertiary px-[16px] h-[56px] items-center mb-[12px] rounded-lg text-style-medium-400 text-text-secondary">
							{{ song.label }}
						</n-radio>
					</n-radio-group>
					<Button
						@click="handleDelReason"
						:disabled="!state.delReason"
						:class="state.delReason ? 'bg-function-brand' : 'bg-background-disabled'"
						class="mt-[32px] px-[16px] w-[208px] hover:bg-function-brand-hover">
						<div
							class="text-style-medium-500"
							:class="state.delReason ? 'text-always-white' : 'text-text-disabled'">
							{{ t(`pay.text41`) }}
						</div>
					</Button>
				</div>
				<div
					v-if="state.delStep === '3'"
					class="border-[1px] border-solid border-border-strong rounded-2xl px-[40px] py-[32px] m-auto w-[420px]">
					<h4 class="text-style-h-4-700 text-text-primary mb-[32px]">{{ t(`my.text116`) }}</h4>
					<div class="mb-[32px]">
						<p class="text-style-medium-400 text-text-seconed">{{ t(`my.text117`) }}：</p>
						<p class="text-style-h-6-500 text-text-primary">
							{{ roundToNDecimalPlaces(assetsStore.overViewInfo.totalBalance, 'USDT') }}
							{{ assetsStore.overViewInfo.totalBalanceSymbol }}
						</p>
					</div>
					<n-checkbox v-model:checked="state.isAgreeLost">{{ t(`my.text118`) }}</n-checkbox>
					<Button
						@click="state.delConfirmModal = true"
						:disabled="!state.isAgreeLost"
						class="mt-[16px] bg-function-brand px-[16px] w-[208px] hover:bg-function-brand-hover">
						<div class="text-style-medium-500 text-always-white">{{ t(`pay.text41`) }}</div>
					</Button>
				</div>
			</div>
		</div>
	</div>
	<!-- 手机视窗 -->
	<div
		v-if="modelValue"
		class="web:hidden fixed top-[64px] w-full h-full bg-background-primary z-[9] left-0 overflow-auto pb-[40px]">
		<div
			class="flex items-center py-[11px] px-[16px] text-style-body-700 text-text-primary border-b border-border-gutter"
			@click="goBack">
			<base-icon :size="20" name="my/my-identity-arrow-left" class="mr-[10px]"></base-icon>
			{{ t('login.text57') }}
		</div>
		<h6 class="px-[16px] pt-[24px] pb-[16px] text-style-h-6-700 text-text-primary">
			{{ t('my.text75') }}
		</h6>
		<div class="w-full p-[16px]">
			<div v-if="state.delStep === '1'">
				<h4 class="text-style-h-4-700 text-text-primary">{{ t(`my.text111`) }}</h4>
				<p class="text-style-medium-400 text-text-secondary my-[24px]">
					{{ t(`my.text112`) }}
					<span class="text-link-default cursor-pointer" @click="linkToHelpCenter">
						{{ t(`my.text113`) }}
					</span>
					，{{ t(`my.text114`) }}。
				</p>
				<Button class="bg-function-brand px-[16px] w-full h-[40px]" @click="handleDelVerify">
					<div class="text-style-medium-500 text-always-black">{{ t(`my.text115`) }}</div>
				</Button>
			</div>
			<div v-if="state.delStep === '2'">
				<h4 class="text-style-h-4-700 text-text-primary">{{ t(`my.text116`) }}</h4>
				<n-radio-group v-model:value="state.delReason" name="radiogroup" class="my-[24px] w-full">
					<n-radio
						v-for="song in reasonList"
						:key="song.value"
						:value="song.value"
						:class="themeClass"
						class="w-full bg-background-tertiary px-[16px] h-[56px] items-center mb-[12px] rounded-[8px] text-style-medium-400">
						<template #default>
							<span class="text-text-secondary">{{ song.label }}</span>
						</template>
					</n-radio>
				</n-radio-group>
				<Button
					@click="handleDelReason"
					:disabled="!state.delReason"
					:class="state.delReason ? 'bg-function-brand' : 'bg-background-disabled'"
					class="bg-function-brand px-[16px] w-full h-[40px]">
					<div
						class="text-style-medium-500"
						:class="state.delReason ? 'text-always-black' : 'text-text-disabled'">
						{{ t(`pay.text41`) }}
					</div>
				</Button>
			</div>
			<div v-if="state.delStep === '3'">
				<h4 class="text-style-h-4-700 text-text-primary">{{ t(`my.text116`) }}</h4>
				<div class="my-[24px]">
					<p class="text-style-medium-400 text-text-seconed mb-[4px]">{{ t(`my.text117`) }}：</p>
					<p class="text-style-h-6-500 text-text-primary">
						{{ roundToNDecimalPlaces(assetsStore.overViewInfo.totalBalance, 'USDT') }}
						{{ assetsStore.overViewInfo.totalBalanceSymbol }}
					</p>
				</div>
				<n-checkbox v-model:checked="state.isAgreeLost">{{ t(`my.text118`) }}</n-checkbox>
				<Button
					@click="state.delConfirmModal = true"
					:disabled="!state.isAgreeLost"
					class="mt-[16px] bg-function-brand px-[16px] w-full h-[40px]">
					<div class="text-style-medium-500 text-always-black">{{ t(`pay.text41`) }}</div>
				</Button>
			</div>
		</div>
	</div>
	<n-modal v-model:show="state.delConfirmModal">
		<div
			class="ph:w-full ph:mx-[8px] w-[402px] border-[1px] border-solid border-border-strong rounded-lg bg-background-primary">
			<div
				class="px-[24px] py-[40px] ph:px-[16px] ph:py-[24px] flex flex-col items-center justify-center">
				<base-icon name="my/my-delete-account-error" :size="80"></base-icon>
				<p class="text-style-body-700 text-text-primary my-[12px]">{{ t(`my.text119`) }}</p>
				<p class="text-style-medium-400 text-text-primary">{{ t(`my.text120`) }}</p>
			</div>
			<div
				class="border-t border-border-gutter flex items-center justify-between px-[24px] ph:px-[16px] py-[12px]">
				<div
					@click="state.delConfirmModal = false"
					class="px-[16px] py-[10px] w-[170px] ph:w-full text-center cursor-pointer text-style-medium-500 text-text-primary rounded bg-background-tertiary">
					{{ t(`pay.text7`) }}
				</div>
				<div
					@click="handleDelConfirm"
					class="px-[16px] py-[10px] w-[170px] ph:w-full ph:ml-[12px] text-center cursor-pointer text-style-medium-500 text-always-white rounded bg-function-sell">
					{{ t(`my.text121`) }}
				</div>
			</div>
		</div>
	</n-modal>
	<!-- 关闭验证弹框 -->
	<n-modal
		v-model:show="state.verifyModal"
		preset="dialog"
		:show-icon="false"
		class="w-full !p-[16px] border border-border-strong rounded-lg bg-background-primary">
		<template #header>
			<h5 class="text-style-h-5-700 text-text-primary">{{ t(`login.text7`) }}</h5>
		</template>
		<template #close>
			<base-icon
				@click="state.verifyModal = false"
				class="text-text-tertiary"
				:size="24"
				name="header/close-drawer-icon"></base-icon>
		</template>
		<div v-if="isPhoneAuth" class="mt-[16px] text-text-primary">
			<div class="mt-[24px]">
				<input-code
					:title="t(`login.text63`)"
					send-title=""
					:send-target="userInfo.mobileNumber"
					:no-need-start-count-down="false"
					@resend="resendOriginMobileCode"
					@complete="handleOriginMobileCodeConfirm"></input-code>
			</div>
		</div>
		<div v-if="userInfo.email" class="w-full mt-[16px]">
			<div class="w-full mt-[24px]">
				<input-code
					:title="t(`login.text53`)"
					send-title=""
					:send-target="userInfo.email"
					:no-need-start-count-down="false"
					@resend="resendOriginEmailCode"
					@complete="handleOriginEmailCodeConfirm"></input-code>
			</div>
		</div>
		<div v-if="isGoogleAuth" class="mt-[24px]">
			<div class="mt-[24px]">
				<input-code
					:title="t(`login.text56`)"
					send-title=" "
					:need-paste="true"
					:need-right-title="false"
					@complete="handleGoogleCodeConfirm"></input-code>
			</div>
		</div>
		<div
			@click="phSubmit"
			class="px-[16px] py-[10px] w-[170px] ph:w-full mt-[16px] text-center cursor-pointer text-style-medium-500 rounded"
			:class="`${checkSubmit ? 'bg-function-sell text-always-white' : 'bg-background-disabled text-text-disabled'}`">
			{{ t(`my.text121`) }}
		</div>
	</n-modal>
	<!-- 删除账号验证 -->
	<VerifyPopup
		v-model="state.delVerifyShow"
		desc=""
		:title="t(`login.text7`)"
		:submit-text="t(`my.text75`)"
		:need-mobile-verify="!!userInfo.isOpenMobileCheck"
		:need-google-verify="!!userInfo.googleStatus"
		:need-email-verify="!!userInfo.email"
		:phone-operation-type="Setting_Send_Code.LOGOUTACCOUNT"
		:email-operation-type="Setting_Send_Email_Code.ACCOUNTLOCK"
		@submit-click="submit" />
</template>
<script setup lang="ts">
import BaseIcon from 'base/icon/index.vue'
import Button from '@/components/base/button/index.vue'
import { computed, reactive, ref, watch, watchEffect } from 'vue'
import { deleteAccount } from '@/api/settings'
import { getEmailCode, getSMSAuthCode } from '@/api/user'
import VerifyPopup from '@/components/verify/index.vue'
import { useUserStore } from '@/store/modules/user'
import { Setting_Send_Code, Setting_Send_Email_Code } from '@/enums/index'
import { useAssetsStore } from '@/store/modules/assets'
import { roundToNDecimalPlaces } from '@/utils/index'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/store/modules/theme'
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()
const theme = useThemeStore()

const { t } = useI18n()

const assetsStore = useAssetsStore()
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
	return props.desc || t(`my.text84`)
})
const state = reactive({
	oldPwd: '',
	password: '',
	confirmPassword: '',
	delStep: '1',
	delReason: '',
	isAgreeLost: false,
	delConfirmModal: false,
	delVerifyShow: false,
	verifyModal: false,
	originMobileCode: '',
	originEmailCode: '',
	googleCode: ''
})

const userStore = useUserStore()
const userInfo = computed(() => userStore.traderInfo)
const reasonList = computed(() => {
	return [
		{
			label: t(`my.text122`),
			value: 1
		},
		{
			label: t(`my.text123`),
			value: 2
		},
		{
			label: t(`my.text124`),
			value: 3
		}
	]
})
const emits = defineEmits(['update:modelValue'])
const goBack = () => {
	state.delStep = '1'
	state.delReason = ''
	state.isAgreeLost = false
	queryDone.value = false
	emits('update:modelValue', false)
}
const isPhoneAuth = computed(() => userStore.traderInfo.isOpenMobileCheck)
const isGoogleAuth = computed(() => !!userStore.traderInfo.googleStatus)
// 删除校验
const handleDelVerify = () => {
	//
	state.delStep = '2'
}
const handleDelConfirm = () => {
	state.delConfirmModal = false
	// state.delVerifyShow = true
	if (appStore.mq === 'web') {
		state.delVerifyShow = true
	} else {
		state.verifyModal = true
	}
}
// 删除校验
const queryDone = ref(false)
const handleDelReason = async () => {
	if (!queryDone.value) {
		queryDone.value = true
		await assetsStore.GetAssetInfo()
		state.delStep = '3'
	} else {
		return
	}
}
const submit = async (result: any) => {
	//
	const { googleCode, originEmailCode, originMobileCode } = result
	const params = {
		reason: state.delReason,
		smsAuthCode: originMobileCode,
		emailAuthCode: originEmailCode,
		googleCode: googleCode
	}
	await deleteAccount(params)
	state.verifyModal = false
	userStore.logOut()
}
const resendOriginMobileCode = () => {
	void getSMSAuthCode({ operationType: Setting_Send_Code.LOGOUTACCOUNT })
}
const handleOriginMobileCodeConfirm = (code: string) => {
	state.originMobileCode = code
}
const resendOriginEmailCode = () => {
	void getEmailCode({ operationType: Setting_Send_Email_Code.ACCOUNTLOCK })
}
const handleOriginEmailCodeConfirm = (code: string) => {
	state.originEmailCode = code
}
const handleGoogleCodeConfirm = (code: string) => {
	state.googleCode = code
}

// 保留账号条款
const linkToHelpCenter = () => {
	window.open(
		`https://kai.zendesk.com/hc/zh-tw/articles/19158359794194-%E9%9A%B1%E7%A7%81%E6%AC%8A%E6%94%BF%E7%AD%96`
	)
}

// watchEffect(() => {

// })
const checkSubmit = computed(() => {
	return (
		(isGoogleAuth.value ? state.googleCode.length === 6 : true) &&
		(isPhoneAuth.value ? state.originMobileCode.length === 6 : true) &&
		(userInfo.value.email ? state.originEmailCode.length === 6 : true)
	)
})
const phSubmit = () => {
	if (!checkSubmit.value) return
	submit({
		googleCode: state.googleCode,
		originEmailCode: state.originEmailCode,
		originMobileCode: state.originMobileCode
	})
}
watch(
	() => userInfo,
	() => {
		const mobileCodeValid = userInfo.value.mobileNumber ? state.originMobileCode.length === 6 : true
		const emailCodeValid = userInfo.value.email ? state.originEmailCode.length === 6 : true
		const googleCodeValid = userInfo.value.googleStatus ? state.googleCode.length === 6 : true

		if (mobileCodeValid && emailCodeValid && googleCodeValid) {
			submit(state)
		}
	}
)
const themeClass = computed(() => {
	return theme.value === 'dark' ? 'dark-radio' : 'light-radio'
})
</script>
<style lang="scss" scoped>
.light-radio {
	--n-box-shadow: inset 0 0 0 1px #57585c !important;
	--n-box-shadow-active: inset 0 0 0 1px #57585c !important;
	--n-box-shadow-focus: inset 0 0 0 1px #57585c !important;
	--n-dot-color-active: #57585c !important;
	--n-box-shadow-hover: inset 0 0 0 1px #57585c !important;
}
.dark-radio {
	--n-box-shadow: inset 0 0 0 1px #c3c3c7 !important;
	--n-box-shadow-active: inset 0 0 0 1px #c3c3c7 !important;
	--n-box-shadow-focus: inset 0 0 0 1px #c3c3c7 !important;
	--n-dot-color-active: #c3c3c7 !important;
	--n-box-shadow-hover: inset 0 0 0 1px #c3c3c7 !important;
}
</style>
