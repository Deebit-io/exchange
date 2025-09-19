import { post } from '@/utils/request'
export const exApiPrefix = `${import.meta.env.VITE_API_HOST}/fe-copy-api`
// import { exApiPrefix } from '../ex/index'
/**
 * @description: 获取交易员列表
 */
export const traderList = (data?: any) => {
	return post('/v2/kol/list', data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取交易员详情
 */
export const traderDetail = (data?: any) => {
	return post('/v2/kol/info', data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取交易员交易记录
 */
export const traderRecord = (data?: any) => {
	return post('/v2/kol/history_order', data, { baseURL: exApiPrefix })
}

export const isKol = (data?: any) => {
	return post('/v2/user/isKol', data, { baseURL: exApiPrefix })
}

export const isExist = (data?: any) => {
	return post('/v2/user/isExist', data, { baseURL: exApiPrefix })
}
/**
 * @description: symbol info
 */
export const symbolInfo = (data?: any) => {
	return post('/v2/kol/symbol_info', data, { baseURL: exApiPrefix })
}
/**
 * @description: common info
 */
export const publicInfo = (data?: any) => {
	return post('/common/public_info', data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取订单列表
 */
export const orderList = (data?: any) => {
	return post('/v2/user/order_list', data, { baseURL: exApiPrefix })
}
export const waittingOrder = (data?: any) => {
	return post('/v2/user/waiting_order', data, { baseURL: exApiPrefix })
}
/**
 * @description: 跟单
 */
export const follow = (data?: any) => {
	return post('/v2/kol/follow', data, { baseURL: exApiPrefix })
}
/**
 * @description: 取消跟单
 */
export const cancelFollow = (data?: any) => {
	return post('/v3/kol/cancelFollow', data, { baseURL: exApiPrefix })
}

/**
 * @description: get local
 */
export const getLocal = (data?: any) => {
	return post('/common/get_locale', data, { baseURL: exApiPrefix })
}
/**
 * @description: 收益
 */
export const incomeInfo = (data?: any) => {
	return post('/v2/user/income_info', data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取跟随者
 */
export const getFollowers = (data?: any) => {
	return post('/v2/kol/getFollowUser', data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取币对信息
 */
export const symbolList = (data?: any) => {
	return post('/v2/common/symbol_list', data, { baseURL: exApiPrefix })
}
export const positionOrderList = (data?: any) => {
	return post('/v2/user/position_order_list', data, { baseURL: exApiPrefix })
}
export const recordCount = (data?: any) => {
	return post('/v2/kol/record_count', data, { baseURL: exApiPrefix })
}
export const incomeAll = (data?: any) => {
	return post('/v2/kol/income_all', data, { baseURL: exApiPrefix })
}
export const incomeList = (data?: any) => {
	return post('/v2/kol/income_list', data, { baseURL: exApiPrefix })
}
export const followUsers = (data?: any) => {
	return post('/v2/kol/follow_users', data, { baseURL: exApiPrefix })
}
// 成交详情
export const positionTradeList = (data?: any) => {
	return post('/v2/user/position_trade_list', data, { baseURL: exApiPrefix })
}

// v3

// 首页交易员列表
export const kolList = (data?: any) => {
	return post('/v3/kol/list', data, { baseURL: exApiPrefix })
}
// 交易员列表
export const kolUserList = (data?: any) => {
	return post('/v3/user/list', data, { baseURL: exApiPrefix })
}
// 交易员带单币对 /v3/kol/traderProductCode
export const traderProductCode = (data?: any) => {
	return post('/v3/kol/traderProductCode', data, { baseURL: exApiPrefix })
}
// 交易员历史带单 /v3/kol/historyCopyOrder
export const historyCopyOrder = (data?: any) => {
	return post('/v3/kol/historyCopyOrder', data, { baseURL: exApiPrefix })
}
// 交易员当前带单 /v3/kol/getTradePosition
export const getTradePosition = (data?: any) => {
	return post('/v3/kol/getTradePosition', data, { baseURL: exApiPrefix })
}
// 交易员当前带单 /v2/follow/task/topCoinRank
export const getTopCoinRank = (data?: any) => {
	return post('/v2/follow/task/topCoinRank', data, { baseURL: exApiPrefix })
}
// 智能跟单 /v3/kol/specialFollow
export const specialFollow = (data?: any) => {
	return post('/v3/kol/specialFollow', data, { baseURL: exApiPrefix })
}
// 标准跟单 /v3/kol/follow
export const commonFollow = (data?: any) => {
	return post('/v3/kol/follow', data, { baseURL: exApiPrefix })
}
// 我的交易员 /v3/kol/myHistoryTrader
export const myHistoryTrader = (data?: any) => {
	return post('/v3/kol/myHistoryTrader', data, { baseURL: exApiPrefix })
}
// 我的交易员 /v3/user/myTrader
export const myTrader = (data?: any) => {
	return post('/v3/user/myTrader', data, { baseURL: exApiPrefix })
}
// 跟随者当前跟单/跟随者历史跟单 /v3/user/followOrder
export const followOrder = (data?: any) => {
	return post('/v3/user/followOrder', data, { baseURL: exApiPrefix })
}
// 交易员总览 /v3/kol/traderInfo
export const traderInfo = (data?: any) => {
	return post('/v3/kol/traderInfo', data, { baseURL: exApiPrefix })
}
// 获取交易员分润比例 /v3/kol/getRato
export const getRato = (data?: any) => {
	return post('/v3/kol/getRato', data, { baseURL: exApiPrefix })
}
// 带单管理-跟单用户管理列表 /v3/kol/myFollowManageList
export const myFollowManageList = (data?: any) => {
	return post('/v3/kol/myFollowManageList', data, { baseURL: exApiPrefix })
}
// 带单管理-我的跟随者 /v3/kol/myFollowManageList
export const myFollowManageList2 = (data?: any) => {
	return post('/v3/kol/myFollowManageList', data, { baseURL: exApiPrefix })
}
// 获取跟单账户余额 /v3/kol/getMyCopyTraderAccount
export const getMyCopyTraderAccount = (data?: any) => {
	return post('/v3/kol/getMyCopyTraderAccount', data, { baseURL: exApiPrefix })
}
// 设置分润比例 /v3/kol/updateRato
export const updateRato = (data?: any) => {
	return post('/v3/kol/updateRato', data, { baseURL: exApiPrefix })
}
// 设置代理分润比例 /v3/kol/updateAgentProfitRatio
export const updateProxyRato = (data?: any) => {
	return post('/v3/kol/updateAgentProfitRatio', data, { baseURL: exApiPrefix })
}
// 持仓展示设置 /v3/kol/copySetting
export const copySetting = (data?: any) => {
	return post('/v3/kol/copySetting', data, { baseURL: exApiPrefix })
}
// 历史带单设置 /v3/kol/updateHisSetting
export const updateHisSetting = (data?: any) => {
	return post('/v3/kol/updateHisSetting', data, { baseURL: exApiPrefix })
}
// 跟随者设置 /v3/kol/updateFollowSetting
export const updateFollowSetting = (data?: any) => {
	return post('/v3/kol/updateFollowSetting', data, { baseURL: exApiPrefix })
}
// 持仓展示查询 /v3/kol/getCopySetting
export const getCopySetting = (data?: any) => {
	return post('/v3/kol/getCopySetting', data, { baseURL: exApiPrefix })
}
// 带单管理-查询标星/禁用，拉黑 /v3/kol/isTraceUserRelation
export const isTraceUserRelation = async (data?: any) => {
	return post('/v3/kol/isTraceUserRelation', data, { baseURL: exApiPrefix })
}
// 带单管理-查询标星/禁用，拉黑 /v3/kol/userRelation
export const userRelation = async (data?: any) => {
	return post('/v3/kol/userRelation', data, { baseURL: exApiPrefix })
}
// 带单管理-设置/取消 标星交易员,拉黑，禁用 /v3/kol/setTraceUserRelation
export const setTraceUserRelation = (data?: any) => {
	return post('/v3/kol/setTraceUserRelation', data, { baseURL: exApiPrefix })
}
// 带单管理-查询列表-标星/禁用/拉黑 /v3/kol/myTraceUserRelation
export const myTraceUserRelation = (data?: any) => {
	return post('/v3/kol/myTraceUserRelation', data, { baseURL: exApiPrefix })
}
// 我的分润-历史分润 /v3/kol/followSettList
export const followSettList = (data?: any) => {
	return post('/v3/kol/followSettList', data, { baseURL: exApiPrefix })
}
// 我的分润-预计待分润列表 /v3/kol/followProfitList
export const followProfitList = (data?: any) => {
	return post('/v3/kol/followProfitList', data, { baseURL: exApiPrefix })
}
// 允许用户跟单设置查询 /v3/kol/getCopySwitch
export const getCopySwitch = (data?: any) => {
	return post('/v3/kol/getCopySwitch', data, { baseURL: exApiPrefix })
}
// 允许用户跟单设置 /v3/kol/copySwitch
export const copySwitch = (data?: any) => {
	return post('/v3/kol/copySwitch', data, { baseURL: exApiPrefix })
}
// 跟随者-申请跟单 /v3/user/followApply
export const followApply = (data?: any) => {
	return post('/v3/user/followApply', data, { baseURL: exApiPrefix })
}
// 交易员-申请跟单-我的申请列表 /v3/kol/getCopySwitch
export const myFollowApply = (data?: any) => {
	return post('/v3/kol/myFollowApply', data, { baseURL: exApiPrefix })
}
export const getCopiersList = (data?: any) => {
	return post('/v3/user/getCopiersList', data, { baseURL: exApiPrefix })
}
// 交易员-带单表现 /v3/kol/copyTraderDetail
export const copyTraderDetail = (data?: any) => {
	return post('/v3/kol/copyTraderDetail', data, { baseURL: exApiPrefix })
}
// 跟单总览 /v3/user/followInfo
export const followInfo = (data?: any) => {
	return post('/v3/user/followInfo', data, { baseURL: exApiPrefix })
}
// 跟单总览 v2/follow/task/getTodayActivity
export const getTodayActivity = (data?: any) => {
	return post('/v2/follow/task/getTodayActivity', data, { baseURL: exApiPrefix })
}
// 跟单总览 v2/follow/task/completeTask
export const completeTask = (data?: any) => {
	return post('/v2/follow/task/completeTask', data, { baseURL: exApiPrefix })
}
// 持仓比例设置 /v3/kol/positionSetting
export const positionSetting = (data?: any) => {
	return post('/v3/kol/positionSetting', data, { baseURL: exApiPrefix })
}
// 获取跟单用户的基本信息 /v3/kol/getUserDetailById
export const getUserDetailById = async (data?: any) => {
	return post('/v3/kol/getUserDetailById', data, { baseURL: exApiPrefix })
}
// 跟随者-查询跟单设置 /v3/kol/traceSettingInfo
export const traceSettingInfo = async (data?: any) => {
	return post('/v3/kol/traceSettingInfo', data, { baseURL: exApiPrefix })
}
// 交易员同意或者拒绝跟单申请 /v3/kol/setFollowApply
export const setFollowApply = async (data?: any) => {
	return post('/v3/kol/setFollowApply', data, { baseURL: exApiPrefix })
}
// 获取跟单总览
export const getFollowInfo = (data?: any) => {
	return post('/v3/user/followInfo', data, { baseURL: exApiPrefix })
}
// 获取带单总览
export const getTraderInfo = (data?: any) => {
	return post('/v3/kol/traderInfo', data, { baseURL: exApiPrefix })
}
// 取消跟单获取消息 /v3/kol/cancelDetail
export const cancelDetail = (data?: any) => {
	return post('/v3/kol/cancelDetail', data, { baseURL: exApiPrefix })
}
// 申请成为交易员
export const traderApply = (data?: any) => {
	return post('/v3/kol/traderApply', data, { baseURL: exApiPrefix })
}
// 获取匹配条件
export const checkApplyTrader = (data?: any) => {
	return post('/v3/kol/checkApplyTrader', data, { baseURL: exApiPrefix })
}
// 明星交易员列表 /v3/kol/supperList
export const supperList = (data?: any) => {
	return post('/v3/kol/supperList', data, { baseURL: exApiPrefix })
}
// 查看交易员申请状态
export const getApplyStatus = (data?: any) => {
	return post('/v3/kol/getApplyStatus', data, { baseURL: exApiPrefix })
}

// 查询是否填写风险报告
export const fetchFollowRick = (data?: any) => {
	return post('/v2/user/queryFollowRisk', data, { baseURL: exApiPrefix })
}

// 提交风险评估
export const addRiskAssessment = (data?: any) => {
	return post('/v2/kol/addRiskAssessment', data, { baseURL: exApiPrefix })
}

// 探索-交易员开仓偏好
export const fetchTraderOpenPreference = (data?: any) => {
	return post('/v2/kol/traderOpenPreference', data, { baseURL: exApiPrefix })
}

// 获取行情跟单榜单
export const getMarketFollowList = (data?: any) => {
	return post('/v2/kol/leaderboardTop', data, { baseURL: exApiPrefix })
}

// 交易员评论（进入交易员页面评论）
export const getTop2Rating = (data?: any) => {
	return post('/v2/kol/top2Rating', data, { baseURL: exApiPrefix })
}

// 交易员评论分页
export const getRatingPage = (data?: any) => {
	return post('/v2/kol/ratingPage', data, { baseURL: exApiPrefix })
}

export const traderIndexList = (data?: any) => {
	return post('v2/kol/indexConfigList', data, { baseURL: exApiPrefix })
}

// 探索-交易员开仓偏好（分页）
export const pageTraderOpenPreference = (data?: any) => {
	return post('v2/kol/pageTraderOpenPreference', data, { baseURL: exApiPrefix })
}

// 评论交易员-交易员推荐
export const commentTraderList = (data?: any) => {
	return post('/v2/kol/commentTraderList', data, { baseURL: exApiPrefix })
}

// 评论交易员
export const addRating = (data?: any) => {
	return post('/v2/kol/addRating', data, { baseURL: exApiPrefix })
}
// 交易员等级
export const getTraderLevel = (data?: any) => {
	return post('/v2/follow/task/traderGraderDetail', data, { baseURL: exApiPrefix })
}
// 获取问卷答题
export const getRandomQuestions = (data?: any) => {
	return post('/v2/follow/task/getRandomQuestions', data, { baseURL: exApiPrefix })
}
// 提交问卷答题
export const submitAnswer = (data?: any) => {
	return post('/v2/follow/task/submitAnswer', data, { baseURL: exApiPrefix })
}

// 策略
export const strategyOrderList = (data?: any) => {
	return post('/v2/follow/task/strategyOrderList', data, { baseURL: exApiPrefix })
}
// 订单分享设置
/**
 *
 * @param data
 * @param data.isShowOrder Number 是否展示订单  0不展示订单，1延迟5分钟展示订单，2延迟1小时展示订单，3延迟1天展示订单
 * @param data.showOrderType Number 0当前1，历史
 * @returns
 */
export const orderConfig = (data?: any) => {
	return post('/v2/follow/task/orderConfig', data, { baseURL: exApiPrefix })
}
// 交易员排行榜
export const traderRanking = (data?: any) => {
	return post('/v3/kol/ranking', data, { baseURL: exApiPrefix })
}
// 获取交易员信息
export const hoverDetail = (data?: any) => {
	return post('/v3/user/hoverDetail', data, { baseURL: exApiPrefix })
}
