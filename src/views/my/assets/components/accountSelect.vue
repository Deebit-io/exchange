<template>
	<div class="w-full">
		<div
			@click="handleClick"
			class="w-full h-[48px] px-[16px] py-[12px] flex justify-between items-center text-style-body-700 text-text-primary border-b border-solid border-border-gutter bg-background-primary">
			<span>{{ selectedAccount.label }}</span>
			<base-icon
				class="text-text-tertiary"
				v-if="isShow"
				:size="16"
				name="header/arrow-up-icon"></base-icon>
			<base-icon
				v-else
				class="text-text-tertiary"
				:size="16"
				name="header/arrow-down-icon"></base-icon>
		</div>
		<n-drawer
			v-model:show="isShow"
			:default-height="drawerHeight"
			:resizable="true"
			placement="top"
			class="bg-background-primary shadow-none"
			to="#accountContainer">
			<n-drawer-content class="!bg-background-primary">
				<div
					@click="handleSelect(item)"
					v-for="(item, index) in options"
					:key="index"
					class="w-full h-[48px] px-[16px] py-[12px] text-style-body-500 text-text-tertiary"
					:class="{ '!text-text-primary': item.value === selectedAccount.value }">
					{{ item.label }}
				</div>
			</n-drawer-content>
		</n-drawer>
		<div
			class="custom-header-account-drawer w-full web:hidden block overflow-hidden absolute h-[100vh] pointer-events-none"
			id="accountContainer"></div>
	</div>
</template>

<script setup>
import BaseIcon from '@/components/base/icon/index.vue'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAssetsStore } from '@/store/modules/assets/index'
import { useRouter, useRoute } from 'vue-router'
import myRoutes from '@/router/modules/my.ts'

const router = useRouter()
const route = useRoute()
const { t } = useI18n()
const options = computed(() => {
	if (/\/my\/assets|deposit|withdraw/.test(route.path)) {
		return [
			{
				value: 'overview',
				label: t('home.text23'),
				path: '/my/assets/overview'
			},
			{
				value: 'follow',
				label: t('my.text133'),
				path: '/my/assets/copy-trade-account'
			},
			{
				value: 'contract',
				label: t('home.text25'),
				path: '/my/assets/futures-account'
			},
			{
				value: 'spot',
				label: t('my.text331'),
				path: '/my/assets/spot-account'
			},
			{
				value: 'funding',
				label: t('home.text24'),
				path: '/my/assets/otc-account'
			}
		]
	} else if (route.path.includes('/my/my-order')) {
		return [
			{
				value: 'spot',
				name: 'orderSpot',
				label: t('home.text18'),
				path: '/my/my-order/spot',
				mediumPath: 'myOrder'
			},
			{
				value: 'st-futures',
				name: 'orderStFutures',
				label: t('home.text20'),
				path: '/my/my-order/st-futures',
				mediumPath: 'myOrder'
			},
			{
				value: 'futures',
				name: 'orderFutures',
				label: t('home.text19'),
				path: '/my/my-order/futures',
				mediumPath: 'myOrder'
			},
			{
				value: 'c2c-order',
				name: 'c2cOrder',
				label: t(`c2c.text86`),
				path: '/my/my-order/c2c-order',
				mediumPath: 'myOrder'
			},
			{
				value: 'b2c-order',
				name: 'b2cOrder',
				label: t(`buycoin.txt50`),
				path: '/my/my-order/b2c-order',
				mediumPath: 'myOrder'
			},
			{
				value: 'wallet-history-record',
				name: 'orderWalletHistoryRecord',
				label: t('home.text21'),
				path: '/my/my-order/wallet-history-record',
				mediumPath: 'myOrder'
			}
		]
	} else {
		return [
			{
				value: 'overview',
				label: t('my.text287'),
				path: '/my/overview'
			},
			{
				value: 'rebate',
				label: t('my.text289'),
				path: '/my/rebate'
			},
			{
				value: 'coupon',
				label: t('my.coupon'),
				path: '/my/coupon'
			},
			{
				value: 'security',
				label: t('login.text57'),
				path: '/my/account/security-settings'
			},
			{
				value: 'authentication',
				label: t('my.text48'),
				path: '/my/account/authentication'
			},
			{
				value: 'api-manager',
				label: t('my.text293'),
				path: '/my/account/api-manager'
			},
			{
				value: 'settings',
				label: t('my.text290'),
				path: '/my/account-settings'
			},
			{
				value: 'message',
				label: t('my.text1'),
				path: '/message-center'
			}
		]
	}
})

const drawerHeight = computed(() => {
	const h = options.value.length * 48
	return `${h}px`
})

const isShow = ref(false)
const handleClick = () => {
	isShow.value = !isShow.value
}
const handleSelect = (item) => {
	router.push(item.path)
	handleClick()
}

// 当前选中的账户
const selectedAccount = computed(() => {
	const queryStr = route.query.key
	if (queryStr) {
		return options.value.find((item) => item.value === queryStr)
	} else {
		return options.value.find((item) => item.path === route.path) || options.value[0]
	}
})
</script>

<style lang="scss" scoped>
:deep(.n-drawer-container) {
	top: 0px;

	.n-drawer-mask {
		background: var(--color-background-mask);
	}
}
</style>
