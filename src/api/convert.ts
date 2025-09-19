import { post, get } from '@/utils/request'
import { exApiPrefix } from './index.ts'

// 获取支持闪兑的币种列表
export const getConvertCurrency = (data?: object) => {
	return get('/v1/quick/currencies', data, { baseURL: exApiPrefix })
}

// 获取兑换汇率
export const getConvertRate = (data?: object) => {
	return get('/v1/quick/quote', data, { baseURL: exApiPrefix })
}

// 闪兑下单
export const createConvertOrder = (data?: object) => {
	return post('/v1/quick/create_order', data, { baseURL: exApiPrefix })
}

// 闪兑订单列表
export const getConvertOrderList = (data?: object) => {
	return post('/v1/quick/order_list', data, { baseURL: exApiPrefix })
}
