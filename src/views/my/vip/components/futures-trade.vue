<script setup lang="ts">
import { computed, onMounted, reactive } from 'vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { getVipConfig } from '@/api/vip'
import { useI18n } from 'vue-i18n'
import LoadingIcon from '@/components/common/lottie-icon.vue'
const { t } = useI18n()
const { isPh, isWeb } = useWindowResize()

const state = reactive({
	dataList: [
		{
			vipGrade: '',
			planA: t('other.text40'),
			planB: t('other.text41'),
			maker: 'Maker',
			taker: 'Taker'
		}
	]
})
const vipLevelMap = computed(() => {
	return {
		'0': t('my.text213'),
		'1': 'VIP 1',
		'2': 'VIP 2',
		'3': 'VIP 3',
		'4': 'VIP 4',
		'5': 'VIP 5',
		'6': 'SVIP'
	}
})
const init = () => {
	const levelMap = vipLevelMap.value || ({} as any)
	getVipConfig().then((res) => {
		res.forEach((item) => {
			const planB = item.vipLevel === 6 ? '--' : `≥ ${item.plan2Amount} ${item.plan2Coin}`
			state.dataList.push({
				vipGrade: levelMap[item.vipLevel] || '',
				planA: `≥ ${item.plan1Amount} ${item.plan1Coin}`,
				planB,
				maker: `${(item.maker * 100 || 0).toFixed(4)}%`,
				taker: `${(item.taker * 100 || 0).toFixed(4)}%`
			})
		})
	})
}
onMounted(() => {
	init()
})
</script>
<template>
	<div class="flex items-center justify-center min-h-[400px]" v-if="state.dataList.length === 1">
		<loading-icon />
	</div>
	<div class="futures-trade-tab min-h-[300px]" v-if="state.dataList?.length > 1">
		<table
			v-if="!isPh"
			class="w-full overflow-hidden text-center text-style-small-400 border-separate border-spacing-0 border-[1px] rounded-[8px] border-solid border-border-subtle"
			style="width: 100%; table-layout: fixed">
			<thead class="h-[40px] bg-function-brand-light1-background">
				<th class="w-[140px] border-r border-border-subtle text-style-body-400 text-text-primary">
					{{ t('other.text44') }}
				</th>
				<th colspan="2" class="border-r border-border-subtle text-style-body-400 text-text-primary">
					{{ t('other.text45') }}
				</th>
				<th
					colspan="2"
					class="w-[360px] border-border-subtle text-style-body-400 text-text-primary">
					{{ t('home.text203') }}
				</th>
			</thead>
			<tbody>
				<template v-bind:key="item.vipGrade" v-for="item in state.dataList">
					<tr class="h-[40px] border border-border-gutter">
						<td
							class="border-t border-r border-border-subtle text-style-medium-400 text-text-primary">
							{{ item.vipGrade }}
						</td>
						<td
							class="border-t border-r border-border-subtle text-style-medium-400 text-text-primary">
							{{ item.planA }}
						</td>
						<td
							class="border-t border-r border-border-subtle text-style-medium-400 text-text-primary">
							{{ item.planB }}
						</td>
						<td
							class="border-t border-r border-border-subtle text-style-medium-400 text-text-primary">
							{{ item.maker }}
						</td>
						<td class="border-t border-border-subtle text-style-medium-400 text-text-primary">
							{{ item.taker }}
						</td>
					</tr>
				</template>
			</tbody>
		</table>
		<div v-else class="mt-[-16px]">
			<template v-bind:key="item.vipGrade" v-for="(item, index) in state.dataList">
				<div
					v-if="index !== 0"
					class="py-[16px] border-b border-border-subtle"
					:class="isWeb ? '' : 'px-4'">
					<div class="text-style-medium-700 text-text-primary">{{ item.vipGrade }}</div>
					<div class="text-style-medium-400 text-text-primary mt-[12px]">
						{{ t('home.text203') }}
					</div>
					<div class="flex justify-between mt-[4px]">
						<div class="text-style-small-400 text-text-tertiary">Maker</div>
						<div class="text-style-small-400 text-text-primary">{{ item.maker }}</div>
					</div>
					<div class="flex justify-between mt-[4px]">
						<div class="text-style-small-400 text-text-tertiary">Taker</div>
						<div class="text-style-small-400 text-text-primary">{{ item.taker }}</div>
					</div>

					<div class="text-style-medium-400 text-text-primary mt-[12px]">
						{{ t('other.text45') }}
					</div>
					<div class="flex justify-between mt-[4px]">
						<div class="text-style-small-400 text-text-tertiary">{{ t('other.text40') }}</div>
						<div class="text-style-small-400 text-text-primary">{{ item.planA }}</div>
					</div>
					<div class="flex justify-between mt-[4px]">
						<div class="text-style-small-400 text-text-tertiary">{{ t('other.text41') }}</div>
						<div class="text-style-small-400 text-text-primary">{{ item.planB }}</div>
					</div>
				</div>
			</template>
		</div>
	</div>
</template>
