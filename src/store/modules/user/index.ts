import { defineStore } from 'pinia'
import { userConfig, loginOut, iskol, newGuide, completeNewGuide, getKycInfo } from '@/api/user'
import { messageObtain } from '@/api/message-center.ts'
import routerConfig from '@/router'
import { getAccountInfo } from '@/api/login.ts'
import { getItem, removeItem, setItem } from '@/utils/storage.ts'
import { StorageKeyEnum } from '@/enums'
import { isKol } from '@/api/assets.ts'
import { IdentityAuditStatus_Enum } from '@/enums/setting'
import { getZendeskJwt } from '@/api'

export interface IUserState {
	loginToken: string // 用户 token
	isLogin: boolean // 是否登录
}

export interface userKycInfo {
	authLevel: number // kyc认证等级 0:未认证 2:kyc1 3:kyc2
	authStatus: number // kyc1 认证状态 0、未审核，1、通过，2、未通过 3未认证
	kycStatus: number // kyc2 认证状态 0、未审核，1、通过，2、未通过 3未认证
	withdrawMaxDay: number // kyc1级每日认证最大提现额度USDT
	withdrawMaxDayKyc2: number //kyc2级每日认证最大提现额度USDT
	withdrawMaxDayNoAuth: number // 未认证每日最大提现额度USDT
	realName?: string // 姓名
	countryEnglishName?: string // 国家英文名
	certificateType?: number // 证件类型
	certificateNumber?: string // 证件号码
	authTime?: number // 认证时间
}

export const useUserStore = defineStore('app-user', {
	state: () => ({
		loginToken: getItem(StorageKeyEnum.traderToken) || '',
		isLogin: !!getItem(StorageKeyEnum.traderToken),
		redirectUrl: '',
		traderInfo: getItem(StorageKeyEnum.traderInfo) || {},
		tradeMessageAlarmList: [],
		userConfig: {}, // 用户配置
		isTrader: false,
		eyeStatus: false,
		kycInfo: {} as userKycInfo,
		isModal: false // 首页弹窗
	}),
	actions: {
		setEyeStatus() {
			this.eyeStatus = !this.eyeStatus
		},
		// 消息提醒列表
		async getMessageAlarmList() {
			await messageObtain().then((res) => {
				if (res.records?.length) {
					this.tradeMessageAlarmList = res.records
				}
			})
		},
		setIsLogin(isLogin: boolean) {
			this.isLogin = isLogin
			// 如果登录成功，则不在显示弹窗
			this.isModal = false
		},
		setIsTrader(isKol: boolean) {
			this.isTrader = isKol
		},
		setLoginToken(token: string) {
			this.loginToken = token
			setItem(StorageKeyEnum.traderToken, token)
		},
		//设置重定向路径
		setRedirectUrl(path: string) {
			this.redirectUrl = path
		},
		reset() {
			this.setIsLogin(false)
			this.setLoginToken('')
			removeItem(StorageKeyEnum.traderInfo)
			removeItem('showRickSet')
			this.traderInfo = {}
			// routerConfig.router.replace('/login')
		},
		async getIsTrader() {
			const isTrader = await isKol()
			this.setIsTrader(!!isTrader?.count)
		},
		async login() {
			this.setIsLogin(true)
			// 获取用户信息
			this.traderInfo = await getAccountInfo()
			setItem(StorageKeyEnum.traderInfo, this.traderInfo)

			// 可能有需要重定向的需求
			const searchParams = new URLSearchParams(location.search)
			const searchRedirectUrl =
				searchParams.get('redirect_url') && window.atob(searchParams.get('redirect_url') || '')
			if (searchRedirectUrl) {
				location.href = searchRedirectUrl
				return
			}
			if (this.redirectUrl) {
				// void routerConfig.router.replace(this.redirectUrl)
				setTimeout(() => {
					location.href = this.redirectUrl
				}, 0)
				return
			}
			routerConfig.router.push('/')
		},
		// 更新用户信息
		async updateUserInfo() {
			this.traderInfo = await getAccountInfo()
			setItem(StorageKeyEnum.traderInfo, this.traderInfo)
			window.gtag('set', {
				user_id: this.traderInfo.id
			})
			getZendeskJwt().then((res) => {
				window.zE(
					'messenger',
					'loginUser',
					function jwtCallback(callback: any) {
						// console.log('🚀 ~ res.jwtToken', res.jwtToken)
						callback(res.jwtToken)
					},
					function loginCallback(error: any) {
						if (error) {
							// Example error handling
							console.log('🚀 ~ error', error)
						}
					}
				)
			})
		},
		async getNewGuide(data: object) {
			try {
				if (this.isLogin) {
					const body = await newGuide(data)
					return Promise.resolve(body)
				}
			} catch (error) {
				return Promise.reject(error)
			}
		},
		async updateNewGuide(data: object) {
			try {
				if (this.isLogin) {
					const body = await completeNewGuide(data)
					return Promise.resolve(body)
				}
			} catch (error) {
				return Promise.reject(error)
			}
		},
		// 用户合约配置
		async fetchUserConfig(data: object) {
			try {
				const body = await userConfig(data)
				this.setUserConfig(body)
				return Promise.resolve(body)
			} catch (error) {
				return Promise.reject(error)
			}
		},
		async logOut() {
			const token = this.loginToken
			this.reset()
			void loginOut({}, token).finally(() => {
				location.href = '/login'
			})
		},
		clearInfo() {
			this.setIsLogin(false)
			this.setLoginToken('')
			this.traderInfo = {}
			removeItem(StorageKeyEnum.traderInfo)
		},
		async RegisterUser(token: string) {
			this.setIsLogin(true)
			this.setLoginToken(token)
			this.traderInfo = await getAccountInfo({}, token)
			setItem(StorageKeyEnum.traderInfo, this.traderInfo)
			const isTrader = await iskol()
			this.setIsTrader(!!isTrader?.count)
			// 可能有需要重定向的需求
			// const searchParams = new URLSearchParams(location.search)
			// const searchRedirectUrl =
			// 	searchParams.get('redirect_url') && window.atob(searchParams.get('redirect_url') || '')
			// if (searchRedirectUrl) {
			// 	location.href = searchRedirectUrl
			// 	return
			// }
			// void routerConfig.router.push(this.redirectUrl || '/')
		},
		setUserConfig(config: object) {
			this.userConfig = config
		},
		// 获取用户KYC信息
		async getUserKycInfo() {
			try {
				const info = await getKycInfo()
				this.kycInfo = info
			} catch (error) {
				return Promise.reject(error)
			}
		}
	},
	getters: {
		// 用户合约信息配置
		getUserContractConfig(state) {
			return state.userConfig
		},
		// 用户kyc认证状态
		hasKyc(state) {
			return (
				state.kycInfo.kycStatus !== IdentityAuditStatus_Enum.REVIEWFAILURE ||
				state.kycInfo?.authStatus === IdentityAuditStatus_Enum.REVIEWING
			)
		}
	}
})
