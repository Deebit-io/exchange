/**
 * @description webWorker订阅类型
 */
export enum subscriptionTypeEnum {
	Trade = 'Trade',
	Depth = 'Depth',
	Market = 'Market',
	Depthtrade = 'Depthtrade'
}

/**
 * @description webWorker订阅行为
 */
export enum subscriptionActionEnum {
	sub = 'sub',
	req = 'req',
	unsub = 'unsub',
	rep = 'rep'
}
/**
 * @description webWorker状态
 */
export enum subscriptionStatusEnum {
	CREAT_WEBSOCKET = 'CREAT_WEBSOCKET',
	WEBSOCKET_ON_OPEN = 'WEBSOCKET_ON_OPEN'
}

/**
 * @description webWorker订阅数据类型
 */
export enum subscriptionDataEnum {
	MARKET_DATA = 'MARKET_DATA', // 现货行情数据
	TRADE_DATA = 'TRADE_DATA', // 最新成交
	DEPTH_DATA = 'DEPTH_DATA', // 深度数据
	WEBSOCKET_DATA = 'WEBSOCKET_DATA', // websoket
	TRADE_DATA_SUB = 'TRADE_DATA_SUB', // 实时成交 |最新一条
	TRADE_DATA_REQ = 'TRADE_DATA_REQ', //实时成交 | 历史数据
	KLINE_DATA_REQ = 'KLINE_DATA_REQ', // k线历史数据
	KLINE_DATA_SUB = 'KLINE_DATA_SUB', // k线实时成交
	FUTURE_MARKET_DATA = 'FUTURE_MARKET_DATA', //24小时行情数据
	DEPTHTRADE_DATA_SUB = 'DEPTHTRADE_DATA_SUB' // 深度图数据
}

/**
 * @description webWorker订阅数据event
 */
export enum tradeEventEnum {
	standard_get_assets_list = 'standard_get_assets_list', // 标准获取资产和仓位
	standard_public_market_info = 'standard_public_market_info', // 前台公共实时信息
	standard_price_list = 'standard_price_list', // 获取价格列表
	standard_find_all_order = 'standard_find_all_order', // 获取当前委托

	futures_get_assets_list = 'futures_get_assets_list', // 标准获取资产和仓位
	futures_public_market_info = 'futures_public_market_info', // 前台公共实时信息
	futures_price_list = 'futures_price_list', // 获取价格列表
	futures_find_all_order = 'futures_find_all_order' // 获取当前委托
}

export enum notifyEnum {
	list_all = 'ex_user_message_list_all', // 针对用户的消息
	list_notice = 'ex_user_message_list_notice', // 针对公告活动的消息
	message_type_obtain = 'ex_user_message_type_obtain'
}
