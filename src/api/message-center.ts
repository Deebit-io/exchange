import { post, get } from '@/utils/request'
import { exApiPrefix } from './index.ts'

/**
 * @description: 获取公告或者活动列表
 */
export const noticeInfoList = (data?: any) => {
	return post('/notice/notice_info_list', data, { baseURL: exApiPrefix })
}

/**
 * @description: 获取公告或者活动详情
 */
export const noticeInfoDetail = (data?: any) => {
	return post('/notice/notice_info', data, { baseURL: exApiPrefix })
}

/**
 * @description: 获取系统消息类型
 */
export const userMessageType = (data?: any) => {
	return post('/message/user_message_types', data, { baseURL: exApiPrefix })
}

/**
 * @description: 获取用户消息列表
 */
export const userMessage = (data?: any) => {
	return post('/message/user_message', data, { baseURL: exApiPrefix })
}

/**
 * @description: 更新用户消息状态
 */
export const updateMessageStatus = (data?: any) => {
	return post('/message/message_update_status', data, { baseURL: exApiPrefix })
}

/**
 * @description: 删除用户消息
 */
export const deleteUserMessage = (data?: any) => {
	return post('/message/message_del', data, { baseURL: exApiPrefix })
}

/**
 * @description: 获取未读消息数量
 */
export const getNoReadMessageCount = (data?: any) => {
	return post('/message/get_no_read_message_count', data, { baseURL: exApiPrefix })
}

/**
 * @description: 获取用户消息类型
 */
export const messageObtain = (data?: any) => {
	return get('/message/type/obtain', data, {
		baseURL: exApiPrefix,
		headers: { 'exchange-language': localStorage.getItem('language') }
	})
}
/**
 * @description: 获取消息列表
 * @param {Object} data 请求参数
 * @param {Number} data.page 页码
 * @param {Number} data.pageSize 每页条数
 * @param {Number} data.tid 消息类型
 */
export const messageList = (data?: any) => {
	return post('/message/v2/page/query', data, { baseURL: exApiPrefix })
}
