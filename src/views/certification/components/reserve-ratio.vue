<script lang="ts" setup>
import { useWindowResize } from '@/hooks/useWindowResize'
import { computed, ref } from 'vue'
import BaseDropdown from '@/components/base/dropdown/index.vue'
import btc from '@/assets/img/coins/BTC.png'
import usdt from '@/assets/img/coins/USDT.png'
import eth from '@/assets/img/coins/ETH.png'
import mainDark from '@/assets/img/proof-of-reserve/reserve-ratio-dark.svg'
import mainLight from '@/assets/img/proof-of-reserve/reserve-ratio-light.svg'
import { useI18n } from 'vue-i18n'
import { publicReserve, publicReserveTime } from '@/api/common'
import { useThemeStore } from '@/store/modules/theme'
import { onMounted } from 'vue'
import { useAppStore } from '@/store/modules/app/myPagesStore.ts'
import dayjs from 'dayjs'
const appStore = useAppStore()
const theme = useThemeStore()
import { useRoute } from 'vue-router'
const route = useRoute()
const { isPh } = useWindowResize()
const coins = ref([
	{
		name: 'Bitcoin',
		logo: btc,
		symbol: 'BTC',
		ratio: '100%'
	},
	{
		name: 'Tether',
		logo: usdt,
		symbol: 'USDT',
		ratio: '100%'
	},
	{
		name: 'Etherium',
		logo: eth,
		symbol: 'ETH',
		ratio: '100%'
	}
])
const init = () => {
	if (route.query.language) {
		appStore.setGlobalLan(route.query.language as string)
	}
}
init()
const { t } = useI18n()
onMounted(() => {
	getReservationTime()
	init()
})

const snapshot = ref<any>({})
const times = ref<any>([])
const totalReserveRatio = ref<number>(0)
const onPaymentChange = (val: any) => {
	snapshot.value = {
		text: `${t('reserve.text26')} ${val.value}`,
		id: val.id,
		value: val.value
	}
	getReseveDetail(val.value)
}

const getReseveDetail = (time: string) => {
	publicReserve({ snapshotTime: time })
		.then((res) => {
			totalReserveRatio.value = res.reserve_fund.totalAmount
			coins.value.map((d) => {
				switch (d.name) {
					case 'Bitcoin':
						d.ratio = res.reserve_fund.btcAmount
						break
					case 'Tether':
						d.ratio = res.reserve_fund.usdtAmount
						break
					case 'Etherium':
						d.ratio = res.reserve_fund.ethAmount
						break
				}
			})
		})
		.catch(() => {})
}

const getReservationTime = () => {
	publicReserveTime({})
		.then((res) => {
			const midnight = dayjs().startOf('day')
			const dayTime = midnight.format('YYYY-MM-DD HH:mm:ss')
			snapshot.value = {
				text: `${dayTime}`,
				id: 0,
				value: dayTime
			}

			getReseveDetail(dayTime)
			res.snapshotTimes.map((tm: any, i: number) => {
				// times.value.push({ text: `${t('reserve.text26')} ${tm}`, id: i, value: tm })
				// 获取当前凌晨时间
				times.value.push({
					text: `${t('reserve.text26')} ${dayTime}`,
					id: i,
					value: dayTime
				})
			})
		})
		.catch(() => {})
}
const timesData = computed(() => {
	return times.value.map((item) => {
		return {
			...item,
			text: `${t('reserve.text26')} ${item.value}`
		}
	})
})
</script>

<template>
	<div class="w-[1200px] mt-20 mx-auto" v-if="!isPh">
		<div>
			<h2 class="text-style-h-3-700 text-text-primary">
				<!-- Deebit latest reserve ratio -->
				{{ t('reserve.text1') }}
			</h2>
			<div class="border border-border-subtle mt-6 p-[34px] rounded-[8px] flex">
				<div class="pl-[130px] pr-[192px]">
					<img :src="mainDark" class="w-[136px] h-[200px]" />
				</div>
				<div class="items-center">
					<!-- Dropdown option -->
					<base-dropdown
						:modelValue="snapshot.text"
						:options="timesData"
						popoverContainerClass="!-bottom-[5px] -right-[10px]"
						width="340px"
						slotContainerClass="text-text-primary text-style-medium-400"
						@select="onPaymentChange"
						class="rounded-full">
						<div
							class="w-[340px] text-center h-[40px] rounded-full px-4 border border-border-strong flex items-center justify-between cursor-pointer text-text-primary">
							<div>{{ `${t('reserve.text26')} ${snapshot.value || ''}` }}</div>
							<base-icon
								name="down-triangle"
								color="var(--color-text-tertiary)"
								:size="18"></base-icon>
						</div>
					</base-dropdown>

					<h5 class="mt-6 text-style-h-5-700 text-text-primary mb-2">
						<!-- Total reserve ratio -->
						{{ t('reserve.text2') }}
					</h5>
					<div class="text-style-body-400 text-text-secondary mb-4">
						{{ t('reserve.text3') }}
					</div>
					<h3 class="text-style-h-3-700 text-text-primary">{{ Number(totalReserveRatio) }}%</h3>
				</div>
			</div>
			<div class="mt-6 flex justify-between">
				<div
					v-for="(coin, index) of coins"
					:key="index"
					class="w-[389.33px] h-[186px] border border-border-subtle rounded-[8px] border-subtle mt-6 p-6 items-center">
					<div class="flex">
						<img :src="coin.logo" class="w-10 h-10 mr-4" />
						<div>
							<div class="text-style-body-700 text-text-primary">
								{{ coin.symbol }}
							</div>
							<div class="text-style-medium-400 text-text-secondary">
								{{ coin.name }}
							</div>
						</div>
					</div>
					<div class="mt-[27px]">
						<!-- Reserve Ratio -->
						{{ t('reserve.text4') }}
					</div>
					<h3 class="mt-2 text-style-h-3-700">{{ Number(coin.ratio) }}%</h3>
				</div>
			</div>
			<div class="mt-6 text-style-body-400 text-text-secondary">
				<!-- Reserve ratio = platform funds ÷ platform users’ funds. When the reserve ratio is greater than or equal to 100%, it means that the platform has sufficient funds. -->
				{{ t('reserve.text5') }}
			</div>
		</div>
	</div>
	<div class="px-4" v-else>
		<div>
			<h6 class="text-style-h-6-700 text-text-primary">
				<!-- Deebit latest reserve ratio -->
				{{ t('reserve.text1') }}
			</h6>
			<div class="border border-border-subtle mt-6 p-4 rounded-[8px]">
				<div class="items-center">
					<!-- Dropdown option -->
					<base-dropdown
						:modelValue="snapshot.text"
						:options="timesData"
						width="100%"
						slotContainerClass="text-text-primary text-style-medium-400"
						@select="onPaymentChange"
						class="rounded-full w-full">
						<div
							class="w-full text-center h-[40px] rounded-full px-4 border border-border-strong flex items-center justify-between cursor-pointer text-text-primary">
							<div>{{ `${t('reserve.text26')} ${snapshot.value || ''}` }}</div>
							<base-icon
								name="down-triangle"
								color="var(--color-text-tertiary)"
								:size="18"></base-icon>
						</div>
					</base-dropdown>

					<div class="text-style-body-700 text-text-primary mb-2 mt-3">
						<!-- Total reserve ratio -->
						{{ t('reserve.text2') }}
					</div>
					<div class="text-style-small-400 text-text-secondary mb-4">
						{{ t('reserve.text3') }}
					</div>
					<h3 class="text-style-h-3-700 text-text-primary">{{ Number(totalReserveRatio) }}%</h3>
				</div>
			</div>
			<div class="mt-6">
				<div
					v-for="(coin, index) of coins"
					:key="index"
					class="w-full h-[116px] border flex items-center justify-between border-border-subtle rounded-[8px] border-subtle mt-4 p-6">
					<div class="flex">
						<img :src="coin.logo" class="w-10 h-10 mr-4" />
						<div>
							<div class="text-style-body-700 text-text-primary">
								{{ coin.symbol }}
							</div>
							<div class="text-style-medium-400 text-text-secondary">
								{{ coin.name }}
							</div>
						</div>
					</div>
					<div>
						<div class="text-style-medium-400 text-text-primary">
							<!-- Reserve Ratio -->
							{{ t('reserve.text4') }}
						</div>
						<h3 class="mt-2 text-style-h-3-700">{{ Number(coin.ratio) }}%</h3>
					</div>
				</div>
			</div>
			<div class="mt-4 text-style-small-400 text-text-secondary">
				<!-- Reserve ratio = platform funds ÷ platform users’ funds. When the reserve ratio is greater than or equal to 100%, it means that the platform has sufficient funds. -->
				{{ t('reserve.text5') }}
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped></style>
