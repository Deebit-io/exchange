<template>
	<div>
		<Header :randomCount="state.randomCount" :randomValue="state.randomValue" />
		<div :class="`${isPh ? 'task-list-wrap-ph' : 'task-list-wrap'}`">
			<div
				class="web-container web:block p-[32px] ph:p-[16px] rounded-[24px] ph:rounded-[12px] bg-[#fff9e4] border-[3px] border-[#ffe5a6]">
				<NewUserTask
					:kycStatus="state.kycStatus"
					:kycTask="state.kycTask"
					:kycTaskCoupon="state.kycTaskCoupon"
					:depositTask="state.depositTask"
					:depositTaskCoupon="state.depositTaskCoupon"
					:depositTradeTask="state.depositTradeTask"
					:depositTradeTaskCoupon="state.depositTradeTaskCoupon"
					@onNewUserRule="handleNewUserRule"
					@onShare="handleShare"
					@onQuestion="handleQuestion"
					@reloadPage="reloadPage"
					@showBuyCoinModal="showBuyCoinModal"
					@onKycModal="handleKycModal" />
				<div
					class="my-[40px] ph:my-[24px] w-full h-[1px] border-[1px] border-dashed border-[#FFE5A6]"></div>
				<DepositAndTradeTask
					:kycStatus="state.kycStatus"
					:depositTradeTask="state.depositTradeTaskAdvanced"
					:depositTradeTaskCoupon="state.depositTradeTaskAdvancedCoupon"
					@onDepositAndTradeRule="handleDepositAndTradeRule"
					@reloadPage="reloadPage"
					@showBuyCoinModal="showBuyCoinModal"
					@onKycModal="handleKycModal" />
				<div
					class="my-[40px] ph:my-[24px] w-full h-[1px] border-[1px] border-dashed border-[#FFE5A6]"></div>
				<InviteTask
					:kycStatus="state.kycStatus"
					:depositTask="state.depositTaskInvite"
					:depositTaskCoupon="state.depositTaskInviteCoupon"
					:depositTradeTask="state.depositTradeTaskInvite"
					:depositTradeTaskCoupon="state.depositTradeTaskInviteCoupon"
					@onPromotionRule="handlePromotionRule"
					@reloadPage="reloadPage"
					@showBuyCoinModal="showBuyCoinModal"
					@onKycModal="handleKycModal" />
			</div>

			<div class="web-container web:block mb-[80px]">
				<Rules />
			</div>
		</div>

		<RuleModal ref="ruleModalRef" />
		<ShareModal
			ref="shareModalRef"
			:kolName="state.kolName"
			:randomCount="state.randomCount"
			:randomValue="state.randomValue" />
		<GetCouponsModal ref="getCouponsModalRef" />
		<kycTaskEveryDayModal ref="kycTaskEveryDayModalRef" />
		<DepositModal ref="depositModal" />
	</div>
</template>
<script lang="ts" setup>
import { onMounted, reactive, ref } from 'vue'
import lodashGet from 'lodash/get'
import Header from './components/header.vue'
import NewUserTask from './components/new-user-task.vue'
import DepositAndTradeTask from './components/deposit-and-trade-task.vue'
import InviteTask from './components/invite-task.vue'
import Rules from './components/rules.vue'
import RuleModal from './components/rule-modal.vue'
import ShareModal from './components/share-modal.vue'
import GetCouponsModal from './components/get-coupons-modal.vue'
import kycTaskEveryDayModal from './components/kyc-task-every-day-modal.vue'
import DepositModal from './components/deposit-modal.vue'
import { useWindowResize } from '@/hooks/useWindowResize'

import { getKolTaskList, getCouponList } from '@/api/newcomer'
import { RULE_TYPE_LIST } from './const/index'

const { isPh } = useWindowResize()
const shareModalRef = ref()
const ruleModalRef = ref()
const kycTaskEveryDayModalRef = ref()
const getCouponsModalRef = ref()
const depositModal = ref()

const state = reactive({
	kycStatus: false,
	randomCount: 0,
	randomValue: 0,
	kolName: '',

	kycTask: {},
	kycTaskCoupon: [],
	depositTask: {},
	depositTaskCoupon: [],
	depositTradeTask: {},
	depositTradeTaskCoupon: [],

	depositTradeTaskAdvanced: {},
	depositTradeTaskAdvancedCoupon: [],

	depositTaskInvite: {},
	depositTaskInviteCoupon: [],
	depositTradeTaskInvite: {},
	depositTradeTaskInviteCoupon: []
})

onMounted(() => {
	fetchKolTaskList()
	fetchCouponList()
})

const fetchKolTaskList = () => {
	getKolTaskList().then((res) => {
		console.log('getKolTaskList res = ', res)
		state.kycStatus = lodashGet(res, ['kycStatus'], false)
		state.randomCount = formatNumber(lodashGet(res, 'randomCount', 0))
		state.randomValue = formatNumber(lodashGet(res, 'randomValue', 0))
		state.kolName = lodashGet(res, 'kolName', '')
		const taskList = lodashGet(res, 'tasksWithRewards', [])
		taskList.forEach((item: any) => {
			if (item?.task?.taskType === 1) {
				state.kycTask = item
			} else if (item?.task?.taskType === 2) {
				state.depositTask = item
			} else if (item?.task?.taskType === 3) {
				state.depositTradeTask = item
			} else if (item?.task?.taskType === 4) {
				state.depositTradeTaskAdvanced = item
			} else if (item?.task?.taskType === 5) {
				state.depositTaskInvite = item
			} else if (item?.task?.taskType === 6) {
				state.depositTradeTaskInvite = item
			}
		})

		handleKycModal()
	})
}

const fetchCouponList = () => {
	getCouponList().then((res) => {
		state.kycTaskCoupon = lodashGet(res, '1', [])
		state.depositTaskCoupon = lodashGet(res, '2', [])
		state.depositTradeTaskCoupon = lodashGet(res, '3', [])
		state.depositTradeTaskAdvancedCoupon = lodashGet(res, '4', [])
		state.depositTaskInviteCoupon = lodashGet(res, '5', [])
		state.depositTradeTaskInviteCoupon = lodashGet(res, '6', [])
	})
}

const handleKycModal = () => {
	// if (!state.kycStatus) {
	// 	kycTaskEveryDayModalRef.value.showModal()
	// }
}

const handleQuestion = () => {
	window.open('https://www.deebit.top/help-detail/2497?type=all&typeName=KOLFAQ')
}

const handleShare = () => {
	shareModalRef.value.handleShowModal()
}

const handleNewUserRule = () => {
	ruleModalRef.value.showModal(RULE_TYPE_LIST.NEW_USER)
}

const handleDepositAndTradeRule = () => {
	ruleModalRef.value.showModal(RULE_TYPE_LIST.DEPOSIT_AND_TRADE)
}

const handlePromotionRule = () => {
	ruleModalRef.value.showModal(RULE_TYPE_LIST.PROMOTION)
}

const showBuyCoinModal = () => {
	depositModal.value.showModal()
}

const reloadPage = (rewardAmount: number, rewardsType: number) => {
	getCouponsModalRef.value.showModal(rewardAmount, rewardsType)
	fetchKolTaskList()
	fetchCouponList()
}

const formatNumber = (num: number | string) => {
	let numTmp = num
	if (typeof numTmp === 'string') {
		numTmp = Number(numTmp)
	}
	if (Number.isNaN(numTmp)) {
		return 0
	}
	// 判断是否是整数
	if (Number.isInteger(numTmp)) {
		return `${numTmp}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
	} else {
		// 如果不是整数，则保留 2 位小数
		return numTmp.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
	}
}
</script>
<style scoped lang="scss">
.task-list-wrap-ph {
	position: relative;
	background-color: #f8f6ed;
	padding: 16px 16px 120px 16px;
}
.task-list-wrap {
	background-image: url('@/assets/img/kol-activity/task-bg.jpg');
	background-attachment: fixed;
	background-position: center;
	background-repeat: no-repeat;
	background-size: 100% 100%;
	padding-top: 24px;
	padding-bottom: 48px;
}
</style>
