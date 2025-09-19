<template>
	<div v-if="isShow" class="w-full bg-background-primary flex items-start justify-center">
		<div :class="isWeb ? 'w-[960px] mx-auto' : 'w-full px-4'">
			<div
				:class="
					isWeb
						? 'h-[80px] text-text-tertiary text-style-h-5-700'
						: 'h-[46px] text-text-primary text-style-body-500'
				"
				class="flex items-center cursor-pointer"
				@click="identityStep === 1 ? goBack() : (identityStep -= 1)">
				<base-icon
					:size="20"
					name="my/my-identity-arrow-left"
					:class="isWeb ? 'mr-4' : 'mr-3'"></base-icon>
				{{ t(`my.text19`) }}
			</div>
			<h4
				class="text-text-primary"
				:class="isWeb ? 'text-style-h-4-700 p-6' : 'text-style-h-6-700 pb-4 pt-6'">
				{{ t('my.text452') }}
			</h4>
			<div>
				<BaseStep :total="3" :value="identityStep">
					<BaseStepItem
						:title="t('my.text458')"
						:value="1"
						:step="identityStep"
						:isChecked="canGoStepTwo">
						<template #formData>
							<p class="text-style-medium-400 text-text-primary">{{ t(`my.text460`) }}</p>
							<div class="mt-6">
								<p class="text-style-medium-400 text-text-primary mb-1">{{ t(`my.text21`) }}</p>
								<country-select
									class="mr-2"
									:width="isWeb ? '480px' : '100%'"
									:popup-width="isWeb ? '480px' : '100%'"
									:display-key="'id'"
									@select="selectCountry"
									v-model:model-value="identityInfo.countryId"
									v-model:model-name="identityInfo.countryName"
									v-model:model-code="identityInfo.countryCode"></country-select>
							</div>
							<div class="mt-6">
								<p class="text-style-medium-400 text-text-primary mb-1">{{ t(`my.text22`) }}</p>
								<div
									v-for="(item, index) in idOptions"
									:key="index"
									@click="identityInfo.certificateType = item.id"
									:class="isWeb ? 'max-w-[480px]' : '100%'"
									class="flex items-center mb-1 max-w-[480px] cursor-pointer">
									<div class="mr-1">
										<base-icon
											v-if="item.id === identityInfo.certificateType"
											:size="16"
											name="my/checked"
											fill-class="text-text-primary"></base-icon>
										<base-icon
											v-else
											:size="16"
											name="my/uncheck"
											class="text-text-secondary"></base-icon>
									</div>
									<span class="text-style-medium-400 text-text-primary">{{ item.text }}</span>
								</div>
							</div>
							<div class="mt-6">
								<base-input
									v-model.trim="identityInfo.familyName"
									type="text"
									:style="{ width: isWeb ? '480px' : '100%' }"
									:title="t(`my.text24`)"
									:search="false"
									title-class="text-style-medium-400"
									tip=""></base-input>
							</div>
							<div class="mt-6">
								<base-input
									v-model.trim="identityInfo.name"
									type="text"
									:style="{ width: isWeb ? '480px' : '100%' }"
									:title="t(`my.text23`)"
									:search="false"
									title-class="text-style-medium-400"
									tip=""></base-input>
							</div>
							<div class="mt-6">
								<base-input
									v-model="identityInfo.certificateNumber"
									type="text"
									:error="documentError"
									:style="{ width: isWeb ? '480px' : '100%' }"
									:title="t(`my.text26`)"
									:search="false"
									title-class="text-style-medium-400"
									tip=""></base-input>
							</div>
							<div class="mt-6">
								<p class="text-style-medium-400 text-text-primary mb-[4px]">
									{{ t('setting.text2') }}
								</p>
								<base-date-picker
									:class="isWeb ? 'w-[480px]' : 'w-full'"
									class="bg-background-input rounded-full"
									v-model:formatted-value="identityInfo.birthday"
									value-format="yyyy-MM-dd"
									:placeholder="t('setting.text1')"
									:actions="[]"
									clearable
									:is-date-disabled="disablePreviousDate"
									type="date">
									<template #date-icon>
										<base-icon name="down-arrow" fill="text-text-tertiary" :size="16" />
									</template>
								</base-date-picker>
							</div>
							<div class="mt-6 text-style-medium-400 text-text-secondary">
								<div>1.{{ t(`my.text27`) }}</div>
								<div>2.{{ t(`my.text28`) }}</div>
							</div>
							<div
								@click="goStepTwo"
								class="mt-[24px] text-style-medium-500 rounded-full py-[10px] px-4 text-center cursor-pointer"
								:class="[
									canGoStepTwo && identityInfo.countryName
										? 'bg-function-brand text-always-black hover:opacity-80'
										: 'bg-background-disabled text-text-disabled hover:bg-border-strong !cursor-not-allowed',
									isWeb ? 'w-[480px] ' : 'w-full'
								]">
								{{ t(`login.text5`) }}
							</div>
						</template>
						<!-- 第一步选定内容 -->
						<template #content>
							<div class="text-style-body-700 text-text-primary mb-[8px] mt-[24px]">
								{{ identityInfo.name + ' ' + identityInfo.familyName }}
							</div>
							<div class="text-style-medium-400 text-text-tertiary mb-[8px]">
								{{ t(`my.text21`) }}
								<span class="text-style-medium-400 text-text-primary ml-[8px]">
									{{ identityInfo.countryName }}
								</span>
							</div>
							<div class="text-style-medium-400 text-text-tertiary mb-[8px]">
								{{ t(`my.text22`) }}
								<span class="text-style-medium-400 text-text-primary ml-[8px]">
									{{ idCardType.find((item) => item.id === identityInfo.certificateType)?.text }}
								</span>
							</div>
							<div class="text-style-medium-400 text-text-tertiary mb-[8px]">
								{{ t(`my.text26`) }}
								<span class="text-style-medium-400 text-text-primary ml-[8px]">
									{{ identityInfo.certificateNumber }}
								</span>
							</div>
							<!-- <div class="text-style-medium-400 text-text-tertiary mb-[8px]">
								{{ t(`setting.text2`) }}
								<span class="text-style-medium-400 text-text-primary ml-[8px]">
									{{ identityInfo.birthday }}
								</span>
							</div> -->
						</template>
					</BaseStepItem>
					<BaseStepItem
						:title="t(`my.text29`)"
						:value="2"
						:step="identityStep"
						:isChecked="canSubmit">
						<template #formData>
							<div class="text-style-medium-400 text-text-secondary mt-[24px]">
								<div>1.{{ t(`my.text30`) }}</div>
								<div>2.{{ t(`my.text31`) }}</div>
								<!-- <div>3.{{ t(`my.text32`) }}</div> -->
							</div>
							<div class="mt-[24px]">
								<div class="flex items-center text-style-medium-500 text-text-primary mb-[4px]">
									{{ t(`my.text33`) }}
									<n-tooltip
										v-if="!isWeb"
										placement="bottom"
										class="bg-background-tooltip"
										trigger="click">
										<template #trigger>
											<base-icon
												class="ml-1"
												name="my/my-upload-tips"
												:size="16"
												fill-class="text-text-secondary"></base-icon>
										</template>
										<img
											:src="theme.value === 'dark' ? DarkFront : LightFront"
											class="max-w-full max-h-full object-contain w-[216px] h-[160px]" />
									</n-tooltip>
								</div>
								<BaseUpload
									ref="uploadFirst"
									:title="t(`my.text34`)"
									:clear="uploadFirstClear"
									@change="handleFrontChange">
									<img
										v-if="isWeb"
										:src="theme.value === 'dark' ? DarkFront : LightFront"
										class="max-w-full max-h-full ml-6 object-contain w-[216px] h-[160px]" />
								</BaseUpload>
								<Button
									v-if="uploadState.firstInfo?.filenameStr"
									:class="isWeb ? 'w-[480px]' : 'w-full'"
									class="!bg-background-primary border-solid border-[1px] border-border-strong rounded mt-[4px]"
									@click="reloadFirst">
									<div class="text-style-small-500 text-text-primary">{{ t(`my.text35`) }}</div>
								</Button>
							</div>
							<div class="mt-[24px]">
								<div class="flex items-center text-style-medium-500 text-text-primary mb-[4px]">
									{{ t(`my.text36`) }}
									<n-tooltip
										v-if="!isWeb"
										placement="bottom"
										class="bg-background-tooltip"
										trigger="click">
										<template #trigger>
											<base-icon
												class="ml-1"
												name="my/my-upload-tips"
												:size="16"
												fill-class="text-text-secondary"></base-icon>
										</template>
										<img
											:src="theme.value === 'dark' ? DarkSecond : LightSecond"
											class="max-w-full max-h-full object-contain w-[216px] h-[160px]" />
									</n-tooltip>
								</div>
								<BaseUpload
									ref="uploadSecond"
									:title="t(`my.text36`)"
									:clear="uploadSecondClear"
									@change="handleSecondChange">
									<img
										v-if="isWeb"
										:src="theme.value === 'dark' ? DarkSecond : LightSecond"
										class="max-w-full max-h-full ml-6 object-contain w-[216px] h-[160px]" />
								</BaseUpload>
								<Button
									v-if="uploadState.secondInfo?.filenameStr"
									:class="isWeb ? 'w-[480px]' : 'w-full'"
									class="!bg-background-primary border-solid border-[1px] border-border-strong rounded mt-[4px]"
									@click="reloadSecond">
									<div class="text-style-small-500 text-text-primary">{{ t(`my.text37`) }}</div>
								</Button>
							</div>
							<div
								@click="submit"
								class="text-style-medium-500 rounded-full py-[10px] px-4 text-center cursor-pointer"
								:class="[
									canSubmit
										? 'bg-function-brand text-always-black hover:opacity-80'
										: 'bg-background-disabled text-text-disabled hover:bg-border-strong !cursor-not-allowed',
									isWeb ? 'w-[480px] mt-[24px]' : 'w-full mt-[32px]'
								]">
								{{ t(`my.text47`) }}
							</div>
						</template>
					</BaseStepItem>
					<BaseStepItem :title="t(`my.text47`)" :value="3" :step="identityStep"></BaseStepItem>
				</BaseStep>
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { defineModel, ref, reactive, computed, watch } from 'vue'
import BaseIcon from '@/components/base/icon/index.vue'
import BaseStep from '@/components/base/steps/index.vue'
import BaseStepItem from '@/components/base/step-item/index.vue'
import CountrySelect from '@/components/common/country-select/country-select.vue'
import BaseInput from '@/components/base/input/index.vue'
import BaseDatePicker from '@/components/base/date-picker/index.vue'
import BaseUpload from '@/components/base/upload/index.vue'
import { UploadFileResult } from '@/utils/upload'
import DarkFront from '@/assets/img/my/my-identity-front.svg'
import DarkSecond from '@/assets/img/my/my-identity-second.svg'
import LightFront from '@/assets/img/my/my-identity-front-light.svg'
import LightSecond from '@/assets/img/my/my-identity-second-light.svg'
import notice from '@/components/base/notice'
import { authRealPersonal } from '@/api/settings'
import { Identity_Type_Enum } from '@/enums/setting.ts'
import { useThemeStore } from '@/store/modules/theme'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useUserStore } from '@/store/modules/user/index.ts'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const { t } = useI18n()
const theme = useThemeStore()

const isShow = defineModel('isShow', { type: Boolean, default: false })

watch([isShow, () => isWeb.value], () => {
	if (isShow.value) {
		isWeb.value ? useAppStore().setIsScroll(true) : useAppStore().setIsScroll(false)
	} // 这里设置滚动实际是为了控制自适应页面下AccountSelect是否显示
})

const identityStep = ref<number>(1)
const identityInfo = reactive({
	countryCode: '',
	countryName: '',
	countryId: '',
	certificateType: '',
	certificateNumber: '',
	firstPhoto: '',
	secondPhoto: '',
	familyName: '',
	name: '',
	birthday: null,
	numberCode: ''
})

const selectCountry = (countryInfo: {}) => {
	identityInfo.countryCode = countryInfo?.numberCode
	identityInfo.countryName = countryInfo?.showName
	identityInfo.countryId = countryInfo?.id
	identityInfo.numberCode = countryInfo?.modelCode
}

const chinaOptions = ref([
	{
		text: t(`my.text49`),
		isChecked: false,
		show: identityInfo.countryCode === '156',
		id: Identity_Type_Enum.ID
	}
])
const idCardType = computed(() => {
	return [
		{
			text: t(`my.text49`),
			isChecked: false,
			show: identityInfo.countryCode !== '156',
			id: Identity_Type_Enum.ID
		},
		{
			text: t(`my.text50`),
			isChecked: false,
			show: identityInfo.countryCode !== '156',
			id: Identity_Type_Enum.DRVINGLICENSE
		},
		{
			text: t(`my.text51`),
			isChecked: false,
			show: identityInfo.countryCode !== '156',
			id: Identity_Type_Enum.PASSPORT
		},
		{
			text: t(`my.text52`),
			isChecked: false,
			show: identityInfo.countryCode !== '156',
			id: Identity_Type_Enum.OTHERDOCUMENTS
		}
	]
})
const idOptions = computed(() => {
	return identityInfo.countryCode === '156' ? chinaOptions.value : idCardType.value
})

const lastNameError = computed(() => {
	// const reg = /^[^\s]+$/
	return identityInfo.familyName ? '' : t('my.txt7196')
})
const firstNameError = computed(() => {
	// const reg = /^[^\s]+$/
	return identityInfo.name ? '' : t('my.txt7195')
})

const documentError = computed(() => {
	const reg = /^[a-zA-Z0-9]+$/
	return identityInfo.certificateNumber
		? reg.test(identityInfo.certificateNumber)
			? ''
			: t('my.txt7198')
		: ''
})

const disablePreviousDate = (ts: number) => {
	return ts > Date.now()
}

const canGoStepTwo = computed(() => {
	return !!(
		identityInfo.familyName &&
		!lastNameError.value && // Username validation and its required || Username 驗證及其要求
		identityInfo.name &&
		!firstNameError.value && // First name validation and its required  || Firstname 驗證及其要求
		identityInfo.certificateNumber &&
		!documentError.value && // Document KYC validation and its required  || KYC 驗證及其要求
		identityInfo.birthday
	)
})

const uploadFirstClear = ref(false)
const uploadSecondClear = ref(false)
const uploadState = reactive({
	firstInfo: {},
	secondInfo: {}
})
// 上传第一张
const handleFrontChange = async (result: UploadFileResult) => {
	uploadState.firstInfo = result
	identityInfo.firstPhoto = result?.filenameStr || ''
}
// 上传第二张
const handleSecondChange = async (result: UploadFileResult) => {
	uploadState.secondInfo = result
	identityInfo.secondPhoto = result?.filenameStr || ''
}

const reloadFirst = () => {
	//
	uploadState.firstInfo = {}
	uploadFirstClear.value = !uploadFirstClear.value
}
const reloadSecond = () => {
	//
	uploadState.secondInfo = {}
	uploadSecondClear.value = !uploadSecondClear.value
}

const goStepTwo = () => {
	if (!identityInfo.countryName) return notice.error(t(`my.choosecountry`))
	if (canGoStepTwo.value) {
		identityStep.value = 2
	}
}

const canSubmit = computed(
	() => !!(uploadState.firstInfo.filenameStr && uploadState.secondInfo.filenameStr)
)

const submit = async () => {
	// 信息填写未完善静止提交
	if (!canSubmit.value) return
	// 接口参数修改(2025-3-22)
	let obj = { ...identityInfo }
	obj.numberCode = identityInfo.countryCode
	obj.countryCode = identityInfo.countryId

	await authRealPersonal(obj)
	// await authRealPersonal(identityInfo)
	// notice.success(t(`my.text53`))
	useUserStore().getUserKycInfo() // 获取用户kyc认证信息
	goBack()
}

watch(
	() => isShow.value,
	() => {
		;(identityInfo.countryCode = ''),
			(identityInfo.countryName = ''),
			(identityInfo.countryId = ''),
			(identityInfo.certificateType = '1'), // 默认选中身份证
			(identityInfo.certificateNumber = ''),
			(identityInfo.familyName = ''),
			(identityInfo.name = ''),
			(identityInfo.birthday = null)
	}
)

const goBack = () => {
	isShow.value = false
	useAppStore().setIsScroll(true)
}
</script>

<style scoped></style>
