import { post } from '@/utils/request'
import { exApiPrefix, coApiPrefix } from './index.ts'

/**
 * @description: 用户登录
 */
export const login = (data?: any) => {
	return post('/noAuth/member/login', data)
}
/**
 * @description: 退出登录
 */
export const loginOut = (data?: any, token?: string) => {
	return post('/user/login_out', data, {
		baseURL: exApiPrefix,
		headers: {
			'Exchange-Token': `${token}`
		}
	})
}

/**
 * @description: 用户注册
 */
export const register = (data?: any) => {
	return post('/noAuth/member/registerAndLogin', data)
}

/**
 * @description: 获取会员信息
 */
export const getMemberInfo = (data?: any) => {
	return post('/member/memberInfo', data)
}
/**
 * @description: 获取资产信息
 */
export const getAccountBalance = (data?: any) => {
	return post('/finance/v4/account_balance', data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取资产信息
 */
export const getAssetsList = (data?: any) => {
	return post('/position/get_assets_list', data, { baseURL: coApiPrefix })
}

/**
 * @description: 获取个人资料
 */
export const getOwnInfo = (data?: any) => {
	return post('/member', data)
}
/**
 * @description: 邮箱验证
 */
export const regEmailChkInfo = (data?: any) => {
	return post('/user/reg_email_chk_info', data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取邮箱验证码
 */
export const getEmailCode = (data?: any) => {
	return post('/v4/common/emailValidCode', data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取手机验证码
 */
export const getSMSAuthCode = (data?: any) => {
	return post('/v4/common/smsValidCode', data, { baseURL: exApiPrefix })
}
/**
 * @description: 注册校验邮箱验证码
 */
export const regEmailConfirm = (data?: any) => {
	return post('/user/reg_email_confirm', data, { baseURL: exApiPrefix })
}

/**
 * @description: 我的投资组合
 */
export const inviteList = (data?: any) => {
	return post('/member/invite/pageList', data)
}
/**
 * @description: 帮助中心
 */
export const helpCenter = (data?: any) => {
	return post('/noAuth/member/helpCenter', data)
}

/**
 * @description: 修改资料
 */
export const updateInfo = (data?: any) => {
	return post('/member/update', data)
}

/**
 * @description: 邀请信息
 */
export const inviteInfo = (data?: any) => {
	return post('/member/invite', data)
}

/**
 * @description: ⽤户配置(保证⾦模式/杠杆/交易喜好)
 */
export const userConfig = (data?: any) => {
	return post('/user/get_user_config', data, { baseURL: coApiPrefix })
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
 * @description: 开通Google验证码
 */
export const getGoogleAuthKey = (data?: any) => {
	return post('/user/toopen_google_authenticator', data, { baseURL: exApiPrefix })
}
/**
 * @description: 验证Google验证码
 */
export const verifyGoogleCode = (data?: any) => {
	return post('/user/google_verify', data, { baseURL: exApiPrefix })
}
/**
 * @description: 关闭GOOGLE验证
 */
export const unEnableVerifyGoogle = (data?: any) => {
	return post('/user/close_google_verify', data, { baseURL: exApiPrefix })
}

/**
 * @description: 实名认证
 */
export const authRealPersonal = (data?: any) => {
	return post('/user/v4/auth_realname', data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取角色
 */
export const iskol = (data?: any) => {
	return post('/v2/user/isKol', data, { baseURL: exApiPrefix })
}
// 赠金券列表
export const getCouponList = (data?: any) => {
	return post(`/record/coupon_card_list`, data, { baseURL: exApiPrefix })
}

//领取体验金
export const getTrialMoney = (data?: any) => {
	return post(`/record/receive_exp_coupon`, data, { baseURL: exApiPrefix })
}
/**
 * @description: 是否完成新手引导
 */
export const newGuide = (data?: any) => {
	return post('/user/new_guide', data, { baseURL: exApiPrefix })
}
/**
 * @description: 是否完成新手引导C2C
 */
export const newGuideC2C = (data?: any) => {
	return post('/user/new_guide/v2', data, { baseURL: exApiPrefix })
}
/**
 * @description: 完成新手引导
 */
export const completeNewGuide = (data?: any) => {
	return post('/user/complete_new_guide', data, { baseURL: exApiPrefix })
}
// 机构认证
export const agencyAuthModify = (data?: any) => {
	return post('/api/user/levelType/auth/modify', data, { baseURL: exApiPrefix })
}
// 查询机构认证
export const getAgencyAuthModify = (data?: any) => {
	return post('/api/user/levelType/auth/detail', data, { baseURL: exApiPrefix })
}
// 提交简历
export const submitResumeModify = (data?: any) => {
	return post('/api/user/resume/modify', data, { baseURL: exApiPrefix })
}
// 查询简历
export const getResumeDetail = (data?: any) => {
	return post('/api/user/resume/detail', data, { baseURL: exApiPrefix })
}
export const translateResumeDetail = (data?: any) => {
	return post('/api/user/resume/translate', data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取kyc用户认证信息
 */
export const getKycInfo = (data?: any) => {
	return post('/common/user_realname_info', data, { baseURL: exApiPrefix })
}
