<script setup lang="ts">
import { useUserStore } from '@/store/modules/user'
import { useI18n } from 'vue-i18n'
import BaseIcon from 'base/icon/index.vue'
import BaseDropdown from 'base/dropdown/index.vue'
import { useAssetsStore } from '@/store/modules/assets'
import { computed, onMounted, reactive } from 'vue'
import { useAppStore } from '@/store/modules/app/myPagesStore.ts'
import { fixRateUSDT } from '@/utils'
import { setClass } from '@/utils/format.ts'
import { useRouter } from 'vue-router'
const router = useRouter()

const userStore = useUserStore()
const { t } = useI18n()
const assetsStore = useAssetsStore()
const appStore = useAppStore()
const currentCurrency = computed(() => appStore.globalCurrencyInfo.lang_coin)
const amountTotal = computed(() => {
	return fixRateUSDT(
		assetsStore.overViewInfo.totalBalance,
		assetsStore.overViewInfo.totalBalanceSymbol,
		appStore.globalCurrencyInfo,
		false
	)
})
const pnlAmount = computed(() => {
	return fixRateUSDT(
		assetsStore.overViewInfo.pnlAmount,
		assetsStore.overViewInfo.totalBalanceSymbol,
		appStore.globalCurrencyInfo
	)
})
const currencyList = computed(() =>
	appStore.fiatCurrencyList.map((item) => {
		return {
			id: item,
			text: item
		}
	})
)

const state = reactive({
	expand: false
})

const handleSelectCurrency = (currency: any) => {
	for (const key in appStore.publicInfo.market.rate) {
		if (Object.prototype.hasOwnProperty.call(appStore.publicInfo.market.rate, key)) {
			const item = appStore.publicInfo.market.rate[key]
			if (item.lang_coin === currency.text) {
				appStore.setGlobalCurrencyInfo(item)
			}
		}
	}
}

const handleChangeAssetsVisible = () => {
	assetsStore.setIsShowAssets(!assetsStore.isShowAssets)
}

onMounted(async () => {
	if (userStore.isLogin) {
		await assetsStore.GetAssetInfo()
		await assetsStore.GetSpot()
	}
})
</script>

<template>
	<div class="bg-background-primary-m">
		<template v-if="userStore.isLogin">
			<div class="px-4 pt-6 pb-3">
				<div class="text-style-medium-400 text-text-primary flex items-center">
					{{ t(`my.text144`) }}
					<div class="ml-1" @click="handleChangeAssetsVisible">
						<base-icon
							v-if="assetsStore.isShowAssets"
							:size="16"
							name="my/overview/my-show-assets-icon"></base-icon>
						<base-icon v-else :size="16" name="my/overview/my-hidden-assets-icon"></base-icon>
					</div>
				</div>
				<div class="flex items-end mt-2">
					<h3
						class="text-text-primary !break-words"
						:class="amountTotal.length > 14 ? 'text-style-h-6-700' : 'text-style-h-3-700'">
						{{ assetsStore.isShowAssets ? amountTotal : '******' }}
					</h3>
					<div class="ml-2 flex mb-1">
						<base-dropdown
							v-model="currentCurrency"
							:options="currencyList"
							v-model:show="state.expand"
							width="70px"
							@select="handleSelectCurrency">
							<div class="flex items-center cursor-pointer">
								<span class="text-style-medium-500 text-text-primary">
									{{ currentCurrency }}
								</span>
								<base-icon
									:class="[state.expand ? 'rotate-180' : '']"
									class="transition-all"
									:size="16"
									:fill-class="'text-text-tertiary'"
									name="header/header-down-icon"></base-icon>
							</div>
						</base-dropdown>
					</div>
				</div>
				<div class="flex items-center mt-2">
					<div class="text-text-primary text-style-medium-400 mr-1">{{ t(`my.text175`) }}</div>
					<div
						class="text-style-medium-400"
						:class="setClass(assetsStore.overViewInfo.pnlAmount, 'text-text-tertiary')">
						{{ assetsStore.isShowAssets ? pnlAmount : '****' }}
						({{ assetsStore.isShowAssets ? assetsStore.overViewInfo.pnlRate : '**' }})
					</div>
				</div>
				<div class="mt-6 flex justify-between">
					<router-link
						to="/deposit"
						class="flex-1 text-center bg-text-brand px-2.5 py-2 rounded-full text-style-body-500 text-always-black">
						{{ t(`home.text144`) }}
					</router-link>
					<router-link
						:to="'/futures/' + 'BTC-USDT'"
						class="flex-1 mx-4 text-center bg-background-tertiary px-2.5 py-2 rounded-full text-style-body-500 text-text-primary">
						{{ t(`my.text7`) }}
					</router-link>
					<router-link
						to="convert"
						class="flex-1 text-center bg-background-tertiary px-2.5 py-2 rounded-full text-style-body-500 text-text-primary">
						{{ t(`convert.text1`) }}
					</router-link>
				</div>
			</div>
		</template>
		<template v-else>
			<div class="text-always-white text-left w-full px-4 py-9">
				<div class="slogan-container" v-html="t('home.text221')"></div>
			</div>
			<div @click="router.push('/welfare-center')" class="flex items-center mb-2 px-4 py-1">
				<img
					src="@/assets/img/home/front-page-gift-icon.svg"
					alt=""
					class="mr-1.5 w-[14px] h-[14px]" />
				<span
					class="text-style-small-400 text-always-white"
					v-html="t(`home.text36`, { num: '5,000 USDT' })"></span>
			</div>
			<div class="flex justify-between mt-4 px-4">
				<div
					@click="router.push('/register')"
					class="rounded-full flex-1 mr-3 box-content text-center border-[1px] text-style-medium-500 border-solid border-always-w20 px-6 py-[12px]">
					{{ t('home.text16') }}
				</div>
				<div
					@click="router.push('/login')"
					class="rounded-full flex-1 bg-text-brand box-content text-always-black text-style-medium-500 min-w-[125px] text-center px-6 py-[12px]">
					{{ t('home.text15') }}
				</div>
			</div>
		</template>
	</div>
</template>

<style scoped lang="scss">
.slogan-container {
	color: var(--color-always-white);
	font-family: 'F37 Judge';
	font-size: 44px;
	font-style: normal;
	font-weight: 700;
	line-height: 100%; /* 44px */
	text-transform: uppercase;
}
</style>
