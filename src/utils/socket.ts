import io from 'socket.io-client'
// import store from '@/store'
// import { messageHandler } from 'api/socket'
import { EVENT_SOCKET_CONNECT, EVENT_SOCKET_RECONNECT } from '@/constants/'
import bus from '@/utils/event-bus'

let socket: any

let initialed = false

export const initSocket = () => {
	if (socket) {
		return
	}
	// const url: string = process.env.NODE_ENV !== 'production' ? process.env.VUE_APP_SOCKET_URL : '/'
	const url: string = ''
	socket = io(url, {
		extraHeaders: {
			// odds: store.getters.odds,
			// token: store.getters.token
		}
	})
	socket.on('connect', () => {
		console.log('socket connected')
		setTimeout(() => {
			bus.emit(!initialed ? EVENT_SOCKET_CONNECT : EVENT_SOCKET_RECONNECT)
			initialed = true
		}, 1000)
	})
	socket.on('disconnect', () => {
		console.log('socket disconnect')
	})
	socket.on('message', (data: any) => {
		console.log('socket message')
		if (data && typeof data === 'object') {
			// messageHandler(data)
			// if (
			//   data?.data?.markets?.length &&
			//   data?.data?.markets[0].type === 'add'
			// ) {
			//   console.log(data?.data)
			// }
		}
	})
}

// export const disconnectSocket = () => {
//   socket.disconnect()
// }

export const sendSocket = (type: string, data: any) => {
	socket.emit('message', { type, data })
}
