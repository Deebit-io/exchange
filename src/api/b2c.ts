import { get, post } from '@/utils/request'
export const otcApiPrefix = `${import.meta.env.VITE_API_HOST}/fe-otc-api`

// 列出支持的法币
export const b2cFiatList = () => {
	return get(`/b2c/currency/fiat`, '', { baseURL: otcApiPrefix })
}
// 列出支持的加密币-仅USDT
export const b2cCryptoList = () => {
	return get(`/b2c/currency/crypto`, '', { baseURL: otcApiPrefix })
}
// 获取加密币限额
export const b2cCryptoLimits = (currencyCode: string, data?: object) => {
	return get(`/b2c/currency/${currencyCode}/limits`, data, { baseURL: otcApiPrefix })
}
// 获取实时报价
export const b2cBuyQuote = (currencyCode: string, data?: object) => {
	return get(`/b2c/currency/${currencyCode}/buy_quote`, data, { baseURL: otcApiPrefix })
}
// 入金-预下单-带签名
export const b2cTransactionBuy = (data?: object) => {
	return post(`/b2c/order/transaction/buy`, data, { baseURL: otcApiPrefix })
}
// 入金-预下单-带签名
export const b2cTransactionSell = (data?: object) => {
	return post(`/b2c/order/transaction/sell`, data, { baseURL: otcApiPrefix })
}
// 获取资金钱包余额-B2C
export const b2cAccount = (data?: object) => {
	return get(`/b2c/account`, data, { baseURL: otcApiPrefix })
}
// 交易订单
// export const b2cOrderList = (data?: object) => {
// 	return get(`/b2c/order/transaction/list`, data, { baseURL: otcApiPrefix })
// }
// 支付渠道列表
export const channelList = (data?: object) => {
	return post(`/b2c/channel_list`, data, { baseURL: otcApiPrefix })
}
// 列出支持的法币和限额
export const newFiatList = (data?: object) => {
	return post(`/b2c/fiat_list`, data, { baseURL: otcApiPrefix })
}
// 列出支持的法币和限额
export const newCryptoList = (data?: object) => {
	return post(`/b2c/crypto_list`, data, { baseURL: otcApiPrefix })
}
// 获取实时报价
export const b2cQuotePrice = (data?: object) => {
	return post(`/b2c/quote_price`, data, { baseURL: otcApiPrefix })
}
// 下单接口
export const b2cCreateOrder = (data?: object) => {
	return post(`/b2c/create_order`, data, { baseURL: otcApiPrefix })
}
// 下单接口
export const b2cOrderList = (data?: object) => {
	return get(`/b2c/alchemy/order_list`, data, { baseURL: otcApiPrefix })
}
// 法币信息接口
export const fiatInfo = (data?: object) => {
	return get(`/b2c/alchemy/fiat_info`, data, { baseURL: otcApiPrefix })
}
// 新增-汇率检查 pix
export const rateChange = (data?: object) => {
	return post(`/b2c/hqPay/rateChange`, data, { baseURL: otcApiPrefix })
}
// 新增-查询订单支付状态 pix
export const pixTrade = (data?: object) => {
	return post(`/b2c/hqPay/query_trade`, data, { baseURL: otcApiPrefix })
}
// 新增-下单BRL(购买出售)
export const pixCreateOrder = (data?: object) => {
	return post(`/b2c/hqPay/create_order`, data, { baseURL: otcApiPrefix })
}
// 银行列表
export const fetchBankList = (data?: object) => {
	return post(`/b2c/bank_list`, data, { baseURL: otcApiPrefix })
}
