/**
 * @description 行情tab
 */

export enum quotationTabEnum {
	quotation = 'quotation',
	community = 'community',
	market = 'market',
	overview = 'overview',
	tradeInfo = 'tradeInfo'
}

/**
 * @description 行情 二级tab
 */
export enum quotationTabSubEnum {
	own = 'own',
	standard = 'standard',
	perpetual = 'perpetual',
	spotGoods = 'spotGoods'
}
/**
 * @description 行情 三级tab
 */
export enum quotationTabThreeEnum {
	all = 'All', // 全部
	cryptoCurrency = 'B_0', // 加密货币
	stock = 'B_1', //股票
	index = 'B_2', //指数
	forex = 'B_3', //外汇
	bulk = 'B_4', //大宗
	etf = 'B_5' // ETF
}
/**
 * @description 股票 分级
 * STOCK-US 表示美股 STOCK-HK表示港股
 */
export enum quotationStockEnum {
	all = 'All', // 全部
	STOCKUS = 'STOCK-US', // 美股
	STOCKHK = 'STOCK-HK' // 港股
}

export enum FuturesType {
	CoinFutures, // 币本位
	USDTFutures, // u本位合约
	MockFutures, // 模拟合约
	MixFutures // 混合合约
}

// 交易分类得子分类
export enum tradeChildrenType {
	spotGoods = '1',
	futures = '2'
}

/**
 * @description 行情 list头部
 */
export enum quotationHeaderEnum {
	listName = 'listName',
	listVolume = 'listVolume',
	ListLatestPrice = 'ListLatestPrice',
	listQuoteChange = 'listQuoteChange'
}

/**
 * @description 首页 行情切换
 */
export enum homeTradeEnum {
	Popular = 'Popular',
	Gainers = 'Gainers'
}

export enum IQuotaionSearchKeyWordEnum {
	searchQuotaionKeywordArr = 'search-quotaion-keyword-arr'
}
