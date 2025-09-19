import axios from './axios.ts'
import type { AxiosRequestConfig } from 'axios'
export interface ResponseData<T> {
	body: T
	code: string
	message: string
	success: boolean
}

// get默认请求
export function get<T = any>(
	apiUrl: string,
	params?: any,
	config?: AxiosRequestConfig
): Promise<T> {
	const paramsData = params || {}
	return axios.get(apiUrl, { params: paramsData, ...config })
}

// post默认请求
export function post<T = any>(
	apiUrl: string,
	params?: any,
	config?: AxiosRequestConfig
): Promise<T> {
	const paramsData = params || {}
	return axios.post(apiUrl, paramsData, config)
}

export function put<T = any>(
	apiUrl: string,
	params?: any,
	config?: AxiosRequestConfig
): Promise<T> {
	const paramsData = params || {}
	return axios.put(apiUrl, paramsData, config)
}

export function del<T = any>(apiUrl: string, params?: any): Promise<T> {
	const paramsData = params || {}
	return axios.delete(apiUrl, paramsData)
}
