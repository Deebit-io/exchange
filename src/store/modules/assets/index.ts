import { defineStore } from 'pinia'
import { assetsTabEnum } from '@/enums/assetsEnum'
import {
	getAssetsTotalInfo,
	getSpotGoodTotalInfo,
	getContranctTotalInfo,
	getStandardTotalInfo,
	getOtcTotalInfo
} from '@/api/assets'
import { getFollowInfo, getTraderInfo, isKol, getMyCopyTraderAccount } from '@/api/follow'
import { openUserContract } from '@/api/futures'
import { useUserStore } from '../user'
export interface assetCoinsInfo {
	allBalance: string
	allBtcValuatin: string
	btcValuatin: string
	checked: boolean
	coinName: string
	defaultFee: number
	depositMin: number
	depositOpen: number
	exchange_symbol: string
	feeMax: number
	feeMin: number
	innerTransferFee: number
	innerTransferOpen: number
	isFiat: number
	lock_balance: string
	lock_grant_divided_balance: string
	lock_increment_amount: string
	lock_position_balance: string
	lock_position_v2_amount: string
	nc_lock_balance: string
	normal_balance: string
	otcOpen: number
	overcharge_balance: string
	present_coin_balance: string
	sort: number
	symbol_withdraw_msg: string
	total_balance: string
	walletTransactionOpen: number
	withdrawAddressMap: []
	withdrawOpen: number
	withdraw_max: number
	withdraw_max_day: number
	withdraw_min: number
}
export interface totalCoinsInfo {
	allBalance: string
	coinName: string
	depositMin: number
	depositOpen: number
	innerTransferFee: number
	innerTransferOpen: number
	isFiat: number
	lock_balance: string
	lock_grant_divided_balance: string
	lock_increment_amount: string
	lock_position_balance: string
	lock_position_v2_amount: string
	name: string
	nc_lock_balance: string
	normal_balance: string
	otcOpen: number
	present_coin_balance: string
	showName: string
	sort: number
	total_balance: string
	usdtValuatin: string
	walletTransactionOpen: number
	withdrawOpen: number
	withdraw_max: number
	withdraw_min: number
}
export interface contranctCoinsInfo {
	canUseAmount: number
	isolateMargin: string
	lockAmount: string
	originalCoin: string
	realizedAmount: string
	symbol: string
	totalAmount: string
	totalMargin: string
	totalMarginRate: string
	unRealizedAmount: string
}
export interface positionInfo {
	id: number //仓位id
	contractId: number // 合约id
	contractName: string // 合约名称
	symbol: string // 合约币对
	positionVolume: number // 仓位
	canCloseVolume: number // 可平数量
	openAvgPrice: number // 开仓均价
	indexPrice: number // 标记价格
	reducePrice: number // 强平价格
	holdAmount: number // 保证金
	marginRate: number // 保证金率
	realizedAmount: number // 盈亏
	returnRate: number // 回报率
	orderSide: number // 持仓方向 BUY 多仓, SELL 空仓
	positionType: number // 持仓类型 1 全仓, 2 逐仓
	canUseAmount: number // 可用
	canSubMarginAmount: number // 可减少保证金
	openRealizedAmount: number // 开仓未实现盈亏
	keepRate: number // 阶梯最低维持保证金率
	maxFeeRate: number // 平仓最大手续费率
	unRealizedAmount: number // 未实现盈亏
	leverageLevel: number // 杠杆倍数
	positionBalance: number // 仓位价值
	tradeFee: number // 交易手续费
	capitalFee: number // 资金费用
	closeProfit: number // 平仓盈亏
	settleProfit: number // 持仓结算
	shareAmount: number // 分摊金额
	historyRealizedAmount: number // 累计盈亏
	profitRealizedAmount: number // 结算盈亏
	openAmount: number // 初始保证金
}
export interface contractTotalInfo {
	totalAccountBalanceUsd: string
	totalUnRealizedAmountUsd: string
	totalMarginAmountUsd: string
	positionList: Array<positionInfo>
	accountList: Array<contranctCoinsInfo>
	totalBalance: string
	totalBalanceSymbol: string
}
export interface otcCoinsInfo {
	total_balance: string
	normal: string
	coinSymbol: string
	exchangeNormal: string
	lock: string
	checked: string
	btcValuation: string
}
export const useAssetsStore = defineStore({
	id: 'assets-store',
	state: () => {
		return {
			isSpotFetching: false,
			isOtcFecting: false,
			assetTabAcitve: assetsTabEnum.overview,
			overViewInfo: {},
			spotInfo: {},
			otcInfo: {},
			perpalFutureInfo: {},
			standardFutureInfo: {},
			spotCoinsList: [{} as assetCoinsInfo],
			totalCoinsList: [{} as totalCoinsInfo],
			otcCoinsList: [{} as otcCoinsInfo],
			followAccountInfo: {}, // 跟单账户总览
			isTrader: false, // 是否是交易员
			isOpenContract: true, // 是否开通交易员
			isShowAssets: true, // 是否脱敏资产
			standardTotalInfo: {} as contractTotalInfo, // 标准合约
			perpetualTotalInfo: {} as contractTotalInfo // 永续合约
		}
	},
	actions: {
		setIsShowAssets(flag: boolean) {
			this.isShowAssets = flag
		},
		setIsOpenContract(flag: boolean) {
			this.isOpenContract = flag
		},
		setOverViewInfo(info: any) {
			this.overViewInfo = info
		},
		setSpotInfo(info: any) {
			this.spotInfo = info
		},
		setOtcInfo(info: any) {
			this.otcInfo = info
		},
		setPerpalFutureInfo(info: any) {
			this.perpalFutureInfo = info
		},
		setStandardFutureInfo(info: any) {
			this.standardFutureInfo = info
		},
		setIsTrader(flag: boolean) {
			this.isTrader = flag
		},
		setTabActive(active: any) {
			this.assetTabAcitve = active
		},
		setSpotCoinsList(setSpotCoinsList: []) {
			this.spotCoinsList = setSpotCoinsList
		},
		setTotalCoinsList(setTotalCoinsList: []) {
			this.totalCoinsList = setTotalCoinsList
		},
		setOtcCoinsList(setOtcCoinsList: []) {
			this.otcCoinsList = setOtcCoinsList
		},
		setFollowAccountInfo(info: any) {
			this.followAccountInfo = info
		},
		setStandardTotalInfo(info: any) {
			this.standardTotalInfo = info
		},
		setPerpetualTotalInfo(info: any) {
			this.perpetualTotalInfo = info
		},
		async GetAssetInfo() {
			try {
				const assetInfo = await getAssetsTotalInfo()
				const list = [] as any
				for (const key in assetInfo?.allCoinMap) {
					if (Object.prototype.hasOwnProperty.call(assetInfo?.allCoinMap, key)) {
						const item = assetInfo?.allCoinMap[key]
						list.push(item)
					}
				}

				this.setTotalCoinsList(list)
				this.setOverViewInfo(assetInfo)
				return Promise.resolve(assetInfo)
			} catch (error) {
				return Promise.reject(error)
			}
		},
		async GetSpot() {
			this.isSpotFetching = true
			try {
				const result = await getSpotGoodTotalInfo()
				const list = [] as any
				for (const key in result?.allCoinMap) {
					if (Object.prototype.hasOwnProperty.call(result?.allCoinMap, key)) {
						const item = result?.allCoinMap[key]
						list.push(item)
					}
				}
				this.setSpotCoinsList(list)
				this.setSpotInfo(result)
				this.isSpotFetching = false
				return Promise.resolve(result)
			} catch (error) {
				this.isSpotFetching = false
				return Promise.reject(error)
			}
		},
		async GetOtc() {
			this.isOtcFecting = true
			try {
				const result = await getOtcTotalInfo()
				this.setOtcCoinsList(result?.allCoinMap)
				this.setOtcInfo(result)
				this.isOtcFecting = false
				return Promise.resolve(result)
			} catch (error) {
				this.isOtcFecting = false
				return Promise.reject(error)
			}
		},
		async GetContranctList() {
			// 永续合约
			try {
				const result = await getContranctTotalInfo({ onlyAccount: '0' })
				this.setPerpalFutureInfo(result)
				return Promise.resolve(result)
			} catch (error: any) {
				// if (error.code === '100501') {
				// 	futuresStore.setIsOpenDialog(true)
				// }
				return Promise.reject(error)
			}
		},
		async GetStandardList() {
			// 标准合约
			try {
				const result = await getStandardTotalInfo({ onlyAccount: '0' })
				this.setStandardFutureInfo(result)

				this.setIsOpenContract(true)
				return Promise.resolve(result)
			} catch (error: any) {
				if (error.code === '100501') {
					this.setIsOpenContract(false)
				}
				return Promise.reject(error)
			}
		},
		async GetFollowBalance() {
			try {
				const result = await getMyCopyTraderAccount()
				this.setFollowAccountInfo(result)
				this.setIsOpenContract(true)
				return Promise.resolve(result)
			} catch (error: any) {
				if (error.code === '100501') {
					this.setIsOpenContract(false)
				}
				return Promise.reject(error)
			}
		},
		async GetIsTrader() {
			const isTrader = await isKol()
			this.setIsTrader(!!isTrader?.count)
		},
		async GetFollowAccountInfo() {
			try {
				let accountInfo = {} as any
				if (this.isTrader) {
					accountInfo = await getTraderInfo({ traderId: useUserStore().traderInfo.id })
				} else {
					accountInfo = await getFollowInfo()
				}
				this.setFollowAccountInfo(accountInfo || {})
				this.setIsOpenContract(true)
				return Promise.resolve(accountInfo)
			} catch (error: any) {
				if (error.code === '100501') {
					this.setIsOpenContract(false)
				}
				return Promise.reject(error)
			}
		},
		async UpdateAccountContract() {
			try {
				await openUserContract()
				this.setIsOpenContract(true)
				return Promise.resolve()
			} catch (error: any) {
				return Promise.reject(error)
			}
		}
	},
	getters: {
		getTabActive: (state) => {
			return state.assetTabAcitve
		}
	}
})
