import axios from 'axios'
import { useUserStore } from '@/store/modules/user/index.ts'
// import { app } from '../main'
import { generateUUID, getUTC8TimeString } from '@/utils/index'
import { IErrorCodeEnum } from '@/enums'
import { LocalLanguageEnum } from '@/enums/user-enum.ts'
import MD5 from './md5.js'
// import { customMessage } from '@/utils/setupNavieUi.ts'
// import { app } from '@/main.ts'
import router from '@/router/index.ts'

const platform = 'web'
const uuid = generateUUID()

const localLang = localStorage.getItem('language')
const headers = {
	'Content-Type': 'application/json',
	exChainupBundleVersion: '4550',
	'SysVersion-CU': '',
	'SysSDK-CU': '',
	'Channel-CU': platform,
	'Mobile-Model-CU': '',
	'UUID-CU': uuid,
	'Platform-CU': platform,
	'Network-CU': '',
	'exchange-client': platform,
	appChannel: platform,
	appNetwork: '',
	timezone: getUTC8TimeString(),
	osName: platform,
	os: platform,
	osVersion: '',
	platform,
	device: uuid,
	clientType: platform,
	language: localLang || LocalLanguageEnum.enUs,
	appAcceptLanguage: localLang || LocalLanguageEnum.enUs,
	'exchange-language': localLang || LocalLanguageEnum.enUs
}

// create an axios instance
const service = axios.create({
	baseURL: import.meta.env.VITE_API_HOST,
	timeout: 60000,
	headers
})

export const changeHeaderLang = (key: string) => {
	const newHeader = {
		language: key,
		appAcceptLanguage: key,
		'exchange-language': key
	}

	changeHeaders(newHeader)
}

const changeHeaders = (newHeaders) => {
	service.defaults.headers = {
		...headers,
		...newHeaders
	}
}

service.interceptors.request.use(
	(config) => {
		config.headers = {
			...headers,
			...config.headers
		}
		const userStore = useUserStore()
		// 强制判断如果config.data 没有则强制指定为 {} 空对象
		if (!config.data) {
			config.data = {}
		}
		// 处理掉请求参数中的 null undefined
		Object.entries(config.data).forEach(([key, value]) => {
			if (value == null || Number.isNaN(value)) {
				delete config.data[key]
			}
		})
		if (userStore.isLogin) {
			//判断是否登录，如果已登录，则每个http header都加上token
			config.headers['Exchange-Token'] = userStore.loginToken
		}
		handleAddCommonProp(config.data)

		return config //赋值完后把config返回回去
	},
	(error) => {
		// 请求错误后把我们的error返回回去
		return Promise.reject(error)
	}
)

// 添加公用字段
const handleAddCommonProp = (data: any) => {
	data.time = `${+new Date()}`

	const keyValuesArr: Array<string> = []
	Object.keys(data)
		.filter((key) => !['file', 'sign'].includes(key))
		.sort()
		.forEach((key) => {
			if (typeof data[key] === 'object') {
				keyValuesArr.push(`${key}${JSON.stringify(data[key])}`)
			} else {
				keyValuesArr.push(`${key}${data[key]}`)
			}
		})
	keyValuesArr.push(`jiaoyisuo@2017`)

	data.sign = MD5(keyValuesArr.join('')).toString()
}

// 响应拦截器，内部根据返回值，重新组装，统一管理。
service.interceptors.response.use(
	(res) => {
		if (res.config.headers['Upload-Request']) {
			// 处理 put 上传响应
			return res.data
		}
		const userStore = useUserStore()
		if (res.data.code !== IErrorCodeEnum.successCode) {
			if (res.data.code === IErrorCodeEnum.invalidToken) {
				const userStore = useUserStore()
				userStore.clearInfo()
				// 保存跳转登录之前的路径
				setTimeout(() => {
					router.router.replace('/login')
				}, 1000)
			} else if (res.data.code === '10002') {
				// token无效，跳转登录；清除用户数据
				userStore.$reset()
				router.router.replace('/login')
			}
			if (res.data.message || res.data.msg) {
				const msg = res.data.message || res.data.msg
				// const message = app.config.globalProperties[customMessage]
				let config = {} as any
				try {
					config = JSON.parse(res.config?.data)
				} catch (error) {
					console.log(error)
				}
				if (!(config.hideMsg || res.config.url?.includes('cms_article_by_id'))) {
					window.$message?.error(msg)
				} else {
					// 不需要提示的错误
				}
			}
			return Promise.reject(res.data)
		}

		if (res.data.data == null) {
			res.data.data = {}
		}

		return res.data.data
	},
	(error) => {
		const userStore = useUserStore()
		if (error?.response?.status === 401) {
			// 跳转登录；清除用户数据
			userStore.$reset()
			router.router.replace('/login')
		}
	}
)

export default service
