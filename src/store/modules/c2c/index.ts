import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
	fetPublicOtCInfo,
	getApplyInfo,
	getC2CAccountBalance,
	getUserPaymentMethod,
	getUnreadMessage
} from '@/api/c2c'

export const useC2CStore = defineStore('c2c-store', () => {
	const otcPublicInfo = ref()
	const payCoinList = ref([])
	const paymentList = ref([])
	const c2cTotalbalanceSymbol = ref('')
	const c2cTotalBalance = ref(0)
	const c2cAllCoinInfo = ref([])
	const userPaymentMethods = ref([])
	const c2cAccountInfo = ref({})
	const c2cUnreadMessageCount = ref(0)
	const applyMerchantTypeList = ref([])

	const GetC2CApplyInfo = async () => {
		c2cAccountInfo.value = await getApplyInfo()
	}
	const GetOtCPublicInfo = async () => {
		try {
			const result = await fetPublicOtCInfo()
			otcPublicInfo.value = result
			payCoinList.value = result?.paycoins
			paymentList.value = result?.payments
			applyMerchantTypeList.value = result?.applyMerchantTypeConfig
			return Promise.resolve(result)
		} catch (error) {
			return Promise.reject(error)
		}
	}
	const getC2CAccountInfo = async () => {
		try {
			const result = await getC2CAccountBalance()
			c2cTotalbalanceSymbol.value = result.totalBalanceSymbol
			c2cTotalBalance.value = result.totalBalance
			c2cAllCoinInfo.value = result.allCoinMap
			return Promise.resolve(result)
		} catch (error) {
			return Promise.reject(error)
		}
	}
	const getUserPayMethods = async () => {
		try {
			const result = await getUserPaymentMethod()
			userPaymentMethods.value = result
			return Promise.resolve(result)
		} catch (error) {
			return Promise.reject(error)
		}
	}

	const GetC2CUnreadMessageCount = async () => {
		try {
			const result = await getUnreadMessage()
			c2cUnreadMessageCount.value = result.count
			return Promise.resolve(result)
		} catch (error) {
			return Promise.reject(error)
		}
	}

	return {
		otcPublicInfo,
		payCoinList,
		paymentList,
		c2cTotalbalanceSymbol,
		c2cTotalBalance,
		c2cAllCoinInfo,
		userPaymentMethods,
		c2cAccountInfo,
		c2cUnreadMessageCount,
		applyMerchantTypeList,
		GetOtCPublicInfo,
		getC2CAccountInfo,
		getUserPayMethods,
		GetC2CApplyInfo,
		GetC2CUnreadMessageCount
	}
})
