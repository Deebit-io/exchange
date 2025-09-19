import { post } from '@/utils/request'
export const exApiPrefix = `${import.meta.env.VITE_API_HOST}/fe-ex-api`
/**
 * @description: 获取wiki列表
 */
export const wikiList = (data?: any) => {
	return post('/kai/cms_article', data, { baseURL: exApiPrefix })
}
