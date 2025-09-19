<template>
	<div class="web:border border-border-gutter rounded-2xl">
		<div class="flex items-center p-[12px] ph:px-[16px] pd:px-[16px] pt-[24px] pb-[16px]">
			<h4 class="text-style-h-4-700 text-text-primary">{{ t(`my.text308`) }}</h4>
		</div>
		<div class="ph:hidden pd:hidden">
			<div class="web:px-[16px]">
				<div class="flex w-full items-center h-[32px] border-b border-border-gutter">
					<div class="w-[20%] text-style-small-400 text-text-tertiary pr-1">
						{{ t('my.text200') }}
					</div>
					<div class="w-[30%] text-style-small-400 text-text-tertiary pr-1">
						{{ t('my.text302') }}
					</div>
					<div class="w-[20%] text-style-small-400 text-text-tertiary pr-1">
						{{ t('my.text303') }}
					</div>
					<div class="w-[20%] flex text-style-small-400 justify-center text-text-tertiary pr-1">
						{{ t('my.text309') }}
					</div>
					<div class="w-[10%] flex justify-end text-style-small-400 text-text-tertiary">
						{{ t('my.text151') }}
					</div>
				</div>
				<div v-if="props.loading" class="flex justify-center py-[64px]"><LottieIcon /></div>
				<div v-else>
					<div
						class="flex items-center h-[56px] w-full border-b border-border-gutter"
						v-for="item in logList"
						:key="item.believeIps">
						<div class="w-[20%] text-style-small-400 text-text-secondary pr-1">
							{{ item.label }}
						</div>
						<div
							class="w-[30%] text-style-small-400 text-text-secondary break-words ellipsis-2 pr-1">
							{{ item.believeIps }}
						</div>
						<div class="w-[20%] text-style-small-400 text-text-secondary pr-1">
							{{ item.token }}
						</div>
						<div class="w-[20%] flex justify-center text-style-small-400 text-text-secondary pr-1">
							<span
								class="text-link-default cursor-pointer"
								@click="handleView(item, 'verifyCodeDialog')">
								{{ t('my.text310') }}
							</span>
						</div>
						<div class="w-[10%] flex justify-end text-style-small-400 text-text-secondary">
							<span
								class="text-link-default cursor-pointer"
								@click="handleView(item, 'apikeyModifyShow')">
								{{ t('my.text64') }}
							</span>
							<span class="text-link-default ml-4 cursor-pointer" @click="delApi(item)">
								{{ t('community.text2') }}
							</span>
						</div>
					</div>
					<div v-if="!logList.length" class="py-[64px]">
						<Empty />
					</div>
				</div>
			</div>
		</div>
		<!-- 手机视图  -->
		<div class="web:hidden">
			<div v-if="props.loading" class="flex justify-center py-[64px]"><LottieIcon /></div>
			<div v-else>
				<div
					class="border-b border-border-gutter p-[16px]"
					v-for="item in logList"
					:key="item.believeIps">
					<div class="flex mb-[12px]">
						<p class="w-[64px] text-style-medium-700 text-text-primary">{{ item.label }}</p>
						<!-- 右边操作区域 -->
						<div class="flex-1 flex justify-end text-style-small-400 text-text-secondary">
							<span
								class="text-link-default cursor-pointer"
								@click="handleView(item, 'apikeyModifyShow')">
								{{ t('my.text64') }}
							</span>
							<span class="text-link-default cursor-pointer ml-[12px]" @click="delApi(item)">
								{{ t('community.text2') }}
							</span>
						</div>
					</div>
					<div class="flex mb-[12px]">
						<p class="w-[64px] text-style-small-400 text-text-tertiary">{{ t('my.text302') }}</p>
						<!-- 右边操作区域 -->
						<div class="flex-1 flex justify-end text-style-body-500 text-text-primary">
							{{ item.believeIps }}
						</div>
					</div>
					<div class="flex mb-[12px]">
						<p class="w-[64px] text-style-small-400 text-text-tertiary">{{ t('my.text303') }}</p>
						<!-- 右边操作区域 -->
						<div class="flex-1 flex justify-end text-style-body-500 text-text-primary">
							{{ item.token }}
						</div>
					</div>
					<div class="flex">
						<p class="w-[64px] text-style-small-400 text-text-tertiary">{{ t('my.text309') }}</p>
						<!-- 右边操作区域 -->
						<div
							class="flex-1 flex justify-end text-link-default cursor-pointer"
							@click="handleView(item, 'verifyCodeDialog')">
							{{ t('my.text310') }}
						</div>
					</div>
				</div>
				<div v-if="!logList.length">
					<Empty />
				</div>
			</div>
		</div>
	</div>
	<!-- 修改APIkey -->
	<base-popup
		:title="t(`my.text311`)"
		:comfirmText="t(`pay.text8`)"
		:contentHidden="false"
		comfirm-type="ghost"
		:leftFooter="true"
		@comfirm="confirmApiKey"
		v-model="state.apikeyModifyShow">
		<div class="px-6 pb-6 grid gap-4">
			<base-input
				v-model="state.apiForm.believeIps"
				:clearable="true"
				:title="t(`my.text302`)"
				:style="{ width: '100%' }"
				:search="false"
				:maxlength="190"
				@input="handleInput('believeIps')"
				:error="state.apiFormErr.believeIps"
				size="small"
				title-class="text-style-medium-400"
				subtitle=""></base-input>
			<base-input
				v-model="state.apiForm.label"
				:clearable="true"
				:title="t(`my.text200`)"
				:style="{ width: '100%' }"
				:search="false"
				:maxlength="25"
				size="small"
				:error="state.apiFormErr.label"
				@input="handleInput('label')"
				title-class="text-style-medium-400"
				subtitle=""></base-input>
			<base-input
				v-model="state.apiForm.smsValidCode"
				:clearable="true"
				:title="t(`my.text104`)"
				:style="{ width: '100%' }"
				:search="false"
				size="small"
				@input="handleInput('smsValidCode')"
				:error="state.apiFormErr.smsValidCode"
				title-class="text-style-medium-400"
				:subtitle="subTitle"
				@subClick="hanleGetCode"
				v-if="isPhoneAuth"></base-input>
			<base-input
				v-model="state.apiForm.googleCode"
				:clearable="true"
				:title="t(`login.text56`)"
				:style="{ width: '100%' }"
				:search="false"
				size="small"
				@input="handleInput('googleCode')"
				:error="state.apiFormErr.googleCode"
				v-if="isGoogleAuth"
				title-class="text-style-medium-400"
				subtitle=""></base-input>
		</div>
	</base-popup>
	<!-- 安全验证 -->
	<base-popup
		:title="t(`login.text7`)"
		:contentHidden="false"
		comfirm-type="ghost"
		:showFooter="false"
		v-model="state.verifyCodeDialog">
		<div class="pb-6 grid gap-4" :class="{ 'px-6': $isWeb, 'px-[16px]': !$isWeb }">
			<input-code
				:title="t(`my.text104`)"
				v-if="isPhoneAuth"
				:need-mobile-verify="true"
				:no-need-start-count-down="false"
				@resend="handleSendPhoneCode"
				@complete="handleOriginMobileCodeConfirm"></input-code>

			<input-code
				:title="t(`login.text56`)"
				:need-paste="true"
				v-if="isGoogleAuth"
				:need-right-title="false"
				@complete="handleGoogleCodeConfirm"></input-code>
		</div>
	</base-popup>

	<!-- 二维码查看 -->
	<base-popup
		:contentHidden="false"
		comfirm-type="primary"
		:showFooter="false"
		v-model="state.verifyQrCode">
		<div class="">
			<div class="flex justify-center text-center">
				<img :src="state.QrcodeUrl" alt="" class="w-[200px]" />
			</div>
			<div class="px-6 pb-10 pt-6">
				<div class="flex text-text-tertiary text-style-small-400">
					Secrekey
					<base-icon
						:size="16"
						class="ml-1 text-text-tertiary hover:text-text-primary"
						name="my/my-bind-google-copy"
						@click="handleCopy"></base-icon>
				</div>
				<div class="text-text-primary mt-1 text-style-small-400">{{ state.secretKey }}</div>
			</div>
			<div class="px-4 py-3 border-t border-border-gutter">
				<base-button block size="large" :type="'secondary'" @click="state.verifyQrCode = false">
					OK
				</base-button>
			</div>
		</div>
	</base-popup>
	<!-- 删除弹框 -->
	<n-modal v-model:show="state.delConfirmModal" class="backdrop-blur-md">
		<div
			class="h-[294px] border-[1px] border-solid border-border-strong rounded-lg bg-background-primary"
			:class="{ 'w-[402px]': $isWeb, 'w-[400px]': !$isWeb }">
			<div class="px-[24px] py-[40px] flex flex-col items-center justify-center">
				<base-icon name="my/my-delete-account-error" :size="80" class="mg-[12px]"></base-icon>
				<p class="text-style-body-700 text-text-primary mb-[12px]">{{ t(`my.text121`) }}</p>
			</div>
			<div
				class="border-[1px] border-top-solid border-border-gutter flex items-center justify-between px-[24px] py-[12px]">
				<div
					@click="state.delConfirmModal = false"
					class="px-[16px] py-[10px] w-[170px] text-center cursor-pointer text-style-medium-500 text-text-priamry rounded-full bg-background-tertiary">
					{{ t(`pay.text7`) }}
				</div>
				<div
					@click="handleDelConfirm"
					class="px-[16px] py-[10px] w-[170px] text-center cursor-pointer text-style-medium-500 text-text-priamry rounded-full bg-function-sell">
					{{ t(`my.text121`) }}
				</div>
			</div>
		</div>
	</n-modal>
</template>
<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import BasePopup from 'base/popup/index.vue'
import BaseButton from 'base/button/index.vue'
import BaseIcon from 'base/icon/index.vue'
import { reactive, computed, watch } from 'vue'
import BaseInput from '@/components/base/input/index.vue'
import { useUserStore } from '@/store/modules/user'
import InputCode from '@/components/base/input-code/index.vue'
import { deleteOpenApi, getOpenApiOne, updateOpenApiOne } from '@/api/apiManager'
import { getSMSAuthCode } from '@/api/user'
import { Setting_Send_Code } from '@/enums/index'
import { countDownFn } from '@/hooks/useCountDown'
const { countDown, startCountDown, isCounting } = countDownFn()
import { copyTextToClipboard } from '@/utils'
import notice from '@/components/base/notice'
import { dealIp, ipMax } from '@/utils/validate'
const userStore = useUserStore()
import { inputNum } from '@/utils/format'
import LottieIcon from '@/components/common/lottie-icon.vue'
import Empty from '@/components/base/empty/index.vue'

const { t } = useI18n()
const state = reactive({
	apiForm: {
		believeIps: '', // ip
		googleCode: '', // google验证码
		label: '', // 备注
		smsValidCode: '' // 短信验证码
	} as any,
	apiFormErr: {
		// 错误提示
		believeIps: '', // ip
		googleCode: '', // google验证码
		label: '', // 备注
		smsValidCode: '' // 短信验证码
	} as any,
	apikeyModifyShow: false,
	verifyCodeDialog: false,
	verifyQrCode: false, // 二维码查看
	QrcodeUrl: '',
	secretKey: '',
	logList: [],
	googleCode: '',
	smsValidCode: '',
	currentRow: {},
	apiCount: 0,
	delConfirmModal: false
})
const isVerify = computed(() => {
	if (state.apiFormErr.believeIps || state.apiFormErr.label) {
		return true
	}
	if (isPhoneAuth.value && (state.apiFormErr.smsValidCode || !state.apiForm.smsValidCode)) {
		return true
	}
	if (isGoogleAuth.value && (state.apiFormErr.googleCode || !state.apiForm.googleCode)) {
		return true
	}
	return false
})
const checkInput = () => {
	const verifyList = ['believeIps', 'googleCode', 'label', 'smsValidCode']
	verifyList.forEach((item: any) => {
		handleInput(item)
	})
}
const confirmApiKey = async () => {
	checkInput()
	if (isVerify.value) {
		state.apikeyModifyShow = true
		return
	}
	await updateOpenApiOne({
		believeIps: state.apiForm.believeIps,
		googleCode: state.apiForm.googleCode,
		label: state.apiForm.label,
		smsValidCode: state.apiForm.smsValidCode,
		token: state.apiForm.token
	})
	notice.success(t('futures.txt21'))
	emits('getList')
}
const emits = defineEmits(['getList'])
const props = defineProps({
	logList: {
		type: Array,
		default: () => []
	},
	loading: {
		type: Boolean,
		default: false
	}
})

const hanleGetCode = () => {
	handleSendPhoneCode()
	startCountDown()
}
const isPhoneAuth = computed(() => userStore.traderInfo.isOpenMobileCheck)
const isGoogleAuth = computed(() => !!userStore.traderInfo.googleStatus)

const handleGoogleCodeConfirm = async (code: any) => {
	if (code) {
		state.googleCode = code
	}
}
const handleOriginMobileCodeConfirm = (code: any) => {
	console.log(code, 'code')
	if (code) {
		state.smsValidCode = code
	}
}
// 倒计时
const subTitle = computed(() => {
	if (isCounting.value) {
		const count = countDown.value > 0 ? `${countDown.value}${t(`login.text18`)}` : t(`login.text14`)
		return count
	} else {
		return t(`login.text15`)
	}
})
// 查看
const fetchOpen = async () => {
	const res = await getOpenApiOne({
		googleCode: state.googleCode,
		smsValidCode: state.smsValidCode,
		token: state.currentRow.token
	})
	state.verifyCodeDialog = false
	state.QrcodeUrl = res.qrCode
	state.secretKey = res.secretKey
	state.verifyQrCode = true
}

const handleInput = (type: any) => {
	if (['googleCode', 'smsValidCode'].includes(type)) {
		state.apiForm[type] = inputNum(state.apiForm[type])
	}
	if (type === 'believeIps') {
		const err = dealIp(state.apiForm[type])
		let errTxt = t('my.text313')
		if (!err) {
			if (!ipMax(state.apiForm[type])) {
				errTxt = t('my.text330')
			}
		} else {
			errTxt = ''
		}
		state.apiFormErr[type] = !state.apiForm[type] ? t('my.text313') : errTxt
	} else if (type === 'label') {
		state.apiFormErr[type] = state.apiForm[type] ? '' : t('my.text314')
	} else if (type === 'googleCode') {
		if (isGoogleAuth.value) {
			state.apiFormErr[type] = state.apiForm[type] ? '' : t('my.text315')
		} else {
			state.apiFormErr[type] = ''
		}
	} else if (type === 'smsValidCode') {
		if (isPhoneAuth.value) {
			state.apiFormErr[type] = state.apiForm[type] ? '' : t('my.text316')
		} else {
			state.apiFormErr[type] = ''
		}
	}
}
watch([() => state.googleCode, () => state.smsValidCode], () => {
	console.log(
		isPhoneAuth.value,
		isGoogleAuth.value,
		state.smsValidCode.length > 5,
		state.googleCode.length > 5
	)
	if (
		isPhoneAuth.value &&
		isGoogleAuth.value &&
		state.smsValidCode.length > 5 &&
		state.googleCode.length > 5
	) {
		fetchOpen()
	}
	if (isPhoneAuth.value && !isGoogleAuth.value && state.smsValidCode.length > 5) {
		fetchOpen()
	}
	if (!isPhoneAuth.value && isGoogleAuth.value && state.googleCode.length > 5) {
		fetchOpen()
	}
})

const handleSendPhoneCode = async () => {
	await getSMSAuthCode({
		operationType: Setting_Send_Code.HANDLEOPENAPI
	})
}
const handleView = (item: object, type: any) => {
	state.currentRow = item
	state[type] = true
	console.log('vison handleView type:', type, item)
	if (type === 'apikeyModifyShow') {
		state.apiForm = JSON.parse(JSON.stringify(item))
	}
}
const delApi = async (item: object) => {
	state.currentRow = item
	state.delConfirmModal = true
}
const handleDelConfirm = async () => {
	await deleteOpenApi({
		token: state.currentRow.token
	})
	notice.success(t('community.postItemDeleteSuccessText'))
	state.delConfirmModal = false
	emits('getList')
}
const handleCopy = () => {
	copyTextToClipboard(state.secretKey, {
		cb: () => {
			notice.success(t(`home.text134`))
		}
	})
}
</script>
