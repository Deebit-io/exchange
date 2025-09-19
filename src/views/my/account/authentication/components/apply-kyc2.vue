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
			<div
				class="text-text-primary"
				:class="isWeb ? 'text-style-h-4-700 p-6' : 'text-style-h-6-700 pb-4 pt-6'">
				{{ t('my.text453') }}
			</div>
			<div>
				<BaseStep :total="2" :value="identityStep">
					<BaseStepItem
						:title="t(`my.text48`)"
						:value="1"
						:step="identityStep"
						:isChecked="canSubmit">
						<template #formData>
							<div class="my-6">
								<div class="text-style-body-700 text-text-primary mb-[8px] mt-[24px]">
									{{ name }}
								</div>
								<div class="text-style-medium-400 text-text-tertiary mb-[8px]">
									{{ t(`my.text21`) }}
									<span class="text-style-medium-400 text-text-primary ml-[8px]">
										{{ country }}
									</span>
								</div>
								<div class="text-style-medium-400 text-text-tertiary mb-[8px]">
									{{ t(`my.text22`) }}
									<span class="text-style-medium-400 text-text-primary ml-[8px]">
										{{ idType }}
									</span>
								</div>
								<div class="text-style-medium-400 text-text-tertiary mb-[8px]">
									{{ t(`my.text26`) }}
									<span class="text-style-medium-400 text-text-primary ml-[8px]">
										{{ idNumber }}
									</span>
								</div>
							</div>
							<div class="flex items-center text-style-medium-500 text-text-primary mb-[4px]">
								{{ t(`my.text38`) }}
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
										:src="theme.value === 'dark' ? DarkThree : LightThree"
										class="max-w-full max-h-full object-contain w-[216px] h-[160px]" />
								</n-tooltip>
							</div>
							<div class="text-style-medium-400 text-text-secondary">{{ t(`my.text39`) }}</div>
							<div class="text-style-medium-400 text-text-secondary my-[4px]">
								<div>1.{{ t(`my.text40`) }}</div>
								<div>2.{{ t(`my.text41`) }}</div>
								<div>
									3.{{ t(`my.text42`) }}:
									<a class="text-link-default" href="https://www.deebit.top/">www.deebit.com</a>
								</div>
								<div>4.{{ t(`my.text43`) }}:</div>
								<div class="text-link-default">
									{{ t(`my.text44`) }}
								</div>
							</div>
							<BaseUpload
								ref="uploadThree"
								:title="t(`my.text45`)"
								:clear="uploadThreeClear"
								@change="handleThreeChange">
								<img
									v-if="isWeb"
									:src="theme.value === 'dark' ? DarkThree : LightThree"
									class="max-w-full max-h-full ml-6 object-contain w-[216px] h-[160px]" />
							</BaseUpload>
							<Button
								v-if="uploadState.threeInfo?.filenameStr"
								:class="isWeb ? 'w-[480px]' : 'w-full'"
								class="!bg-background-primary h-10 border-solid border-[1px] border-border-strong rounded mt-[4px]"
								@click="reloadThree">
								<div class="text-style-small-500 text-text-primary">
									{{ t(`my.text46`) }}
								</div>
							</Button>
							<div
								@click="submit"
								class="text-style-medium-500 rounded-full py-[10px] px-4 text-center cursor-pointer"
								:class="[
									canSubmit
										? 'bg-background-inverse-primary text-text-inverse-primary hover:bg-background-inverse-disabled'
										: 'bg-background-disabled text-text-disabled hover:bg-border-strong !cursor-not-allowed',
									isWeb ? 'w-[480px] mt-[24px]' : 'w-full mt-[32px]'
								]">
								{{ t(`my.text47`) }}
							</div>
						</template>
					</BaseStepItem>
					<BaseStepItem :title="t(`my.text47`)" :value="2" :step="identityStep"></BaseStepItem>
				</BaseStep>
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { defineModel, defineProps, ref, reactive, computed, watch } from 'vue'
import BaseIcon from '@/components/base/icon/index.vue'
import BaseStep from '@/components/base/steps/index.vue'
import BaseStepItem from '@/components/base/step-item/index.vue'
import BaseUpload from '@/components/base/upload/index.vue'
import { UploadFileResult } from '@/utils/upload'
import DarkThree from '@/assets/img/my/my-identity-three.svg'
import LightThree from '@/assets/img/my/my-identity-three-light.svg'
import notice from '@/components/base/notice'
import { applyKyc2 } from '@/api/settings'
import { useThemeStore } from '@/store/modules/theme'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useUserStore } from '@/store/modules/user/index.ts'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const { t } = useI18n()
const theme = useThemeStore()

defineProps({
	name: {
		type: String,
		default: ''
	},
	country: {
		type: String,
		default: ''
	},
	idType: {
		type: String,
		default: ''
	},
	idNumber: {
		type: String,
		default: ''
	}
})
const isShow = defineModel('isShow', { type: Boolean, default: false })
watch([isShow, () => isWeb.value], () => {
	if (isShow.value) {
		isWeb.value ? useAppStore().setIsScroll(true) : useAppStore().setIsScroll(false)
	}
})

const identityStep = ref<number>(1)
const identityInfo = reactive({
	thirdPhoto: ''
})

const uploadThreeClear = ref(false)
const uploadState = reactive({
	threeInfo: {}
})

// 上传第三张
const handleThreeChange = async (result: UploadFileResult) => {
	uploadState.threeInfo = result
	identityInfo.thirdPhoto = result?.filenameStr || ''
}

const reloadThree = () => {
	//
	uploadState.threeInfo = {}
	uploadThreeClear.value = !uploadThreeClear.value
}

const canSubmit = computed(() => !!uploadState.threeInfo.filenameStr)

const submit = async () => {
	await applyKyc2(identityInfo)
	notice.success(t(`my.text53`))
	useUserStore().getUserKycInfo() // 获取用户kyc认证信息
	goBack()
}

const goBack = () => {
	isShow.value = false
	useAppStore().setIsScroll(true)
}
</script>

<style scoped></style>
