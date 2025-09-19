<template>
	<n-modal v-model:show="isShow" v-if="!isPh">
		<div class="w-[600px] bg-background-primary rounded-[8px] border border-border-strong">
			<div class="flex justify-between items-center px-[24px] pt-[16px]">
				<h5 class="text-style-h-5-700 text-text-primary">{{ $t('pay.text8') }}</h5>
				<base-icon
					@click="isShow = false"
					class="text-text-tertiary"
					:size="24"
					name="trade/close"></base-icon>
			</div>
			<div class="w-full p-[24px]">
				<div class="w-full flex justify-between items-center text-style-h-5-700 text-text-primary">
					<div class="flex items-center">
						<img
							:src="getCoin(convertInfo.fromSymbol)"
							class="w-[24px] h-[24px] rounded-full mr-[8px]"
							alt="" />
						<span>{{ convertInfo.fromAmount }}</span>
					</div>
					<div>{{ convertInfo.fromSymbol }}</div>
				</div>
				<div class="my-[8px] w-full text-left">
					<base-icon class="text-text-secondary" :size="24" name="trade/longArrow"></base-icon>
				</div>
				<div class="w-full flex justify-between items-center text-style-h-5-700 text-text-primary">
					<div class="flex items-center">
						<img
							:src="getCoin(convertInfo.toSymbol)"
							class="w-[24px] h-[24px] rounded-full mr-[8px]"
							alt="" />
						<span>{{ realTimeQuote ? realTimeQuote : convertInfo.toAmount }}</span>
					</div>
					<div>{{ convertInfo.toSymbol }}</div>
				</div>
			</div>
			<div class="px-[24px]">
				<div class="flex justify-between items-center mb-[8px]">
					<span class="text-style-medium-400 text-text-tertiary">{{ $t('sfutures.text97') }}</span>
					<span class="text-style-medium-500 text-text-primary">{{ $t('sfutures.text13') }}</span>
				</div>
				<div class="flex justify-between items-center mb-[8px]">
					<span class="text-style-medium-400 text-text-tertiary">{{ $t('convert.text17') }}</span>
					<span class="text-style-medium-500 text-text-primary">{{ $t('my.text331') }}</span>
				</div>
				<div class="flex justify-between items-center mb-[8px]">
					<span class="text-style-medium-400 text-text-tertiary">{{ $t('convert.text18') }}</span>
					<span class="text-style-medium-500 text-text-primary">0 {{ $t('pay.text45') }}</span>
				</div>
				<div class="flex justify-between items-center">
					<div v-if="isWeb" class="flex items-center text-style-medium-400 text-text-tertiary">
						{{ $t('convert.text12') }}
						<n-popover
							trigger="hover"
							placement="bottom"
							class="!p-[10px] !bg-background-tooltip"
							arrow-class="!bg-background-tooltip">
							<template #trigger>
								<base-icon
									class="text-text-tertiary ml-[4px]"
									:size="16"
									name="trade/warnMark"></base-icon>
							</template>
							<div class="text-style-small-400 text-always-white">{{ $t('convert.text14') }}</div>
						</n-popover>
					</div>
					<div
						v-else
						@click="emits('showRateNote')"
						class="flex items-center text-style-medium-400 text-text-tertiary">
						{{ $t('convert.text12') }}
						<base-icon
							class="text-text-tertiary ml-[4px]"
							:size="16"
							name="trade/warnMark"></base-icon>
					</div>
					<span class="text-style-medium-500 text-text-primary">
						1 {{ convertInfo.fromSymbol }} ≈
						{{ realTimeRate ? fixD(realTimeRate, toPrecision) : fixD(alterRate, toPrecision) }}
						{{ convertInfo.toSymbol }}
					</span>
				</div>
			</div>
			<div
				@click="linkToDeposit"
				v-if="isBeyond && userStore.isLogin && !manualRefresh"
				class="mt-[24px] mx-[24px] px-[16px] py-[8px] bg-background-disabled rounded-[4px] flex justify-between items-center cursor-pointer">
				<div class="flex items-center">
					<base-icon
						class="text-text-primary mr-[8px]"
						:size="24"
						name="trade/warnFill"></base-icon>
					<p v-html="$t(`convert.text16`)" class="text-style-medium-400 text-text-primary"></p>
				</div>
				<base-icon class="text-text-tertiary" :size="16" name="trade/shortArrowRight"></base-icon>
			</div>
			<div
				v-if="refreshCount === 5"
				class="mt-[24px] mx-[24px] px-[16px] py-[8px] bg-background-disabled rounded-[4px] cursor-pointer">
				<div class="flex items-center">
					<base-icon
						class="text-text-primary mr-[8px]"
						:size="24"
						name="trade/warnFill"></base-icon>
					<p class="text-style-medium-400 text-text-primary">{{ $t('convert.text20') }}</p>
				</div>
			</div>
			<!-- 按钮 -->
			<div class="p-[24px]">
				<div
					@click="goToConvert"
					v-if="!manualRefresh"
					:class="[isBeyond ? 'opacity-30' : 'hover:opacity-80']"
					class="w-full bg-background-inverse-primary rounded-[12px] py-[16px] flex justify-center text-style-body-700 text-text-inverse-primary cursor-pointer">
					<base-icon
						v-if="isFetching"
						class="text-text-inverse-primary animate-spin"
						:size="24"
						name="trade/refreshing"></base-icon>
					<span v-else>{{ $t('convert.text19') }}({{ countdown }}s)</span>
				</div>
				<div
					v-else
					@click="manualRefreshPrices"
					class="w-full bg-background-inverse-primary rounded-[12px] py-[16px] flex justify-center text-style-body-700 text-text-inverse-primary cursor-pointer">
					<base-icon
						v-if="isFetching"
						class="text-text-inverse-primary animate-spin"
						:size="24"
						name="trade/refreshing"></base-icon>
					<span v-else>{{ $t('convert.text23') }}</span>
				</div>
			</div>
		</div>
	</n-modal>
	<n-drawer
		v-if="isPh"
		v-model:show="isShow"
		placement="bottom"
		height="60%"
		class="border-t border-border-subtle !rounded-t-[8px] bg-background-primary">
		<n-drawer-content>
			<div>
				<div class="flex justify-between items-center p-[16px]">
					<h5 class="text-style-h-5-700 text-text-primary">{{ $t('pay.text8') }}</h5>
					<base-icon
						@click="isShow = false"
						class="text-text-tertiary"
						:size="24"
						name="trade/close"></base-icon>
				</div>
				<div class="w-full p-[16px]">
					<div
						class="w-full flex justify-between items-center text-style-h-5-700 text-text-primary">
						<div class="flex items-center">
							<img
								:src="getCoin(convertInfo.fromSymbol)"
								class="w-[24px] h-[24px] rounded-full mr-[8px]"
								alt="" />
							<span>{{ convertInfo.fromAmount }}</span>
						</div>
						<div>{{ convertInfo.fromSymbol }}</div>
					</div>
					<div class="my-[8px] w-full text-left">
						<base-icon class="text-text-secondary" :size="24" name="trade/longArrow"></base-icon>
					</div>
					<div
						class="w-full flex justify-between items-center text-style-h-5-700 text-text-primary">
						<div class="flex items-center">
							<img
								:src="getCoin(convertInfo.toSymbol)"
								class="w-[24px] h-[24px] rounded-full mr-[8px]"
								alt="" />
							<span>{{ realTimeQuote ? realTimeQuote : convertInfo.toAmount }}</span>
						</div>
						<div>{{ convertInfo.toSymbol }}</div>
					</div>
				</div>
				<div class="px-[24px]">
					<div class="flex justify-between items-center mb-[8px]">
						<span class="text-style-medium-400 text-text-tertiary">
							{{ $t('sfutures.text97') }}
						</span>
						<span class="text-style-medium-500 text-text-primary">{{ $t('sfutures.text13') }}</span>
					</div>
					<div class="flex justify-between items-center mb-[8px]">
						<span class="text-style-medium-400 text-text-tertiary">{{ $t('convert.text17') }}</span>
						<span class="text-style-medium-500 text-text-primary">{{ $t('my.text331') }}</span>
					</div>
					<div class="flex justify-between items-center mb-[8px]">
						<span class="text-style-medium-400 text-text-tertiary">{{ $t('convert.text18') }}</span>
						<span class="text-style-medium-500 text-text-primary">0 {{ $t('pay.text45') }}</span>
					</div>
					<div class="flex justify-between items-center">
						<div
							@click="emits('showRateNote')"
							class="flex items-center text-style-medium-400 text-text-tertiary">
							{{ $t('convert.text12') }}
							<base-icon
								class="text-text-tertiary ml-[4px]"
								:size="16"
								name="trade/warnMark"></base-icon>
						</div>
						<span class="text-style-medium-500 text-text-primary">
							1 {{ convertInfo.fromSymbol }} ≈
							{{ realTimeRate ? fixD(realTimeRate, toPrecision) : fixD(alterRate, toPrecision) }}
							{{ convertInfo.toSymbol }}
						</span>
					</div>
				</div>
				<div class="fixed bottom-0 left-0 w-full px-[16px] border-t border-border-gutter">
					<!-- 提示语 -->
					<div
						@click="linkToDeposit"
						v-if="isBeyond && userStore.isLogin"
						class="mt-[12px] px-[16px] py-[8px] bg-background-disabled rounded-[4px] flex justify-between items-center cursor-pointer">
						<div class="flex items-center">
							<base-icon
								class="text-text-primary mr-[8px]"
								:size="24"
								name="trade/warnFill"></base-icon>
							<p v-html="$t(`convert.text16`)" class="text-style-medium-400 text-text-primary"></p>
						</div>
						<base-icon
							class="text-text-tertiary"
							:size="16"
							name="trade/shortArrowRight"></base-icon>
					</div>
					<div
						v-if="refreshCount === 5"
						class="mt-[12px] px-[16px] py-[8px] bg-background-disabled rounded-[4px]cursor-pointer">
						<div class="flex items-center">
							<base-icon
								class="text-text-primary mr-[8px]"
								:size="24"
								name="trade/warnFill"></base-icon>
							<p class="text-style-medium-400 text-text-primary">{{ $t('convert.text20') }}</p>
						</div>
					</div>
					<!-- 按钮 -->
					<div class="py-[12px]">
						<div
							@click="goToConvert"
							v-if="!manualRefresh"
							:class="[isBeyond ? 'opacity-30' : 'hover:opacity-80']"
							class="w-full bg-background-inverse-primary rounded-[12px] py-[16px] flex justify-center text-style-body-700 text-text-inverse-primary cursor-pointer">
							<base-icon
								v-if="isFetching"
								class="text-text-inverse-primary animate-spin"
								:size="24"
								name="trade/refreshing"></base-icon>
							<span v-else>{{ $t('convert.text19') }}({{ countdown }}s)</span>
						</div>
						<div
							v-else
							@click="manualRefreshPrices"
							class="w-full bg-background-inverse-primary rounded-[12px] py-[16px] flex justify-center text-style-body-700 text-text-inverse-primary cursor-pointer">
							<base-icon
								v-if="isFetching"
								class="text-text-inverse-primary animate-spin"
								:size="24"
								name="trade/refreshing"></base-icon>
							<span v-else>{{ $t('convert.text23') }}</span>
						</div>
					</div>
				</div>
			</div>
		</n-drawer-content>
	</n-drawer>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { getCoin } from '@/utils'
import { fixD, nul } from '@/utils/MathUtils'
import { getConvertRate, createConvertOrder } from '@/api/convert'
import { useUserStore } from '@/store/modules/user'
import { useRouter } from 'vue-router'
// import { useAssetsStore } from '@/store/modules/assets'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb, isPh } = useWindowResize()
// const assetsStore = useAssetsStore()
const userStore = useUserStore()
const router = useRouter()

const isShow = defineModel('isShow', { type: Boolean, default: false })
const countdown = ref(8)
const manualRefresh = ref(false)
const refreshCount = ref(0)
const isCounting = ref(false)
const isFetching = ref(false)
const realTimeRate = ref(0)
const realTimeQuote = ref(0)

watch(
	() => realTimeRate.value,
	() => {
		realTimeQuote.value = fixD(
			nul(props?.convertInfo?.fromAmount, realTimeRate.value),
			props?.toPrecision
		)
	}
)

watch(
	() => isShow.value,
	() => {
		if (isShow.value) {
			realTimeQuote.value = props.convertInfo?.toAmount
			realTimeRate.value = props.alterRate
		}
	}
)

const props = defineProps({
	convertInfo: Object,
	isBeyond: Boolean,
	alterRate: Number | String,
	toPrecision: Number | String
})

const emits = defineEmits(['success', 'showRateNote'])

const linkToDeposit = () => {
	router.push(
		'/deposit' + (props.convertInfo?.fromSymbol ? '?coinName=' + props.convertInfo?.fromSymbol : '')
	)
}

const isConverting = ref(false)
const goToConvert = async () => {
	if (props.isBeyond || isConverting.value) return
	isConverting.value = true
	let params
	if (props.convertInfo.fromType === 2) {
		params = {
			base: props.convertInfo.toSymbol,
			quote: props.convertInfo.fromSymbol,
			quoteAmount: props.convertInfo.fromAmount
		}
	} else {
		params = {
			base: props.convertInfo.fromSymbol,
			quote: props.convertInfo.toSymbol,
			baseAmount: props.convertInfo.fromAmount
		}
	}
	try {
		const res = await createConvertOrder(params)
		// await assetsStore.GetSpot()
		emits('success', res)
	} catch (error) {
		isShow.value = false
	} finally {
		isConverting.value = false
	}
}

const resetCountdown = () => {
	countdown.value = 8
	refreshCount.value = 0
	manualRefresh.value = false
	isCounting.value = false
	isFetching.value = false
	realTimeQuote.value = 0
}

const stopCountdown = () => {
	isCounting.value = false
}
const refreshPrices = async () => {
	isCounting.value = true
	while (isCounting.value && refreshCount.value < 5) {
		while (isCounting.value && countdown.value > 0) {
			await new Promise((resolve) => setTimeout(resolve, 1000))
			countdown.value--
		}
		if (!isCounting.value) break

		//请求兑换率接口

		isFetching.value = true
		let params
		if (props.convertInfo.fromType === 2) {
			params = {
				base: props.convertInfo.toSymbol,
				quote: props.convertInfo.fromSymbol
			}
		} else {
			params = {
				base: props.convertInfo.fromSymbol,
				quote: props.convertInfo.toSymbol
			}
		}
		const res = await getConvertRate(params)
		realTimeRate.value =
			props.convertInfo.fromType === 2 ? 1 / Number(res.sellPrice) : Number(res.sellPrice)
		isFetching.value = false

		countdown.value = 8
		refreshCount.value++
	}
	isCounting.value = false
	manualRefresh.value = true
}

const getRealtimeRate = async () => {
	isFetching.value = true
	let params
	if (convertInfo.fromType === 2) {
		params = {
			base: convertInfo.toSymbol,
			quote: convertInfo.fromSymbol
		}
	} else {
		params = {
			base: convertInfo.fromSymbol,
			quote: convertInfo.toSymbol
		}
	}
	const res = await getConvertRate(params)
	realTimeRate.value = Number(res.sellPrice)
	isFetching.value = false
}

const manualRefreshPrices = () => {
	if (isFetching.value) return
	manualRefresh.value = false
	refreshCount.value = 0
	refreshPrices()
}

watch(
	() => isShow.value,
	(newValue) => {
		if (newValue) {
			resetCountdown()
			refreshPrices()
		} else {
			stopCountdown()
		}
	}
)
</script>

<style lang="scss" scoped>
:deep(.n-drawer-body-content-wrapper) {
	padding: 0 !important;
}
</style>
