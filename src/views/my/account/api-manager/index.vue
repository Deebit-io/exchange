<template>
	<div
		class="pb-[40px] w-full relative"
		:class="NoScroll ? 'h-[400px] overflow-hidden' : 'max-h-full overflow-y-auto'">
		<div class="web:w-full web:border border-border-gutter web:my-[24px] rounded-2xl web:pt-[24px]">
			<h1 class="text-style-h-4-700 text-text-primary px-6 ph:hidden pd:hidden">
				{{ t(`my.text293`) }}
			</h1>
			<div class="flex items-center justify-start web:mt-[16px]">
				<!-- userInfo.googleStatus google 状态 -->
				<!-- userInfo.mobileNumber 手机验证 -->
				<n-tabs
					type="line"
					animated
					:size="isWeb ? 'large' : 'medium'"
					pane-class="!p-0"
					v-model:value="tabActive"
					:tabs-padding="isWeb ? 24 : 16">
					<n-tab-pane tab-html name="create">
						<template #tab>
							<h2>{{ t(`my.text298`) }}</h2>
						</template>
						<ApiCreate
							@update="hanleUpdate"
							@safetyVerify="state.safetyVerificationShow = true"
							:apiCount="state.apiCount" />
					</n-tab-pane>
					<n-tab-pane name="market">
						<template #tab>
							<h2>{{ t(`my.text299`) }}</h2>
						</template>
						<ApiMarket />
					</n-tab-pane>
					<n-tab-pane name="trade">
						<template #tab>
							<h2>{{ t(`my.text300`) }}</h2>
						</template>
						<ApiTrade />
					</n-tab-pane>
				</n-tabs>
			</div>
		</div>
		<api-log
			v-if="tabActive === 'create' && (isPhoneAuth || isGoogleAuth)"
			ref="apiLogRef"
			:loading="loading"
			:logList="state.logList"
			@getList="getList" />
	</div>

	<!-- 绑定谷歌 -->
	<BindGoogle v-model="state.bindGoogleShow" />
	<!-- 绑定手机 -->
	<VerifyPopup
		v-model="state.bindPhoneShow"
		:back-text="t(`login.text57`)"
		desc=""
		:title="t(`my.text79`)"
		:submit-text="t(`login.text44`)"
		:need-new-mobile-verify="true"
		:need-google-verify="isGoogleAuth"
		:phone-operation-type="Setting_Send_Code.BINDPHONE"
		@submit-click="sendCodeCallback($event, 'bindPhone')" />
	<!-- 安全验证 -->
	<n-modal v-model:show="state.safetyVerificationShow" class="backdrop-blur-md">
		<div>
			<div class="ph:hidden pd:hidden">
				<div
					class="web:w-[402px] ph:w-[90%] ph:max-w-[400px] h-min-[294px] border-[1px] border-solid border-border-strong rounded-lg bg-background-primary">
					<div class="px-[24px] py-[40px] flex flex-col items-center justify-center">
						<base-icon name="my/my-delete-account-warning" :size="80" class="mg-[12px]"></base-icon>
						<p class="text-style-body-700 mt-3">{{ t('utils.txt20') }}</p>
						<p class="text-style-medium-400 text-text-primary mt-3">{{ t(`my.text295`) }}</p>
						<div class="mt-3 w-full">
							<div class="flex cursor-pointer" @click="handleShowSafety('bindGoogleShow')">
								<base-icon :size="24" name="my/my-security-identity"></base-icon>
								<span class="text-link-default text-style-medium-400 ml-1">
									{{ t('my.text296') }}
								</span>
							</div>
							<div class="flex cursor-pointer" @click="handleShowSafety('bindPhoneShow')">
								<base-icon :size="24" name="my/my-security-phone"></base-icon>
								<span class="text-link-default text-style-medium-400 ml-1">
									{{ t('my.text297') }}
								</span>
							</div>
						</div>
					</div>
					<div
						class="border-[1px] border-top-solid border-border-gutter flex items-center justify-between px-[24px] py-[12px]">
						<div
							@click="state.safetyVerificationShow = false"
							class="px-[16px] py-[10px] w-[170px] text-center cursor-pointer text-style-medium-500 text-text-priamry rounded-full bg-background-tertiary">
							{{ t(`pay.text7`) }}
						</div>
						<div
							@click="handleShowSafety('bindGoogleShow')"
							class="px-[16px] py-[10px] w-[170px] text-center cursor-pointer text-style-medium-500 text-text-inverse-primary rounded-full bg-background-inverse-primary">
							{{ t(`my.text294`) }}
						</div>
					</div>
				</div>
			</div>
			<!-- 手机视图  -->
			<div class="web:hidden">
				<div
					class="relative px-[24px] py-[24px] max-w-[400px] h-min-[294px] border-[1px] border-solid border-border-strong rounded-lg bg-background-primary">
					<base-icon
						name="close"
						class="absolute top-[24px] right-[24px] text-text-tertiary"
						:size="20"
						@click="state.safetyVerificationShow = false" />

					<div class="flex flex-col items-center justify-center">
						<base-icon name="my/my-delete-account-warning" :size="80" class="mg-[12px]"></base-icon>
						<p class="text-style-body-700 mt-3">{{ t('utils.txt20') }}</p>
						<p class="text-style-medium-400 text-text-primary mt-3">{{ t(`my.text295`) }}</p>
					</div>
					<div class="mt-3">
						<div
							class="flex cursor-pointer py-[8px] items-center border-b-2"
							@click="handleShowSafety('bindGoogleShow')">
							<div class="flex flex-1 items-center">
								<base-icon :size="24" name="my/my-security-identity"></base-icon>
								<span class="text-link-default text-style-medium-400 ml-1">
									{{ t('my.text296') }}
								</span>
							</div>
							<div
								@click="handleShowSafety('bindGoogleShow')"
								class="px-[10px] py-[6px] text-center cursor-pointer text-style-medium-500 text-text-inverse-primary rounded-full bg-background-inverse-primary">
								{{ t(`my.text294`) }}
							</div>
						</div>
						<div
							class="flex cursor-pointer py-[8px] items-center border-b-2"
							@click="handleShowSafety('bindPhoneShow')">
							<div class="flex flex-1 items-center">
								<base-icon :size="24" name="my/my-security-phone"></base-icon>
								<span class="text-link-default text-style-medium-400 ml-1">
									{{ t('my.text297') }}
								</span>
							</div>
							<div
								@click="handleShowSafety('bindPhoneShow')"
								class="px-[10px] py-[6px] text-center cursor-pointer text-style-medium-500 text-text-inverse-primary rounded-full bg-background-inverse-primary">
								{{ t(`my.text294`) }}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</n-modal>
</template>
<script setup lang="ts">
import BaseIcon from 'base/icon/index.vue'
import BindGoogle from '@/views/my/account/security-settings/components/bind-google.vue'
import ApiCreate from './components/api-create.vue'
import ApiMarket from './components/api-market.vue'
import ApiTrade from './components/api-trade.vue'
import ApiLog from './components/api-log.vue'
import VerifyPopup from '@/components/verify/index.vue'
import { computed, onMounted, reactive, watch, ref } from 'vue'
import { useUserStore } from '@/store/modules/user'
import { Setting_Send_Code } from '@/enums/index'
import notice from '@/components/base/notice'
import { unEnableVerifyGoogle } from '@/api/user'
import { getMyApiList } from '@/api/apiManager'
import {
	bindUserEmail,
	updateUserEmail,
	bindUserPhone,
	updateUserPhone,
	unEnableVerifyPhone
} from '@/api/settings'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()

const { t } = useI18n()
const userStore = useUserStore()
const userInfo = computed(() => userStore.traderInfo)
const state = reactive({
	safetyVerificationShow: false,
	bindGoogleShow: false,
	bindEmailPopupShow: false,
	bindPhoneShow: false,
	closePhoneCheckShow: false,
	apikeyNodifyShow: false,
	logList: [],
	apiCount: 0
})
const tabActive = ref('create')
// 安全验证
const isSafetyVerification = computed(() => {
	const isOpenSafety = isPhoneAuth.value || isGoogleAuth.value
	return !isOpenSafety
})
const NoScroll = computed(() => {
	return state.bindGoogleShow || state.bindPhoneShow
})
watch(
	() => NoScroll.value,
	(flag) => {
		if (flag) {
			useAppStore().setIsScroll(false)
		} else {
			useAppStore().setIsScroll(true)
		}
	}
)

const handleShowSafety = (name: string) => {
	state[name] = true
	state.safetyVerificationShow = false
}
// 安全验证弹框
const sendCodeCallback = (result: any, type: string) => {
	const {
		googleCode,
		newCountryCode,
		newEmailCode,
		newMobileCode,
		newMobileNumber,
		originEmailCode,
		originMobileCode,
		newEmail
	} = result
	switch (type) {
		case 'closeGoogle':
			if (!originMobileCode) return notice.error(t(`my.text87`))
			if (!googleCode) return notice.error(t(`login.text8`))
			unEnableGoogle(originMobileCode, googleCode)
			break
		case 'bindEmail':
			if (!googleCode) return notice.error(t(`login.text8`))
			if (!newEmailCode) return notice.error(t(`my.text88`))
			handleBindEmail(newEmailCode, originMobileCode, googleCode, newEmail)
			break
		case 'changeEmail':
			handleChangeEmail(originEmailCode, newEmailCode, originMobileCode, googleCode, newEmail)
			break
		case 'bindPhone':
			handleBindPhone(newMobileCode, googleCode, newMobileNumber, newCountryCode)
			break
		case 'changePhone':
			handleChangePhone(
				originMobileCode,
				newMobileCode,
				googleCode,
				newMobileNumber,
				newCountryCode
			)
			break
		case 'closePhone':
			handleClosePhoneCheck(originEmailCode, originMobileCode, googleCode)
			break
		default:
			break
	}
	setTimeout(() => {
		userStore.updateUserInfo()
	}, 1000)
}
const unEnableGoogle = async (mobileAuthCode: string, googleAuthCode: string) => {
	const params = {
		smsValidCode: mobileAuthCode,
		googleCode: googleAuthCode
	}
	await unEnableVerifyGoogle(params)
	notice.success(t(`my.text89`))
	state.closeGooglePopupShow = false
}
const handleBindEmail = async (
	newEmailAuthCode: string,
	mobileAuthCode: string,
	googleAuthCode: string,
	email: string
) => {
	await bindUserEmail({
		email: email,
		emailValidCode: newEmailAuthCode,
		smsValidCode: mobileAuthCode,
		googleCode: googleAuthCode
	})
	state.bindEmailPopupShow = false
}
const handleChangeEmail = async (
	emailAuthCode: string,
	newEmailAuthCode: string,
	mobileAuthCode: string,
	googleAuthCode: string,
	email: string
) => {
	//
	const params = {
		emailOldValidCode: emailAuthCode,
		email: email,
		emailNewValidCode: newEmailAuthCode,
		smsValidCode: mobileAuthCode,
		googleCode: googleAuthCode
	}
	await updateUserEmail(params)
	state.changeEmailPopupShow = false
}

const handleClosePhoneCheck = async (
	emailAuthCode: string,
	mobileAuthCode: string,
	googleAuthCode: string
) => {
	const params = {
		emailCode: emailAuthCode,
		smsValidCode: mobileAuthCode,
		googleCode: googleAuthCode
	}
	await unEnableVerifyPhone(params)
	await userStore.updateUserInfo()
	state.closePhoneCheckShow = false
}

const handleBindPhone = async (
	newMobileAuthCode: string,
	googleAuthCode: string,
	newMobileNumber: string,
	newCountryCode: string
) => {
	await bindUserPhone({
		mobileNumber: newMobileNumber,
		smsAuthCode: newMobileAuthCode,
		countryCode: newCountryCode,
		googleCode: googleAuthCode
	})
	state.bindPhoneShow = false
}
const handleChangePhone = async (
	mobileAuthCode: string,
	newMobileAuthCode: string,
	googleAuthCode: string,
	newMobileNumber: string,
	newCountryCode: string
) => {
	const params = {
		countryCode: newCountryCode,
		mobileNumber: newMobileNumber,
		smsAuthCode: newMobileAuthCode,
		authenticationCode: mobileAuthCode,
		googleCode: googleAuthCode
	}
	await updateUserPhone(params)
	state.changePhoneShow = false
}

const isPhoneAuth = computed(() => userStore.traderInfo.isOpenMobileCheck)
const isGoogleAuth = computed(() => !!userStore.traderInfo.googleStatus)
const hanleUpdate = () => {
	getList()
}
const loading = ref(false)
const getList = async () => {
	loading.value = true
	try {
		const res = await getMyApiList({
			page: 1,
			pageSize: 10
		})
		console.log(res, 'res=====')
		state.logList = res.apiList || []
		state.apiCount = res.count || 0
	} catch (err) {}
	loading.value = false
}
onMounted(async () => {
	await userStore.updateUserInfo()
	getList()
	console.log(isSafetyVerification.value, 'isSafetyVerification.value===')
	state.safetyVerificationShow = isSafetyVerification.value
})
</script>
<style scoped lang="scss"></style>
