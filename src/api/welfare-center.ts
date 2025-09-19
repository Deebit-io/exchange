import { post } from '@/utils/request'
export const exApiPrefix = `${import.meta.env.VITE_API_HOST}/fe-ex-api`

export const getRewardsUserList = () => {
	return post(`/welfare/user_polling_list`, null, { baseURL: exApiPrefix })
}

export const postReceiveCoupon = (data: any) => {
	return post(`/welfare/receive_coupon`, data, { baseURL: exApiPrefix })
}

export const postNewbieTaskList = () => {
	return post(`/welfare/newbie_task_list`, null, { baseURL: exApiPrefix })
}

export const postRechargeTaskList = () => {
	return post(`/welfare/recharge_task_list`, null, { baseURL: exApiPrefix })
}
