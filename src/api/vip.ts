import { post } from '@/utils/request'
import { exApiPrefix } from './index.ts'
/**
 * @description: VIP配置查询
 */
export const getVipConfig = (data?: object) => {
	return post('/common/vip_config', data, { baseURL: exApiPrefix })
}
/**
 * @description: VIP等级查询
 */
export const getVipInfo = (data?: object) => {
	return post('/common/user_vip_info', data, { baseURL: exApiPrefix })
}
/**
 * @description: VIP配置充值提现
 */
export const vipChain = (data?: object) => {
	return post('/common/vip_chain', data, { baseURL: exApiPrefix })
}
