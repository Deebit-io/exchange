<template>
	<div>
		<div class="ph:hidden pd:hidden">
			<div class="px-6 pb-6 pt-2">
				<div>
					<div class="flex my-6 w-[500px] text-text-primary">
						<base-icon name="my/warning-fill" :size="24" class="mr-2 !cursor-default"></base-icon>
						{{ t('my.text301') }}
					</div>
					<div class="w-[424px] grid grid-cols-2 gap-4 mb-4">
						<base-input
							v-model="state.apiForm.believeIps"
							:clearable="true"
							:title="t(`my.text302`)"
							:style="{ width: '100%' }"
							:search="false"
							:maxlength="190"
							:error="state.apiFormErr.believeIps"
							size="small"
							@input="handleInput('believeIps')"
							title-class="text-style-medium-400"
							subtitle=""></base-input>
						<base-input
							v-model="state.apiForm.label"
							:clearable="true"
							:title="t(`my.text200`)"
							:style="{ width: '100%' }"
							:error="state.apiFormErr.label"
							:search="false"
							:maxlength="25"
							size="small"
							@input="handleInput('label')"
							title-class="text-style-medium-400"
							subtitle=""></base-input>
						<base-input
							v-model="state.apiForm.smsValidCode"
							:clearable="true"
							v-if="isPhoneAuth"
							:title="t(`my.text104`)"
							:style="{ width: '100%' }"
							:search="false"
							size="small"
							:error="state.apiFormErr.smsValidCode"
							title-class="text-style-medium-400"
							:subtitle="subTitle"
							@input="handleInput('smsValidCode')"
							@subClick="hanleGetCode"></base-input>
						<base-input
							v-model="state.apiForm.googleCode"
							:clearable="true"
							v-if="isGoogleAuth"
							:title="t(`login.text56`)"
							:style="{ width: '100%' }"
							:search="false"
							size="small"
							:error="state.apiFormErr.googleCode"
							@input="handleInput('googleCode')"
							title-class="text-style-medium-400"
							subtitle=""></base-input>
					</div>
					<div
						@click="handleAdd"
						class="cursor-pointer px-8 py-[10px] rounded-full text-style-medium-500 w-fit flex items-center justify-center"
						:class="
							isReaded
								? '!bg-background-disabled text-text-disabled '
								: 'bg-function-brand text-always-black'
						">
						{{ t(`my.text304`) }}
					</div>
				</div>
			</div>
		</div>
		<!-- 手机视图  -->
		<div class="web:hidden">
			<div class="px-4 py-6">
				<div>
					<div class="flex text-text-warning">
						<base-icon name="my/warning-fill" :size="24" class="mr-2"></base-icon>
						{{ t('my.text301') }}
					</div>
				</div>
			</div>
			<div class="grid grid-cols-1 gap-4 px-[16px]">
				<base-input
					v-model="state.apiForm.believeIps"
					:clearable="true"
					:title="t(`my.text302`)"
					:style="{ width: '100%' }"
					:search="false"
					:maxlength="190"
					:error="state.apiFormErr.believeIps"
					size="small"
					@input="handleInput('believeIps')"
					title-class="text-style-medium-400"
					subtitle=""></base-input>
				<base-input
					v-model="state.apiForm.label"
					:clearable="true"
					:title="t(`my.text200`)"
					:style="{ width: '100%' }"
					:error="state.apiFormErr.label"
					:search="false"
					:maxlength="25"
					size="small"
					@input="handleInput('label')"
					title-class="text-style-medium-400"
					subtitle=""></base-input>
				<base-input
					v-model="state.apiForm.smsValidCode"
					:clearable="true"
					v-if="isPhoneAuth"
					:title="t(`my.text104`)"
					:style="{ width: '100%' }"
					:search="false"
					size="small"
					:error="state.apiFormErr.smsValidCode"
					title-class="text-style-medium-400"
					:subtitle="subTitle"
					@input="handleInput('smsValidCode')"
					@subClick="hanleGetCode"></base-input>
				<base-input
					v-model="state.apiForm.googleCode"
					:clearable="true"
					v-if="isGoogleAuth"
					:title="t(`login.text56`)"
					:style="{ width: '100%' }"
					:search="false"
					size="small"
					:error="state.apiFormErr.googleCode"
					@input="handleInput('googleCode')"
					title-class="text-style-medium-400"
					subtitle=""></base-input>
			</div>
			<div
				@click="handleAdd"
				class="cursor-pointer py-[10px] mx-[16px] my-[24px] rounded-full text-style-medium-500 w-fill flex items-center justify-center"
				:class="
					isReaded
						? '!bg-background-disabled text-text-disabled '
						: 'bg-function-brand text-always-black'
				">
				{{ t(`my.text304`) }}
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { reactive, computed } from 'vue'
import BaseInput from '@/components/base/input/index.vue'
const { t } = useI18n()
import { createOpenApiOne } from '@/api/apiManager'
import { useUserStore } from '@/store/modules/user'
import notice from '@/components/base/notice'
const emits = defineEmits(['update', 'safetyVerify'])
const userStore = useUserStore()
import { getSMSAuthCode } from '@/api/user'
import { Setting_Send_Code } from '@/enums/index'
import { dealIp, ipMax } from '@/utils/validate'
import { countDownFn } from '@/hooks/useCountDown'
const { countDown, startCountDown, isCounting, clearCountDown } = countDownFn()
import { inputNum } from '@/utils/format'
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
	} as any
})
const props = defineProps({
	apiCount: {
		type: Number || String,
		default: ''
	}
})

const isPhoneAuth = computed(() => userStore.traderInfo.isOpenMobileCheck)
const isGoogleAuth = computed(() => !!userStore.traderInfo.googleStatus)
const handleInput = (type: any) => {
	if (['googleCode', 'smsValidCode'].includes(type)) {
		// 验证码可能是0开头
		state.apiForm[type] = inputNum(state.apiForm[type], 2, true)
	}
	if (type === 'believeIps') {
		const err = dealIp(state.apiForm[type])
		console.log(err, ipMax(state.apiForm[type]))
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
const handleAdd = async () => {
	if (!(isPhoneAuth.value || isGoogleAuth.value)) {
		emits('safetyVerify')
		return
	}
	checkInput()
	if (isVerify.value) return
	if (props.apiCount >= 5) {
		notice.error(t('my.text312'))
		return
	}
	const res = await createOpenApiOne(state.apiForm)
	if (res) {
		notice.success(t('futures.txt21'))
	}
	state.apiForm = {}
	clearCountDown()
	emits('update')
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
const handleSendPhoneCode = async () => {
	await getSMSAuthCode({
		operationType: Setting_Send_Code.HANDLEOPENAPI
	})
}
const isReaded = computed(() => {
	if (!state.apiForm.label || !state.apiForm.believeIps) {
		return true
	}
	if (isPhoneAuth.value && !state.apiForm.smsValidCode) {
		return true
	}
	if (isGoogleAuth.value && !state.apiForm.googleCode) {
		return true
	}
	return false
})
const hanleGetCode = () => {
	handleSendPhoneCode()
	startCountDown()
}
</script>
