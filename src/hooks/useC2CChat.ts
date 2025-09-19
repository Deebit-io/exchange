import { watch, reactive } from 'vue'
import { useC2cOrder } from '@/hooks/useC2COrder'
import { useUserStore } from '@/store/modules/user'

const userStore = useUserStore()

const uid = userStore.traderInfo?.id
let reconnectDelay = 1000 // 初始重连间隔
const maxReconnectAttempts = 10 // 最大重连次数

let socket: any = null
let wsUrl = ''
const messageObj = reactive({ from: 'to', updateTime: Date.now() })
let clearAllFlag = false

export function useC2CChat() {
	console.log('useC2CChat init....')

	clearAllFlag = false
	const { orderData, type } = useC2cOrder()

	// const orderMessage = { status: -1, time: '', content: '' }
	// 监听 Hook B 中数据的变化
	watch(
		() => orderData.sequence,
		() => {
			setTimeout(() => {
				if (!orderData.sequence) return
				const id =
					type.value === 'buy'
						? `${orderData.buyer.uid}${orderData.seller.uid}`
						: `${orderData.seller.uid}${orderData.buyer.uid}`
				const wsUrl1 = `${getWSSPath()}${stringToBase64(id)}`
				if (orderData.sequence && !socket) {
					wsUrl = wsUrl1
					createSocket()
				}
			}, 1000)
		}
	)

	const clearAllChatTask = () => {
		clearAllFlag = true
		closeSocket()
	}

	const wsIsOpen = () => {
		return socket.readyState === WebSocket.OPEN
	}
	return {
		wsIsOpen,
		sendWsMessage,
		messageObj,
		contentIsImgType,
		uid,
		clearAllChatTask
	}
}

function createSocket() {
	socket = new WebSocket(wsUrl)

	socket.addEventListener('open', (event: any) => {
		console.log('vison WebSocket connection opened:', event)
		pingMessage()
	})

	socket.addEventListener('message', (event: any) => {
		const data = event.data ? JSON.parse(event.data) : {}
		if (data.chatId && data.message) {
			const obj = data.message
			for (const key in obj) {
				messageObj[key] = obj[key]
			}
			if (contentIsImgType(messageObj.content)) {
				// 判断消息内容是否为图片
				messageObj.type = 'img'
			} else {
				messageObj.type = 'text'
			}
			if (messageObj.from === uid) {
				messageObj._from = 'self'
			} else {
				messageObj._from = 'to'
			}

			messageObj.updateTime = Date.now()
		}
	})

	socket.addEventListener('close', (event: any) => {
		console.log('vison WebSocket connection closed:', event)
		reconnect(socket, 0) // 从零开始计数重连尝试
	})

	socket.addEventListener('error', (event: any) => {
		console.log('vison WebSocket error:', event)
	})

	return socket
}

function reconnect(socket: any, attempt: number) {
	if (clearAllFlag) return
	if (attempt >= maxReconnectAttempts) {
		console.error('vison Maximum reconnect attempts reached.')
		return
	}

	const newSocket = createSocket()

	newSocket.addEventListener('open', (event: any) => {
		console.log('vison WebSocket reconnected:', event)
		reconnectDelay = 1000 // 重置重连间隔
		socket = newSocket // 更新 socket 变量
	})

	newSocket.addEventListener('error', (event: any) => {
		console.log('vison WebSocket reconnect failed:', event)
		reconnectDelay *= 5 // 增加重连间隔
		setTimeout(() => reconnect(newSocket, attempt + 1), reconnectDelay) // 递归调用自身以重试
	})
}

// 主动关闭 WebSocket 连接的方法
function closeSocket() {
	if (socket && socket.readyState === WebSocket.OPEN) {
		socket.close()
		socket = null
	}
}

// 发送WS消息
function sendWsMessage(message: any) {
	if (socket && socket.readyState === WebSocket.OPEN) {
		// console.log('vison Sending message:', message)
		socket.send(JSON.stringify({ message }))
	} else {
		console.warn('vison WebSocket connection is not open. Cannot send message.')
	}
}

function pingMessage() {
	sendWsMessage('ping')
	setTimeout(pingMessage, 20000)
}

function stringToBase64(str: string) {
	// 对字符串进行 Base64 编码
	return btoa(unescape(encodeURIComponent(str)))
}

/**
 * 判断内容是否为图片
 * @param str
 * @returns
 */
function contentIsImgType(str: string) {
	// 创建一个正则表达式，用来匹配 "common/image"
	const regex = /\/common\/image\//
	// 使用 test() 方法来检查字符串是否包含 "common/image"
	return regex.test(str)
}

function getWSSPath() {
	if (import.meta.env.VITE_C2CCHAT_WS) {
		return `${import.meta.env.VITE_C2CCHAT_WS}/`
	}
	const mode = import.meta.env.MODE

	if (mode === 'development') {
		return import.meta.env.VITE_WSS_CHARTSERVER
	} else if (mode === 'test') {
		return import.meta.env.VITE_WSS_CHARTSERVER
	}
	return import.meta.env.VITE_WSS_CHARTSERVER
}
