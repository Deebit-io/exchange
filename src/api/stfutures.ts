import { post, get } from '@/utils/request'
import { coSddApiPrefix, stdWsPrefix } from './index.ts'
// 获取合约交易对列表
export const getCommonPublicInfo = () => {
	return post(`/common/public_info`, '', { baseURL: coSddApiPrefix })
}
// 前台公共实时信息
export const fetPublicMarkertInfo = (data: any) => {
	return post(`/common/public_market_info`, data, { baseURL: coSddApiPrefix })
}
// 获取自选合约数据
export const getContractOptList = () => {
	return Promise.reject(null)
	// return post(`/contract_optional_list`, '', { baseURL: coSddApiPrefix })
}

// 更新自选合约数据
export const setContractOptList = (data: any) => {
	return post(`/contract_optional_set`, data, { baseURL: coSddApiPrefix })
}

// 提交委托
export const orderCreate = (data: any) => {
	return post(`/order/order_create`, data, { baseURL: coSddApiPrefix })
}

// 获取用户委托计数
export const getUserOrderCount = (data?: any) => {
	return post(`/order/get_user_order_count`, data, { baseURL: coSddApiPrefix })
}
// 当前委托
export const currentOrderList = (data?: any) => {
	return post(`/order/current_order_list`, data, { baseURL: coSddApiPrefix })
}
// 条件委托
export const triggerOrderList = (data?: any) => {
	return post(`/order/trigger_order_list`, data, { baseURL: coSddApiPrefix })
}
// 当前委托新 查全部
export const currentAllOrderList = (data?: any) => {
	return post(`/order/find_co_order `, data, { baseURL: coSddApiPrefix })
}
// 条件委托新 查全部
export const triggerAllOrderList = (data?: any) => {
	return post(`/order/find_trigger_order `, data, { baseURL: coSddApiPrefix })
}
// 历史委托
export const historyOrderList = (data?: any) => {
	return post(`/order/history_order_list`, data, { baseURL: coSddApiPrefix })
}
// 历史条件委托
export const historyTriggerOrderList = (data?: any) => {
	return post(`/order/history_trigger_order_list`, data, { baseURL: coSddApiPrefix })
}
// 盈亏记录
export const historyPositionList = (data?: any) => {
	return post(`/position/history_position_list`, data, { baseURL: coSddApiPrefix })
}
// 订单查询成交信息
export const getTradeInfo = (data?: any) => {
	return post(`/order/get_trade_info`, data, { baseURL: coSddApiPrefix })
}
// 切换合约保证金模式
export const marginModelEdit = (data?: any) => {
	return post(`/user/margin_model_edit`, data, { baseURL: coSddApiPrefix })
}
// 修改当前合约杠杆
export const levelEdit = (data?: any) => {
	return post(`/user/level_edit`, data, { baseURL: coSddApiPrefix })
}
// 订单委托取消
export const orderCommisionCancel = (data?: any) => {
	return post(`/order/order_cancel`, data, { baseURL: coSddApiPrefix })
}
// new 当前委托全部取消
export const orderNewComminsionCancel = (data?: any) => {
	return post(`/order/cancel_all`, data, { baseURL: coSddApiPrefix })
}
// 开启合约
export const openUserContract = (data?: any) => {
	return post(`/user/create_co_id`, data, { baseURL: coSddApiPrefix })
}

// 是否隐藏当前合约
export const closeOrOpenPosition = (data?: any) => {
	return post(`/position/close_or_open_position`, data, { baseURL: coSddApiPrefix })
}
// 获取价格列表
export const getPriceList = (data?: any) => {
	return post(`/common/price_list`, data, { baseURL: coSddApiPrefix })
}
// 深度图
export const getDepthMap = (data?: any) => {
	return post(`/common/depth_map`, data, { baseURL: coSddApiPrefix })
}
// 获取当前币对的杠杆与保证金
export const getLadderInfo = (data?: any) => {
	return post(`/common/get_ladder_info`, data, { baseURL: coSddApiPrefix })
}

// 资金费率折线图/历史记录
export const fundingRateList = (data?: any) => {
	return post(`/common/funding_rate_list`, data, { baseURL: coSddApiPrefix })
}
// 资金流水
export const getTransactionList = (data?: any) => {
	return post(`/record/get_transaction_list`, data, { baseURL: coSddApiPrefix })
}
// 历史成交
export const getTransactionHistoryList = (data?: any) => {
	return post(`/order/his_trade_list`, data, { baseURL: coSddApiPrefix })
}

// 提交止盈止损单（新）
export const conditionCreate = (data?: any) => {
	return post(`/order/condition_create`, data, { baseURL: coSddApiPrefix })
}
// 一键全平
export const closeAllPosition = (data?: any) => {
	return post(`/order/close_all_position`, data, { baseURL: coSddApiPrefix })
}
// 交易时段查询
export const getTradeTimePeriod = (data?: any) => {
	return post(`/common/tradeTimePeriod`, data, { baseURL: coSddApiPrefix })
}
// 获取合约倒计时时间
export const getContractOpenTime = (data?: any) => {
	return post(`/opentime/get_contract_open_time`, data, { baseURL: coSddApiPrefix })
}
// 获取合约开放时间列表
export const getContractOpenTimeList = (data?: any) => {
	return post(`/common/get_contract_open_time`, data, { baseURL: coSddApiPrefix })
}
// 获取合约当前交易状态
export const getContractOpenSatus = (data?: any) => {
	return post(`/common/get_contract_open_status`, data, { baseURL: coSddApiPrefix })
}

// 获取用户交易设置
export const getContractUseConfig = (data?: any) => {
	return post(`/user/get_user_config`, data, { baseURL: coSddApiPrefix })
}

/**
 * @description: 获取资产信息
 */
export const getAssetsList = (data?: any) => {
	return post('/position/get_assets_list', data, { baseURL: coSddApiPrefix })
}
// 取消订单--⽌盈⽌损
export const orderTpslCancel = (data?: any) => {
	return post(`/order/order_tpsl_cancel`, data, { baseURL: coSddApiPrefix })
}
// 查询变更持仓保证金限制
export const fetchPosition = (data?: any) => {
	return post(`/position/query_change_position_margin`, data, { baseURL: coSddApiPrefix })
}
// 变更持仓保证金
export const fetchChangePosition = (data?: any) => {
	return post(`/position/change_position_margin`, data, { baseURL: coSddApiPrefix })
}
// 标准合约1D标的价格
export const getStdOneDayList = (data?: any) => {
	return get('/ws/klinePicture', data, { baseURL: stdWsPrefix })
}
