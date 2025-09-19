import { reactive } from 'vue'
import { createReply, replyList } from '@/api/c2c'
import { useC2cOrder } from '@/hooks/useC2COrder'
import { useUserStore } from '@/store/modules/user'

const userStore = useUserStore()

const uid = userStore.traderInfo?.id
let timerId: any
let clearAllFlag = false
/**
 * 申诉消息处理
 */
export function useC2cReply() {
	console.log('useC2cReply init....')

	clearAllFlag = false
	const { orderData } = useC2cOrder()

	const replyState = reactive({
		datas: [],
		rqId: ''
	})

	// watch(
	// 	() => orderData.complainId,
	// 	(val: string) => {
	// 		replyState.rqId = val
	// 		if (val) {
	// 			getReplyList()
	// 		}
	// 	},
	// 	{ immediate: true }
	// )
	const sendReply = async (type: number, content: string) => {
		replyState.rqId =
			orderData.complainUserId === userStore.traderInfo.id
				? orderData.complainId
				: orderData.toComplainId
		await createReply({
			rqId:
				orderData.complainUserId === userStore.traderInfo.id
					? orderData.complainId
					: orderData.toComplainId,
			contentType: type,
			rqReplyContent: content
		})
		getReplyList()
	}

	async function getReplyList() {
		if (clearAllFlag) return
		if (
			(orderData.complainUserId === userStore.traderInfo.id && !orderData.complainId) ||
			(orderData.complainUserId !== userStore.traderInfo.id && !orderData.toComplainId)
		) {
			return
		}
		replyState.rqId =
			orderData.complainUserId === userStore.traderInfo.id
				? orderData.complainId
				: orderData.toComplainId
		try {
			const res = await replyList({
				id:
					orderData.complainUserId === userStore.traderInfo.id
						? orderData.complainId
						: orderData.toComplainId
			})
			if (Array.isArray(res.rqReplyList)) {
				replyState.datas = res.rqReplyList.map((item: any) => {
					const newItem = { ...item }
					if (newItem.contentType == 2) {
						// 判断消息内容是否为图片
						newItem.type = 'img'
					} else {
						newItem.type = 'text'
					}
					if (newItem.userId == uid) {
						newItem._from = 'self'
					} else {
						newItem._from = 'to'
					}
					newItem.content = newItem.replayContent
					return newItem
				})
			}
		} catch (error) {
			return Promise.reject(error)
		}
		setTimer()
	}

	function setTimer() {
		// 清除已有的定时器
		if (timerId) {
			clearTimeout(timerId)
		}
		// 设定一个新的定时器
		timerId = setTimeout(getReplyList, 10000)
	}

	const clearAllReplyTask = () => {
		// clearAllFlag = true
		if (timerId) {
			clearTimeout(timerId)
		}
	}

	return {
		clearAllReplyTask,
		replyState,
		sendReply,
		getReplyList
	}
}
