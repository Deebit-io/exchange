import { post } from '@/utils/request'
import { exApiPrefix } from '@/api'
/**
 * @description: 帖子列表
 */
export const communityPage = (data?: object) => {
	return post('/api/noAuth/topic/pageList', data, { baseURL: exApiPrefix })
}

/**
 * @description: 我的帖子列表
 */
export const communityMyPage = (data?: object) => {
	return post('/api/topic/my/pageList', data, { baseURL: exApiPrefix })
}

/**
 * @description: 点赞
 */
export const communityLikePost = (data?: object) => {
	return post('/api/topic/praise/newOrCancel', data, { baseURL: exApiPrefix })
}

/**
 * @description: 收藏
 */
export const communityCollectPost = (data?: object) => {
	return post('/api/topic/collect/newOrCancel', data, { baseURL: exApiPrefix })
}

/**
 * @description: 置顶
 */
export const communityTopPost = (data?: object) => {
	return post('/api/topic/topFlagOperator', data, { baseURL: exApiPrefix })
}

/**
 * @description: 隐藏
 */
export const communityShowPost = (data?: object) => {
	return post('/api/topic/showOrUnShow', data, { baseURL: exApiPrefix })
}

/**
 * @description: 评论列表
 */
export const communityPostCommentPage = (data?: object) => {
	return post('/api/noAuth/topic/comment/pageList', data, { baseURL: exApiPrefix })
}

/**
 * @description: 帖子详情
 */
export const communityPostDetail = (data?: object) => {
	return post('/api/noAuth/topic/detail', data, { baseURL: exApiPrefix })
}

/**
 * @description: 删除帖子评论
 */
export const communityDeletePostItemComment = (data?: object) => {
	return post('/api/topic/comment/delete', data, { baseURL: exApiPrefix })
}

/**
 * @description: 删除帖子
 */
export const communityDeletePostItem = (data?: object) => {
	return post('/api/topic/delete', data, { baseURL: exApiPrefix })
}

/**
 * @description: 热门榜单
 */
export const communityHotPostItemList = (data?: object) => {
	return post('/api/noAuth/topic/hotTop/list', data, { baseURL: exApiPrefix })
}

/**
 * @description: 我的星标帖子
 */
export const communityMyCollectPostItemList = (data?: object) => {
	return post('/api/topic/collect/pageList', data, { baseURL: exApiPrefix })
}

/**
 * @description: 我的星标帖子
 */
export const communityFocusSuperTrader = (data?: object) => {
	return post('/api/traderFocus/pageList', data, { baseURL: exApiPrefix })
}

/**
 * @description: 我的星标帖子
 */
export const communitySuperTraderFollow = (data?: object) => {
	return post('/api/trader/fans/pageList', data, { baseURL: exApiPrefix })
}

/**
 * @description: 我的星标帖子
 */
export const communitySuperTraderIsFollow = (data?: object) => {
	return post('/api/traderFocus/upsert', data, { baseURL: exApiPrefix })
}

/**
 * @description: 我的星标帖子
 */
export const communityPostItemCommentAdd = (data?: object) => {
	return post('/api/topic/comment/add', data, { baseURL: exApiPrefix })
}

/**
 * @description: 发布帖子
 */
export const communityPublishPostItemAdd = (data?: object) => {
	return post('/api/topic/add', data, { baseURL: exApiPrefix })
}

/**
 * @description: 定时发布帖子
 */
export const communityPublishPostItemByScheduledTime = (data?: object) => {
	return post('/api/topic/scheduled/add', data, { baseURL: exApiPrefix })
}

/**
 * @description: 编辑帖子
 */
export const communityPublishPostItemUpdate = (data?: object) => {
	return post('/api/topic/update', data, { baseURL: exApiPrefix })
}

/**
 * @description: 交易员帖子
 */
export const communitySuperTraderPostItemList = (data?: object) => {
	return post('/api/noAuth/topic/trader/pageList', data, { baseURL: exApiPrefix })
}

/**
 * @description: 推荐交易员
 */
export const communitySuperTraderList = (data?: object) => {
	return post('/api/noAuth/trader/pageList', data, { baseURL: exApiPrefix })
}

/**
 * @description: 评论列表 多级
 */
export const commentList2Floor = (data?: object) => {
	return post('/api/noAuth/topic/comment/newPageList', data, { baseURL: exApiPrefix })
}

/**
 * @description: 关注
 */
export const postFocusTrader = (data?: object) => {
	return post('/api/topic/focus', data, { baseURL: exApiPrefix })
}

/**
 * @description: 取消关注
 */
export const postCancelFocusTrader = (data?: object) => {
	return post('/api/topic/unFocus', data, { baseURL: exApiPrefix })
}

/**
 * @description: 关注列表
 */
export const getFocusPeopleList = (data?: object) => {
	return post('/api/topic/my/Focus', data, { baseURL: exApiPrefix })
}

/**
 * @description: 感兴趣的人
 */
export const getInterestPeopleList = (data?: object) => {
	return post('/config/getInterestPeople', data, { baseURL: exApiPrefix })
}

/**
 * @description: 帖子是否需要翻译
 */
export const communityPostNeedTranslate = (data?: object) => {
	return post('/api/topic/isTranslate', data, { baseURL: exApiPrefix })
}

/**
 * @description: 帖子翻译
 */
export const communityPostTranslate = (data?: object) => {
	return post('/api/topic/language/translate', data, { baseURL: exApiPrefix })
}
/**
 * @description: 评论翻译
 */
export const communityReplyTranslate = (data?: object) => {
	return post('/api/topic/comment/language/translate', data, { baseURL: exApiPrefix })
}

/**
 * @description: 关注列表
 */
export const focusList = (data?: object) => {
	return post('/api/topic/focusList', data, { baseURL: exApiPrefix })
}

/**
 * @description: 话题列表
 */
export const talkingPointList = (data?: object) => {
	return post('/api/topic/talkingPoint/list', data, { baseURL: exApiPrefix })
}
//根据name获取话题详情
export const getTalkingPointByName = (data?: object) => {
	return post('/api/topic/talkingPoint/info', data, { baseURL: exApiPrefix })
}
/**
 * @description: 恐惧贪婪投票详情
 */
export const trendDirectionVoteInfo = (data?: object) => {
	return post('/api/topic/trendDirection/voteInfo', data, { baseURL: exApiPrefix })
}
/**
 * @description: 社区投票
 */
export const topicVote = (data?: object) => {
	return post('/api/topic/vote', data, { baseURL: exApiPrefix })
}
// 恐惧贪婪指数
export const fearGreedHistory = (data?: any) => {
	// return Promise.resolve(0)
	return post(`/api/index/fear-greed-history`, { ...data, hideMsg: true }, { baseURL: exApiPrefix })
}
// 点赞帖子列表
export const getPraiseList = (data?: any) => {
	return post(`/api/topic/praise/pageList`, data, { baseURL: exApiPrefix })
}
// 是否投票
export const getIsVoted = (data?: any) => {
	return post(`/api/topic/isVoted`, data, { baseURL: exApiPrefix })
}
// 关注人帖子列表
export const getFocusTopicList = (data?: any) => {
	return post(`/api/topic/focus/pageList`, data, { baseURL: exApiPrefix })
}
// 帖子分享
export const shareTopic = (data?: any) => {
	return post(`/api/topic/addForwardNum`, data, { baseURL: exApiPrefix })
}
// 热门评论
export const getHotCommentList = (data?: any) => {
	return post(`/api/noAuth/topic/comment/hotList`, data, { baseURL: exApiPrefix })
}
// 评论点赞
export const updatePraiseComment = (data?: any) => {
	return post(`/api/topic/comment/praise/newOrCancel`, data, { baseURL: exApiPrefix })
}
// 评论置顶
export const updateTopCommentOperator = (data?: any) => {
	return post(`/api/topic/topComment/Operator`, data, { baseURL: exApiPrefix })
}
// @用户列表
export const fetchFocusMention = (data?: any) => {
	return post(`/api/topic/FocusAt`, data, { baseURL: exApiPrefix })
}
