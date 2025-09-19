import { post, get } from '@/utils/request'
import { coApiPrefix, coWsPrefix, perWsPrefix } from './index.ts'
// 获取合约交易对列表
export const getCommonPublicInfo = () => {
	return post(`/common/public_info`, '', { baseURL: coApiPrefix })
}
// 前台公共实时信息
export const publicMarkertInfo = (data: any) => {
	return post(`/common/public_market_info`, data, { baseURL: coApiPrefix })
}
// 开通合约交易问答内容
export const surveys = () => {
	return get(`/common/surveys`, '', { baseURL: coApiPrefix })
}
// 获取自选合约数据
export const getContractOptList = () => {
	return post(`/contract_optional_list`, '', { baseURL: coApiPrefix })
}

// 更新自选合约数据
export const setContractOptList = (data: any) => {
	return post(`/contract_optional_set`, data, { baseURL: coApiPrefix })
}

// 提交委托
export const orderCreate = (data: any) => {
	return post(`/order/order_create`, data, { baseURL: coApiPrefix })
}

// 获取用户委托计数
export const getUserOrderCount = (data?: any) => {
	return post(`/order/get_user_order_count`, data, { baseURL: coApiPrefix })
}
// 当前委托
export const currentOrderList = (data?: any) => {
	return post(`/order/current_order_list`, data, { baseURL: coApiPrefix })
}
// 条件委托
export const triggerOrderList = (data?: any) => {
	return post(`/order/trigger_order_list`, data, { baseURL: coApiPrefix })
}
// 当前委托新 查全部
export const currentAllOrderList = (data?: any) => {
	return post(`/order/find_co_order `, data, { baseURL: coApiPrefix })
}
// 条件委托新 查全部
export const triggerAllOrderList = (data?: any) => {
	return post(`/order/find_trigger_order`, data, { baseURL: coApiPrefix })
}
// 历史委托
export const historyOrderList = (data?: any) => {
	return post(`/order/history_order_list`, data, { baseURL: coApiPrefix })
}
// 历史条件委托
export const historyTriggerOrderList = (data?: any) => {
	return post(`/order/history_trigger_order_list`, data, { baseURL: coApiPrefix })
}
// 盈亏记录
export const historyPositionList = (data?: any) => {
	return post(`/position/history_position_list`, data, { baseURL: coApiPrefix })
}
// 订单查询成交信息
export const getTradeInfo = (data?: any) => {
	return post(`/order/get_trade_info`, data, { baseURL: coApiPrefix })
}
// 切换合约保证金模式
export const marginModelEdit = (data?: any) => {
	return post(`/user/margin_model_edit`, data, { baseURL: coApiPrefix })
}
// 修改当前合约杠杆
export const levelEdit = (data?: any) => {
	return post(`/user/level_edit`, data, { baseURL: coApiPrefix })
}
// 订单委托取消
export const orderCommisionCancel = (data?: any) => {
	return post(`/order/order_cancel`, data, { baseURL: coApiPrefix })
}
// new 当前委托全部取消
export const orderNewComminsionCancel = (data?: any) => {
	return post(`/order/cancel_all`, data, { baseURL: coApiPrefix })
}
// 开启合约
export const openUserContract = (data?: any) => {
	return post(`/user/create_co_id`, data, { baseURL: coApiPrefix })
}

// 是否隐藏当前合约
export const closeOrOpenPosition = (data?: any) => {
	return post(`/position/close_or_open_position`, data, { baseURL: coApiPrefix })
}
// 获取价格列表
export const getPriceList = (data?: any) => {
	return post(`/common/price_list`, data, { baseURL: coApiPrefix })
}
// 深度图
export const getDepthMap = (data?: any) => {
	return post(`/common/depth_map`, data, { baseURL: coApiPrefix })
}
// 深度图 新
export const getMarketDepthMap = (data?: any) => {
	return post(`/market/depth`, data, { baseURL: coWsPrefix })
}
// 获取当前币对的杠杆与保证金
export const getLadderInfo = (data?: any) => {
	return post(`/common/get_ladder_info`, data, { baseURL: coApiPrefix })
}

// 资金费率折线图/历史记录
export const fundingRateList = (data?: any) => {
	return post(`/common/funding_rate_list`, data, { baseURL: coApiPrefix })
}
// 资金流水
export const getTransactionList = (data?: any) => {
	return post(`/record/get_transaction_list`, data, { baseURL: coApiPrefix })
}
// 历史成交
export const getTransactionHistoryList = (data?: any) => {
	return post(`/order/his_trade_list`, data, { baseURL: coApiPrefix })
}

// 提交止盈止损单（新）
export const conditionCreate = (data?: any) => {
	return post(`/order/condition_create`, data, { baseURL: coApiPrefix })
}
// 一键全平
export const closeAllPosition = (data?: any) => {
	return post(`/order/close_all_position`, data, { baseURL: coApiPrefix })
}
// 取消订单--⽌盈⽌损
export const orderTpslCancel = (data?: any) => {
	return post(`/order/order_tpsl_cancel`, data, { baseURL: coApiPrefix })
}
// 开通合约交易（答题后开通）
export const openTrade = () => {
	return post(`/user/open_trade`, '', { baseURL: coApiPrefix })
}
// 查询变更持仓保证金限制
export const fetchPosition = (data?: any) => {
	return post(`/position/query_change_position_margin`, data, { baseURL: coApiPrefix })
}
// 变更持仓保证金
export const fetchChangePosition = (data?: any) => {
	return post(`/position/change_position_margin`, data, { baseURL: coApiPrefix })
}
// 获取永续24小时行情
export const getPerOneDayList = (data?: any) => {
	return get('/kline/klinePicture', data, { baseURL: perWsPrefix })
}
