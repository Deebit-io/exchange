export enum IErrorCodeEnum {
	successCode = '0',
	invalidToken = '10002',
	notExitPostItem = '40053'
}

export enum Setting_Send_Code {
	// OLDPHONE = '5',
	// OLDEMAIL = '6',
	// NEWPHONE = '7',
	// NEWEMAIL = '8',
	REGISTERPHONE = '1', // 1：手机号码注册
	BINDPHONE = '2', // 2：绑定手机号码
	CHANGEPHONEOLD = '3', // 3：更换手机，原手机号验证
	BINDEMAIL = '4', // 4：绑定邮箱
	CHANGEPWD = '5', // 5：修改登录密码
	SETAMOUNTPWD = '6', // 6：设置资金密码
	CHANGEAMOUNTPWD = '7', // 7：修改资金密码
	SETTRANSFERVERIFY = '8', // 8：设置交易验证
	WITHDRAWCOIN = '10', // 10：提币
	SETASSETADD = '11', // 11：添加数字货币地址
	CHANGEASSETADD = '12', // 12：修改数字货币地址
	WITHDRAWCASH = '13', // 13：数字货币提现
	UNENABLEPHONEVERIFY = '14', // 14：关闭手机验证
	CHANGEEMAIL = '15', // 15：修改邮箱
	HANDLEOPENAPI = '16', // 16：操作OpenApi
	AUTH_UNBIND = '20', //关联账户解绑
	DELASSETADD = '21', // 21：删除地址
	OTCTRANSFER = '22', // 22：场外账户划转
	SECONDLOGIN = '23', // 23：二次登录
	FORGOTPWD = '24', // 24：找回密码
	LOGINPHONE = '25', // 25：手机登陆
	UNENABLEGOOGLEVERIFY = '26', // 26：关闭Google认证
	HANDLEGESTUREPWD = '27', // 27：操作手势密码
	HANDLEPAYMENT = '28', // 28：操作支付方式
	BINDWALLET = '29', // 29：绑定钱包
	BINDBANKCARD = '30', // 30：添加银行卡
	CHANGEBANKCARD = '31', // 31：修改银行卡
	TRANSFERLEGALTENDER = '32', // 32：法币提现
	ENABLEGOOGLEVERIFY = '33', // 33：开启Google认证
	INTERNALTRANSFER = '34', // 34：内部转账/站内直转
	MERCHANTBOND = '35', // 35：缴纳保证金
	C2CRELEASE = '36', // 36：C2C放币
	AUTHMERCHANTPAY = '101', // 101：授权商家支付
	RECEIVEREDBAG = '201', // 201：领取红包
	QCRLOGIN = '210', // 210：扫码登录
	LOGOUTACCOUNT = '301' //  301：注销账号
}
export enum Setting_Send_Email_Code {
	EMAILREGISTER = '1', // 1：邮箱注册
	BINDEMAIL = '2', // 2：绑定邮箱
	FINDPASSWORD = '3', // 3：找回密码
	EMAILLOGIN = '4', // 4：邮箱登录
	EMAILSECONDLOGIN = '9', // 9：二次登录
	ADDWITHDRAWADDREASS = '13', // 13：添加提现地址
	CHANGEEMAIL = '15', // 15：修改邮箱
	LOGINTIPS = '16', // 16：登录提醒
	WITHDRAWCASH = '17', // 17：数字货币提现
	OTHERLOGIN = '18', // 18：异常登录
	AUTH_UNBIND = '20', //关联账户解绑
	BUYCOINIEO = '21', // 21：IEO新币申购
	ACCOUNTTRAFER = '19', // 19：内部转账/站内直转
	ACCOUNTLOCK = '30', // 30：注销账号
	MERCHANTBOND = '40', // 40：缴纳保证金
	C2CRELEASE = '41', // 41：缴纳保证金
	EMAILLOGINFORQRCODE = '210' // 210：扫码登录-邮件
}

export enum StorageKeyEnum {
	traderInfo = 'TraderInfo',
	traderToken = 'TraderToken',
	userContractInfo = 'userContractInfo'
}

export enum IPublishPostMediaEnum {
	video = 'VIDEO',
	pic = 'PIC'
}
/**
 * @description 搜索tab
 */
export enum SearchTabsEnum {
	all = 'all', // 所有
	spot = 'spot', // 现货
	recharge = 'recharge', // 充值
	futures = 'futures', // 永续合约
	community = 'community', // 社区
	traders = 'traders', // 交易员
	functions = 'functions', // 功能
	notices = 'notices', // 公告
	questions = 'questions', // 问题
	stdFutures = 'stdFutures' // 标准合约
}
/**
 *  @description 合约计算 tab
 */
export enum calculationTypeEnum {
	income = 'income',
	tragetPrice = 'tragetPrice',
	liquidationPrice = 'liquidationPrice',
	canOpen = 'canOpen',
	openPrice = 'openPrice'
}

/**
 *  @description  合约 标准合约|永续合约 切换tab
 */
export enum contractTabTypeEnum {
	standardContract = 'standardContract',
	perpetualContract = 'perpetualContract',
	follow = 'follow'
}

/**
 *  @description  验证类型
 */
export enum verifyTypeEnum {
	google = 'google',
	email = 'email',
	phone = 'phone'
}

/**
 *  @description  适配类型
 */
export enum adaptiveTypeEnum {
	ph = 'ph',
	pd = 'pd',
	web = 'web'
}
