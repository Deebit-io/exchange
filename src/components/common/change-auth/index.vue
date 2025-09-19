<template>
	<base-popup
		:show-footer="false"
		:title="t(`login.text7`)"
		v-model="state.verifyCodeDialog"
		comfirmDisabled>
		<n-tabs
			type="line"
			class="h-full px-6"
			:pane-wrapper-class="'!overflow-visible'"
			animated
			size="large">
			<n-tab-pane v-if="haveGoogleAuth" :tab="t(`login.text60`)" name="google">
				<div class="pb-6">
					<input-code
						@resend="handleCountDown"
						:send-title="t(`login.text56`)"
						:need-paste="true"
						@complete="handleConfirmGoogle"
						:no-need-start-count-down="false"
						send-target=""></input-code>
				</div>
			</n-tab-pane>
			<n-tab-pane v-if="haveEmailAuth" :tab="t(`login.text61`)" name="email">
				<div class="pb-6">
					<input-code
						@resend="handleCountDown"
						:send-title="t(`login.text53`)"
						@complete="handleConfirmEmail"
						:no-need-start-count-down="false"
						send-target=""></input-code>
				</div>
			</n-tab-pane>
			<n-tab-pane v-if="havePhoneAuth" :tab="t(`login.text62`)" name="phone">
				<div class="pb-6">
					<input-code
						@resend="handleCountDown"
						:send-title="t(`login.text63`)"
						@complete="handleConfirmPhone"
						:no-need-start-count-down="false"
						send-target=""></input-code>
				</div>
			</n-tab-pane>
		</n-tabs>
	</base-popup>
</template>
<script setup lang="ts">
import BasePopup from '@/components/base/popup/index.vue'
import InputCode from '@/components/base/input-code/index.vue'
import { useUserStore } from '@/store/modules/user'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const userStore = useUserStore()
const haveGoogleAuth = computed(() => userStore.traderInfo.googleStatus)
const havePhoneAuth = computed(() => userStore.traderInfo.isOpenMobileCheck)
const haveEmailAuth = computed(() => userStore.traderInfo.email)
const handleCountDown = () => {
	//
}
// 提交邮箱验证码
const handleConfirmEmail = () => {
	//
}
// 提交邮箱验证码
const handleConfirmPhone = () => {
	//
}
// 提交邮箱验证码
const handleConfirmGoogle = () => {
	//
}
</script>
