<script lang="ts" setup>
import { onMounted, watch, defineAsyncComponent } from 'vue'
// import HomeTop from './components/home-top.vue'
// import HotTrade from './components/hot-trade.vue'
// import HomeWallet from './components/home-wallet.vue'
// import CopyTrade from './components/copy-trade.vue'
// import TraderRecommend from './components/trader-recommend.vue'
// import SafelyEarn from './components/safely-earn.vue'
// import TraderContest from './components/trader-contest.vue'
// import RiskControl from './components/risk-control.vue'
// import TrustOur from './components/trust-our.vue'
// import StartTrade from './components/start-trade.vue'
// import HomeHelp from './components/home-help.vue'
// import DownloadAppBanner from '@/components/download-app-banner/download-app-banner.vue'
import FrontPageUserAssets from '@/views/home/components/front-page-user-assets/front-page-user-assets.vue'
import FrontPageFunctionArea from '@/views/home/components/front-page-function-area/front-page-function-area.vue'
// import FrontPageBannerBulletin from '@/views/home/components/front-page-banner-bulletin/front-page-banner-bulletin.vue'
import FrontPageHotMarket from '@/views/home/components/front-page-hot-market/front-page-hot-market.vue'
import BonusesModal from '@/components/common/BonusesModal.vue'
import { useUserStore } from '@/store/modules/user'
// import HomePartner from './components/home-partner.vue'
import NewHomePartner from './components/new-home-partner.vue'
// import newHomeMarketBanner from './components/new-home-market-banner.vue'
import NewStartTrade from './components/new-start-trade.vue'
// import newHomeGlobal from './components/new-home-global.vue'
import NewHomeHot from './components/new-home-hot.vue'
import NewTrustOur from './components/new-trust-our.vue'
// import NewTopInvestor from './components/new-top-investor.vue'
// import NewInvestorCommunity from './components/new-investor-community.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import NewHomeTop from './components/new-home-top.vue'
// const NewHomeTop = defineAsyncComponent(() => import('./components/new-home-top.vue'))
const { isWeb } = useWindowResize()

const userStore = useUserStore()
</script>
<template>
	<div v-if="userStore.isLogin && !isWeb">
		<front-page-user-assets />
		<front-page-function-area />
		<!-- <front-page-banner-bulletin /> -->
		<!-- <front-page-hot-market /> -->
	</div>
	<div v-else>
		<NewHomeTop />
		<!-- <newHomeMarketBanner /> -->
	</div>
	<NewHomeHot />
	<!-- <NewTopInvestor /> -->
	<!-- <NewInvestorCommunity /> -->
	<NewStartTrade />
	<NewTrustOur />
	<NewHomePartner />
	<!--		<HomeTop />-->
	<!--		<HotTrade />-->
	<!--		<HomeWallet />-->
	<!--		<CopyTrade />-->
	<!--		<TraderRecommend />-->
	<!--		<SafelyEarn />-->
	<!--		<TraderContest />-->
	<!--		<RiskControl />-->
	<!-- <TrustOur /> -->
	<!--        <StartTrade /> -->
	<!--		<HomeHelp />-->
	<!-- <BonusesModal v-if="!userStore.isLogin" /> -->
	<!-- <HomePartner /> -->
</template>
<style lang="scss" scoped>
:deep(.home_button) {
	display: flex;
	justify-content: center;
	align-items: center;
	cursor: pointer;
}
</style>
