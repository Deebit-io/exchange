import { post, get } from '@/utils/request'
import { exApiPrefix, prodApi } from './index.ts'

/**
 * @description: 获取验证初始化信息
 */
export const tartCaptcha = (data?: any) => {
	return post('/common/tartCaptcha', data, { baseURL: exApiPrefix })
}

/**
 * @description: 效验登录
 */
export const getLoginInInfo = (data?: any) => {
	return post(`/v6/user/login_in`, data, { baseURL: exApiPrefix })
}

/**
 * @description: 发送邮箱验证码
 */
export const sendEmailVerifyCode = (data?: any) => {
	return post(`/v4/common/emailValidCode`, data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取手机验证码
 */
export const getSMSAuthCode = (data?: any) => {
	return post('/v4/common/smsValidCode', data, { baseURL: exApiPrefix })
}

/**
 * @description: 验证码确认登录
 */
export const confirmCodeLoginIn = (data?: any) => {
	return post(`/user/confirm_login`, data, { baseURL: exApiPrefix })
}

// 获取用户信息
export const getAccountInfo = (data?: any, token?: any) => {
	return post(`/common/user_info`, data, {
		baseURL: exApiPrefix,
		headers: { 'Exchange-Token': token }
	})
}

/**
 * @description: 获取国家信息
 */
export const getCountryInfo = (data?: any, token?: string) => {
	return get('/common/get_country_info', data, {
		baseURL: exApiPrefix,
		headers: {
			'Exchange-Token': `${token}`
		}
	})
}

/**
 * @description: 退出登录
 */
export const loginOut = (data?: any) => {
	return post('/user/login_out', data, { baseURL: exApiPrefix })
}
/**
 * @description: 注册获取注册验证码
 */
export const userRegisterOne = (data?: any) => {
	return post('/user/register', data, { baseURL: exApiPrefix })
}
/**
 * @description: 注册获取注册验证码
 */
export const userRegisterTwo = (data?: any) => {
	return post('/user/valid_code', data, { baseURL: exApiPrefix })
}
/**
 * @description: 注册获取注册验证码
 */
export const userRegisterThree = (data?: any) => {
	return post('/user/confirm_pwd', data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取配置状态
 */
export const getAppConfig = (data?: any) => {
	return post('/noAuth/config', data)
}
/**
 * @description: 重置密码校验账号
 */
export const resetPasswordRegAccount = (data?: any) => {
	return post('/user/reset_password_step_one', data, { baseURL: exApiPrefix })
}
/**
 * @description: 重置密码
 */
export const resetPasswordRegAccountTwo = (data) => {
	return post('/user/reset_password_step_two', data, { baseURL: exApiPrefix })
}
/**
 * @description: 重置密码
 */
export const resetPasswordRegAccountThree = (data) => {
	return post('/user/reset_password_step_three', data, { baseURL: exApiPrefix })
}

/**
 * @description: 是否已经关联三方账户
 */
export const userAuthIsAuth = (data: any) => {
	return post('/user_auth/isAuth', data, { baseURL: exApiPrefix })
}

/**
 * @description: 三方用户换绑
 */
export const userAuthUnbind = (data: any) => {
	return post('/user_auth/unbind', data, { baseURL: exApiPrefix })
}

/**
 * @description: 三方用户绑定
 */
export const userAuthBind = (data: any) => {
	return post('/user_auth/bind', data, { baseURL: exApiPrefix })
}

/**
 * @description: 三方用户绑定信息
 */
export const userAuthBindInfo = (data: any) => {
	return post('/user_auth/bindInfo', data, { baseURL: exApiPrefix })
}

/**
 * @description: 通过IP获取区号 /user/getDialingCode
 */
export const getDialingCode = () => {
	return get('/user/getDialingCode', {}, { baseURL: exApiPrefix })
}

/**
 * @description: 获取登陆二维码
 */
export const getLoginQrcode = () => {
	return post('/get_login_qrcode_id', {}, { baseURL: exApiPrefix })
}

/**
 * @description: 获取登陆二维码状态
 */
export const getLoginQrcodeStatus = (data: any) => {
	return post('/get_login_qrcode_status', data, { baseURL: exApiPrefix })
}

/**
 * @description: 确认扫码
 */
export const confirmScanLogin = (data: any) => {
	return post('/user/confirm_scan_login', data, { baseURL: exApiPrefix })
}

/**
 * @description: 邀请链接点击数
 */
export const postInviteLink = (data: any) => {
	return post('/exchange/click', data, { baseURL: prodApi })
}
