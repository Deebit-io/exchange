<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
import BaseIcon from '@/components/base/icon/index.vue'
import BaseButton from '@/components/base/button/index.vue'
import { getIsVoted, topicVote } from '@/api/comunity'
import { trendDirectionVoteInfo } from '@/api/comunity'
import { useUserStore } from '@/store/modules/user'
import { fearGreedHistory } from '@/api/comunity'
import { useRouter } from 'vue-router'
import { useWindowResize } from '@/hooks/useWindowResize'
const router = useRouter()
const userStore = useUserStore()
const { isWeb } = useWindowResize()
const handleSubmit = async (type: string) => {
	if (!userStore.isLogin) {
		router.push('/login')
		return
	}
	const params = {
		voteOptionId: voteOption.value.find((item) => item.votingOption === type)?.topicVoteId
	}
	await topicVote(params)
	getVoteInfo()
	updateVoted()
}
const greedyCount = ref(0)
const marginRate = computed(() => {
	const maxAngle = 180 // 最大旋转角度（从-90度到90度）
	const angle = maxAngle * (greedyCount.value / 100) - 90 // 计算角度

	return angle
})
const voteOption = ref([])
const getVoteInfo = async () => {
	const result = await trendDirectionVoteInfo()
	voteOption.value = result.records
}
const voteStr = computed(() => {
	if (greedyCount.value <= 20) {
		return t('community.text304')
	} else if (greedyCount.value <= 40) return t('community.text305')
	else if (greedyCount.value <= 60) return t('community.text306')
	else if (greedyCount.value <= 80) return t('community.text307')
	else if (greedyCount.value <= 100) return t('community.text308')
})
const getFearHistory = async () => {
	const result = await fearGreedHistory()

	greedyCount.value = result.value
}
const isVoted = ref<null | boolean>(null)
const updateVoted = async () => {
	if (!userStore.isLogin) return
	const result = await getIsVoted({ topicNo: 'sys' })
	isVoted.value = result.votingOption
}

onMounted(async () => {
	await getVoteInfo()
	getFearHistory()
	updateVoted()
})
</script>
<template>
	<div :class="isWeb && 'w-[296px] h-[224px]'" class="px-6 py-3 web:mt-6 fear-bg">
		<div class="flex items-center justify-between">
			<div class="text-text-primary text-style-body-700">{{ t('community.text32') }}</div>
			<router-link
				to="/futures/BTC-USDT"
				class="text-link-default text-style-medium-400 hover:text-link-hover cursor-pointer">
				{{ t(`my.text7`) }}
			</router-link>
		</div>
		<div class="relative flex justify-center items-center mt-3">
			<img src="@/assets/icon/community/greedy-index.svg" alt="" />
			<div
				class="w-5 h-[60px] absolute left-[50%] bottom-0 origin-bottom"
				:style="{ transform: `translateX(-50%) rotate(${marginRate}deg)` }">
				<base-icon
					:name="`community/pointer-${theme.value}`"
					:size="20"
					:style="{ transform: `rotate(-45deg)` }"></base-icon>
			</div>
			<div class="absolute w-full bottom-0">
				<div class="text-text-primary flex items-center justify-center flex-col">
					<h6 class="text-style-h-6-700">{{ greedyCount }}</h6>
					<div class="text-etxt-primary text-style-medium-400">{{ voteStr }}</div>
				</div>
			</div>
		</div>
		<div class="text-style-small-400 py-3 text-text-primary text-center">
			{{ isVoted ? t('community.text319') : t('community.text43') }}
		</div>
		<div v-if="!isVoted" class="flex item-center">
			<base-button
				openStop
				type="buy"
				size="large"
				class="flex-1 mr-2"
				@click="handleSubmit('BULLISH')">
				{{ t('community.text25') }}
			</base-button>
			<base-button
				openStop
				type="sell"
				size="large"
				class="flex-1"
				@click="handleSubmit('BEARISH')">
				{{ t('community.text26') }}
			</base-button>
		</div>
		<div v-else class="flex item-center justify-center w-full">
			<div
				v-if="voteOption[1]?.votingPercentage !== 100"
				class="text-center bg-function-sell py-1.5 px-2.5 text-style-medium-500 text-always-white"
				:class="voteOption[0]?.votingPercentage !== 100 ? 'rounded-l-full' : 'rounded'"
				:style="{ width: `${voteOption[0]?.votingPercentage}%` }">
				{{ voteOption[0]?.votingPercentage }}%
			</div>
			<div
				v-if="voteOption[1]?.votingPercentage !== 100 && voteOption[0]?.votingPercentage !== 100"
				class="border-solid border-t-[32px] border-t-function-sell border-r-[10px] border-r-border-gutter"></div>
			<div
				v-if="voteOption[1]?.votingPercentage !== 100 && voteOption[0]?.votingPercentage !== 100"
				class="border-solid border-b-[32px] border-b-function-buy border-l-[10px] border-l-border-gutter"></div>
			<div
				v-if="voteOption[0]?.votingPercentage !== 100"
				:class="voteOption[1]?.votingPercentage !== 100 ? 'rounded-r-full' : 'rounded'"
				class="text-center bg-function-buy py-1.5 px-2.5 text-style-medium-500 text-always-white"
				:style="{ width: `${voteOption[1]?.votingPercentage}%` }">
				{{ voteOption[1]?.votingPercentage }}%
			</div>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.fear-bg {
	background: linear-gradient(180deg, rgba(255, 206, 31, 0.1) 0%, rgba(255, 206, 31, 0) 100%);
}
</style>
