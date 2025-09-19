<script lang="ts" setup>
import { ref, watch, nextTick, onMounted, computed } from 'vue'
import type { Ref } from 'vue'
import * as followApi from '@/api/follow'
import bus from '@/utils/event-bus'
import lottieIcon from '@/components/common/lottie-icon.vue'
import Empty from '@/components/common/empty.vue'
import TraderItem from '@/views/copy-trade/components/trader-item.vue'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const { t, locale } = useI18n()
const isTrader = ref(false)
const tabRef = ref<Ref>()
const mainTab = ref('daily')

const loading = ref(true)
const dailyList = ref([]) //每日精选
const steadyList = ref([]) //原石待雕
const timesList = ref([]) //超过大盘的投资者
const getIndexConfigList = async () => {
	try {
		const res = await followApi.traderIndexList()
		dailyList.value = res.popularTrader || []
		steadyList.value = res.steadyTrader || []
		timesList.value = res.timesTrader || []
	} catch (e) {}
	loading.value = false
}

const showList = computed(() => {
	if (mainTab.value === 'daily') {
		return dailyList.value
	} else if (mainTab.value === 'steady') {
		return steadyList.value
	} else {
		return timesList.value
	}
})

bus.on('toggleLike', () => {
	getIndexConfigList()
})

watch(locale, () => {
	nextTick(() => {
		tabRef.value?.syncBarPosition()
	})
})
const getIsKol = async () => {
	const res = await followApi.isKol()
	isTrader.value = res.count >= 1
}
onMounted(async () => {
	await getIsKol()
	getIndexConfigList()
})
</script>

<template>
	<div class="w-full min-h-[496px]">
		<div
			:class="isWeb ? 'p-6' : 'pt-10 pb-4'"
			class="flex items-center justify-between text-text-primary">
			<h4 class="text-style-h-4-700">{{ t('home.text231') }}</h4>
			<div
				v-if="isWeb"
				class="border border-border-strong rounded-full py-1.5 px-4 cursor-pointer hover:bg-background-secondary select-none"
				@click="$router.push('/copy-trade')">
				<div class="text-style-medium-500">{{ t('copy.txt67') }}</div>
			</div>
		</div>
		<n-tabs
			:tabs-padding="isWeb ? 24 : 0"
			v-model:value="mainTab"
			type="line"
			style="--n-tab-border-color: var(--color-border-gutter)"
			ref="tabRef"
			:class="isWeb ? 'text-style-medium-500' : 'text-style-body-500'"
			class="text-text-primary"
			:style="{ '--n-tab-gap': '16px', '--n-tab-padding': isWeb ? '8px 0' : '12px 0' }">
			<n-tab-pane :tab="t(`copy.txt389`)" name="daily" class="!pt-0"></n-tab-pane>
			<n-tab-pane :tab="t(`copy.txt390`)" name="over" class="!pt-0"></n-tab-pane>
			<n-tab-pane :tab="t(`copy.txt392`)" name="steady" class="!pt-0"></n-tab-pane>
		</n-tabs>
		<div v-if="!loading">
			<div :class="isWeb ? 'p-5 pb-6' : 'pt-4'" v-if="showList.length">
				<n-carousel
					v-if="isWeb"
					effect="card"
					draggable
					:style="`${!isTrader ? 'height: 350px' : 'height: 338px'}`"
					show-arrow
					:show-dots="false">
					<n-carousel-item
						v-for="(card, index) in showList"
						:key="card.uid"
						:style="{ width: '100%', padding: '0 1px', height: `${!isTrader ? '318px' : '296px'}` }"
						class="bg-background-primary">
						<trader-item :item="card" :is-trader="isTrader" />
					</n-carousel-item>
					<template #arrow="{ prev, next }">
						<div class="absolute flex bottom-0 right-1/2 translate-x-1/2">
							<div
								@click="prev"
								class="w-[32px] h-[32px] hover:bg-border-subtle rounded-full border border-border-strong flex justify-center items-center mr-6 cursor-pointer">
								<base-icon
									class="text-text-primary rotate-90"
									:size="16"
									name="header/header-down-icon"></base-icon>
							</div>
							<div
								@click="next"
								class="w-[32px] h-[32px] hover:bg-border-subtle rounded-full border border-border-strong flex justify-center items-center cursor-pointer">
								<base-icon
									class="text-text-primary -rotate-90"
									:size="16"
									name="header/header-down-icon"></base-icon>
							</div>
						</div>
					</template>
				</n-carousel>
				<n-carousel
					v-else
					effect="card"
					draggable
					:style="`${!isTrader ? 'height: 446px' : 'height: 404px'}`"
					show-arrow
					:show-dots="false">
					<n-carousel-item
						v-for="(card, index) in showList"
						:key="card.uid"
						:style="{ width: '100%', padding: '0 1px', height: `${!isTrader ? '398px' : '356px'}` }"
						class="bg-background-primary">
						<trader-item :item="card" :is-trader="isTrader" />
					</n-carousel-item>
					<template #arrow="{ prev, next }">
						<div class="absolute flex bottom-0 right-1/2 translate-x-1/2">
							<div
								@click="prev"
								class="w-[32px] h-[32px] hover:bg-border-subtle rounded-full border border-border-strong flex justify-center items-center mr-6 cursor-pointer">
								<base-icon
									class="text-text-primary rotate-90"
									:size="16"
									name="header/header-down-icon"></base-icon>
							</div>
							<div
								@click="next"
								class="w-[32px] h-[32px] hover:bg-border-subtle rounded-full border border-border-strong flex justify-center items-center cursor-pointer">
								<base-icon
									class="text-text-primary -rotate-90"
									:size="16"
									name="header/header-down-icon"></base-icon>
							</div>
						</div>
					</template>
				</n-carousel>
			</div>
			<Empty v-else class="w-full my-20" />
		</div>
		<div v-else class="h-[386px] w-full flex justify-center items-center">
			<lottieIcon />
		</div>
	</div>
</template>

<style lang="scss" scoped></style>
