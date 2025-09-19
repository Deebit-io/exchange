<script setup lang="ts">
import { useWindowResize } from '@/hooks/useWindowResize'
import { useI18n } from 'vue-i18n'
import { ref, inject, computed } from 'vue'
import { formatNum } from '@/utils/format'
const { t } = useI18n()
const { isPh, isWeb } = useWindowResize()
const vipInfo = inject('vipInfo')
const vipLevelMap = {
	'0': t('my.text213'),
	'1': 'VIP 1',
	'2': 'VIP 2',
	'3': 'VIP 3',
	'4': 'VIP 4',
	'5': 'VIP 5',
	'6': 'SVIP'
} as any
const maxLevel = ref(6)
const vipNext = computed(() => {
	// console.log(vipInfo.vipLevel)
	if (vipInfo.vipLevel === maxLevel) {
		return ''
	}
	return vipInfo.vipLevel !== null ? vipLevelMap[Number(vipInfo.vipLevel) + 1] : '--'
})
</script>
<template>
	<div class="mt-[40px] mb-[24px]">
		<h3 v-if="!isPh" class="text-style-h-3-700 text-text-primary mb-[24px]">
			{{ t('other.text64') }} {{ vipNext }}
		</h3>
		<h4 v-else class="text-style-h-4-500 text-text-primary mb-[8px] px-[16px]">
			{{ t('other.text64') }} {{ vipNext }}
		</h4>
		<n-tabs type="line" class="h-full" :tabs-padding="isWeb ? 0 : 16" animated size="large">
			<n-tab-pane :style="{ '--n-pane-padding-top': '16px' }" :tab="t('other.text65')" name="planA">
				<div v-if="isPh" class="p-[16px] text-style-small-400 text-text-secondary">
					{{
						t('other.text67', {
							maker: formatNum(vipInfo.nextReduceMaker * 100, '%', 4, true),
							taker: formatNum(vipInfo.nextReduceTaker * 100, '%', 4, true)
						})
					}}
				</div>
				<div
					v-if="!isPh"
					class="h-[184px] p-[24px] bg-function-brand-light1-background rounded-[12px]">
					<h5 class="text-style-h-5-400 text-text-primary">
						{{ t('other.text68', { amount: formatNum(vipInfo.nextPlan1Amount, '', 2, true) }) }}
					</h5>
					<div class="my-[16px]">
						<div class="flex justify-between mb-[4px]">
							<div class="flex items-center">
								<div class="text-style-medium-400 text-text-primary">
									{{ t('other.text69', { amount: formatNum(vipInfo.plan1Amount, '', 2, true) }) }}
								</div>
							</div>
							<div class="text-style-medium-400 text-text-secondary">
								{{ t('other.text70', { amount: formatNum(vipInfo.needPlan1Amount, '', 2, true) }) }}
							</div>
						</div>
						<div class="w-full relative h-[16px] rounded-full bg-function-brand-light1-background">
							<div
								class="h-[16px] rounded-full bg-text-brand w-0"
								:style="{ width: `${vipInfo.plan1Rate * 100 || 0}%` }"></div>
						</div>
					</div>
					<div
						@click="$router.push('/futures/BTC-USDT')"
						class="h-[40px] min-w-[88px] w-fit text-center cursor-pointer px-[16px] py-[10px] bg-background-inverse-primary rounded-full text-style-medium-500 text-text-inverse-primary">
						{{ t('coupon.text6') }}
					</div>
				</div>
				<div v-else class="w-full py-[24px] px-[16px] bg-function-brand-light1-background">
					<div class="text-style-medium-700 text-text-primary">
						{{ t('other.text68', { amount: formatNum(vipInfo.nextPlan1Amount, '', 2, true) }) }}
					</div>
					<div class="my-[16px]">
						<div class="flex items-center">
							<div class="text-style-small-400 text-text-primary">
								{{ t('other.text69', { amount: formatNum(vipInfo.plan1Amount, '', 2, true) }) }}
							</div>
						</div>
						<div
							class="w-full relative h-[16px] my-[4px] rounded-full bg-function-brand-light1-background">
							<div
								class="h-[16px] rounded-full bg-text-brand w-0"
								:style="{ width: `${vipInfo.plan1Rate * 100 || 0}%` }"></div>
						</div>
						<div class="text-style-small-400 text-text-secondary text-right">
							{{ t('other.text70', { amount: formatNum(vipInfo.needPlan1Amount, '', 2, true) }) }}
						</div>
					</div>
					<div
						@click="$router.push('/stFuture/BTC-USDT')"
						class="h-[40px] w-full text-center px-[16px] cursor-pointer py-[10px] bg-background-inverse-primary rounded-full text-style-medium-500 text-text-inverse-primary">
						{{ t('coupon.text6') }}
					</div>
				</div>
			</n-tab-pane>
			<n-tab-pane style="--n-pane-padding-top: 16px" :tab="t('other.text66')" name="planB">
				<div v-if="isPh" class="p-[16px] text-style-small-400 text-text-secondary">
					{{
						t('other.text67', {
							maker: formatNum(vipInfo.nextReduceMaker * 100, '%', 4, true),
							taker: formatNum(vipInfo.nextReduceTaker * 100, '%', 4, true)
						})
					}}
				</div>
				<div
					v-if="!isPh"
					class="h-[184px] p-[24px] bg-function-brand-light1-background rounded-[12px]">
					<h5 class="text-style-h-5-400 text-text-primary">
						{{ t('other.text71', { amount: formatNum(vipInfo.nextPlan2Amount, '', 2, true) }) }}
					</h5>
					<div class="my-[16px]">
						<div class="flex justify-between mb-[4px]">
							<div class="flex items-center">
								<div class="text-style-medium-400 text-text-primary">
									{{ t('other.text72', { amount: formatNum(vipInfo.plan2Amount, '', 2, true) }) }}
								</div>
							</div>
							<div class="text-style-medium-400 text-text-secondary">
								{{ t('other.text70', { amount: formatNum(vipInfo.needPlan2Amount, '', 2, true) }) }}
							</div>
						</div>
						<div class="w-full relative h-[16px] rounded-full bg-function-brand-light1-background">
							<div
								class="h-[16px] rounded-full bg-text-brand w-0"
								:style="{ width: `${vipInfo.plan2Rate * 100 || 0}%` }"></div>
						</div>
					</div>
					<div
						@click="$router.push('/futures/BTC-USDT')"
						class="h-[40px] min-w-[88px] w-fit text-center cursor-pointer px-[16px] py-[10px] bg-background-inverse-primary rounded-full text-style-medium-500 text-text-inverse-primary">
						{{ t('coupon.text6') }}
					</div>
				</div>
				<div v-else class="w-full py-[24px] px-[16px] bg-function-brand-light1-background">
					<div class="text-style-medium-700 text-text-primary">
						{{ t('other.text71', { amount: formatNum(vipInfo.nextPlan2Amount, '', 2, true) }) }}
					</div>
					<div class="my-[16px]">
						<div class="flex items-center">
							<div class="text-style-small-400 text-text-primary">
								{{ t('other.text72', { amount: formatNum(vipInfo.plan2Amount, '', 2, true) }) }}
							</div>
						</div>
						<div
							class="w-full relative h-[16px] my-[4px] rounded-full bg-function-brand-light1-background">
							<div
								class="h-[16px] rounded-full bg-text-brand w-0"
								:style="{ width: `${vipInfo.plan2Rate * 100 || 0}%` }"></div>
						</div>
						<div class="text-style-small-400 text-text-secondary text-right">
							{{ t('other.text70', { amount: formatNum(vipInfo.needPlan2Amount, '', 2, true) }) }}
						</div>
					</div>
					<div
						@click="$router.push('/stFuture/BTC-USDT')"
						class="cursor-pointer h-[40px] w-full text-center px-[16px] py-[10px] bg-background-inverse-primary rounded-full text-style-medium-500 text-text-inverse-primary">
						{{ t('coupon.text6') }}
					</div>
				</div>
			</n-tab-pane>
			<template v-if="!isPh" #suffix>
				{{
					t('other.text67', {
						maker: formatNum(vipInfo.nextReduceMaker * 100, '%', 4, true),
						taker: formatNum(vipInfo.nextReduceTaker * 100, '%', 4, true)
					})
				}}
			</template>
		</n-tabs>
	</div>
</template>
<style lang="scss" scoped>
:deep(.n-tabs) {
	.n-tabs-nav-scroll-wrapper {
		flex: none;
	}
	.n-tabs-nav__suffix {
		flex: 1;
		justify-content: center;
		border-bottom: 1px solid var(--color-border-gutter) !important;
	}
}
</style>
