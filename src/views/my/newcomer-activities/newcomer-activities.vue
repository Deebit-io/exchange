<script setup lang="ts">
import baseIcon from '@/components/base/icon/index.vue'
// import leftWhiteBg from '@/assets/img/newcomer-activities/newcomer-activities-right-white-bg.png'
// import leftBlackBg from '@/assets/img/newcomer-activities/newcomer-activities-right-black-bg.png'
// import usdtIcon from '@/assets/img/newcomer-activities/newcomer-activities-usdt-icon.png'
import { useThemeStore } from '@/store/modules/theme.ts'
import { useUserStore } from '@/store/modules/user'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useLangStore } from '@/store/modules/lang'
import { DEFAULT_THEME } from '@/constants'
import { onMounted, onUnmounted, reactive, ref, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
// import whiteLogo from '@/assets/logo-white.svg'
import { getActivityInfo, activityApply, getTaskList } from '@/api/newcomer'
import { useI18n } from 'vue-i18n'
import i18n from '@/i18n'
import lodashGet from 'lodash/get'
import dayjs from 'dayjs'
import TaskItem from './task-item.vue'
import ApplyModal from './apply-modal.vue'
import ShareModal from './share-modal.vue'

const themeStore = useThemeStore()
const userStore = useUserStore()
const shareModalRef = ref()
const applyModalRef = ref()
const { t } = useI18n()
const { isPh } = useWindowResize()
const router = useRouter()
const route = useRoute()

const state = reactive({
	activityId: route.query.activityId || '',
	name: '',
	title: '',
	activityContent: '',
	whiteImg: '',
	blackImg: '',
	startTime: 0,
	endTime: 0,
	inviteCode: '',
	taskList: [],
	// 报名状态 0：未报名，1：已报名, 2：已结束
	status: 0,
	totalAmount: 0,
	dealAmount: 0,

	shareModalVisible: false,
	shareActivateUrl: window.location.href,
	timer: 0,
	countDownTimer: 0,
	countDownSeconds: 1000000,
	countDays: '--',
	countHours: '--',
	countMinutes: '--',
	countSeconds: '--',
	needRecalculateFlag: true
})

const handleCountDownSeconds = () => {
	let days = 0
	let hours = 0
	let minutes = 0
	let seconds = 0
	if (state.countDownSeconds <= 0) {
		clearInterval(state.countDownTimer)
		state.status = 2
		state.countDays = '00'
		state.countHours = '00'
		state.countMinutes = '00'
		state.countSeconds = '00'
	} else {
		state.countDownSeconds--
		seconds = state.countDownSeconds % 60

		state.countSeconds = seconds < 10 ? `0${seconds}` : seconds

		if (state.needRecalculateFlag) {
			days = Math.floor(state.countDownSeconds / (24 * 60 * 60))
			hours = Math.floor((state.countDownSeconds % (24 * 60 * 60)) / (60 * 60))
			minutes = Math.floor((state.countDownSeconds % (60 * 60)) / 60)

			state.countDays = days < 10 ? `0${days}` : days
			state.countHours = hours < 10 ? `0${hours}` : hours
			state.countMinutes = minutes < 10 ? `0${minutes}` : minutes

			state.needRecalculateFlag = false
		}

		if (seconds < 1) {
			state.needRecalculateFlag = true
		}
	}
}

const handleRegisterActivite = () => {
	if (!userStore.isLogin) {
		let url = '/login'
		if (state.inviteCode) {
			url = `${url}?inviteCode=${state.inviteCode}`
		}
		router.push(url)
		return
	}
	if (state.status === 2) {
		return
	}

	activityApply(state.activityId)
		.then(() => {
			applyModalRef.value.showModal(1)
			// 重新拉取数据
			fetchActivityInfo()
			fetchTaskList()
		})
		.catch((res) => {
			// 已经报名
			if (res && res.code === '112550') {
				applyModalRef.value.showModal(3)
				return
			}
			applyModalRef.value.showModal(2)
		})
}

onMounted(() => {
	fetchActivityInfo()
	fetchTaskList()
})

onUnmounted(() => {
	clearInterval(state.countDownTimer)
})

const handleShareModal = () => {
	shareModalRef.value.handleShowModal()
}

const startCountdown = () => {
	if (!state.countDownTimer) {
		state.countDownTimer = setInterval(handleCountDownSeconds, 1000)
	}
}

const fetchActivityInfo = () => {
	if (!state.activityId) {
		location.href = '/'
		return
	}
	getActivityInfo(state.activityId)
		.then((res) => {
			state.title = lodashGet(res, ['title'], '')
			state.name = lodashGet(res, ['name'], '')
			state.status = lodashGet(res, 'status', 0)
			state.startTime = Number(lodashGet(res, ['startTime'], 0))
			state.endTime = Number(lodashGet(res, ['endTime'], 0))
			const curTime = new Date().getTime()
			state.countDownSeconds = Math.floor((state.endTime - curTime) / 1000)
			// 开始倒计时
			startCountdown()

			state.activityId = lodashGet(res, ['activityId'], '')
			state.whiteImg = lodashGet(res, ['whiteImg'], '')
			state.blackImg = lodashGet(res, ['blackImg'], '')
			state.inviteCode = lodashGet(res, ['inviteCode'], '')
			state.totalAmount = lodashGet(res, ['totalAmount'], '')
			state.dealAmount = lodashGet(res, ['dealAmount'], '')
			state.activityContent = lodashGet(res, ['activityContent'], '')

			// 拉取活动图片后生成下载的海报
			// shareModalRef.value.handleGenShareImg()
		})
		.catch(() => {
			console.log('catch')
		})
}

const fetchTaskList = () => {
	getTaskList(state.activityId)
		.then((res) => {
			state.taskList = res || []
		})
		.catch(() => {
			console.log('catch')
		})
}

watch(
	() => i18n.global.locale.value,
	(newVal, oldVal) => {
		if (!oldVal) {
			return
		}

		fetchActivityInfo()
		fetchTaskList()
	},
	{
		immediate: true
	}
)

const userProgress = computed(() => {
	if (state.status === 0 || state.totalAmount === 0) {
		return 0
	}
	const curPro = (state.dealAmount / state.totalAmount) * 100
	if (curPro <= 0) {
		return 0
	}
	if (curPro >= 100) {
		return 100
	}

	return curPro.toFixed(2) || 0
})

const ruleList = computed(() => {
	const mail = 'activity@deebit.com'
	return [
		{
			idx: 1,
			txt: t('newcomer.text14')
		},
		{
			idx: 2,
			txt: t('newcomer.text15')
		},
		{ idx: 3, txt: t('newcomer.text16') },
		{
			idx: 4,
			txt: t('newcomer.text17')
		},
		{
			idx: 5,
			txt: t('newcomer.text18')
		},
		{ idx: 6, txt: t('newcomer.text19') },
		{
			idx: 7,
			txt: t('newcomer.text20')
		},
		{
			idx: 8,
			txt: t('newcomer.text21', {
				link: `<a class="text-text-brand" href="mailto:${mail}">${mail}</a>`
			})
		}
	]
})
</script>

<template>
	<div class="web-container web:block">
		<!-- header -->
		<div v-if="isPh" class="pt-6 pb-10">
			<div class="w-full flex justify-center items-center">
				<img
					class="w-[280px]"
					:src="themeStore.value === DEFAULT_THEME ? state.blackImg : state.whiteImg"
					alt="" />
			</div>
			<div class="w-full h-full mt-4">
				<h4 class="text-style-h-4-700 text-center">{{ state.title }}</h4>
				<h4 class="text-style-h-4-700 text-center">{{ state.activityContent }}</h4>
				<div class="mt-3 text-style-small-500 text-center">
					{{ dayjs(state.startTime).format('YYYY/MM/DD HH:mm:ss') }}
					{{ ' - ' }}
					{{ dayjs(state.endTime).format('YYYY/MM/DD HH:mm:ss') }}
				</div>
				<div class="mt-4 text-style-small-500 text-center">
					{{ t('newcomer.text1') }}
				</div>
				<div class="mt-2 f37-judge text-center">
					<span class="w-full inline-block whitespace-nowrap">
						{{
							`${state.countDays}D: ${state.countHours}H: ${state.countMinutes}M: ${state.countSeconds}S`
						}}
					</span>
				</div>
				<div
					class="mt-6 text-style-medium-700 cursor-pointer flex justify-center items-center"
					@click="handleShareModal">
					<base-icon class="mr-2" name="share" :size="16" />
					<div>{{ t('copy.txt203') }}</div>
				</div>
			</div>
		</div>
		<div v-else class="flex justify-between items-center py-16">
			<div class="w-[640px] h-full mt-[54px]">
				<h1 class="text-style-h-1-700">{{ state.title }}</h1>
				<div class="text-style-h-1-700">{{ state.activityContent }}</div>
				<div class="mt-3 text-style-h-6-400">
					{{ dayjs(state.startTime).format('YYYY/MM/DD HH:mm:ss') }}
					{{ ' - ' }}
					{{ dayjs(state.endTime).format('YYYY/MM/DD HH:mm:ss') }}
				</div>
				<h6 class="mt-8 text-style-h-6-400">
					<!-- 距离活动结束还有 -->
					{{ t('newcomer.text1') }}
				</h6>
				<div class="mt-2 f37-time-font">
					<span class="w-16 inline-block whitespace-nowrap">
						{{
							`${state.countDays}D: ${state.countHours}H: ${state.countMinutes}M: ${state.countSeconds}S`
						}}
					</span>
				</div>
				<h6
					class="mt-8 text-style-h-6-400 cursor-pointer flex justify-start items-center"
					@click="handleShareModal">
					<base-icon class="mr-2" name="share" :size="16" />
					<div>{{ t('copy.txt203') }}</div>
				</h6>
			</div>
			<div class="w-[560px] flex justify-center">
				<img
					class="h-[400px]"
					:src="themeStore.value === DEFAULT_THEME ? state.blackImg : state.whiteImg"
					alt="" />
			</div>
		</div>
		<!-- apply progress -->
		<div class="w-full ph:px-4">
			<div class="w-full px-10 py-6 ph:px-6 ph:py-6 bg-background-tertiary rounded-3xl">
				<div class="h-[60px] ph:h-[44px] flex justify-between" v-if="state.status === 1">
					<div class="flex-1">
						<div
							:class="`${isPh ? 'text-style-medium-500' : 'text-style-body-500'} text-center text-text-tertiary`">
							<!-- 已领取奖励 -->
							{{ t('welfareCenter.text15') }}
						</div>
						<h4
							:class="`${isPh ? 'text-style-h-5-700' : 'text-style-h-4-700'} text-center text-text-primary`">
							{{ state.dealAmount }}/{{ state.totalAmount }} USDT
						</h4>
					</div>
					<div class="flex-1">
						<div
							:class="`${isPh ? 'text-style-medium-500' : 'text-style-body-500'} text-center text-text-tertiary`">
							<!-- 活动进度 -->
							{{ t('newcomer.text12') }}
						</div>
						<h4
							:class="`${isPh ? 'text-style-h-5-700' : 'text-style-h-4-700'} text-center text-text-primary`">
							{{ userProgress }}%
						</h4>
					</div>
				</div>
				<div class="h-12 ph:h-[84px] flex justify-between ph:flex-col ph:items-center" v-else>
					<h6 :class="`${isPh ? 'text-style-medium-500' : 'text-style-h-6-400'} flex items-center`">
						<!-- 参与活动请先报名 -->
						{{ t('newcomer.text2') }}
					</h6>
					<div
						@click="handleRegisterActivite"
						:class="`px-6 w-[240px] justify-center cursor-pointer rounded-full ${state.status === 2 ? 'text-text-disabled bg-border-strong' : 'text-text-inverse-primary bg-background-inverse-primary'} text-style-body-500 py-[14px] flex items-center`">
						<!-- 立即报名 -->
						{{ state.status === 2 ? t('copy.txt160') : t('newcomer.text3') }}
					</div>
				</div>
			</div>
		</div>

		<!-- task list -->
		<div class="pt-16 pb-10 ph:pt-8 ph:pb-4">
			<h1 :class="`${isPh ? 'text-style-h-5-700' : 'text-style-h-1-700'} w-full text-center`">
				<!-- 任务列表 -->
				{{ t('newcomer.text4') }}
			</h1>
			<h6
				:class="`${isPh ? 'text-style-small-500' : 'text-style-h-6-400'} mt-3 ph:mt-2 w-full text-center`">
				<!-- 完成任务获取奖励 -->
				{{ t('newcomer.text5') }}
			</h6>
		</div>
		<div class="ph:px-4">
			<TaskItem
				v-for="item in state.taskList"
				:key="item"
				:activityStatus="state.status"
				:taskTitle="item.taskTitle"
				:taskDesc="item.taskDesc"
				:status="item.status"
				:type="item.type"
				:rewardsSymbol="item.rewardsSymbol"
				:rewardsTotal="item.rewardsTotal"
				:tradeType="item.tradeType"
				:dealVolume="item.dealVolume || 0"
				:rewardsCount="item.rewardsCount || 0"
				:rewardsType="item.rewardsType || 2"
				:tradeVolume="item.tradeVolume || 0" />
		</div>
		<div class="web:mt-20 ph:mt-16 pd:mt-20">
			<h1
				:class="`${isPh ? 'text-style-h-5-700' : 'text-style-h-1-700'} text-text-primary text-center`">
				{{ t('welfareCenter.text20') }}
			</h1>
		</div>
		<div
			:class="`web:mb-20 ph:mb-10 pd:mb-10 web:mt-10 ph:mt-4 pd:px-3 ph:px-3 text-text-primary ${isPh ? 'text-style-small-400' : 'text-style-body-500'}`">
			<div>
				<!-- 新人见面礼空投持续放送，注册立享高达 500 USDT 空投，完成指定下载、注册、交易任务即可获得空投。 -->
				{{ t('newcomer.text13') }}
			</div>
			<div class="mt-4">
				<template v-for="rule in ruleList" :key="rule.idx">
					<div class="flex">
						<div class="pl-1">{{ rule.idx }}.</div>
						<div class="flex-1 ml-0.5" v-html="rule.txt"></div>
					</div>
				</template>
			</div>
		</div>
	</div>

	<ApplyModal ref="applyModalRef" />
	<ShareModal
		ref="shareModalRef"
		:name="state.name"
		:title="state.title"
		:shareActivateUrl="state.shareActivateUrl"
		:inviteCode="state.inviteCode"
		:whiteImg="state.whiteImg"
		:blackImg="state.blackImg" />
</template>

<style scoped lang="scss">
.f37-time-font {
	color: var(--color-text-primary);
	font-family: 'F37 Judge';
	font-size: 56px;
	font-style: normal;
	font-weight: 700;
	line-height: 100%; /* 56px */
}
</style>
