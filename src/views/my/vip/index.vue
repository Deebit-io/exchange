<script setup lang="ts">
import Header from './components/header.vue'
import UpgradeGrade from './components/upgrade-grade.vue'
import FuturesTrade from './components/futures-trade.vue'
import DepositWithdraw from './components/deposit-withdraw.vue'
import FooterDesc from './components/footer-desc.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useI18n } from 'vue-i18n'
import { getVipInfo } from '@/api/vip'
import { useUserStore } from '@/store/modules/user'
import { provide, reactive, ref } from 'vue'
const { t } = useI18n()
const { isPh, isWeb } = useWindowResize()
const userStore = useUserStore()
const vipInfo = reactive({}) as any
provide('vipInfo', vipInfo)
const initInfo = () => {
	if (!userStore.isLogin) {
		return
	}
	getVipInfo().then((res) => {
		if (res) {
			for (const prop in res) {
				vipInfo[prop] = res[prop]
			}
		}
	})
}
initInfo()
const maxLelvel = ref(6)
</script>
<template>
	<div class="web-container web:block">
		<Header />
		<UpgradeGrade v-if="userStore.isLogin && vipInfo.vipLevel !== maxLelvel" />
		<div v-if="!isPh" class="text-style-h-3-700 text-text-primary mt-[40px] mb-[24px]">
			{{ t('other.text63') }}
		</div>
		<div v-else class="text-style-h-4-500 text-text-primary mt-[16px] mb-[0px] px-[16px]">
			{{ t('other.text63') }}
		</div>
		<n-tabs
			type="line"
			class="h-full"
			:pane-wrapper-class="'!overflow-visible'"
			animated
			:tabs-padding="isWeb ? 0 : 16"
			size="large">
			<n-tab-pane style="--n-pane-padding-top: 16px" :tab="t('home.text7')" :name="t('home.text7')">
				<FuturesTrade />
				<FooterDesc />
			</n-tab-pane>
			<n-tab-pane
				style="--n-pane-padding-top: 16px"
				:tab="t('other.text62')"
				:name="t('other.text62')">
				<DepositWithdraw />
			</n-tab-pane>
		</n-tabs>
	</div>
</template>
