import { post, get } from '@/utils/request'
import { exApiPrefix } from './index.ts'
/**
 * @description: 上传图片
 */
export const uploadImg = (data: any) => {
	return post('/common/upload_img', data, { baseURL: exApiPrefix })
}
/**
 * @description: 实名认证 kyc1
 */
export const authRealPersonal = (data?: any) => {
	return post('/user/v4/auth_realname', data, { baseURL: exApiPrefix })
}
/**
 * @description: 进行kyc2认证申请
 */
export const applyKyc2 = (data?: any) => {
	return post('/user/v4/auth_realname_kyc2', data, { baseURL: exApiPrefix })
}
/**
 * @description: 绑定邮箱
 */
export const bindUserEmail = (data?: any) => {
	return post('/user/email_bind_save', data, { baseURL: exApiPrefix })
}
/**
 * @description: 更新邮箱
 */
export const updateUserEmail = (data?: any) => {
	return post('/user/email_update', data, { baseURL: exApiPrefix })
}
/**
 * @description: 绑定手机号
 */
export const bindUserPhone = (data?: any) => {
	return post('/user/mobile_bind_save', data, { baseURL: exApiPrefix })
}
/**
 * @description: 更新手机号
 */
export const updateUserPhone = (data?: any) => {
	return post('/user/mobile_update', data, { baseURL: exApiPrefix })
}
/**
 * @description: 开启手机验证
 */
export const enableVerifyPhone = (data?: any) => {
	return post('/user/open_mobile_verify', data, { baseURL: exApiPrefix })
}
/**
 * @description: 关闭手机验证
 */
export const unEnableVerifyPhone = (data?: any) => {
	return post('/user/close_mobile_verify', data, { baseURL: exApiPrefix })
}
/**
 * @description: 注销账户前校验
 */
export const delVerification = (data?: any) => {
	return post('/cancellation/verification', data, { baseURL: exApiPrefix })
}
/**
 * @description: 注销账户
 */
export const deleteAccount = (data?: any) => {
	return post('/user/deleteAccount', data, { baseURL: exApiPrefix })
}
/**
 * @description: 登录历史
 */
export const getLoginHistory = (data?: any) => {
	return post('/security/login_history', data, { baseURL: exApiPrefix })
}
/**
 * @description: 设置历史
 */
export const getSettingHistory = (data?: any) => {
	return post('/security/setting_history', data, { baseURL: exApiPrefix })
}
/**
 * @description: 修改昵称
 */
export const updateNickName = (data: any) => {
	return post('/user/nickname_update', data, { baseURL: exApiPrefix })
}
/**
 * @description: 编辑签名
 */
export const updateSignature = (data: any) => {
	return post('/user/person_signature_update', data, { baseURL: exApiPrefix })
}

/**
 * @description: 系统热门标签查询
 */
export const listSystemTag = (data?: any) => {
	return post('/config/popularTags', data, { baseURL: exApiPrefix })
}

/**
 * @description: 会员标签创建
 */
export const createTag = (data?: any) => {
	return post('/config/addDefineTags', data, { baseURL: exApiPrefix })
}

/**
 * @description: 提交个人标识
 */
export const submitLabel = (data?: any) => {
	return post('/user/person_logo_update', data, { baseURL: exApiPrefix })
}

/**
 * @description: 自定义标签查询
 */
export const listDefineTag = (data?: any) => {
	return post('/config/getDefineTags', data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取默认头像
 */
export const getDefaultPictures = (data?: any) => {
	return post('/config/defaultPictures', data, { baseURL: exApiPrefix })
}
/**
 * @description: 设置头像
 */
export const updateAvatar = (data?: any) => {
	return post('/user/person_picture_update', data, { baseURL: exApiPrefix })
}
/**
 * @description: 设置通知偏好
 */
export const updateNotify = (data?: any) => {
	return post('/user/saveNotifySet', data, { baseURL: exApiPrefix })
}
/**
 * @description: 获取通知偏好
 */
export const getNotifySets = (data?: any) => {
	return get('/user/getNotifySets', data, { baseURL: exApiPrefix })
}
/**
 * @description: 通知语言偏好设置
 */
export const setNotifyLang = (data?: any) => {
	return post('/user/saveNotifyLang', data, { baseURL: exApiPrefix })
}
/**
 * @description: 设置红绿
 */
export const updateRiseColor = (data?: any) => {
	return post('/user/saveRiseFallColor', data, { baseURL: exApiPrefix })
}
/**
 * @description: 设置K线时间
 */
export const updateKlineTime = (data?: any) => {
	return post('/user/saveKlineTime', data, { baseURL: exApiPrefix })
}
/**
 * @description: 修改密码
 */
export const changePassword = (data?: any) => {
	return post('/user/password_update', data, { baseURL: exApiPrefix })
}
/**
 * @description: 校验旧密码
 */
export const checkOldPassword = (data?: any) => {
	return post('/user/check_old_password', data, { baseURL: exApiPrefix })
}
/**
 * @description: 查询用户偏好设置
 */
export const getPreferencesSet = (data?: any) => {
	return post('/user/getPreferencesSet', data, { baseURL: exApiPrefix })
}
