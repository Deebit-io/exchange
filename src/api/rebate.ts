import { post } from '@/utils/request'
import { exApiPrefix } from './index.ts'
/**
 * @description: 经纪人概要信息
 */
export const getAgentInfo = () => {
	return post('/common/getAgentInfo', '', { baseURL: exApiPrefix })
}

/**
 * @description: 经纪人概要信息
 */
export const getNewAgentInfo = () => {
	return post('/agent/new/getAgentInfo', '', { baseURL: exApiPrefix })
}

/**
 * @description: 登录用户信息
 */
export const getRebateUserInfo = () => {
	return post('/common/user_info', '', { baseURL: exApiPrefix })
}

/**
 * @description: 获取邀请用户列表
 */
export const getInviteUserList = (data?) => {
	return post('/agent/new/user_list', data, { baseURL: exApiPrefix })
}

/**
 * @description: 跟单分润记录
 */
export const getFollowProfitRecord = (data?) => {
	return post('/co/agent/follow_profit_record', data, { baseURL: exApiPrefix })
}

/**
 * @description: 手续费返佣明细
 */
export const getBonusRecordDetail = (data?) => {
	return post('/agent/new/bonus_record_detail', data, { baseURL: exApiPrefix })
}

/**
 * @description: 查询用户合约经纪人状态
 */
export const getUserRoleStatus = (data?) => {
	return post('/common/public', data, { baseURL: exApiPrefix })
}
