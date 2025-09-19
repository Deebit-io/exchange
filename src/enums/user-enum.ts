export enum LocalLanguageEnum {
	zhCn = 'zh_cn',
	enUs = 'en_US',
	elGr = 'el_GR'
}

export enum UserVerifyType {
	email = '3',
	phone = '2',
	google = '1'
}
export enum Setting_Send_Code {
	REGISTERPHONE = '1', // 1：手机号码注册
	BINDPHONE = '2', // 2：绑定手机号码
	CHANGEPHONEOLD = '3', // 3：更换手机，原手机号验证
	BINDEMAIL = '4', // 4：绑定邮箱
	CHANGEPWD = '5', // 5：修改登录密码
	SETAMOUNTPWD = '6', // 6：设置资金密码
	CHANGEAMOUNTPWD = '7', // 7：修改资金密码
	SETTRANSFERVERIFY = '8', // 8：设置交易验证
	// CHANGEPWD = '9', // 9：修改密码
	WITHDRAWCOIN = '10', // 10：提币
	SETASSETADD = '11', // 11：添加数字货币地址
	CHANGEASSETADD = '12', // 12：修改数字货币地址
	WITHDRAWCASH = '13', // 13：数字货币提现
	UNENABLEPHONEVERIFY = '14', // 14：关闭手机验证
	CHANGEEMAIL = '15', // 15：修改邮箱
	HANDLEOPENAPI = '16', // 16：操作OpenApi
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
	BUYCOINIEO = '21', // 21：IEO新币申购
	ACCOUNTTRAFER = '19', // 19：内部转账/站内直转
	ACCOUNTLOCK = '30', // 30：注销账号
	EMAILLOGINFORQRCODE = '210' // 210：扫码登录-邮件
}
export enum USERLEVER {
	kol = 4 // 网红角色
}
