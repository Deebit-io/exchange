/**
 * @description 资产tab
 */
export enum assetsTabEnum {
	overview = 'overview',
	follow = 'follow',
	capitalAccount = 'capitalAccount',
	spotGoods = 'spotGoods',
	stock = 'stock',
	contranct = 'contranct',
	standard = 'standard',
	derivatives = 'derivatives',
	funds = 'funds',
	otc = 'otc'
}

/**
 * @description 钱包历史记录tab
 */
export enum historyTabEnum {
	deposit = 'deposit',
	withdraw = 'withdraw',
	recharge = 'recharge',
	flash = 'flash',
	transfer = 'transfer',
	autoRedemption = 'autoRedemption',
	rebate = 'rebate',
	spotTrading = 'spotTrading'
}

/**
 * @description 钱包历史记录 划转
 */
export enum transferFilterEnum {
	all = '',
	BTC = 'BTC',
	XRP = 'XRP',
	TUSDT = 'TUSDT',
	USDT = 'USDT',
	BNB = 'BNB'
}

/**
 * @description 钱包历史记录 状态
 */
export enum historyFilterStatusEnum {
	all = 'all',
	success = 'success',
	processing = 'processing',
	fail = 'fail'
}
/**
 * @description 现货交易记录 方向
 */
export enum historyFilterSlideEnum {
	all = '',
	SELL = 'SELL',
	BUY = 'BUY'
}

/**
 * @description 币种详情 tab记录
 */
export enum coinsTabEnum {
	allH = 'allH',
	depositAWithdraw = 'depositAWithdraw',
	deposit = 'deposit',
	withdraw = 'withdraw',
	buyOrSell = 'buyOrSell',
	transfer = 'transfer',
	flash = 'flash',
	distribution = 'distribution'
}

/**
 * @description 交易 状态
 */
export enum tradeStatusbEnum {
	deposit = 'deposit',
	cashOut = 'cashOut',
	buy = 'buy',
	sell = 'sell',
	transfer = 'transfer',
	flash = 'flash',
	distribution = 'distribution'
}
/**
 * @description 支付 状态
 */
export enum payWaybEnum {
	spotWallet = 'spotWallet',
	weChatPay = 'weChatPay',
	alipay = 'alipay'
}

/**
 * @description 账户类型
 */
export enum accountTypeEnum {
	// capitalAccount = 'capitalAccount', // 资金账户
	// // spotGoodsAccount = 'spotGoodsAccount', // 资金账户
	// contranctAccount = 'contranctAccount', // 合约账户
	// stockAccount = 'stockAccount', // 股票账户
	// derivativesAccount = 'derivativesAccount', // 期货账户
	// followAccount = 'followAccount' // 期货账户
	all = '', // 现货账户
	wallet = 'wallet', // 现货账户
	contract = 'contract', // 永续合约账户
	follow = 'follow', // 跟单账户
	standard = 'standard', // 标准合约账户
	otc = 'otc' // 资金账户
}

/**
 * @description 货币Tab
 */
export enum currencyTabEnum {
	derivatives = 'derivatives',
	stock = 'stock',
	contranct = 'contranct',
	spotGoods = 'spotGoods',
	own = 'own'
}

/**
 * @description 天数
 */
export enum daysEnum {
	sevenDays = 'sevenDays',
	thirtyDays = 'thirtyDays',
	customizeDays = 'customizeDays',
	lastMonth = 'lastMonth',
	lastThreeMonths = 'lastThreeMonths',
	nearlyOneYear = 'nearlyOneYear'
}

/**
 * @description 分享类型
 */
export enum shareTypeEnum {
	win = 'win',
	PAL = 'PAL'
}
/**
 * @description 当前/历史
 */
export enum currentOrHistory {
	current = 'current',
	history = 'history'
}
/**
 * @description 提现步骤
 */
export enum withdrawStatusEnum {
	all = '', // 全部
	unreview = 0, // 未审核
	passreview = 1, // 审核通过
	rejectreview = 2, // 审核拒绝
	paying = 3, // 支付中
	payingfail = 4, // 支付失败
	success = 5, // 支付成功
	cancel = 6 // 已撤销
}
/**
 * @description 充值状态
 */
export enum depostiStatusEnum {
	all = '', // 全部
	unConfirm = 0, // 未确认
	finished = 1, // 已完成
	reject = 2 // 异常
}
