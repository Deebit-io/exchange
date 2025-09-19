import { get, post } from '@/utils/request'
// import { exApiPrefix } from './index'
export const otcApiPrefix = `${import.meta.env.VITE_API_HOST}/fe-otc-api`
export const exApiPrefix = `${import.meta.env.VITE_API_HOST}/fe-ex-api`

// 获取交易中的订单(当前登录人)
export const getc2cOrderInfo = () => {
	return get(`/api/v2/order/trading/me`, '', { baseURL: otcApiPrefix })
}

// 根据订单id查询订单详情
export const getOrderById = (id: string) => {
	return get(`/api/v2/order/${id}`, '', { baseURL: otcApiPrefix })
}

/**
 * @description: 买家取消订单
 */
export const cancelOrder = (data?: object) => {
	return post('/api/v2/order/cancel', data, { baseURL: otcApiPrefix })
}

/**
 * 买家确定支付
 */
export const buyPayed = (data: object) => {
	return post('/api/v2/order/order/payed', data, { baseURL: otcApiPrefix })
}
// 前台公共实时信息
export const fetPublicOtCInfo = () => {
	return post(`/otc/public_info`, { hideMsg: true }, { baseURL: otcApiPrefix })
}

// 获取广告列表
export const fetAdvertList = (data?: any) => {
	return post(`/api/v2/advert/page`, data, { baseURL: otcApiPrefix })
}

// 获取c2c用户中心数据
export const getC2CUserInfo = (data?: any) => {
	return get(`/c2c/person/info`, data, { baseURL: otcApiPrefix })
}

// 获取c2c用户收款方式
export const getC2CPaymentList = () => {
	return get(`/c2c/payment/list`, '', { baseURL: otcApiPrefix })
}

// 获取c2c用户收款详情
export const getC2CPaymentDetail = (id: any) => {
	return get(`/c2c/payment/${id}/detail`, '', { baseURL: otcApiPrefix })
}

// 添加c2c收款方式
export const addC2CPayment = (data: any) => {
	return post(`/c2c/payment/add`, data, { baseURL: otcApiPrefix })
}

// 删除c2c收款方式
export const delC2CPayment = (id: any) => {
	return post(otcApiPrefix + `/c2c/payment/${id}/delete`, '')
}

// 编辑c2c收款方式
export const editC2CPayment = (data: any) => {
	return post(`/c2c/payment/update`, data, { baseURL: otcApiPrefix })
}

// 商家委托列表
export const getAdvertList = (data: any) => {
	return post(`/c2c/advert/list`, data, { baseURL: otcApiPrefix })
}

// 删除c2c委托广告
export const delC2CAdvert = (advertId: any) => {
	return post(otcApiPrefix + `/c2c/advert/${advertId}/cancel`, '')
}

export const advertAdd = (data: any) => {
	return post(`/c2c/advert/add`, data, { baseURL: otcApiPrefix })
}

// 发起申诉
export const createProblem = (data: object) => {
	return post('/question/create_problem', data, { baseURL: exApiPrefix })
}

// 订单申诉
export const markComplaint = (id: string, complaintId: string) => {
	return post(`/api/v2/order/${id}/complaint/${complaintId}`, {}, { baseURL: otcApiPrefix })
}

// 卖家、买家历史消息
export const historyMessage = (data: object) => {
	return post(`/chatMsg/message`, data, { baseURL: otcApiPrefix })
}

// 卖家确认转账
export const confirmOrder = (data: any) => {
	return post('/api/v2/order/confirm_order', data, { baseURL: otcApiPrefix })
}

// 撤销申诉
export const cancelComplain = (id: string) => {
	return post(`/api/v2/order/${id}/complain/cancel`, {}, { baseURL: otcApiPrefix })
}

// 发送申诉消息
export const createReply = (data: any) => {
	return post('/question/reply_create', data, { baseURL: exApiPrefix })
}

// 申诉消息列表
export const replyList = (data: any) => {
	return post('/question/details_problem', data, { baseURL: exApiPrefix })
}

// 手动刷新广告获取单价
export const refreshAdvertPrice = (id: number, coin: string) => {
	return get(`/api/v2/advert/refresh/${id}/${coin}`, '', { baseURL: otcApiPrefix })
}

// 购买广告
export const buyAdvert = (data: any) => {
	return post(`/api/v2/advert/purchase`, data, { baseURL: otcApiPrefix })
}

//出售广告
export const sellAdvert = (data: any) => {
	return post(`/api/v2/advert/sell`, data, { baseURL: otcApiPrefix })
}

//判断用户是否有完成的c2c订单
export const checkUserOrder = () => {
	return get(`/api/v2/order/obtain/protect/t1`, '', { baseURL: otcApiPrefix })
}

// 获取c2c资金账户汇总
export const getC2CAccountBalance = () => {
	return post(`/finance/v4/otc_account_list`, '', { baseURL: exApiPrefix })
}

// 查询用户所有支付方式
export const getUserPaymentMethod = () => {
	return get(`/c2c/payment/list`, '', { baseURL: otcApiPrefix })
}

// 添加收款方式
export const addPaymentMethod = (data: any) => {
	return post(`/c2c/payment/add`, data, { baseURL: otcApiPrefix })
}

// c2c我的订单
export const getMyOrder = (data: any) => {
	return post(`/api/v2/order/page/me`, data, { baseURL: otcApiPrefix })
}
// c2c商家申请状态
export const getApplyInfo = (data?: any) => {
	return get(`/c2c/merchant/apply/info`, data, { baseURL: otcApiPrefix })
}
// c2c申请商家
export const applyMerchant = (data?: any) => {
	return post(`/c2c/merchant/apply`, data, { baseURL: otcApiPrefix })
}
// 缴纳保证金
export const merchantBond = (data?: any) => {
	return post(`/c2c/merchant/bond`, data, { baseURL: otcApiPrefix })
}
// 取回保证金
export const merchantUnbond = (data?: any) => {
	return post(`/c2c/merchant/unbond`, data, { baseURL: otcApiPrefix })
}
// 订单总未读消息数
export const getUnreadMessage = () => {
	return get(`/api/v2/order/unread_order_message`, '', { baseURL: otcApiPrefix })
}
// 被申诉者开启客服聊天
export const createUnReplyAisle = (data?: any) => {
	return post(`/api/v2/order/toComplaint`, data, { baseURL: otcApiPrefix })
}
// 获取发布委托最大值
export const getMaxVolume = (data?: any) => {
	return post(`/c2c/advert/maxVolume`, data, { baseURL: otcApiPrefix })
}
