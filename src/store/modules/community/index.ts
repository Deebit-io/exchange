import { defineStore } from 'pinia'
import { reactive, ref } from 'vue'
import { CommunityHeadTabEnum, CommunityAction } from '@/enums/community-enum'
import { fetchFocusMention, talkingPointList } from '@/api/comunity.ts'
export const useCommunityStore = defineStore('community-store', () => {
	const tabActive = ref(CommunityHeadTabEnum.comment)
	const state = reactive({
		editPost: null,
		cuAction: CommunityAction.publish,
		topicNo: '',
		hotTalkNo: '',
		keywords: '',
		memberId: '',
		hotDetailItem: {
			name: '',
			pageViewNum: '',
			quoteNum: ''
		},
		quoteTopic: {},
		hotTalkingData: [],
		mentionList: [],
		titleFocus: false,
		forceRefresh: false,
		top: 0 // 纵向滚动条的位置
	})
	const setTop = (y: number) => {
		state.top = y
	}
	const setTitleFocus = (flag: boolean) => {
		state.titleFocus = flag
	}
	const getEditPost = () => {
		return state.editPost
	}

	const setEditPost = (item) => {
		state.editPost = item
	}

	const setQuoteTopic = (no: any) => {
		state.quoteTopic = no
	}
	// 设置当前操作项
	const setCurrentActon = (type: any) => {
		state.cuAction = type
	}
	// 设置点击详情Id
	const setCuTopicNo = (topicNo: any) => {
		state.topicNo = topicNo
	}
	// 设置点击话题详情ID
	const setHotTalkNo = (hotTalkNo: any) => {
		state.hotTalkNo = hotTalkNo
	}
	// 设置点击话题详情ID
	const setKeywords = (keyword: any) => {
		state.keywords = keyword
	}
	// 设置话题详情
	const setHotDetailItem = (item: any) => {
		state.hotDetailItem = item
	}
	// 设置详情作者ID
	const setMemberId = (memberId: any) => {
		state.memberId = memberId
	}
	function setLastTimeS() {}

	const initEditorPluginData = async () => {
		const talkRes = await talkingPointList()
		state.hotTalkingData = talkRes.talkingPointList
		const focusRes = await fetchFocusMention()
		state.mentionList = focusRes
	}

	const searchTalkingPointData = async (name: string) => {
		const talkRes = await talkingPointList({ name })

		return talkRes.talkingPointList
	}
	return {
		state,
		tabActive,
		setLastTimeS,
		getEditPost,
		setEditPost,
		setCurrentActon,
		setCuTopicNo,
		setHotTalkNo,
		setKeywords,
		setHotDetailItem,
		setMemberId,
		setQuoteTopic,
		initEditorPluginData,
		searchTalkingPointData,
		setTitleFocus,
		setTop
	}
})
