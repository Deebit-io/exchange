import { post, get } from '@/utils/request'

// /fe-ex-api 现货
export const exApiPrefix = `${import.meta.env.VITE_API_HOST}/fe-ex-api`
// /fe-co-api 永续合约
export const coApiPrefix = `${import.meta.env.VITE_API_HOST}/fe-co-api`
// /fe-sdd-api 标准合约
export const coSddApiPrefix = `${import.meta.env.VITE_API_HOST}/fe-sdd-api`
export const coWsPrefix = `${import.meta.env.VITE_API_HOST}/liquidity-market`
export const stdWsPrefix = `${import.meta.env.VITE_API_HOST}/sdd-ws`
export const perWsPrefix = `${import.meta.env.VITE_API_HOST}/co-ws`
export const prodApi = `${import.meta.env.VITE_BASE_AGENT_API}/prod-api/`
/**
 * @description: 推荐币种
 */
export const getRecommendCoin = (data?: any) => {
	return post('/common/recommend_coin', data, { baseURL: exApiPrefix })
}
/**
 * @description: 热门交易
 */
export const getHotTrades = (data?: any) => {
	return post('/search/getHotTrades', data, { baseURL: exApiPrefix })
}

/**
 * @description: 获取热交易配置项
 */
export const getSearchConfig = (data?: any) => {
	return post('/search/v2/recommend', data, { baseURL: exApiPrefix })
}

// 获取公共数据 【合约列表】
export const perpetuaContractList = (data?: any) => {
	return post(`/common/public_info`, data, { baseURL: coApiPrefix })
}
// 获取公共数据 【合约列表】
export const standardContractList = (data?: any) => {
	return post(`/common/public_info`, data, { baseURL: coSddApiPrefix })
}

/**
 * @description: 公共查询下拉
 */
export const getPrompt = (data?: any) => {
	return post('/search/prompt', data, { baseURL: exApiPrefix })
}

/**
 * @description: 查询所有
 */
export const searchAll = (data?: any) => {
	return post('/search/v2/submit', data, { baseURL: exApiPrefix })
}
/**
 * @description: 热门搜索
 */
export const getHotWords = (data?: any) => {
	return post('/search/hotwords', data, { baseURL: exApiPrefix })
}
/**
 * @description: 搜索现货
 */
export const searchMarkets = (data?: any) => {
	return post('/search/markets', data, { baseURL: exApiPrefix })
}
/**
 * @description: 搜索合约
 */
export const searchFutures = (data?: any) => {
	return post('/search/futures', data, { baseURL: exApiPrefix })
}
/**
 * @description: 搜索社区
 */
export const searchTopics = (data?: any) => {
	return post('/search/topics', data, { baseURL: exApiPrefix })
}
/**
 * @description: 搜索交易员
 */
export const searchTraders = (data?: any) => {
	return post('/search/traders', data, { baseURL: exApiPrefix })
}
/**
 * @description: 搜索功能
 */
export const searchFunctions = (data?: any) => {
	return post('/search/functions', data, {
		baseURL: exApiPrefix,
		headers: {
			'Platform-CU': 'WEB'
		}
	})
}
/**
 * @description: 文档地址集
 */
export const getDisplayLinks = (data?: any) => {
	return post('/config/displayLinks', data, { baseURL: exApiPrefix })
}
/**
 * @description: 广告
 */
export const getBannerList = (data?: any) => {
	return post('/common/cmsAdvertListNew', data, { baseURL: exApiPrefix })
}

// 公共 reCaptcha id
export const getGoogleReCaptchaId = (data?: any) => {
	return post('/common/getReCaptchaId', data, { baseURL: exApiPrefix })
}

// 获取币种信息
export const generateCoinMarketInfo = (data?: any) => {
	return get(`/common/generateCoinMarketInfo`, data, { baseURL: coApiPrefix })
}
// 获取币种信息
export const coinMarketInfo = (coin: string, data?: any) => {
	// 调用coin_market_info接口前先调用generateCoinMarketInfo接口生成币种信息
	return generateCoinMarketInfo({ coinSymbol: coin }).then(() =>
		get(`/common/coin_market_info/${coin}`, data, { baseURL: coApiPrefix })
	)
}
//  Get All Blogs
export const getBlogs = (data?: any) => {
	return post('/cms_article', data, { baseURL: exApiPrefix })
}
// Get Blog Detail
export const getBlog = (data?: any) => {
	return post('/cms_article_by_id', data, { baseURL: exApiPrefix })
}
export const getCategories = (data?: any) => {
	return post('/cms_article_type', data, { baseURL: exApiPrefix })
}
export const seoPage = (data?: any) => {
	return post('/seo/page', data, { baseURL: exApiPrefix })
}

// 获取zendesk JWT
export const getZendeskJwt = (data?: any) => {
	return get('/zendesk/jwt', data, { baseURL: exApiPrefix })
}

// 渠道验证
export const postChannel = (data?: any) => {
	return post('/channel/check', data, { baseURL: exApiPrefix })
}
