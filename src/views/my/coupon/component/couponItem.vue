<template>
	<div
		v-bind="$attrs"
		v-for="(item, index) in data"
		:key="index"
		:class="!isPh ? 'w-[444px] h-[180px]' : 'w-full py-[20px] h-[180px]'"
		class="flex items-center justify-between relative mb-[12px] overflow-hidden"
		style="max-width: 422px">
		<img :src="bg" class="top-0 absolute left-0 w-full h-full z-10" alt="" />
		<!-- <div
			v-if="item.type === 1 && item.expStatus !== 1"
			class="absolute used-label bg-background-inverse-disabled text-always-white text-style-medium-500 text-center z-10">
			{{ t('coupon.text3') }}
		</div> -->
		<div class="z-10 flex items-center justify-between h-full" style="width: 100%">
			<div
				:class="!isPh ? 'w-[170px]' : 'w-[39%]'"
				class="flex items-center flex-col justify-around text-center">
				<p class="text-style-medium-500 text-text-primary">
					<span v-if="item.type === 0">{{ t('coupon.text5') }}</span>
					{{ item.coinSymbol }}
				</p>
				<p class="text-style-h-2-700 text-text-primary my-[6px] w-full px-[4px] break-all">
					{{ item.tokenNum }}
				</p>
				<div v-if="item.type === 1">
					<div
						v-if="item.expStatus === 1"
						class="px-[10px] py-[6px] text-style-medium-500 text-always-black bg-function-brand rounded-[4px] cursor-pointer"
						@click="getTrial(item)">
						{{ t('invite.text251') }}
					</div>
					<div
						v-else-if="item.expStatus === 5"
						class="px-[10px] py-[6px] text-style-medium-500 text-text-disabled bg-background-disabled rounded-[4px]">
						{{ t('futures.txt111') }}
					</div>
					<div
						v-else-if="item.expStatus === 4"
						class="px-[10px] py-[6px] text-style-medium-500 text-text-disabled bg-background-disabled rounded-[4px]">
						{{ t('trial.text20') }}
					</div>

					<div
						v-else-if="item.expStatus === 2"
						class="px-[10px] py-[6px] text-style-medium-500 text-text-disabled bg-background-disabled rounded-[4px]">
						{{ t('welfareCenter.text42') }}
					</div>
					<div
						v-else
						class="px-[10px] py-[6px] text-style-medium-500 text-text-disabled bg-background-disabled rounded-[4px]">
						{{ t('coupon.text3') }}
					</div>
				</div>
			</div>
			<!-- 卡券右边 -->
			<div
				v-if="item.type === 1"
				class="h-full flex flex-col justify-between"
				:class="!isPh ? 'w-[240px] py-[28px] mr-[14px]' : 'w-[61%] py-[22px] px-4'">
				<h5 class="text-style-h-5-700 text-text-primary">
					{{ t('trial.text1') }}
				</h5>
				<p class="text-style-medium-400 text-text-tertiary">
					{{ getCardType(item.cardType) }}
				</p>
				<div>
					<p
						v-if="item.expStatus === 1 || item.expStatus === 5"
						class="text-style-small-400 text-text-tertiary">
						{{ t('trial.text3') }}: {{ dayjs(item.cardExpire).format('YYYY-MM-DD HH:mm') }}
					</p>
					<p v-else class="text-style-small-400 text-text-tertiary">
						{{ t('trial.text3') }}: {{ dayjs(item.expExpire).format('YYYY-MM-DD HH:mm') }}
					</p>
					<p v-if="item.followNames" class="text-style-small-400 text-text-tertiary">
						{{ t('trial.text14') }}:
						<span class="text-link-default">{{ item.followNames }}</span>
					</p>
				</div>
				<div class="w-full border-b border-dashed border-border-strong"></div>
				<div>
					<n-popover v-if="isWeb" trigger="hover">
						<template #trigger>
							<span class="text-style-small-400 text-link-default cursor-pointer">
								{{ t('trial.text4') }}
							</span>
						</template>
						<div class="text-style-small-400 text-text-primary w-[270px]">
							<p>{{ t('trial.text5') }}:</p>
							<p>{{ t('trial.text6') }}</p>
							<p>{{ t('trial.text19') }}</p>
							<p>{{ t('trial.text7') }}</p>
							<p>{{ t('trial.text8') }}</p>
							<p>{{ t('trial.text9') }}</p>
							<p>{{ t('trial.text10') }}</p>
						</div>
					</n-popover>
					<div
						v-else
						class="text-style-small-400 text-link-default cursor-pointer"
						@click="handleShowModal('isTrial')">
						{{ t('trial.text4') }}
					</div>
				</div>
			</div>
			<div
				v-else
				:class="!isPh ? 'w-[240px] mr-[14px]' : 'px-4 w-[61%]'"
				class="h-full flex flex-col items-start justify-around">
				<div>
					<p class="text-style-h-5-700 text-text-primary">
						{{ getCardType(item.cardType) }}
					</p>
					<p class="text-style-small-400 text-text-primary">
						{{ t('coupon.text12', { max: item.maxLeverage, condition: item.conditionNum }) }}
					</p>
					<n-popover v-if="isWeb" trigger="hover">
						<template #trigger>
							<span class="text-style-small-400 text-link-default cursor-pointer">
								{{ t('coupon.text8') }}
							</span>
						</template>
						<p class="text-style-small-400 text-text-primary w-[270px] p-[10px]">
							{{ t('coupon.text11') }} {{ item.contractName || 'ALL' }}
						</p>
					</n-popover>
					<span
						v-else
						class="text-style-small-400 text-link-default cursor-pointer"
						@click="handleShowModal(item.contractName)">
						{{ t('coupon.text8') }}
					</span>
				</div>
				<div class="flex items-center justify-between w-full gap-y-1">
					<p class="text-style-small-400 text-text-tertiary flex flex-wrap">
						<span>{{ dayjs(item.cardExpire).format('YYYY/MM/DD HH:mm') }}</span>
						<span>{{ t('coupon.text7') }}</span>
					</p>
					<div
						v-if="item.status === 0"
						class="px-[10px] py-[6px] text-style-medium-500 text-always-black bg-function-brand rounded-[4px] cursor-pointer"
						@click="GotoTrade(item)">
						{{ t('coupon.text6') }}
					</div>
					<div
						v-else
						class="px-[10px] py-[6px] text-style-medium-500 text-text-disabled bg-background-disabled rounded-[4px]">
						{{ item.status === 1 ? t('coupon.text10') : t('coupon.text9') }}
					</div>
				</div>
			</div>
		</div>
	</div>
	<n-modal v-model:show="isShow" :mask-closable="false">
		<div
			:class="isPh ? 'w-full mx-[8px]' : 'w-[400px]'"
			class="border border-border-subtle rounded-[8px] bg-background-primary">
			<div
				:class="isPh ? 'px-[16px] pt-[24px] pb-[16px]' : 'px-[24px] pt-[40px] pb-[24px]'"
				class="flex flex-col items-center justify-center">
				<base-icon name="trade/success" :size="80" class="mb-[12px]"></base-icon>
				<p class="text-style-body-700 text-text-primary" :class="isPh ? 'mb-[16px]' : 'mb-[24px]'">
					{{ t('trial.text12') }}
				</p>
				<p class="text-style-medium-400 text-text-description">
					{{ t('trial.text13', { type: successInfo.type, time: successInfo.time }) }}
				</p>
			</div>
			<div
				:class="isPh ? 'px-[16px]' : 'px-[24px] '"
				class="border-t border-border-gutter flex items-center justify-between py-[12px]">
				<div
					@click="goToWallet"
					class="px-[16px] py-[10px] w-[170px] text-center cursor-pointer text-style-medium-500 text-text-primary rounded bg-background-primary border border-border-strong">
					{{ $t(`my.text310`) }}
				</div>
				<div
					@click="goToUse"
					class="px-[16px] py-[10px] w-[170px] text-center cursor-pointer text-style-medium-500 text-text-inverse-primary rounded bg-background-inverse-primary">
					{{ $t(`trial.text11`) }}
				</div>
			</div>
		</div>
	</n-modal>
</template>
<script lang="ts" setup>
import BaseIcon from '@/components/base/icon/index.vue'
import dayjs from 'dayjs'
import { getTrialMoney } from '@/api/user'
import { useWindowResize } from '@/hooks/useWindowResize'
import { ref, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

const router = useRouter()
const { isWeb, isPh } = useWindowResize()
const { t } = useI18n()
interface couponItem {
	coinSymbol: string
	tokenNum: number
	cardType: number
	maxLeverage: string
	contractName: string
	expire: string
	conditionNum: string
	status: number
}
const isShow = ref(false)
defineProps({
	data: {
		type: Array<couponItem>,
		default: () => []
	},
	bg: {
		type: String,
		default: ''
	}
})
const emits = defineEmits(['showModal'])
const handleShowModal = (str: string) => {
	emits('showModal', str)
}
const GotoTrade = (item: couponItem) => {
	//
	console.log(item)
	const symbol = item.contractName ? item.contractName.split(',')[0] : ':symbol'
	if (item.cardType === 0) {
		router.push('/futures/' + symbol)
	} else {
		router.push('/stFuture/' + symbol)
	}
}

const getCardType = (type: number) => {
	if (type === 0) {
		return t('my.text5')
	} else if (type === 1) {
		return t('home.text5')
	} else if (type === 2) {
		return t('home.text9')
	}
}

const successInfo = reactive<{
	type: string | undefined
	time: string | undefined
	cardType: number | null
	coin: string
}>({
	type: '',
	time: '',
	cardType: null,
	coin: ''
})
const getTrial = async (item: couponItem) => {
	const res = await getTrialMoney({ cardSn: item.cardSn })
	successInfo.type = getCardType(item.cardType)
	successInfo.time = dayjs(res).format('YYYY-MM-DD HH:mm')
	successInfo.cardType = item.cardType
	successInfo.coin = item.coinSymbol
	isShow.value = true
}
const goToWallet = () => {
	isShow.value = false
	if (successInfo.cardType === 0) {
		router.push('/my/assets/futures-account')
	} else if (successInfo.cardType === 1) {
		router.push({
			path: '/my/assets/futures-account',
			query: { type: 'st-futures' }
		})
	} else if (successInfo.cardType === 2) {
		router.push('/my/assets/copy-trade-account')
	}
}
const goToUse = () => {
	if (successInfo.cardType === 0) {
		router.push('/futures/' + successInfo.coin)
	} else if (successInfo.cardType === 1) {
		router.push('/stFuture/' + successInfo.coin)
	} else if (successInfo.cardType === 2) {
		router.push('/copy-trade')
	}
	isShow.value = false
}
</script>
<style lang="scss" scoped>
.used-label {
	top: 10px;
	right: -30px;
	width: 103px;
	height: 22px;
	line-height: 22px;
	transform: rotate(45deg);
}
</style>
