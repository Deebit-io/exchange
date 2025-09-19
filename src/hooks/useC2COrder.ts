import { ref, reactive } from 'vue'
// import { useRoute } from 'vue-router'
import { getOrderById, createProblem, markComplaint } from '@/api/c2c'
import { useUserStore } from '@/store/modules/user'

const type = ref('buy') // sell 卖家  buy 买家
const orderTimeDefault = 15 * 60 // 订单倒计时时间默认15分钟
const complaintTimeDefault = 10 * 60 // 已付款申诉订单时间默认 10分钟
const userStore = useUserStore()
const orderTimer = ref(null)
const complaintTimer = ref(null)
let timerId: any
let clearAllFlag = false
/**
 * 订单时间信息
 */
const orderTimeInfo = reactive({
	time: orderTimeDefault,
	timeDesc: '00:00'
})

/**
 * 投诉时间
 */
const complaintTimeInfo = reactive({
	time: complaintTimeDefault,
	timeDesc: '00:00'
})

const orderData = reactive({
	id: '',
	sequence: '',
	orderPayment: {},
	payment: [],
	buyer: {},
	seller: {},
	complainUserId: -1, // 是否发起申诉
	showChatType: -1
})

/**
 * 毫秒转换成秒
 * @param milliseconds
 * @returns
 */
function millisecondsToSeconds(milliseconds) {
	if (milliseconds <= 0) {
		return 0
	}
	// 将毫秒转换为秒
	const seconds = milliseconds / 1000

	// 使用 Math.floor() 或 Math.trunc() 去掉小数部分
	const integerSeconds = Math.trunc(seconds) // 或者使用 Math.floor(seconds)

	return integerSeconds
}

/**
 * 统一的倒计时更新函数
 * @param timeInfo - 要更新的时间信息
 * @param interval - 更新间隔
 */
function updateCountdown(timeInfo, timerRef, interval) {
	if (timerRef.value) clearInterval(timerRef.value)
	timerRef.value = setInterval(() => {
		if (timeInfo.time > 0) {
			// 计算剩余时间
			let minutes = Math.floor(timeInfo.time / 60)
			let seconds = timeInfo.time % 60
			// 格式化输出
			minutes = minutes < 10 ? '0' + minutes : minutes
			seconds = seconds < 10 ? '0' + seconds : seconds
			timeInfo.timeDesc = `${minutes}:${seconds}`
			// 减少剩余时间
			timeInfo.time--
		} else {
			timeInfo.timeDesc = ''
			clearInterval(timerRef.value)
			timerRef.value = null
		}
	}, interval)
}

/**
 * 自定义 Hook 用于处理C2C订单数据
 */
export function useC2cOrder() {
	let initialOrderTime = false
	let initialComplainTime = false
	clearAllFlag = false
	// 订单时间更新倒计时
	function updateOrderTimeCountdown() {
		updateCountdown(orderTimeInfo, orderTimer, 1000)
		initialOrderTime = true
	}

	// 投诉时间更新倒计时
	function updateComplainTimeCountdown() {
		updateCountdown(complaintTimeInfo, complaintTimer, 1000)
		initialComplainTime = true
	}

	/**
	 * 通过ID查询订单
	 */
	const queryOrderById = async (id?: string) => {
		if (clearAllFlag) return
		if (!id && !orderData.id) return
		const _id = id || orderData.id
		orderData.id = _id
		try {
			const res = await getOrderById(_id)
			if (res.buyer.uid == userStore.traderInfo?.id) {
				console.log('vison 买家身份 :', res.buyer.uid, userStore.traderInfo?.id)
				// 买家用户
				type.value = 'buy'
			} else if (res.seller.uid == userStore.traderInfo?.id) {
				//卖家用户
				console.log('vison 卖家身份 :', res.seller.uid, userStore.traderInfo?.id)
				type.value = 'sell'
			}
			const ctime = res.ctime
			delete res.ctime
			for (const key in res) {
				orderData[key] = res[key]
				// status 订单状态 待支付1 已支付2 交易成功3 取消4 申诉5 打币中6 异常订单7 申诉处理完成 8 申诉取消 9
				if (res.status === 1) {
					// 订单支付生成倒计时
					if (key === 'limitTime') {
						orderTimeInfo.time = millisecondsToSeconds(res[key])
						if (!initialOrderTime) updateOrderTimeCountdown()
					}
				} else if (res.status === 2) {
					// 已支付
					if (type.value === 'buy' && key === 'buyerTimeOffset') {
						complaintTimeInfo.time = millisecondsToSeconds(res[key] * 1000)
						if (!initialComplainTime) updateComplainTimeCountdown()
					} else if (type.value === 'sell' && key === 'sellerTimeOffset') {
						complaintTimeInfo.time = millisecondsToSeconds(res[key] * 1000)
						if (!initialComplainTime) updateComplainTimeCountdown()
					}
				}
			}
			orderData.ctime = ctime
		} catch (error) {
			return Promise.reject(error)
		}
		// 重新设定定时器
		setTimer()
	}

	function setTimer() {
		// 清除已有的定时器
		if (timerId) {
			clearTimeout(timerId)
		}
		// 设定一个新的定时器
		timerId = setTimeout(queryOrderById, 6000)
	}

	/**
	 * 申诉
	 */
	const applyComplaint = async () => {
		const res1 = await createProblem({
			rqType: type.value === 'buy' ? '8' : '9'
		})
		const complainId = res1.complainId
		await markComplaint(orderData.id, complainId)

		orderData.complainUserId = userStore.traderInfo?.id
	}
	// 被申诉者发起客服聊天
	const applyUnComplaint = async () => {
		const result = await createProblem({
			rqType: '12'
		})
		orderData.complainId = result.complainId
		return result
	}

	const updateChatType = (val: number) => {
		orderData.showChatType = val
	}
	const clearAllOrderTask = () => {
		clearAllFlag = true

		orderData.id = ''
		orderData.sequence = ''
		orderData.orderPayment = {}
		orderData.payment = []
		orderData.buyer = {}
		orderData.seller = {}
		orderData.complainUserId = -1 // 是否发起申诉
		orderData.showChatType = -1

		if (timerId) {
			clearTimeout(timerId)
		}
	}

	const clearTimeConfig = () => {
		initialComplainTime = false
		initialOrderTime = false
		orderTimeInfo.timeDesc = ''
		complaintTimeInfo.timeDesc = ''

		if (orderTimer.value) {
			clearInterval(orderTimer.value)
			orderTimer.value = null
		}
		if (complaintTimer.value) {
			clearInterval(complaintTimer.value)
			complaintTimer.value = null
		}
	}

	return {
		type,
		orderTimeInfo,
		complaintTimeInfo,
		queryOrderById,
		orderData,
		applyComplaint,
		clearAllOrderTask,
		updateChatType,
		clearTimeConfig,
		applyUnComplaint
	}
}
