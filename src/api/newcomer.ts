import { post, get } from '@/utils/request'

export const newComerPrefix = `${import.meta.env.VITE_API_HOST}/fe-ex-api`

// 获取活动详情
export const getActivityInfo = (activityId: string, data?: any) => {
	return get(`/v1/activity/${activityId}`, data, { baseURL: newComerPrefix })
}

// 活动报名
export const activityApply = (activityId: string, data?: any) => {
	return post(`/v1/activity/${activityId}`, data, { baseURL: newComerPrefix })
}

// 活动任务列表
export const getTaskList = (activityId: string, data?: any) => {
	return get(`/v1/activity/task_list?activityId=${activityId}`, data, { baseURL: newComerPrefix })
}

// kol活动任务列表
export const getKolTaskList = (data?: any) => {
	return get(`/v1/activity/kol/taskList`, data, { baseURL: newComerPrefix })
}

// 获取KOL活动体验金列表
export const getCouponList = (data?: any) => {
	return post(`/record/kol_coupon_card_list`, data, { baseURL: newComerPrefix })
}

// 获取KOL活动体验金列表
export const receiveCoupon = (data?: any) => {
	return post(`/record/receive_kol_exp_coupon`, data, { baseURL: newComerPrefix })
}

// kol更新任务状态以及现货派发
export const updateTaskReward = (data?: any) => {
	return post(`/v1/activity/kol/updateTaskReward`, data, { baseURL: newComerPrefix })
}
