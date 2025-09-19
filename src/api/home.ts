import { post, get } from '@/utils/request'
import { exApiPrefix } from './index.ts'
/**
 * @description: 官网首页应用活动查询接口
 */
export const cmsAppData = (data?: object) => {
	return post('/get_cms_app_data', data, { baseURL: exApiPrefix })
}
/**
 * @description: 官网首页app下载链接
 */
export const versionV1 = (data?: object, num?: any) => {
	return get('/common/getVersionV1', data, {
		baseURL: exApiPrefix,
		headers: {
			'Build-CU': 0,
			'Platform-CU-Num': num
		}
	})
}
/**
 * @description: 热门
 */
export const symbolConfig = (data?: object) => {
	return post('/get_index_symbol_config', data, { baseURL: exApiPrefix })
}
/**
 * @description: 视频查询接口
 */
export const videoConfigList = (data?: object) => {
	return post('/common/get_video_config_list', data, { baseURL: exApiPrefix })
}
/**
 * @description: 职位详情查询接口
 */
export const jobConfigList = (data?: object) => {
	return post('/common/get_job_config_list', data, { baseURL: exApiPrefix })
}
/**
 * @description: 部门查询接口
 */
export const departmentConfigList = (data?: object) => {
	return post('/common/get_department_config_list', data, { baseURL: exApiPrefix })
}
/**
 * @description: 办公室枚举查询
 */
export const officeList = (data?: object) => {
	return get('/common/get_office_list', data, { baseURL: exApiPrefix })
}
/**
 * @description: 简历提交职位申请接口
 */
export const resumeSumbit = (data?: object) => {
	return post('/common/resume_sumbit', data, {
		baseURL: exApiPrefix,
		headers: {
			'Content-Type': 'multipart/form-data' // 指定 Content-Type
		}
	})
}
/**
 * @description: 用户赚取佣金查询接口
 */
export const userBonusAmount = (data?: object) => {
	return get('/common/get_user_bonus_amount', data, { baseURL: exApiPrefix })
}
/**
 * @description: 常见问题查询接口
 */
export const commonProblemList = (data?: object) => {
	return post('/common/get_common_problem_list', data, { baseURL: exApiPrefix })
}
/**
 * @description: 申请超级交易员
 */
export const forSuperTrader = (data?: object) => {
	return post('/common/apply_for_super_trader', data, { baseURL: exApiPrefix })
}
/**
 * @description: 帮助中心分类列表
 */
export const getArticleType = (data?: object) => {
	return post('/cms_article_type', data, { baseURL: exApiPrefix })
}
/**
 * @description: 帮助中心文章查询
 */
export const articleList = (data?: object) => {
	return post('/cms_article', data, { baseURL: exApiPrefix })
}
/**
 * @description: 帮助中心文章查询详情内容
 */
export const getArticleDetail = (data?: object) => {
	return post('/cms_article_by_id', data, { baseURL: exApiPrefix })
}
