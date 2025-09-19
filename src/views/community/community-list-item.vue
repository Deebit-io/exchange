<script lang="ts" setup>
import BaseButton from '@/components/base/button/index.vue'
import BaseIcon from 'base/icon/index.vue'
import { reactive, ref, onMounted, h, watch, computed, onBeforeUnmount } from 'vue'
import {
	calcDisplayTimeText,
	copyTextToClipboard,
	fixdRose,
	fixdRoseTxtColor,
	topicContentToHtml
} from '@/utils'
import {
	communityCollectPost,
	communityDeletePostItem,
	communityLikePost,
	communityPostItemCommentAdd,
	communityTopPost,
	postCancelFocusTrader,
	postFocusTrader,
	communityPostNeedTranslate,
	communityPostTranslate,
	shareTopic,
	topicVote,
	communityPostDetail
} from '@/api/comunity.ts'
import { useRouter } from 'vue-router'
import {
	CommunityAction,
	CommunityDetailDisplayMode,
	ICommunityContentSpanType
} from '@/enums/community-enum.ts'
import { NDropdown } from 'naive-ui'
import { useUserStore } from '@/store/modules/user'
import communityPublish from './community-publish/index.vue'
import { useCommunityStore } from '@/store/modules/community'
import PlaceholderAvatar from '@/assets/icon/header/trader-placeholder-avatar-icon.svg'
import { formatNumUnit } from '@/utils'
import DOMPurify from 'dompurify'
import Avatar from '@/components/common/avatar.vue'
import defaultAvatar from '@/assets/img/copy-trade/avatar.svg'
import { useI18n } from 'vue-i18n'
import { message } from '@/utils/customNavieComponent.ts'
import { setTraceUserRelation } from '@/api/follow'
import notice from '@/components/base/notice'
import { useContractStFuturesStore } from '@/store/modules/futures/standard/contract-stfutures.ts'
import { useMarketStore } from '@/store/modules/market'
import CommunityTendency from '@/views/community/community-publish/components/community-tendency.vue'
import CommunityQuote from '@/views/community/community-publish/components/community-quote.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useRoute } from 'vue-router'
import { routeTo } from '@/utils/routeTo.ts'
import { useThemeStore } from '@/store/modules/theme'
const { isWeb } = useWindowResize()
const route = useRoute()
const { isPh } = useWindowResize()
const { t } = useI18n()
import { countDownFn } from '@/hooks/useCountDown'
import { standardShowSymbol } from '@/utils/futures'
import { USERLEVER } from '@/enums/user-enum'
const { countDown, startCountDown, clearCountDown } = countDownFn(3 * 60)
const marketStore = useMarketStore()
const props = defineProps({
	item: {
		type: Object,
		required: true
	},
	displayMode: {
		type: String,
		default: CommunityDetailDisplayMode.list
	},
	memberId: {
		type: [Number, String],
		default: () => null
	}
})
const userStore = useUserStore()
const communityStore = useCommunityStore()
const theme = useThemeStore()
const emits = defineEmits([
	'showDetail',
	'update:postItemDetail',
	'update:deletePostItem',
	'update:postList',
	'update:updateSamePersonList'
])
const showModal = ref(false)
const replay = ref('')
const isShow = ref(false)
const router = useRouter()
const state = reactive({
	commentItem: {},
	confirmDeleteShow: false,
	deleteSuccessShow: false,
	operateItem: {},
	translateFlag: false,
	translateDone: false,
	operateShow: false,
	translateTitle: '',
	translateContent: '',
	sourceLanguage: '',
	shareDrawerShow: false,
	topicTitle: '',
	topicContent: '',
	moreContralDrawerShow: false,
	topicContentHtml: '',
	listTranslateFlag: false,
	listTranslateTitle: '',
	listTranslateContent: ''
})

const publishShow = ref(false)
const publishShowChange = () => {
	publishShow.value = true
}

const handleCommentPost = async () => {
	if (replay.value.length < 3 || replay.value.length > 100) {
		message.error(t(`community.replyCommentLimit`))
		return
	}
	// 评论帖子
	await communityPostItemCommentAdd({
		topicNo: state.commentItem.topicNo,
		commentContent: replay.value
	})

	showModal.value = false
	replay.value = ''
	handleUpdatePostItem(state.commentItem)
	message.success(t(`community.replay`))
}

// const getDetailPath = (row: { topicNo: string }) => {
// 	return `/community/detail/${row.topicNo}`
// }
// 查看详情
const handleDetail = (row: { topicNo: string }) => {
	communityStore.setCuTopicNo(row.topicNo)
	communityStore.setMemberId(row.memberId)
	communityStore.setCurrentActon(CommunityAction.detail)
	router.push(`/community/detail/${row.topicNo}`)
}

const handleToLogin = () => {
	const redirect_url = window.btoa(location.href)
	router.push({ path: '/login', query: { redirect_url } })
}

// 收藏
const handleCollectItem = async (item: { topicNo: string }) => {
	if (userStore.isLogin) {
		const res = await communityCollectPost({ topicNo: item.topicNo })
		handleUpdatePostItem(item)
	} else {
		handleToLogin()
	}
}

// 喜欢
const handleLikeItem = async (item: { topicNo: string } | any) => {
	if (userStore.isLogin) {
		const res = await communityLikePost({ topicNo: item.topicNo })
		console.log(res)
		handleUpdatePostItem(item)
	} else {
		handleToLogin()
	}
}

// 评论
const handleCommentItem = (item: { topicNo: string }) => {
	if (userStore.isLogin) {
		showModal.value = true
		state.commentItem = item
	} else {
		handleToLogin()
	}
}

const handleFocusTrader = async (item: any) => {
	if (item.focusOn) {
		// 取消关注
		await postCancelFocusTrader({ focusUid: item.memberId })
	} else {
		// 关注
		await postFocusTrader({ focusUid: item.memberId })
		emits('update:updateSamePersonList', item.memberId)
		message.success(t('sfutures.text38'))
	}
	handleUpdatePostItem(item)
}

// 更多操作下拉渲染项
const handleOperateOptions = (item: any) => {
	let list = [{ key: 1, label: item.collectFlag ? t('community.text312') : t('community.text299') }]
	if (userStore.traderInfo.id === item.memberId) {
		list = list.concat([
			item.topFlag
				? { key: 2, label: t('community.text310') }
				: { key: 2, label: t('community.text311') },
			{ key: 4, label: t('community.text2') }
		])
	} else {
		list.push({ key: 3, label: t('copy.txt233') })
	}
	return list
}

// 确认删除
const handleConfirmDelPost = async () => {
	await communityDeletePostItem({ id: state.operateItem.id })
	emits('update:deletePostItem', state.operateItem)
	state.confirmDeleteShow = false
	state.deleteSuccessShow = true
	if (
		route.name !== 'trader-detail' &&
		route.name !== 'community-topic-detail' &&
		route.name !== 'kol'
	) {
		// router.back()
	}
}

// 更多操作
const handlePostOperateSelect = async (key: number, item) => {
	if (!userStore.isLogin) {
		handleToLogin()
		return
	}
	if (key === 1) {
		// 收藏
		handleCollectItem(item)
	} else if (key === 2) {
		// 置顶
		await communityTopPost({ id: item.id })
		// handleUpdatePostItem(item)
		emits('update:postList')
	} else if (key === 3) {
		// 拉黑
		const params = {
			userId: item.memberId,
			status: 1,
			types: 1
		}
		await setTraceUserRelation(params)
		emits('update:postList')
	} else {
		// 删除
		state.confirmDeleteShow = true
		state.operateItem = item
	}
	state.shareDrawerShow = false
	state.moreContralDrawerShow = false
	handleUpdatePostItem(item)
}

// 跳转个人主页详情
const getToDetailPath = (item: { memberId: number; levelType: number }) => {
	if (item.levelType === USERLEVER.kol) {
		return { path: `/kol/${item.memberId}/overview` }
	} else {
		return `/trader-detail/${item.memberId}/overview`
	}
}

// 更新帖子的一些数据
const handleUpdatePostItem = (item: { topicNo: string }) => {
	emits('update:postItemDetail', item)
}

// 翻译
const fetchDetectPostTranslate = async () => {
	const res = await communityPostNeedTranslate({ topicNo: props.item.topicNo })
	state.sourceLanguage = res.sourceLanguage
}

const handleTranslatePost = async () => {
	if (state.translateFlag) {
		state.topicTitle = props.item.topicTitle
		state.topicContent = topicContentToHtml(props.item.topicContent)
		state.translateFlag = false
		return
	}
	const res = await communityPostTranslate({ topicNo: props.item.topicNo })
	state.translateTitle = res.translateTitle
	state.translateContent = topicContentToHtml(res.translateContent)
	state.topicTitle = res.translateTitle
	state.topicContent = topicContentToHtml(res.translateContent)
	state.sourceLanguage = res.titleSourceLanguage
	state.translateFlag = true
}
// 跳转详情
const linkToDetail = (item: any) => {
	if (props.displayMode === CommunityDetailDisplayMode.list) {
		handleDetail(item)
	}
	setTimeout(() => {
		document.getElementById('replay')?.focus()
	}, 300)
}

// 分享链接
const shareUrl = computed(() => {
	return window.encodeURI(location.origin + '/community/detail/' + props.item.topicNo)
})
const shareList = [
	{
		type: 'Telegram',
		iconName: 'community/community_share_tel',
		label: 'community.text49',
		url: 'https://t.me/share/url?url=' + shareUrl.value
	},
	{
		type: 'whatsApp',
		iconName: 'community/community_share_whats',
		label: 'community.text50',
		url: 'https://api.whatsapp.com/send?text=' + shareUrl.value
	},
	{
		type: 'X',
		iconName: 'community/community_share_x',
		label: 'community.text51',
		url: `https://x.com/intent/post?url='` + shareUrl.value
	},
	{
		type: 'link',
		iconName: 'community/community_share_link',
		label: 'community.text52',
		url: shareUrl.value
	}
]
// 分享操作
let activeItem = props.item
const handleShareTopic = async (item: any) => {
	if (!userStore.isLogin) {
		router.push('/login')
		return
	}
	if (item.type === 'link') {
		notice.success(t('home.text134'))
		copyTextToClipboard(item.url)
	} else {
		let shareUrl = `${item.url}`
		if (item.type === 'x') {
			shareUrl += `&title=${activeItem.topicTitle}`
		} else {
			shareUrl += `&text=${activeItem.topicTitle}`
		}

		console.log('shareUrl=====')
		console.log(shareUrl)

		window.open(shareUrl)
	}
	await shareTopic({ topicNo: activeItem.topicNo, isCopy: item.type === 'link' })
	if (!isWeb.value) {
		state.shareDrawerShow = false
	}
	emits('update:postItemDetail', props.item)
	if (item.type !== 'link') {
		notice.success(t('community.text313'))
	}
}
const iconObj = [
	'',
	'community/community_collect_icon',
	'community/community_toTop_icon',
	'community/community_block_icon',
	'community/community_delete_icon'
]
const handleOptionsIcon = (row: any) => {
	let name = iconObj[row.key]
	return h(BaseIcon, { name: name, size: 16 })
}
const linkToAdd = () => {
	if (!userStore.isLogin) {
		handleToLogin()
		return
	}
	if (!userStore.isTrader && Number(userStore.traderInfo.levelType) !== 4) {
		return
	}
	if (router.currentRoute.value.name !== 'community-main') {
		publishShowChange()
	} else {
		communityStore.setTitleFocus(true)
	}
	communityStore.setQuoteTopic(props.item)
}
const addClose = () => {
	communityStore.setQuoteTopic({})
	publishShow.value = false
}

const handleSelectVote = async (voteItem) => {
	if (!userStore.isLogin) {
		router.push('/login')
		return
	}
	if (!showVoteStatus.value) return
	if (props.item.voteStatus) {
		await topicVote({
			voteOptionId: voteItem.topicVoteId
		})

		emits('update:postItemDetail', props.item)
	}
}

// 投票数量汇总
const voteNumSum = computed(() => {
	const voteList = props.item?.votingOptions
	let num = 0
	if (voteList.length) {
		voteList.forEach((item) => {
			num += item.votingNum
		})
	}
	return num
})

const handleContentElClick = (e) => {
	switch (e.target.dataset.type as ICommunityContentSpanType) {
		case ICommunityContentSpanType.talkingPoint:
			// 去话题
			router.push(
				`/community/topic-detail/${e.target.dataset.topiccontent.trim().replace('#', '')}`
			)
			break
		case ICommunityContentSpanType.mention:
			// 去个人主页
			routeTo(`/trader-detail/${e.target.dataset.uid}/overview`)
			break
		case ICommunityContentSpanType.tradeSymbol:
			// 去交易对交易页
			if (e.target.dataset.cusymbol) {
				routeTo(`/futures/${e.target.dataset.cusymbol}`)
			}
			break
		default:
			handleDetail(props.item)
	}
}

const handleListTranslatePost = async () => {
	if (!state.listTranslateFlag && !state.listTranslateTitle) {
		const res = await communityPostTranslate({ topicNo: props.item.topicNo })
		state.listTranslateTitle = res.translateTitle
		state.listTranslateContent = topicContentToHtml(res.translateContent)
	}
	state.listTranslateFlag = !state.listTranslateFlag
}
const init = () => {
	if (route.params.topicNo && !props.item.topicTitle && !state.topicTitle) {
		initDetail()
	} else {
		state.topicTitle = props.item.topicTitle
		state.topicContent = props.item.topicContent
		state.topicContentHtml = topicContentToHtml(props.item.topicContent)
	}
}
onMounted(() => {
	init()
	// if (props.displayMode === CommunityDetailDisplayMode.detail) {
	// 	fetchDetectPostTranslate()
	// }
})
const initDetail = () => {
	const topicNo = route.params.topicNo
	communityPostDetail({ topicNo }).then((res) => {
		state.topicTitle = res.topicTitle
		state.topicContent = res.topicContent
		state.topicContentHtml = topicContentToHtml(res.topicContent)
	})
}
watch(route, () => {
	if (!props.item.topicTitle) {
		initDetail()
	}
})
watch(
	() => marketStore.pertualMarketList,
	() => {
		init()
	}
)
const symbolInfo = computed(() => {
	return (symbol) => marketStore.perpetualMarketListMap[symbol.replace(/-/g, '')] || null
})
const delTendencyItem = () => {}
const toTraderDetail = (item: { memberId: number; levelType: number }) => {
	if (item.levelType === USERLEVER.kol) {
		return `/kol/${item.memberId}/overview`
	} else if (item.memberId !== Number(route.query.uid)) {
		return `/trader-detail/${item.memberId}/overview`
	} else {
		return ''
	}
}
const getTrend = computed(() => {
	return (trend) => {
		const map = {
			BULLISH: {
				text: t('community.text25'),
				icon: 'community/up-light',
				className: 'bg-function-buy-light-background text-function-buy'
			},
			BEARISH: {
				icon: 'community/down-light',
				text: t('community.text26'),
				className: 'text-function-sell bg-function-sell-light-background'
			}
		}
		return map[trend] || null
	}
})
const showVoteStatus = ref(props.item.voteStatus)

const formatTime = computed(() => {
	const diffTime = countDown.value
	console.log('diffTime', diffTime)
	if (diffTime <= 1) {
		console.log('倒计时已结束')
		showVoteStatus.value = false
		setTimeout(() => {
			emits('update:postItemDetail', props.item)
			clearCountDown()
		}, 1000)

		return
	}
	let diffM =
		Math.floor(diffTime / 60) > 9 ? Math.floor(diffTime / 60) : `0${Math.floor(diffTime / 60)}`
	let diffS =
		Math.floor(diffTime % 60) > 9 ? Math.floor(diffTime % 60) : `0${Math.floor(diffTime % 60)}`

	return {
		diffM: diffM,
		diffS: diffS
	}
})
const showTime = (time: any) => {
	if (time.voteRemainDays && time.voteRemainDays > 0) {
		let d = time.voteRemainDays
		if (time.voteRemainHours > 0) {
			d = d + 1
		}
		return `${t('community.remnant')} ${d} ${t('community.days')}`
	} else if (!time.voteRemainDays && time.voteRemainHours > 0) {
		return `${t('community.remnant')} ${time.voteRemainHours} ${t('community.hour')}`
	} else if (!time.voteRemainDays && !time.voteRemainHours && time.voteRemainMinutes > 3) {
		return `${t('community.remnant')} ${time.voteRemainMinutes} ${t('community.minute')}`
	} else {
		// 小于三分钟就开始倒计时
		if (!showVoteStatus.value) return
		console.log(time.voteRemainMinutes, 'time.voteRemainMinutes===', new Date(time?.topicDate))
		const deadTimeMillis = time.deadline * 60 * 60 * 1000
		const voteDeadLine = new Date(time.topicDateTime + deadTimeMillis)
		const remainM = (voteDeadLine.getTime() - new Date().getTime()) / 1000
		console.log(remainM, 'remainM===========')
		const diffM = Math.floor(remainM / 60)
		const diffS = Math.floor(remainM % 60)
		console.log(diffM, 'diffM=============')
		console.log(diffS, 'diffS=============')
		startCountDown(diffM * 60 + diffS)
		let m = `${formatTime.value?.diffM} ${t('community.minute')}`
		if (Number(formatTime.value?.diffM) <= 0) {
			m = `1 ${t('community.minute')}`
		}
		return `${t('community.remnant')} ${m}`
	}
}
const toConvertData = (symbol: any) => {
	const findSymbol =
		marketStore.pertualMarketList?.filter((item) => item.cusymbol === symbol)[0] || {}
	return standardShowSymbol(findSymbol, false) || symbol.replace('-', '')
}

onBeforeUnmount(() => {
	clearCountDown()
})
</script>
<template>
	<div v-if="!isPh">
		<div
			:class="props.memberId ? 'w-full' : 'w-[600px]'"
			class="w-[600px] flex items-start first:border-solid first:border-t-border-gutter py-4 border-solid border-b-border-gutter border-b web:px-6 hover:bg-background-secondary cursor-pointer"
			@click.stop.prevent="handleDetail(item)">
			<router-link :to="toTraderDetail(item)" @click.stop>
				<Avatar
					v-if="isWeb"
					:avatar="item.memberHeadUrl || defaultAvatar"
					:avatar-size="40"
					:level-type="item.levelType"
					:round="false"
					:radius="8"
					:level-size="18"></Avatar>
			</router-link>
			<div class="flex flex-1 flex-col w-[450px] ml-2">
				<div class="flex justify-between">
					<div class="flex" :class="item.topFlag ? 'items-start' : 'items-center'">
						<router-link :to="getToDetailPath(item)">
							<Avatar
								v-if="!isWeb"
								@click.stop.prevent
								:avatar="item.memberHeadUrl || defaultAvatar"
								:avatar-size="40"
								:level-type="item.levelType"
								:level-size="18"></Avatar>
						</router-link>
						<div class="ph:ml-2 pd:ml-2" :style="{ height: item.topFlag ? '80px' : '44px' }">
							<div
								v-if="item.topFlag"
								class="bg-function-brand-light1-background inline-flex py-1 px-2 items-center rounded-[4px] mb-2">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="16"
									height="16"
									viewBox="0 0 16 16"
									fill="none">
									<g clip-path="url(#clip0_30572_85820)">
										<path
											d="M14.3538 6.14633C14.4475 6.05257 14.5001 5.92544 14.5001 5.79289C14.5001 5.66034 14.4475 5.53321 14.3538 5.43946L10.5625 1.64633C10.4688 1.55263 10.3417 1.5 10.2091 1.5C10.0766 1.5 9.94943 1.55263 9.85567 1.64633L6.27442 5.23758C6.27442 5.23758 4.54005 4.37071 2.68755 5.86571C2.63261 5.90968 2.58758 5.96475 2.55539 6.02732C2.5232 6.08989 2.50458 6.15855 2.50074 6.22881C2.49691 6.29907 2.50795 6.36935 2.53314 6.43505C2.55833 6.50075 2.5971 6.56039 2.64692 6.61008L9.39067 13.3532C9.44118 13.4033 9.50181 13.4421 9.5685 13.4669C9.6352 13.4918 9.70643 13.5021 9.77742 13.4972C9.84842 13.4923 9.91755 13.4722 9.98019 13.4385C10.0428 13.4047 10.0975 13.3579 10.1407 13.3013C10.665 12.6038 11.4888 11.1707 10.7725 9.73883L14.3538 6.14633Z"
											stroke="#D29102"
											stroke-width="1.33333"
											stroke-linecap="round"
											stroke-linejoin="round" />
										<path
											d="M6.01813 9.98145L3 12.9996"
											stroke="#D29102"
											stroke-width="1.33333"
											stroke-linecap="round"
											stroke-linejoin="round" />
									</g>
									<defs>
										<clipPath id="clip0_30572_85820">
											<rect width="16" height="16" fill="white" />
										</clipPath>
									</defs>
								</svg>
								<div class="text-link-default ml-1">{{ t('community.text311') }}</div>
							</div>
							<div class="flex items-center">
								<div class="text-style-body-700 text-text-primary overflow1Ellipsis">
									{{ item.memberName || '--' }}
								</div>
								<!-- <img
									v-if="item.flagIcon"
									:src="item.flagIcon"
									class="ml-1 web:ml-2 h-[12px] rounded-[2px] border border-solid border-border-strong" /> -->
								<template v-if="item.organizationIcon">
									<img
										v-for="(icon, iconIndex) in item.organizationIcon.split(',')"
										:key="iconIndex"
										:src="icon"
										class="ml-1 web:ml-2 h-[12px] rounded-[2px] border border-solid border-border-strong" />
								</template>
							</div>
							<div class="flex items-center">
								<div class="text-style-medium-400 text-text-tertiary">
									{{ calcDisplayTimeText(item.topicDateTime) }}
								</div>
								<div
									v-if="getTrend(item.trendDirection)"
									:class="getTrend(item.trendDirection).className"
									class="ml-2 flex items-center py-0.5 px-1 web:py-1 web:px-1 rounded-[4px]">
									<base-icon :name="getTrend(item.trendDirection).icon" :size="16" />
									<span class="text-style-small-400 ml-[2px]">
										{{ getTrend(item.trendDirection).text }}
									</span>
								</div>
							</div>
						</div>
						<div
							v-if="false"
							class="flex items-center ml-2 p-1 rounded text-style-small-400"
							:class="
								item.trendDirection === 'BULLISH'
									? ' bg-function-buy-light-background text-function-buy'
									: ' bg-function-sell-light-background text-function-sell'
							">
							<base-icon
								:name="
									item.trendDirection === 'BULLISH'
										? 'community/community_look_up'
										: 'community/community_look_down'
								"
								:size="16"></base-icon>
							{{
								item.trendDirection === 'BULLISH' ? t('community.text25') : t('community.text26')
							}}
						</div>
					</div>
					<div
						class="pl-5 py-1"
						v-if="
							displayMode === CommunityDetailDisplayMode.list &&
							userStore.traderInfo.id !== item.memberId
						">
						<base-button
							@click="handleFocusTrader(item)"
							type="primary"
							size="small"
							v-if="!item.focusOn"
							class="text-style-small-500 !min-w-[60px] !px-[8px]">
							{{ item.focusOn ? $t(`community.text4`) : $t(`home.text141`) }}
						</base-button>
					</div>
				</div>
				<template v-if="displayMode === CommunityDetailDisplayMode.detail">
					<h5 class="text-style-h-5-700 text-text-primary break-all mt-1.5 web:max-w-[834px]">
						{{ item.topicTitle }}
					</h5>
					<div
						@click.stop.prevent="handleContentElClick"
						v-html="DOMPurify.sanitize(state.topicContentHtml || '')"
						class="text-style-body-2-400 mt-2 max-w-[834px] text-text-primary whitespace-pre-wrap break-all"></div>
					<!-- <div
						v-if="item.isTranslate"
						@click.stop.prevent="handleTranslatePost"
						class="mt-2 text-link-default text-style-medium-400 cursor-pointer">
						{{ t('community.translatePostContent') }}
					</div> -->
					<template v-if="state.translateTitle || state.translateContent">
						<div class="flex items-center my-2">
							<img src="@/assets/icon/community/google-logo-icon.svg" class="w-[54px]" alt="" />
							<div class="ml-1 text-link-default text-style-medium-400">
								{{ t('community.translatePostContentByLang') }}{{ state.sourceLanguage }}
							</div>
						</div>
						<h5 class="text-style-h-5-700 text-text-primary break-all mt-1.5 web:max-w-[834px]">
							{{ state.translateTitle }}
						</h5>
						<div
							v-html="DOMPurify.sanitize(state.translateContent || '')"
							class="text-style-body-2-400 mt-2 web:max-w-[834px] break-all text-text-primary whitespace-pre-line"></div>
					</template>
				</template>
				<template v-else>
					<h5
						class="text-style-h-5-700 text-text-primary mt-2 break-all web:max-w-[504px] overflow2Ell">
						{{ state.listTranslateFlag ? state.listTranslateTitle : item.topicTitle }}
					</h5>
					<div
						@click.stop.prevent="handleContentElClick"
						v-html="
							DOMPurify.sanitize(
								state.listTranslateFlag ? state.listTranslateContent : state.topicContentHtml
							)
						"
						:class="isShow && '!flex'"
						class="text-style-body-2-400 mt-1 text-text-primary break-all break-word overflow4Ellipsis cursor-pointer whitespace-pre-line"></div>
					<!-- <div
						class="mt-2 inline-block cursor-pointer text-text-tertiary text-style-medium-400 w-[504px]"
						v-if="item.isTranslate">
						<span @click.stop.prevent="handleListTranslatePost">
							{{ state.listTranslateFlag ? t('community.text54') : t('community.text53') }}
						</span>
					</div> -->
					<!-- <div
					v-if="!isShow"
					class="text-link-default text-style-medium-400 cursor-pointer mt-1">
					{{ $t(`community.text10`) }}
				</div> -->
				</template>
				<!-- 币种 icon -->
				<div v-if="displayMode !== CommunityDetailDisplayMode.detail">
					<div v-if="item?.symbolList">
						<div class="flex mt-2 flex-wrap">
							<router-link
								:to="`/futures/${symbolItem}`"
								:key="symbolItem.symbol"
								class="px-2 py-1 mt-1 rounded bg-background-tertiary mr-[10px] text-text-primary cursor-pointer hover:text-text-brand"
								v-for="symbolItem in item?.symbolList"
								@click.stop.prevent>
								<span class="text-style-medium-2-500 mr-2">
									{{ toConvertData(symbolItem) }}
								</span>
								<span
									v-if="symbolInfo(symbolItem)"
									class="text-style-medium-2-500"
									:class="[fixdRoseTxtColor(symbolInfo(symbolItem)?.rose)]">
									{{ fixdRose(symbolInfo(symbolItem)?.rose) }}%
								</span>
							</router-link>
						</div>
					</div>
				</div>
				<template v-if="displayMode === CommunityDetailDisplayMode.detail">
					<div
						v-if="item.picList?.length"
						class="pt-2 pb-3"
						:class="[
							{ 'w-full': item.picList.length === 1 },
							{ 'grid grid-cols-2 gap-[2px] ': item.picList.length === 2 },
							{ 'grid grid-rows-1 grid-flow-col gap-[2px] gap-y-1': item.picList.length === 3 },
							{ 'grid grid-cols-2  gap-[2px]': item.picList.length >= 4 }
						]">
						<!-- <div
							:key="index"
							v-for="(img, index) in item.picList"
							:class="[
								{ 'h-[248px] text-left': item.picList.length === 1 },
								{ 'row-span-2': item.picList.length === 3 && index === 0 },
								{ 'col-span-2': item.picList.length === 3 && index === 1 },
								{ 'col-span-2': item.picList.length === 3 && index === 2 }
							]">
							<img
								:src="img.fileUrl"
								alt=""
								class="rounded-lg object-cover w-full"
								:class="[
									{ 'h-[248px]': item.picList.length === 1 },
									{ 'h-[123px]': item.picList.length === 3 && index === 1 },
									{ 'h-[123px]': item.picList.length === 3 && index === 2 },
									{ 'h-[248px]': item.picList.length === 3 && index === 0 },
									{ 'h-[248px]': item.picList.length === 2 },
									{ 'h-[123px]': item.picList.length >= 4 }
								]" />
						</div> -->
						<div
							:key="index"
							v-for="(img, index) in item.picList"
							:class="[
								{ 'text-left': item.picList.length === 1 },
								{ 'row-span-2': item.picList.length === 3 && index === 0 },
								{ 'col-span-2': item.picList.length === 3 && index === 1 },
								{ 'col-span-2': item.picList.length === 3 && index === 2 }
							]">
							<img :src="img.fileUrl" alt="" class="rounded-lg object-cover w-full" />
						</div>
					</div>
					<div v-if="item.videoList?.length" class="w-full text-left">
						<video
							muted
							autoplay
							class="object-contain rounded-lg h-[248px] border border-background-tertiary"
							:src="item.videoList[0]?.fileUrl" />
					</div>
				</template>
				<template v-else>
					<div v-if="item.picList?.length" class="pt-2 flex justify-start pb-3 w-[504px]">
						<div class="h-[248px] text-left mr-[24px]">
							<img
								:src="item.picList[0].fileUrl"
								alt=""
								class="rounded-lg object-contain h-[248px]" />
						</div>
					</div>
					<div v-if="item.videoList?.length" class="w-full text-left">
						<video
							muted
							controls
							class="object-contain rounded-lg h-[248px] border border-background-tertiary"
							:src="item.videoList[0]?.fileUrl" />
					</div>
				</template>
				<!--   投票  -->
				<div
					v-if="item?.votingOptions?.length"
					class="w-full mt-3 p-2 rounded-lg border border-solid border-border-gutter">
					<div
						:key="voteItem.votingOption"
						v-for="voteItem in item?.votingOptions"
						@click.stop.prevent="handleSelectVote(voteItem)"
						class="flex relative rounded mb-2 py-2 px-2.5 border border-solid border-border-strong bg-background-secondary justify-between"
						:class="!item.voteStatus || !showVoteStatus ? 'cursor-not-allowed' : 'cursor-pointer'">
						<div class="text-text-primary items-center flex z-10 text-style-body-500">
							{{ voteItem.votingOption }}
							<base-icon
								v-if="item.lastVoteOption === voteItem.votingOption"
								class="text-text-primary ml-2"
								name="community/communit-selected-vote"
								:size="16"></base-icon>
						</div>
						<div
							class="text-text-primary text-style-body-500 z-10"
							v-if="item?.lastVoteOption || !item.voteStatus || !showVoteStatus">
							{{ voteItem.votingPercentage }}%
						</div>
						<div
							:style="{ width: `${voteItem.votingPercentage}%` }"
							class="absolute top-0 rounded left-0 h-full"
							:class="
								item?.lastVoteOption === voteItem.votingOption
									? 'bg-function-brand-volume'
									: 'bg-border-strong'
							"></div>
					</div>
					<!--				<div-->
					<!--					class="flex rounded mb-2 py-2 px-2.5 border border-solid border-border-strong bg-background-secondary justify-between">-->
					<!--					<div class="text-text-primary text-style-body-500">类型2</div>-->
					<!--					<div class="text-text-primary text-style-body-500">0%</div>-->
					<!--				</div>-->
					<!--   剩余时间   -->
					<div v-if="showVoteStatus" class="text-text-secondary text-style-small-400">
						{{ showTime(item) }}
					</div>
					<!-- 投票结果 -->
					<div v-else class="text-text-secondary text-style-small-400">
						{{ voteNumSum + ' ' + t('community.text316') }} · {{ t('community.text315') }}
					</div>
				</div>

				<!-- <CommunityQuote v-if="item?.quoteTopicId" :topic-no="communityStore.state.quoteTopic" /> -->

				<!-- 币对趋势 -->
				<template
					v-if="displayMode === CommunityDetailDisplayMode.detail && item?.symbolList?.length">
					<CommunityTendency
						v-for="(k, index) in item.symbolList"
						:key="k.id"
						:item="k"
						:index="index + 1"
						:showDelIcon="false"
						@delItem="delTendencyItem" />
				</template>
				<CommunityQuote v-if="item.quoteTopicId" :topic-no="item?.quoteTopicId" />
				<div class="flex mt-2 items-center justify-between w-[504px]">
					<div class="flex items-center">
						<!-- 浏览量 -->
						<div class="flex items-center w-[95.2px] p-1">
							<div>
								<base-icon
									:size="20"
									class="text-text-disabled"
									name="community/community_views_icon"></base-icon>
							</div>
							<span class="ml-1 text-style-medium-2-500 text-text-tertiary">
								{{ item.pageViewNum }}
							</span>
						</div>
						<!-- 点赞量 -->
						<div
							class="flex items-center w-[95.2px] p-1"
							@click.stop.prevent="handleLikeItem(item)">
							<div>
								<base-icon
									:size="20"
									:name="`community/${item.praiseFlag ? 'community_likes_icon_active' : 'community_likes_icon'}`"></base-icon>
							</div>

							<span
								:class="item.praiseFlag ? 'text-function-brand-active' : ' text-text-tertiary'"
								class="ml-1 text-style-medium-2-500">
								{{ item.praiseNum }}
							</span>
						</div>
						<!-- 评论量 -->
						<div class="flex items-center w-[92px] p-1" @click.stop.prevent="linkToDetail(item)">
							<div>
								<base-icon
									:size="20"
									class="text-text-disabled hover:text-link-default"
									name="community/community_replys_icon"></base-icon>
							</div>
							<span class="text-text-tertiary ml-1 text-style-medium-2-500">
								{{ item.commentNum }}
							</span>
						</div>
						<!-- 引用量 -->
						<div
							v-if="userStore.traderInfo?.levelType === USERLEVER.kol || userStore.isTrader"
							class="flex items-center w-[92px] p-1"
							@click.stop.prevent="linkToAdd">
							<div>
								<base-icon
									:size="20"
									class="text-text-disabled hover:text-link-default"
									name="community/community_quotes_icon"></base-icon>
							</div>
							<span class="text-text-tertiary ml-1 text-style-medium-2-500">
								{{ item.quoteNum }}
							</span>
						</div>
						<!-- 分享量 -->
						<div v-if="isWeb">
							<p
								class="flex items-center w-[92px] p-1"
								@click.stop.prevent="
									() => {
										activeItem = item
									}
								">
								<n-popover trigger="hover">
									<template #trigger>
										<base-icon
											:size="20"
											class="text-text-disabled hover:text-link-default"
											name="community/community_shares_icon"></base-icon>
									</template>
									<div class="flex items-center justify-around gap-4">
										<div
											v-for="shareItem in shareList"
											:key="shareItem.type"
											@click="handleShareTopic(shareItem)">
											<base-icon :name="shareItem.iconName" :size="24" fill-class=""></base-icon>
										</div>
									</div>
								</n-popover>
								<span class="text-text-tertiary ml-1 text-style-medium-2-500">
									{{ item.forwardNum }}
									<!-- {{ formatNumUnit(item.forwardNum, 1) }} -->
								</span>
							</p>
						</div>
						<p
							v-else
							class="flex items-center mr-[16px] w-[64px] p-1"
							@click.stop.prevent="
								() => {
									state.shareDrawerShow = true
									activeItem = item
								}
							">
							<base-icon
								:size="20"
								class="text-text-disabled hover:text-link-default"
								name="community/community_shares_icon"></base-icon>
							<span class="text-text-tertiary ml-1 text-style-medium-2-500">
								{{ item.forwardNum }}
							</span>
						</p>
					</div>
					<div>
						<n-dropdown
							v-if="isWeb"
							@select="(option) => handlePostOperateSelect(option, item)"
							class="custom-dropdown-class community-custom-class"
							trigger="click"
							:render-icon="handleOptionsIcon"
							:options="handleOperateOptions(item)">
							<div class="p-1" @click.stop.prevent>
								<base-icon
									:name="
										theme.value === 'dark'
											? 'community/community_tabBar_more_dark'
											: 'community/community_tabBar_more'
									"
									:size="20"></base-icon>
							</div>
						</n-dropdown>
						<div
							v-else
							class="p-1 mr-2"
							@click.stop.prevent="() => (state.moreContralDrawerShow = true)">
							<base-icon
								:name="
									theme.value === 'dark'
										? 'community/community_tabBar_more_dark'
										: 'community/community_tabBar_more'
								"
								:size="20"></base-icon>
						</div>
					</div>
				</div>
				<div
					v-if="displayMode === CommunityDetailDisplayMode.detail"
					class="my-2 flex text-text-tertiary text-style-medium-500">
					{{ $t(`community.text11`) }}
				</div>
			</div>
			<!-- 回复弹框 -->
			<n-modal v-model:show="showModal" transform-origin="center" class="bg-background-primary">
				<div class="w-[552px] p-6">
					<div class="text-right flex justify-end">
						<base-icon :size="24" name="close" @click="showModal = false"></base-icon>
					</div>
					<div class="flex mt-4 border-b-border-gutter border-b">
						<img
							:src="
								userStore.traderInfo.profilePictureUrl
									? userStore.traderInfo.profilePictureUrl
									: PlaceholderAvatar
							"
							alt=""
							class="h-10 w-10 mr-2 rounded-full" />
						<n-input
							@keyup.enter="handleCommentPost"
							v-model:value="replay"
							class="w-full post-item-input !bg-transparent outline-none focus-visible:border-0"
							type="textarea"
							:placeholder="$t(`community.text12`)"
							size="small"
							maxlength="280"
							show-count
							:autosize="{
								minRows: 3
							}" />
					</div>
					<div class="flex mt-[18px] justify-between">
						<div class="flex">
							<!--						<img-->
							<!--							src="@/assets/img/community/phone.svg"-->
							<!--							alt=""-->
							<!--							class="h-5 w-5 mr-4 cursor-pointer hover:bg-function-brand-light1-background rounded-full" />-->
							<!--						<img-->
							<!--							src="@/assets/img/community/audio.svg"-->
							<!--							alt=""-->
							<!--							class="h-5 w-5 mr-4 cursor-pointer hover:bg-function-brand-light1-background rounded-full" />-->
						</div>
						<div>
							<base-button
								size="small"
								class="w-[60px] h-6 text-style-small-500"
								:class="replay ? '!bg-function-brand !text-text-inverse-primary' : ''"
								@click="handleCommentPost">
								{{ $t(`community.text13`) }}
							</base-button>
						</div>
					</div>
				</div>
			</n-modal>
			<n-modal
				v-model:show="state.deleteSuccessShow"
				transform-origin="center"
				class="bg-background-primary">
				<div class="w-[352px] px-6">
					<div class="flex justify-center pt-10">
						<base-icon name="community/del-success-icon" :size="80"></base-icon>
					</div>
					<div class="text-style-body-700 mt-3 text-text-primary pb-10">
						{{ $t(`community.postItemDeleteSuccessText`) }}
					</div>
					<div class="flex py-3">
						<base-button
							size="large"
							@click="state.deleteSuccessShow = false"
							class="w-full !bg-background-inverse-primary !text-text-inverse-primary text-style-medium-500">
							{{ $t(`community.text15`) }}
						</base-button>
					</div>
				</div>
			</n-modal>
			<n-modal
				v-model:show="state.confirmDeleteShow"
				transform-origin="center"
				class="bg-background-primary">
				<div class="w-[352px] px-6">
					<div class="flex justify-center pt-10">
						<base-icon name="community/confirm-del-icon1" :size="80"></base-icon>
					</div>
					<div class="text-style-body-700 mt-3 text-text-primary pb-10">
						{{ $t(`community.text14`) }}
					</div>
					<div class="flex py-3">
						<base-button
							@click="state.confirmDeleteShow = false"
							size="large"
							class="mr-4 w-[170px] text-text-primary text-style-medium-500">
							{{ $t(`pay.text7`) }}
						</base-button>
						<base-button
							size="large"
							@click="handleConfirmDelPost"
							class="w-[170px] !bg-background-inverse-primary !text-text-inverse-primary text-style-medium-500">
							{{ $t(`pay.text8`) }}
						</base-button>
					</div>
				</div>
			</n-modal>
			<n-drawer
				v-model:show="state.operateShow"
				height="60%"
				placement="bottom"
				class="drawer-rounded">
				<n-drawer-content
					footer-class="!px-4 !pt-3 bg-background-primary"
					body-content-class="!p-0"
					body-class="bg-background-primary border-t border-border-subtle rounded-t-[16px] px-0 pt-[12px]">
					<div
						@click="handlePostOperateSelect(item.key, state.operateItem)"
						class="flex px-4 py-3 items-center cursor-pointer"
						v-for="item in handleOperateOptions(state.operateItem)"
						:key="item.key">
						<base-icon :name="iconObj[item.key]" :size="24"></base-icon>
						<span class="ml-3 text-style-body-400 text-text-primary">{{ item.label }}</span>
					</div>
					<template #footer>
						<base-button size="large" block @click="state.operateShow = false">
							{{ t(`pay.text7`) }}
						</base-button>
					</template>
				</n-drawer-content>
			</n-drawer>
		</div>
		<!-- 分享弹窗 -->
		<n-drawer v-model:show="state.shareDrawerShow" placement="bottom" :height="300">
			<n-drawer-content>
				<div>
					<div
						v-for="shareItem in shareList"
						:key="shareItem.type"
						@click="handleShareTopic(shareItem)"
						class="flex items-center text-style-body-400 text-text-primary py-2.5 cursor-pointer">
						<base-icon :name="shareItem.iconName" class="mr-3" :size="24" fill-class=""></base-icon>
						{{ t(shareItem.label) }}
					</div>
				</div>
				<template #footer>
					<div class="w-full">
						<div
							class="w-full cursor-pointer bg-background-tertiary rounded text-center text-style-medium-500 text-text-primary px-4 py-2.5"
							@click="() => (state.shareDrawerShow = false)">
							{{ $t(`pay.text7`) }}
						</div>
					</div>
				</template>
			</n-drawer-content>
		</n-drawer>
		<!-- 更多操作弹窗 -->
		<n-drawer v-model:show="state.moreContralDrawerShow" placement="bottom" :height="250">
			<n-drawer-content>
				<div>
					<div
						v-for="editItem in handleOperateOptions(item)"
						:key="editItem.key"
						@click="handlePostOperateSelect(editItem.key, item)"
						class="flex items-center text-style-body-400 text-text-primary py-2.5 cursor-pointer">
						<base-icon
							:name="iconObj[editItem.key]"
							class="mr-3"
							:size="24"
							fill-class=""></base-icon>
						{{ t(editItem.label) }}
					</div>
				</div>
				<template #footer>
					<div class="w-full">
						<div
							class="cursor-pointer w-full bg-background-tertiary rounded text-center text-style-medium-500 text-text-primary px-4 py-2.5"
							@click="() => (state.moreContralDrawerShow = false)">
							{{ $t(`pay.text7`) }}
						</div>
					</div>
				</template>
			</n-drawer-content>
		</n-drawer>
		<n-modal
			v-model:show="publishShow"
			transform-origin="center"
			:on-after-leave="addClose"
			class="bg-background-primary">
			<div class="w-[600px] pb-4 rounded-lg border border-border-gutter">
				<div class="pt-2 pb-[6px] px-2 flex justify-end">
					<div
						class="cursor-pointer rounded-full bg-background-secondary p-[5px]"
						@click="addClose">
						<base-icon name="close" class="text-text-tertiary" :size="24" />
					</div>
				</div>
				<communityPublish bodyCss="h-[235px] overflow-y-auto" is-modal @close="addClose" />
			</div>
		</n-modal>
	</div>
	<div v-else class="w-full">
		<div
			:class="
				isWeb
					? 'first:border-solid first:border-t-border-gutter border-b-border-gutter border-b w-[600px] '
					: 'px-4 '
			"
			class="flex py-4 items-start border-solid web:px-6 hover:bg-background-secondary cursor-auto"
			@click.stop.prevent="handleDetail(item)">
			<router-link :to="toTraderDetail(item)" @click.stop>
				<Avatar
					v-if="isWeb"
					:avatar="defaultAvatar"
					:avatar-size="40"
					:level-type="item.levelType"
					:round="false"
					:radius="8"
					:level-size="18"></Avatar>
			</router-link>

			<div :class="isWeb && 'ml-2'" class="flex flex-1 flex-col">
				<div :class="isWeb ? 'w-[504px]' : 'items-center '" class="flex justify-between">
					<div class="flex items-center">
						<div class="!w-[40px]">
							<router-link :to="getToDetailPath(item)" @click.stop>
								<Avatar
									v-if="!isWeb"
									class="!w-[40px]"
									:avatar="item.memberHeadUrl || defaultAvatar"
									:avatar-size="40"
									:level-type="item.levelType"
									:level-size="18"></Avatar>
							</router-link>
						</div>
						<div class="ph:ml-2 pd:ml-2 h-[44px]">
							<div class="text-text-primary flex items-center">
								<div class="text-style-body-700 line-clamp-1 overflow1Ellipsis">
									{{ item.memberName || '--' }}
								</div>
								<!-- <img
									v-if="item.flagIcon"
									:src="item.flagIcon"
									class="ml-1 web:ml-2 h-[12px] rounded-[2px] border border-solid border-border-strong" /> -->
								<template v-if="item.organizationIcon">
									<img
										v-for="(icon, iconIndex) in item.organizationIcon.split(',')"
										:src="icon"
										:key="iconIndex"
										class="ml-1 web:ml-2 h-[12px] rounded-[2px] border border-solid border-border-strong" />
								</template>
							</div>
							<div class="flex items-center">
								<div class="text-style-medium-400 text-text-tertiary">
									{{ calcDisplayTimeText(item.topicDateTime) }}
								</div>
								<div
									v-if="getTrend(item.trendDirection)"
									:class="getTrend(item.trendDirection).className"
									class="ml-2 flex items-center py-0.5 px-1 web:px-1 web:py-1 rounded-[4px]">
									<base-icon :name="getTrend(item.trendDirection).icon" :size="16" />
									<span class="text-style-small-400 ml-[2px]">
										{{ getTrend(item.trendDirection).text }}
									</span>
								</div>
							</div>
						</div>
					</div>
					<div
						class="pl-5 py-1"
						v-if="
							displayMode === CommunityDetailDisplayMode.list &&
							userStore.traderInfo.id !== item.memberId
						">
						<base-button
							@click="handleFocusTrader(item)"
							type="primary"
							size="small"
							v-if="!item.focusOn"
							class="text-style-small-500 !min-w-[60px] !px-[8px]">
							{{ item.focusOn ? $t(`community.text4`) : $t(`home.text141`) }}
						</base-button>
					</div>
				</div>
				<template v-if="displayMode === CommunityDetailDisplayMode.detail">
					<h5 class="text-style-h-5-700 text-text-primary break-all mt-2 web:max-w-[834px]">
						{{ item.topicTitle }}
					</h5>
					<div
						@click.stop.prevent="handleContentElClick"
						v-html="DOMPurify.sanitize(state.topicContentHtml || '')"
						class="text-style-body-2-400 mt-2 max-w-[834px] text-text-primary whitespace-pre-wrap break-all"></div>
					<!-- <div
						v-if="item.isTranslate"
						@click.stop.prevent="handleTranslatePost"
						class="mt-2 text-link-default text-style-medium-400 cursor-pointer">
						{{ t('community.translatePostContent') }}
					</div> -->
					<template v-if="state.translateTitle || state.translateContent">
						<div class="flex items-center my-2">
							<img src="@/assets/icon/community/google-logo-icon.svg" class="w-[54px]" alt="" />
							<div class="ml-1 text-link-default text-style-medium-400">
								{{ t('community.translatePostContentByLang') }}{{ state.sourceLanguage }}
							</div>
						</div>
						<h5 class="text-style-h-5-700 text-text-primary break-all mt-1.5 web:max-w-[834px]">
							{{ state.translateTitle }}
						</h5>
						<div
							v-html="DOMPurify.sanitize(state.translateContent || '')"
							class="text-style-body-2-400 mt-2 web:max-w-[834px] break-all text-text-primary whitespace-pre-line"></div>
					</template>
				</template>
				<template v-else>
					<h5
						:class="isWeb ? 'w-[834px] mt-2 text-style-h-5-700' : 'mt-3 text-style-body-700'"
						class="text-text-primary break-all break-word overflow2Ell">
						{{ state.listTranslateFlag ? state.listTranslateTitle : item.topicTitle }}
					</h5>
					<div
						@click.stop.prevent="handleContentElClick"
						v-html="
							DOMPurify.sanitize(
								state.listTranslateFlag ? state.listTranslateContent : state.topicContentHtml
							)
						"
						:class="(isShow && '!flex') || (isWeb && 'max-w-[504px]')"
						class="text-style-body-2-400 mt-1 text-text-primary break-all break-word cursor-pointer w-full overflow4Ellipsis whitespace-pre-line"></div>
					<!-- <div
						:class="isWeb ? ' mt-2' : 'mt-1'"
						class="inline-block cursor-pointer text-text-tertiary text-style-medium-400"
						v-if="item.isTranslate">
						<span @click.stop.prevent="handleListTranslatePost">
							{{ state.listTranslateFlag ? t('community.text54') : t('community.text53') }}
						</span>
					</div> -->
					<!-- <div
					v-if="!isShow"
					class="text-link-default text-style-medium-400 cursor-pointer mt-1">
					{{ $t(`community.text10`) }}
				</div> -->
				</template>
				<!-- 币种 icon -->
				<div v-if="displayMode !== CommunityDetailDisplayMode.detail">
					<div v-if="item?.symbolList" class="flex mt-2 flex-wrap">
						<div
							:key="symbolItem.symbol"
							class="px-2 py-1 mt-1 rounded bg-background-tertiary mr-[10px] text-text-primary cursor-pointer hover:text-text-brand"
							v-for="symbolItem in item?.symbolList"
							@click.stop.prevent="$router.push(`/stFuture/${symbolItem}`)">
							<span class="text-style-medium-2-500">
								{{ symbolItem?.replace('-', '/') }}
							</span>
							<span
								v-if="symbolInfo(symbolItem)"
								:class="[fixdRoseTxtColor(symbolInfo(symbolItem)?.rose)] || (!isWeb && 'ml-2')">
								{{ fixdRose(symbolInfo(symbolItem)?.rose) }}%
							</span>
						</div>
					</div>
				</div>
				<template v-if="displayMode === CommunityDetailDisplayMode.detail">
					<div
						v-if="item.picList?.length"
						class="pb-3"
						:class="[
							{ 'w-full': item.picList.length === 1 },
							{ 'grid grid-cols-2 gap-[2px] ': item.picList.length === 2 },
							{ 'grid grid-rows-1 grid-flow-col gap-[2px] gap-y-1': item.picList.length === 3 },
							{ 'grid grid-cols-2  gap-[2px]': item.picList.length >= 4 }
						]">
						<!-- <div
							:key="index"
							v-for="(img, index) in item.picList"
							:class="[
								{ 'h-[248px] text-left': item.picList.length === 1 },
								{ 'row-span-2': item.picList.length === 3 && index === 0 },
								{ 'col-span-2': item.picList.length === 3 && index === 1 },
								{ 'col-span-2': item.picList.length === 3 && index === 2 }
							]">
							<img
								:src="img.fileUrl"
								alt=""
								class="rounded-lg object-cover w-full"
								:class="[
									{ 'h-[248px]': item.picList.length === 1 },
									{ 'h-[123px]': item.picList.length === 3 && index === 1 },
									{ 'h-[123px]': item.picList.length === 3 && index === 2 },
									{ 'h-[248px]': item.picList.length === 3 && index === 0 },
									{ 'h-[248px]': item.picList.length === 2 },
									{ 'h-[123px]': item.picList.length >= 4 }
								]" />
						</div> -->
						<div
							:key="index"
							v-for="(img, index) in item.picList"
							:class="[
								{ 'text-left': item.picList.length === 1 },
								{ 'row-span-2': item.picList.length === 3 && index === 0 },
								{ 'col-span-2': item.picList.length === 3 && index === 1 },
								{ 'col-span-2': item.picList.length === 3 && index === 2 }
							]">
							<img :src="img.fileUrl" alt="" class="rounded-lg object-cover w-full" />
						</div>
					</div>
					<div v-if="item.videoList?.length" class="w-full text-left">
						<video
							muted
							autoplay
							class="object-contain rounded-lg h-[248px] border border-background-tertiary"
							:src="item.videoList[0]?.fileUrl" />
					</div>
				</template>
				<template v-else>
					<div
						:class="isWeb ? 'mt-2' : 'mt-1'"
						v-if="item.picList?.length"
						class="flex justify-start pb-1 w-full">
						<div class="text-left mr-[24px]">
							<img
								:src="item.picList[0].fileUrl"
								alt=""
								class="rounded-lg object-contain h-[248px]" />
						</div>
					</div>
					<div v-if="item.videoList?.length" class="w-full text-left">
						<video
							muted
							controls
							class="object-contain rounded-lg h-[248px] border border-background-tertiary"
							:src="item.videoList[0]?.fileUrl" />
					</div>
				</template>
				<!--   投票  -->
				<div
					v-if="item?.votingOptions?.length"
					class="w-full mt-1 p-2 rounded-lg border border-solid border-border-gutter">
					<div
						:key="voteItem.votingOption"
						v-for="voteItem in item?.votingOptions"
						@click.stop.prevent="handleSelectVote(voteItem)"
						class="flex relative rounded-lg mb-2 py-2 px-2.5 border border-solid border-border-strong bg-background-secondary justify-between"
						:class="!item.voteStatus ? 'cursor-not-allowed' : 'cursor-pointer'">
						<div class="text-text-primary items-center flex z-10 text-style-body-500">
							{{ voteItem.votingOption }}
							<base-icon
								v-if="item.lastVoteOption === voteItem.votingOption"
								class="text-text-primary ml-2"
								name="community/communit-selected-vote"
								:size="16"></base-icon>
						</div>
						<div class="text-text-primary text-style-body-500 z-10">
							{{ voteItem.votingPercentage }}%
						</div>
						<div
							:style="{ width: `${voteItem.votingPercentage}%` }"
							class="absolute top-0 rounded-lg left-0 h-full"
							:class="
								item?.lastVoteOption === voteItem.votingOption
									? 'bg-function-brand-volume'
									: 'bg-border-strong'
							"></div>
					</div>
					<!--				<div-->
					<!--					class="flex rounded mb-2 py-2 px-2.5 border border-solid border-border-strong bg-background-secondary justify-between">-->
					<!--					<div class="text-text-primary text-style-body-500">类型2</div>-->
					<!--					<div class="text-text-primary text-style-body-500">0%</div>-->
					<!--				</div>-->
					<!--   剩余时间   -->
					<div v-if="item.voteStatus" class="text-text-secondary text-style-small-400">
						{{ showTime(item) }}
					</div>
					<!-- 投票结果 -->
					<div v-else class="text-text-secondary text-style-small-400">
						{{ voteNumSum + ' ' + t('community.text316') }} · {{ t('community.text315') }}
					</div>
				</div>

				<!-- <CommunityQuote v-if="item?.quoteTopicId" :topic-no="communityStore.state.quoteTopic" /> -->

				<!-- 币对趋势 -->
				<template
					v-if="displayMode === CommunityDetailDisplayMode.detail && item?.symbolList?.length">
					<CommunityTendency
						v-for="(k, index) in item.symbolList"
						:key="k.id"
						:item="k"
						:index="index + 1"
						:showDelIcon="false"
						@delItem="delTendencyItem" />
				</template>
				<CommunityQuote v-if="item.quoteTopicId" :topic-no="item?.quoteTopicId" />

				<div class="flex mt-2 items-center justify-between" :class="isWeb ? 'w-[504px]' : ''">
					<div :class="!isWeb && ''" class="flex items-center">
						<!-- 浏览量 -->
						<div
							:class="isWeb ? 'mr-[16px] w-[64px]' : 'w-[50px]'"
							class="flex items-center h-[28px] p-1">
							<base-icon
								:size="20"
								class="text-text-disabled"
								name="community/community_views_icon"></base-icon>
							<span class="text-text-tertiary ml-1 text-style-medium-2-500">
								{{ item.pageViewNum }}
							</span>
						</div>
						<!-- 点赞量 -->
						<div
							:class="isWeb ? 'mr-[16px] w-[64px]' : 'w-[50px]'"
							class="flex items-center h-[28px] p-1"
							@click.stop.prevent="handleLikeItem(item)">
							<base-icon
								:size="20"
								:name="`community/${item.praiseFlag ? 'community_likes_icon_active' : 'community_likes_icon'}`"></base-icon>
							<span
								:class="item.praiseFlag ? 'text-function-brand-active' : 'text-text-tertiary'"
								class="ml-1 text-style-medium-2-500">
								{{ item.praiseNum }}
							</span>
						</div>
						<!-- 评论量 -->
						<div
							:class="isWeb ? 'mr-[16px] w-[64px]' : 'w-[50px]'"
							class="flex items-center h-[28px] p-1"
							@click.stop.prevent="linkToDetail(item)">
							<base-icon
								:size="20"
								class="text-text-disabled hover:text-link-default"
								name="community/community_replys_icon"></base-icon>
							<span class="text-text-tertiary ml-1 text-style-medium-2-500">
								{{ item.commentNum }}
							</span>
						</div>
						<!-- 引用量 -->
						<div
							:class="isWeb ? 'mr-[16px] w-[64px]' : 'w-[50px]'"
							class="flex items-center h-[28px] p-1"
							@click.stop.prevent="linkToAdd">
							<base-icon
								:size="20"
								class="text-text-disabled hover:text-link-default"
								name="community/community_quotes_icon"></base-icon>
							<span class="text-text-tertiary ml-1 text-style-medium-2-500">
								{{ item.quoteNum }}
							</span>
						</div>
						<!-- 分享量 -->
						<n-popover trigger="hover" v-if="isWeb">
							<template #trigger>
								<div
									:class="isWeb ? 'mr-[16px] w-[64px]' : 'w-[66px]'"
									class="flex items-center h-[28px] p-1"
									@click.stop.prevent="
										() => {
											activeItem = item
										}
									">
									<base-icon
										:size="20"
										class="text-text-disabled hover:text-link-default"
										name="community/community_shares_icon"></base-icon>
									<span class="text-text-tertiary ml-1 text-style-medium-2-500">
										{{ item.forwardNum }}
									</span>
								</div>
							</template>
							<div class="flex items-center justify-around gap-4">
								<div
									v-for="shareItem in shareList"
									:key="shareItem.type"
									@click="handleShareTopic(shareItem)">
									<base-icon :name="shareItem.iconName" :size="24" fill-class=""></base-icon>
								</div>
							</div>
						</n-popover>
						<div
							:class="isWeb ? ' w-[64px]' : 'w-[50px] '"
							v-else
							class="flex items-center h-[28px] p-1"
							@click.stop.prevent="
								() => {
									state.shareDrawerShow = true
									activeItem = item
								}
							">
							<base-icon
								:size="20"
								class="text-text-disabled hover:text-link-default"
								name="community/community_shares_icon"></base-icon>
							<span class="text-text-tertiary ml-1 text-style-medium-2-500">
								{{ item.forwardNum }}
							</span>
						</div>
					</div>
					<div>
						<n-dropdown
							v-if="isWeb"
							@select="(option) => handlePostOperateSelect(option, item)"
							class="custom-dropdown-class items-center"
							trigger="click"
							:render-icon="handleOptionsIcon"
							:options="handleOperateOptions(item)">
							<div class="p-1" @click.stop.prevent>
								<base-icon
									:name="
										theme.value === 'dark'
											? 'community/community_tabBar_more_dark'
											: 'community/community_tabBar_more'
									"
									:size="20"></base-icon>
							</div>
						</n-dropdown>
						<div v-else class="" @click.stop.prevent="() => (state.moreContralDrawerShow = true)">
							<base-icon
								:name="
									theme.value === 'dark'
										? 'community/community_tabBar_more_dark'
										: 'community/community_tabBar_more'
								"
								class="text-text-disabled hover:text-link-default"
								:size="20"></base-icon>
						</div>
					</div>
				</div>
				<div
					v-if="displayMode === CommunityDetailDisplayMode.detail"
					class="my-2 flex text-text-tertiary text-style-medium-500">
					{{ $t(`community.text11`) }}
				</div>
			</div>
			<!-- 回复弹框 -->
			<n-modal v-model:show="showModal" transform-origin="center" class="bg-background-primary">
				<div class="w-[552px] p-6">
					<div class="text-right flex justify-end">
						<base-icon :size="24" name="close" @click="showModal = false"></base-icon>
					</div>
					<div class="flex mt-4 border-b-border-gutter border-b">
						<img
							:src="
								userStore.traderInfo.profilePictureUrl
									? userStore.traderInfo.profilePictureUrl
									: PlaceholderAvatar
							"
							alt=""
							class="h-10 w-10 mr-2 rounded-full" />
						<n-input
							@keyup.enter="handleCommentPost"
							v-model:value="replay"
							class="w-full post-item-input !bg-transparent outline-none focus-visible:border-0"
							type="textarea"
							:placeholder="$t(`community.text12`)"
							size="small"
							maxlength="280"
							show-count
							:autosize="{
								minRows: 3
							}" />
					</div>
					<div class="flex mt-[18px] justify-between">
						<div class="flex">
							<!--						<img-->
							<!--							src="@/assets/img/community/phone.svg"-->
							<!--							alt=""-->
							<!--							class="h-5 w-5 mr-4 cursor-pointer hover:bg-function-brand-light1-background rounded-full" />-->
							<!--						<img-->
							<!--							src="@/assets/img/community/audio.svg"-->
							<!--							alt=""-->
							<!--							class="h-5 w-5 mr-4 cursor-pointer hover:bg-function-brand-light1-background rounded-full" />-->
						</div>
						<div>
							<base-button
								size="small"
								class="w-[60px] h-6 text-style-small-500"
								:class="replay ? '!bg-function-brand !text-text-inverse-primary' : ''"
								@click="handleCommentPost">
								{{ $t(`community.text13`) }}
							</base-button>
						</div>
					</div>
				</div>
			</n-modal>
			<n-modal
				v-model:show="state.deleteSuccessShow"
				transform-origin="center"
				class="bg-background-primary">
				<div class="w-[352px] px-6">
					<div class="flex justify-center pt-10">
						<base-icon name="community/del-success-icon" :size="80"></base-icon>
					</div>
					<div class="text-style-body-700 mt-3 text-text-primary pb-10">
						{{ $t(`community.postItemDeleteSuccessText`) }}
					</div>
					<div class="flex py-3">
						<base-button
							size="large"
							@click="state.deleteSuccessShow = false"
							class="w-full !bg-background-inverse-primary !text-text-inverse-primary text-style-medium-500">
							{{ $t(`community.text15`) }}
						</base-button>
					</div>
				</div>
			</n-modal>
			<n-modal
				v-model:show="state.confirmDeleteShow"
				transform-origin="center"
				class="bg-background-primary">
				<div class="w-[352px] px-6">
					<div class="flex justify-center pt-10">
						<base-icon name="community/confirm-del-icon" :size="80"></base-icon>
					</div>
					<div class="text-style-body-700 mt-3 text-text-primary pb-10">
						{{ $t(`community.text14`) }}
					</div>
					<div class="flex py-3">
						<base-button
							@click="state.confirmDeleteShow = false"
							size="large"
							class="mr-4 w-[170px] text-text-primary text-style-medium-500">
							{{ $t(`pay.text7`) }}
						</base-button>
						<base-button
							size="large"
							@click="handleConfirmDelPost"
							class="w-[170px] !bg-background-inverse-primary !text-text-inverse-primary text-style-medium-500">
							{{ $t(`pay.text8`) }}
						</base-button>
					</div>
				</div>
			</n-modal>
			<n-drawer
				v-model:show="state.operateShow"
				height="60%"
				placement="bottom"
				class="drawer-rounded">
				<n-drawer-content
					footer-class="!px-4 !pt-3 bg-background-primary"
					body-content-class="!p-0"
					body-class="bg-background-primary border-t border-border-subtle rounded-t-[16px] px-0 pt-[12px]">
					<div
						@click="handlePostOperateSelect(item.key, state.operateItem)"
						class="flex px-4 py-3 items-center cursor-pointer"
						v-for="item in handleOperateOptions(state.operateItem)"
						:key="item.key">
						<base-icon :name="iconObj[item.key]" :size="24"></base-icon>
						<span class="ml-3 text-style-body-400 text-text-primary">{{ item.label }}</span>
					</div>
					<template #footer>
						<base-button size="large" block @click="state.operateShow = false">
							{{ t(`pay.text7`) }}
						</base-button>
					</template>
				</n-drawer-content>
			</n-drawer>
		</div>

		<!-- 分享弹窗 -->
		<n-drawer v-model:show="state.shareDrawerShow" placement="bottom" :height="300">
			<n-drawer-content>
				<div>
					<div
						v-for="shareItem in shareList"
						:key="shareItem.type"
						@click="handleShareTopic(shareItem)"
						class="flex items-center text-style-body-400 text-text-primary py-2.5 cursor-pointer">
						<base-icon :name="shareItem.iconName" class="mr-3" :size="24" fill-class=""></base-icon>
						{{ t(shareItem.label) }}
					</div>
				</div>
				<template #footer>
					<div class="w-full">
						<div
							class="w-full cursor-pointer bg-background-tertiary rounded text-center text-style-medium-500 text-text-primary px-4 py-2.5"
							@click="() => (state.shareDrawerShow = false)">
							{{ $t(`pay.text7`) }}
						</div>
					</div>
				</template>
			</n-drawer-content>
		</n-drawer>
		<!-- 更多操作弹窗 -->
		<n-drawer v-model:show="state.moreContralDrawerShow" placement="bottom" :height="250">
			<n-drawer-content>
				<div>
					<div
						v-for="editItem in handleOperateOptions(item)"
						:key="editItem.key"
						@click="handlePostOperateSelect(editItem.key, item)"
						class="flex items-center text-style-body-400 text-text-primary py-2.5 cursor-pointer">
						<base-icon
							:name="iconObj[editItem.key]"
							class="mr-3"
							:size="24"
							fill-class=""></base-icon>
						{{ t(editItem.label) }}
					</div>
				</div>
				<template #footer>
					<div class="w-full">
						<div
							class="cursor-pointer w-full bg-background-tertiary rounded text-center text-style-medium-500 text-text-primary px-4 py-2.5"
							@click="() => (state.moreContralDrawerShow = false)">
							{{ $t(`pay.text7`) }}
						</div>
					</div>
				</template>
			</n-drawer-content>
		</n-drawer>
		<n-modal
			v-model:show="publishShow"
			transform-origin="center"
			:on-after-leave="addClose"
			class="bg-background-primary">
			<div class="w-[600px] pb-4 rounded-lg border border-border-gutter">
				<div class="pt-2 pb-[6px] px-2 flex justify-end">
					<div
						class="cursor-pointer rounded-full bg-background-secondary p-[5px]"
						@click="addClose">
						<base-icon name="close" class="text-text-tertiary" :size="24" />
					</div>
				</div>
				<communityPublish bodyCss="h-[235px] overflow-y-auto" is-modal @close="addClose" />
			</div>
		</n-modal>
	</div>
</template>

<style scoped lang="scss">
.overflow4Ell {
	word-break: keep-all;
	overflow: hidden;
	/* 隐藏溢出内容 */
	display: -webkit-box;
	/* 使用 Flexbox 布局 */
	-webkit-box-orient: vertical;
	/* 垂直排列 */
	-webkit-line-clamp: 4;
	/* 最大行数 */
}
</style>
