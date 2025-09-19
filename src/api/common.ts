import { post } from '@/utils/request'
import { exApiPrefix } from './index.ts'
/**
 * @description: 公共信息
 */
export const getPublicInfo = () => {
	return post('/common/public_info_market', '', { baseURL: exApiPrefix })
}

/**
 * @description: 文件上传
 */
export const uploadFileInfo = (data) => {
	return post('/common/upload_file', data, {
		baseURL: exApiPrefix,
		headers: {
			'Content-Type': 'multipart/form-data' // 指定 Content-Type
		}
	})
}
/**
 * @description: 获取所有币的icon列表
 */
export const getCommonPublicCoin = (data?: any) => {
	return post('/common/get_coin_url', data, {
		baseURL: exApiPrefix
	})
}
/**
 * @description: common info
 */
export const publicInfoLan = (data?: any) => {
	return post('/common/public_info', data, { baseURL: exApiPrefix })
}
/**
 * @description: Reservation Data
 */
export const publicReserve = (data?: any) => {
	return post('/common/getReserveFund', data, { baseURL: exApiPrefix })
}
/**
 * @description: Get Reservation Time
 */
export const publicReserveTime = (data?: any) => {
	return post('/common/getReserveFundTime', data, { baseURL: exApiPrefix })
}
/**
 * @description: 通用翻译接口
 */
export const commonTranslate = (data?: any) => {
	return post('/common/translate', data, { baseURL: exApiPrefix })
}
