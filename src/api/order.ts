import { post } from '@/utils/request'
import { exApiPrefix } from './index.ts'
/**
 * @description: 当前委托
 */
export const getNewOrderList = (data?: any) => {
	return post('/order/list/new', data, { baseURL: exApiPrefix })
}
/**
 * @description: 历史委托
 */
export const getOrderHistoryList = (data?: any) => {
	return post('/order/entrust_history/new', data, { baseURL: exApiPrefix })
}
/**
 * @description: 现货交易历史
 */
export const getTradeHistoryList = (data?: any) => {
	return post('/trade/new', data, { baseURL: exApiPrefix })
}
