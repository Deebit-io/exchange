import { otcApiPrefix } from './b2c'
import { coApiPrefix, exApiPrefix, coSddApiPrefix } from './index'
import { post } from '@/utils/request'

// 获取资产总览信息
export const getAssetsTotalInfo = () => {
	return post(`/finance/features/total_account_balance`, '', { baseURL: exApiPrefix })
}
// 获取现货资产总览信息
export const getSpotGoodTotalInfo = () => {
	return post(`/finance/v4/account_balance`, '', { baseURL: exApiPrefix })
}
// 查询币种资产列表
export const getCurrencyAssetsTotalInfo = () => {
	return post(`/finance/v7/account_balance`, '', { baseURL: exApiPrefix })
}
// 获取永续合约资产总览信息
export const getContranctTotalInfo = (data: any) => {
	return post(`/position/get_assets_list`, data, { baseURL: coApiPrefix })
}
// 获取标准合约资产总览信息
export const getStandardTotalInfo = (data: any) => {
	return post(`/position/get_assets_list`, data, { baseURL: coSddApiPrefix })
}
// otc资产列表查询
export const getOtcTotalInfo = () => {
	return post(`/finance/v4/otc_account_list`, '', { baseURL: exApiPrefix })
}
// 获取自选货币
export const getOptionalCoinsList = (data: any) => {
	return post(`/optional/list_symbol`, data, { baseURL: coApiPrefix })
}
// 获取币种列表
export const getSymbolList = (data?: any) => {
	return post(`/finance/symbol_list`, data, { baseURL: exApiPrefix })
}
// 获取币种列表
export const transferOtc = (data: any) => {
	return post(`/finance/otc_transfer`, data, { baseURL: exApiPrefix })
}
// 获取跟单账户余额
export const getFollowBalance = (data?: any) => {
	return post(`/v3/kol/getMyCopyTraderAccount`, data, { baseURL: exApiPrefix })
}
// 获取跟单总览
export const getFollowInfo = (data?: any) => {
	return post('/v3/user/followInfo', data, { baseURL: exApiPrefix })
}
// 获取带单总览
export const getTraderInfo = (data?: any) => {
	return post('/v3/kol/traderInfo', data, { baseURL: exApiPrefix })
}
export const isKol = (data?: any) => {
	return post('/v2/user/isKol', data, { baseURL: exApiPrefix })
}
/**
 * @description: Trader Order History
 */
export const getTraderOrderHistory = (data?: any) => {
	return post('/v3/kol/historyCopyOrder', data, { baseURL: exApiPrefix })
}
/**
 * @description: Trader Copy Trading
 */
export const getTraderCopyTrading = (data?: any) => {
	return post('/v3/kol/getTradePosition', data, { baseURL: exApiPrefix })
}
/**
 * @description: 现货划转
 */
export const transferWalletFuture = (data: any) => {
	return post('/exchange/account_transfer', data, { baseURL: exApiPrefix })
}
/**
 * @description: 现货外划转
 */
export const transferOtherFuture = (data: any) => {
	return post('/futures/account_transfer', data, { baseURL: coApiPrefix })
}
/**
 * @description: 4小时资产走势
 */
export const lineAssetsCount = (data?: any) => {
	return post('/stats/assetsCount', data, { baseURL: exApiPrefix })
}
/**
 * @description: 总资产走势
 */
export const lineTotalAssetsCount = (data?: any) => {
	return post('/stats/assetsSearch', data, { baseURL: exApiPrefix })
}

/**
 * @description: 钱包历史记录
 */
export const getHistoryRecordList = (data: any) => {
	return post('/record/ex_transfer_list_v4', data, { baseURL: exApiPrefix })
}
/**
 * @description: 非现货钱包历史记录
 */
export const getOtherHistoryRecordList = (data: any) => {
	return post('/record/ex_transfer_list_v4', data, { baseURL: coApiPrefix })
}
/**
 * @description: 广告
 */
export const getBannerUrl = (data: any) => {
	return post('/common/cmsAdvertList', data, { baseURL: exApiPrefix })
}
/**
 * @description: 现货交易记录
 */
export const getHistoryTradeList = (data: any) => {
	return post('/trade/list', data, { baseURL: exApiPrefix })
}
/**
 * @description: 充提记录
 */
export const getDepositWithdrawHisotry = (data?: any) => {
	return post('/record/deposit_withdraw_list', data, { baseURL: exApiPrefix })
}
/**
 * @description: C2C记录
 */
export const getC2CHistory = (data?: any) => {
	return post('/c2c/finance/transaction/list', data, { baseURL: otcApiPrefix })
}
