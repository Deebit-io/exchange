import { exApiPrefix } from './index'
import { post } from '@/utils/request'

// 查看api
export const getOpenApiOne = (data: object) => {
	return post(`/openapi/open_api_one`, data, { baseURL: exApiPrefix })
}
// 添加api
export const createOpenApiOne = (data: object) => {
	return post(`/openapi/create_open_api`, data, { baseURL: exApiPrefix })
}
// 修改api
export const updateOpenApiOne = (data: object) => {
	return post(`/openapi/update_open_api`, data, { baseURL: exApiPrefix })
}
// 获取api列表
export const getMyApiList = (data: object) => {
	return post(`/openapi/my_api_list`, data, { baseURL: exApiPrefix })
}
// 删除api
export const deleteOpenApi = (data: object) => {
	return post(`/openapi/delete_open_api`, data, { baseURL: exApiPrefix })
}
