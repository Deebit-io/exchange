import { defineStore } from 'pinia'
import { watch } from 'vue'
import { subscriptionStatusEnum, notifyEnum } from '@/enums/webWorker-enum'
import { useAppStore } from '@/store/modules/app/myPagesStore'
export const spotWs = `${import.meta.env.VITE_SPOT_WS}`
export const useNotifyStore = defineStore({
	id: 'notify-store',
	state: () => {
		return {
			messageRecords: []
		}
	},
	actions: {
		initNotify() {
			const appStore = useAppStore()
			if (!spotWs) return
			appStore.notifyWebWorker.post(
				JSON.parse(
					JSON.stringify({
						type: subscriptionStatusEnum.CREAT_WEBSOCKET,
						data: {
							wsUrl: spotWs,
							lan: localStorage.getItem('language')
						}
					})
				)
			)
			watch([() => appStore.notifyWebWorker.data], (data) => {
				if (appStore.notifyWebWorker.data) {
					const { type } = appStore.notifyWebWorker.data
					// 监听 WebSocket 链接成功
					if (data?.length) {
						const [datas] = data
						this.messageRecords = datas.data.WsData
					}
					if (
						type === subscriptionStatusEnum.WEBSOCKET_ON_OPEN &&
						localStorage.getItem('TraderToken')
					) {
						appStore.notifyWebWorker.post({
							type: 'WEBSOCKET_SEND',
							data: {
								type: notifyEnum.message_type_obtain,
								data: {
									token: JSON.parse(localStorage.getItem('TraderToken')),
									lang: localStorage.getItem('language')
								}
							}
						})
					}
					// 监听 WS 数据
				}
			})
		}
	}
})
