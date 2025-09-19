import { get } from '@/utils/request'
import { exApiPrefix } from './index.ts'
/**
 * @description: 查询当前进行的活动详情
 */
export const inviteInfo = () => {
	return get('/v1/invite/info', '', { baseURL: exApiPrefix })
}

/**
 * @description: 榜单总奖励
 */
export const sumTopRule = (id: string | number) => {
	return get('/v1/invite/sumTopRule', { id }, { baseURL: exApiPrefix })
}

/**
 * @description: 我的任务详情
 */
export const activityTask = (id: string | number) => {
	return get('/v1/invite/activityTask', { id }, { baseURL: exApiPrefix })
}

/**
 * @description: top100榜单列表
 */
export const topList = (data: any) => {
	return get('/v1/invite/topList', data, { baseURL: exApiPrefix })
}

/**
 * @description: 邀请跑马灯
 */
export const horseRaceLamp = () => {
	return get('/v1/invite/horseRaceLamp', {}, { baseURL: exApiPrefix })
}

/**
 * @description: 领取活动奖励
 */
export const receiveReward = (data?) => {
	return get('/v1/invite/receive', data, { baseURL: exApiPrefix })
}
