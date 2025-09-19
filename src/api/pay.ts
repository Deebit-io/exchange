import { post } from '@/utils/request'
import { exApiPrefix } from './index.ts'
/**
 * @description: 充值网络
 */
export const getRechargeNetWork = (data?: object) => {
	return post('/finance/symbol_support_nets', data, { baseURL: exApiPrefix })
}
// 获取充值地址
export const getChargeAddress = (data: any) => {
	return post(`/finance/get_charge_address`, data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取提现费率
 */
export const getFeeInfo = (data: any) => {
	return post('/cost/Getcost', data, { baseURL: exApiPrefix })
}
/**
 * @description: 提现
 */
export const doWithdrawCash = (data: any) => {
	return post('/finance/do_withdraw', data, { baseURL: exApiPrefix })
}
/**
 * @description: 充提币种列表
 */
export const depositOrWithdrwoSymbolList = (data?: any) => {
	return post('/finance/symbol_list', data, { baseURL: exApiPrefix })
}
/**
 * @description: 校验24H提币是否大于限额（未认证）
 */
export const checkoutPreWithdraw = (data?: any) => {
	return post('/finance/pre_withdraw', data, { baseURL: exApiPrefix })
}
