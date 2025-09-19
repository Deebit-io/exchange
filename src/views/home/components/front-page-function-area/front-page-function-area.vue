<script setup lang="ts">
import baseIcon from 'base/icon/index.vue'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
const router = useRouter()
const { t } = useI18n()

const state = computed(() => {
	return {
		firstRowFunctions: [
			{
				path: '/welfare-center',
				iconName: 'front-page/rewards-center-icon',
				title: t('welfareCenter.text62')
			},
			{
				path: '/my/rebate',
				iconName: 'front-page/referral-icon',
				title: t('router.txt23')
			},
			{
				path: '/convert',
				iconName: 'front-page/quick-convert-icon',
				title: t('convert.text1')
			},
			{
				path: '/buy-coin/optional',
				iconName: 'front-page/p2p-market-icon',
				title: t('home.text222')
			}
		],
		secondRowFunctions: [
			// {
			// 	path: '/stFuture/BTC-USDT',
			// 	iconName: 'front-page/standard-futures-icon',
			// 	title: t('home.text5')
			// },
			{
				path: '/futures/BTC-USDT',
				iconName: 'front-page/usd-m-icon',
				title: t('home.text7')
			},
			{
				path: '/copy-trade',
				iconName: 'front-page/copy-trading-icon',
				title: t('home.text9')
			},
			{
				path: '/buy-coin/quick/buy',
				iconName: 'front-page/quick-buy-icon',
				title: t('buycoin.txt1')
			}
		]
	}
})
</script>

<template>
	<div class="pt-8 px-1 bg-background-primary-m">
		<div class="">
			<div class="flex">
				<router-link
					:to="menu.path"
					:key="menu.path"
					v-for="menu in state.firstRowFunctions"
					class="cursor-pointer flex justify-center flex-wrap w-[89px]">
					<div class="p-3 rounded-full border-[1px] border-solid border-border-subtle">
						<base-icon :size="24" :name="menu.iconName" />
					</div>
					<div class="w-full text-center text-style-small-400 mt-2.5">{{ menu.title }}</div>
				</router-link>
			</div>
			<div class="flex mt-3">
				<router-link
					:to="menu.path"
					:key="menu.path"
					v-for="menu in state.secondRowFunctions"
					class="cursor-pointer flex justify-center flex-wrap w-[89px]">
					<div class="p-3 rounded-full border-[1px] border-solid border-border-subtle">
						<base-icon :size="24" :name="menu.iconName" />
					</div>
					<div class="w-full text-center text-style-small-400 mt-2.5">{{ menu.title }}</div>
				</router-link>
			</div>
		</div>
	</div>
</template>

<style scoped lang="scss"></style>
