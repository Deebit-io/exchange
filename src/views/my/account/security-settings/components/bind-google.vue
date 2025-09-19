<template>
	<div
		v-if="modelValue"
		class="ph:hidden pd:hidden fixed top-[64px] w-full h-[calc(100%-40px)] bg-background-primary z-[9] left-0 flex items-start justify-center overflow-auto pb-[40px]">
		<div class="w-[960px]">
			<h5 class="flex items-center h-[80px] text-style-h-5-700 text-text-tertiary" @click="goBack">
				<base-icon :size="20" name="my/my-identity-arrow-left" class="mr-[16px]"></base-icon>
				{{ t(`login.text57`) }}
			</h5>
			<div class="border border-border-gutter rounded-2xl">
				<h4 class="text-style-h-4-700 text-text-primary p-6">{{ t(`my.text91`) }}</h4>
				<BaseStep :total="3" :value="identityStep" class="px-6">
					<div class="flex justify-between items-start">
						<BaseStepItem class="w-[480px]" :title="t(`my.text92`)" :value="1" :step="identityStep">
							<template #content>
								<div class="text-style-medium-400 text-text-tertiary mb-[16px] pt-[16px]">
									<div>{{ t(`my.text93`) }}</div>
									<div>{{ t(`my.text94`) }}</div>
								</div>
								<div class="flex items-center mb-[32px]">
									<img
										:src="GooglePlayIcon"
										alt=""
										class="w-[134px] h-[40px] cursor-pointer"
										@click="goDownload('google')" />
									<img
										:src="AppStoreIcon"
										alt=""
										class="w-[134px] h-[40px] ml-[16px] cursor-pointer"
										@click="goDownload('ios')" />
								</div>
							</template>
						</BaseStepItem>
						<img src="@/assets/img/my/my-bind-google-icon.png" class="w-[120px] h-[120px] mr-24" />
					</div>
					<BaseStepItem class="w-[480px]" :title="t(`my.text95`)" :value="2" :step="identityStep">
						<template #content>
							<div class="text-style-medium-400 text-text-tertiary pt-[16px]">
								{{ t(`my.text96`) }}
								<span class="text-link-default cursor-pointer" @click="handleReset">
									{{ t(`my.text97`) }}
								</span>
							</div>
							<div class="mt-[16px]">
								<img :src="state.bindInfo.googleImg" class="w-[170px] h-[170px] rounded-xl" />
							</div>
							<div class="flex items-center text-style-body-400 text-text-primary my-[8px]">
								{{ t(`my.text98`) }}
								<span class="mx-[8px]">{{ state.bindInfo.googleKey }}</span>
								<base-icon
									:size="16"
									class="text-text-tertiary hover:text-text-primary"
									name="my/my-bind-google-copy"
									@click="handleCopy"></base-icon>
							</div>
							<div class="text-style-medium-400 text-text-warning mb-[32px]">
								{{ t(`my.text99`) }}
							</div>
						</template>
					</BaseStepItem>
					<BaseStepItem class="w-[480px]" :title="t(`my.text100`)" :value="3" :step="identityStep">
						<template #formData>
							<div class="pt-[16px]">
								<base-input
									v-model="state.bindInfo.password"
									:type="state.pwdShow ? 'password' : 'text'"
									:style="{ width: '100%' }"
									:title="t(`my.text67`)"
									:search="false"
									title-class="text-style-medium-400"
									@update:focus="() => (state.pwdShow = true)"
									tip=""></base-input>
								<div class="mt-[24px]">
									<input-code
										:send-title="t(`my.text101`)"
										:title="t(`login.text56`)"
										:no-need-count-down="true"
										:need-right-title="false"
										:need-paste="true"
										@complete="handleConfirmLogin"></input-code>
								</div>
								<Button
									:disabled="!state.bindInfo.password || !state.bindInfo.verifyCode || loading"
									type="primary"
									class="rounded w-full h-[40px] bg-function-brand mt-[16px] hover:bg-function-active"
									:class="
										!state.bindInfo.password || !state.bindInfo.verifyCode
											? 'bg-function-disabled'
											: 'bg-function-brand'
									"
									@click="bindGoogle">
									<div
										class="text-style-medium-500"
										:class="
											!state.bindInfo.password || !state.bindInfo.verifyCode
												? 'text-text-disabled'
												: 'text-always-white'
										">
										{{ t(`my.text62`) }}
									</div>
								</Button>
							</div>
						</template>
					</BaseStepItem>
				</BaseStep>
			</div>
		</div>
	</div>
	<!-- 手机视窗 -->
	<div
		v-if="modelValue"
		class="web:hidden absolute top-[64px] left-0 w-full bg-background-primary z-[9]">
		<div class="w-full h-full">
			<div
				class="flex items-center h-[46px] px-[16px] text-style-body-700 text-text-primary border-b border-border-gutter"
				@click="goBack">
				<base-icon :size="20" name="my/my-identity-arrow-left" class="mr-[10px]"></base-icon>
				{{ t(`login.text57`) }}
			</div>
			<div class="px-[16px] h-[calc(79vh)] overflow-y-auto">
				<h6 class="text-style-h-6-700 text-text-primary pb-[16px] pt-[24px]">
					{{ t(`my.text91`) }}
				</h6>
				<BaseStep :total="3" :value="identityStep">
					<BaseStepItem :title="t(`my.text92`)" :value="1" :step="identityStep" viewPort="ph">
						<template #content>
							<div class="text-style-medium-400 text-text-tertiary mb-[16px] pt-[16px]">
								<div>{{ t(`my.text93`) }}</div>
								<div>{{ t(`my.text94`) }}</div>
							</div>
							<div class="flex items-center mb-[32px]">
								<img
									:src="GooglePlayIcon"
									alt=""
									class="w-[134px] h-[40px] cursor-pointer"
									@click="goDownload('google')" />
								<img
									:src="AppStoreIcon"
									alt=""
									class="w-[134px] h-[40px] ml-[16px] cursor-pointer"
									@click="goDownload('ios')" />
							</div>
						</template>
					</BaseStepItem>
					<BaseStepItem :title="t(`my.text95`)" :value="2" :step="identityStep" viewPort="ph">
						<template #content>
							<div class="text-style-medium-400 text-text-tertiary pt-[16px]">
								{{ t(`my.text96`) }}
							</div>
							<div class="text-style-medium-400 text-link-default mt-[8px]" @click="handleReset">
								{{ t(`my.text97`) }}
							</div>
							<div class="mt-[16px]">
								<img :src="state.bindInfo.googleImg" class="w-[170px] h-[170px] rounded-xl" />
							</div>
							<div class="flex items-center text-style-body-400 text-text-primary my-[8px]">
								{{ t(`my.text98`) }}
								<span class="mx-[8px] text-style-body-700">{{ state.bindInfo.googleKey }}</span>
								<base-icon
									:size="16"
									class="text-text-tertiary"
									name="my/my-bind-google-copy"
									@click="handleCopy"></base-icon>
							</div>
							<div class="text-style-medium-400 text-text-warning mb-[32px]">
								{{ t(`my.text99`) }}
							</div>
						</template>
					</BaseStepItem>
					<BaseStepItem :title="t(`my.text100`)" :value="3" :step="identityStep" viewPort="ph">
						<template #formData>
							<div class="mt-[8px] pt-[16px]">
								<base-input
									v-model="state.bindInfo.password"
									type="password"
									:style="{ width: '100%' }"
									:title="t(`my.text67`)"
									:search="false"
									title-class="text-style-medium-400"
									tip=""></base-input>
								<div class="mt-[24px]">
									<input-code
										:send-title="t(`my.text101`)"
										:title="t(`login.text56`)"
										:no-need-count-down="true"
										:need-right-title="false"
										:need-paste="true"
										@complete="handleConfirmLogin"></input-code>
								</div>
								<Button
									:disabled="!state.bindInfo.password || !state.bindInfo.verifyCode || loading"
									type="primary"
									class="rounded w-full h-[40px] bg-function-brand mt-[24px] hover:bg-function-active"
									:class="
										!state.bindInfo.password || !state.bindInfo.verifyCode
											? 'bg-function-disabled'
											: 'bg-function-brand'
									"
									@click="bindGoogle">
									<div
										class="text-style-medium-500"
										:class="
											!state.bindInfo.password || !state.bindInfo.verifyCode
												? 'text-text-disabled'
												: 'text-always-white'
										">
										{{ t(`my.text62`) }}
									</div>
								</Button>
							</div>
						</template>
					</BaseStepItem>
				</BaseStep>
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import BaseIcon from 'base/icon/index.vue'
import BaseButton from '@/components/base/button/index.vue'
import BaseStep from '@/components/base/steps/index.vue'
import BaseInput from '@/components/base/input/index.vue'
import InputCode from '@/components/base/input-code/index.vue'
import BaseStepItem from '@/components/base/step-item/index.vue'
import GooglePlayIcon from '@/assets/img/my/my-bind-google-google.svg'
import AppStoreIcon from '@/assets/img/my/my-bind-google-app.svg'
import { getGoogleAuthKey, verifyGoogleCode } from '@/api/user'
import { onMounted, reactive, ref } from 'vue'
import { useUserStore } from '@/store/modules/user'
import { copyTextToClipboard } from '@/utils'
import notice from '@/components/base/notice'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const userStore = useUserStore()
const loading = ref<boolean>(false)

const identityStep = ref<number>(3)
const state = reactive({
	step: '3',
	pwdShow: false,
	bindInfo: {
		password: '',
		verifyCode: '',
		googleImg: '',
		googleKey: ''
	}
})
defineProps({
	modelValue: {
		type: Boolean,
		default: false
	}
})
const emits = defineEmits(['update:modelValue'])
const goBack = () => {
	emits('update:modelValue', false)
}
// 验证输入
const handleConfirmLogin = async (authCode: string) => {
	state.bindInfo.verifyCode = authCode
}
const bindGoogle = async () => {
	const params = {
		loginPwd: state.bindInfo.password,
		googleKey: state.bindInfo.googleKey,
		googleCode: state.bindInfo.verifyCode
	}
	loading.value = true
	const verifyResult = await verifyGoogleCode(params).catch(() => {
		loading.value = false
		// notice.error(t(`my.text126`))
	})
	// 验证成功
	if (verifyResult) {
		await userStore.updateUserInfo()
		loading.value = false
		notice.success(t(`my.text102`))
		emits('update:modelValue', false)
	} else {
		loading.value = false
		// notice.error(t(`my.text464`))
	}
}
const getAuthKey = async () => {
	const { googleImg, googleKey } = await getGoogleAuthKey()
	state.bindInfo.googleImg = googleImg
	state.bindInfo.googleKey = googleKey
}
const handleReset = () => {
	// 重新获取
	getAuthKey()
}
const handleCopy = () => {
	copyTextToClipboard(state.bindInfo.googleKey, {
		cb: () => {
			notice.success(t(`home.text134`))
		}
	})
}

const goDownload = (type: string) => {
	if (type === 'google') {
		window.open(
			'https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2&hl=zh'
		)
	} else {
		window.open('https://apps.apple.com/us/app/google-authenticator/id388497605')
	}
}
onMounted(() => {
	getAuthKey()
})
</script>
