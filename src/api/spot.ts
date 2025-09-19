import { post, get } from '@/utils/request'
export const exApiPrefix = `${import.meta.env.VITE_API_HOST}/fe-ex-api`
export const kxApiPrefix = `${import.meta.env.VITE_API_HOST}/kline`
/**
 * @description: 获取当前委托列表
 * @param {Object} data - 请求参数
 * @param {string} data.type - 委托方式：1限价委托，2市价委托
 * @param {string} data.symbol - 交易对 例如btcusdt
 * @param {string} data.side - 方向 BUY买入 SELL卖出
 * @param {string} data.page - 页码
 * @param {string} data.pageSize - 每页条数
 */
export const orderList = (data?: any) => {
	return post('/order/list/new', data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取历史委托列表
 * @param {Object} data - 请求参数
 * @param {string} data.symbol - 交易对 例如btcusdt
 * @param {string} data.side - 方向 BUY买入 SELL卖出
 * @param {string} data.page - 页码
 * @param {string} data.pageSize - 每页条数
 * @param {string} data.isShowCanceled - 是否展示取消订单 1 或者不传 展示 0: 不展示
 */
export const entrustList = (data?: any) => {
	return post('/order/entrust_history/new', data, { baseURL: exApiPrefix })
}
/**
 * @description: 现货交易(历史成交) 登录状态
 * @param {string} data.symbol - 交易对 例如btcusdt
 * @param {string} data.page - 页码
 * @param {string} data.pageSize - 每页条数
 */
export const tradeNewList = (data?: any) => {
	return post('/trade/new', data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取汇率
 */
export const commonRate = (data?: any) => {
	return post('/common/rate', data, { baseURL: exApiPrefix })
}
/**
 * 创建委托
 * @param {Object} data
 * @param {string} data.symbol 币对
 * @param {string} data.side BUY买入 SELL卖出
 * @param {string} data.price 价格
 * @param {string} data.volume 委托数量
 * @param {string} data.type 1限价 2市价
 */
export const createOrder = (data?: any) => {
	return post('/order/create', data, { baseURL: exApiPrefix })
}
/**
 * 撤销委托
 * @param {Object} data
 * @param {string} data.orderId 订单id
 * @param {string} data.symbol 币对
 */
export const cancelOrder = (data?: any) => {
	return post('/order/cancel', data, { baseURL: exApiPrefix })
}
/**
 * 自选
 * @param {Object} data
 * @param {string} data.operationType 1增加自选，2删自选
 * @param {string} data.symbols 币对
 */
export const updateLike = (data?: any) => {
	return post('/optional/update_symbol', data, { baseURL: exApiPrefix })
}
/**
 * @description 获取现货自选列表
 */
export const getLikeList = (data?: any) => {
	return post('/optional/list_symbol', data, { baseURL: exApiPrefix })
}
/**
 * @description 取消订单
 * @param {Object} data
 * @param {string} data.orderId 订单ID
 * @param {string} data.symbol 币对名称
 */
export const orderCancel = (data?: any) => {
	return post('/order/cancel', data, { baseURL: exApiPrefix })
}

/**
 * @description 取消全部订单
 * @param {Object} data
 */
export const orderCancelAll = (data?: any) => {
	return post('/order/cancel/all', data, { baseURL: exApiPrefix })
}
// 现货资产(登录状态)
export const accountBalance = (data?: any) => {
	return post('/finance/v4/account_balance', data, { baseURL: exApiPrefix })
}
// 修改用户自选
export const updateSymbol = (data?: any) => {
	return post('/optional/update_symbol', data, { baseURL: exApiPrefix })
}
// 修改用户自选
export const coinSymbolIntroduce = (data?: any) => {
	return post('/common/coinSymbol_introduce', data, { baseURL: exApiPrefix })
}
// 现货1D标的价格
export const getSpotOneDayList = (data?: any) => {
	return get('/klinePicture', data, { baseURL: kxApiPrefix })
}
