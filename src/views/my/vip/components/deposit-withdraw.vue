<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import BaseInput from 'base/input/index.vue'
import LoadingIcon from '@/components/common/lottie-icon.vue'
import { vipChain } from '@/api/vip'
import { useWindowResize } from '@/hooks/useWindowResize'
import coinDefaultDark from '@/assets/img/coins/coin-default-dark.png'
import coinDefaultLight from '@/assets/img/coins/coin-default-light.png'
import { useI18n } from 'vue-i18n'
import { debounce } from 'lodash'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useThemeStore } from '@/store/modules/theme'
import Empty from '@/components/common/empty.vue'
const theme = useThemeStore()
const appStore = useAppStore()
const { t } = useI18n()
const { isPh, isWeb } = useWindowResize()

const state = reactive({
	dataList: []
})
const searchText = ref('')
const searchInput = () => {
	searchText.value = searchText.value.replace(/[^a-zA-Z0-9\(（)]/g, '')
}
watch(searchText, () => {
	search()
})
const getCoinUrl = computed(() => {
	return (name: string) => {
		const map = appStore.publicIcon
		return map[name] || (theme.value === 'dark' ? coinDefaultDark : coinDefaultLight)
	}
})
const search = debounce(() => {
	getInfo()
}, 300)
const isUndefinedOrNull = (obj: any) => {
	return obj === undefined || obj === null
}
const loading = ref(false)
const getInfo = () => {
	loading.value = true
	vipChain({
		vip_search: searchText.value?.toUpperCase()
	})
		.then((res) => {
			if (res?.length) {
				state.dataList = res
			} else {
				state.dataList = []
			}
		})
		.finally(() => {
			loading.value = false
		})
}
getInfo()
</script>
<template>
	<div>
		<div class="mb-[16px]">
			<div class="dot text-style-medium-400 text-text-tips">
				{{ t('other.text73') }}
			</div>
			<div class="dot text-style-medium-400 text-text-tips">
				{{ t('other.text74') }}
			</div>
		</div>

		<base-input
			v-model="searchText"
			@input="searchInput"
			:placeholder="t('sfutures.text154')"
			:width="isPh ? '100%' : '210px'"></base-input>
		<div class="flex items-center justify-center min-h-[400px]" v-if="loading">
			<loading-icon />
		</div>
		<div
			class="mt-[16px] pb-5 web:pb-10 ph:w-full ph:overflow-auto min-h-[400px]"
			v-else-if="state.dataList.length">
			<table
				class="w-full overflow-hidden text-left text-style-small-400 border-separate border-spacing-0 rounded-[8px]"
				style="width: 100%; table-layout: fixed">
				<thead class="h-[40px]">
					<th
						class="w-[240px] text-style-medium-400 text-text-tertiary"
						:class="isWeb ? '' : 'px-4'">
						{{ t('spot.text30') }}
					</th>
					<th class="w-[320px] text-style-medium-400 text-text-tertiary">
						{{ t('other.text75') }}
					</th>
					<th class="w-[160px] text-style-medium-400 text-text-tertiary">{{ t('pay.text52') }}</th>
					<th class="w-[160px] text-style-medium-400 text-text-tertiary">
						{{ t('other.text76') }}
					</th>
					<th class="w-[160px] text-style-medium-400 text-text-tertiary">
						{{ t('other.text77') }}
					</th>
					<th class="w-[160px] text-style-medium-400 text-text-tertiary">
						{{ t('other.text78') }}
					</th>
				</thead>
				<tbody>
					<template v-for="item in state.dataList">
						<template v-bind:key="i.netType" v-for="(i, index) in item.network">
							<tr v-if="index === 0" class="h-[40px]">
								<td
									:rowspan="item.network?.length"
									class="border-t border-border-subtle text-style-medium-400 text-text-primary"
									:class="isWeb ? '' : 'pl-4'">
									<div class="flex">
										<img class="w-[20px] h-[20px] mr-[8px]" :src="getCoinUrl(item.coin)" />
										<div>{{ item.coin }}</div>
									</div>
								</td>
								<td class="border-t border-border-subtle text-style-medium-400 text-text-primary">
									{{ i.chain }}
								</td>
								<td class="border-t border-border-subtle text-style-medium-400 text-text-primary">
									{{
										isUndefinedOrNull(i.minRecharge)
											? '--'
											: i.minRecharge.toLocaleString('fullwide', {
													useGrouping: false,
													maximumFractionDigits: 20
												})
									}}
								</td>
								<td class="border-t border-border-subtle text-style-medium-400 text-text-primary">
									{{ isUndefinedOrNull(i.minWithdraw) ? '--' : i.minWithdraw }}
								</td>
								<td
									:rowspan="item.network?.length"
									class="border-t border-border-subtle text-style-medium-400 text-text-primary">
									{{ t('other.text79') }}
								</td>
								<td class="border-t border-border-subtle text-style-medium-400 text-text-primary">
									{{ isUndefinedOrNull(i.fee) ? '--' : i.fee }}
								</td>
							</tr>

							<tr v-else class="h-[40px]">
								<td class="text-style-medium-400 text-text-primary">{{ i.chain }}</td>
								<td class="text-style-medium-400 text-text-primary">
									{{
										isUndefinedOrNull(i.minRecharge)
											? '--'
											: i.minRecharge.toLocaleString('fullwide', {
													useGrouping: false,
													maximumFractionDigits: 20
												})
									}}
								</td>
								<td class="text-style-medium-400 text-text-primary">
									{{ isUndefinedOrNull(i.minWithdraw) ? '--' : i.minWithdraw }}
								</td>
								<td class="text-style-medium-400 text-text-primary">
									{{ isUndefinedOrNull(i.fee) ? '--' : i.fee }}
								</td>
							</tr>
						</template>
					</template>
				</tbody>
			</table>
		</div>
		<div v-else class="flex items-center justify-center min-h-[400px]">
			<empty />
		</div>
	</div>
</template>
<style lang="scss" scoped>
.dot {
	display: flex;

	&::before {
		content: '•';
		color: var(--text-tertiary);
		font-size: 16px;
		margin-right: 3px;
		display: block;
	}
}
.base-input :nth-child(2) {
	border-radius: 4px !important;
}
</style>
