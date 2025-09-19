import { ref } from 'vue'

let reconnectDelay = 1000 // 初始重连间隔
const maxReconnectAttempts = 10 // 最大重连次数
let wsUrl = ''
let socket: any = null
let clearAllFlag = false

export function useTradeWs() {
	const wsIsOpen = ref(false)
	const messageObj: any = ref({})
	const clearAllChatTask = () => {
		clearAllFlag = true
		closeSocket()
	}

	function createSocket(url: string) {
		clearAllFlag = false
		wsUrl = url
		socket = new WebSocket(wsUrl)

		socket.addEventListener('open', () => {
			wsIsOpen.value = true
			pingMessage()
		})

		socket.addEventListener('message', (event: any) => {
			const data = event.data ? JSON.parse(event.data) : {}
			if (data.succ && data.code === '0') {
				messageObj.value = data
				// console.log(messageObj.value)
			}
		})

		socket.addEventListener('close', () => {
			reconnect(socket, 0) // 从零开始计数重连尝试
		})

		// socket.addEventListener('error', (event: any) => {
		// 	console.log('WebSocket error:', event)
		// })

		return socket
	}

	function reconnect(socket: any, attempt: number) {
		if (clearAllFlag) return
		if (attempt >= maxReconnectAttempts) {
			return
		}

		const newSocket = createSocket(wsUrl)

		newSocket.addEventListener('open', () => {
			reconnectDelay = 1000 // 重置重连间隔
			socket = newSocket // 更新 socket 变量
		})

		newSocket.addEventListener('error', () => {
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
			socket.send(JSON.stringify(message))
		}
	}

	function pingMessage() {
		sendWsMessage('ping')
		setInterval(pingMessage, 30000)
	}
	return {
		wsIsOpen,
		sendWsMessage,
		messageObj,
		clearAllChatTask,
		createSocket
	}
}
