import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useUserStore } from '@/store/modules/user'
import { useAppStore } from '@/store/modules/app/myPagesStore.ts'

export const useConnectAppStore = defineStore('connect-app-store', () => {
	const appParams = ref()
	const ua = navigator.userAgent

	const isPlatformApp = ref(/deebit/i.test(ua))
	const isAndroid = /android/i.test(ua)
	const isIos = /iPad|iPhone|iPod/i.test(ua)
	const appLoaded = ref(false)
	const userStore = useUserStore()
	const appStore = useAppStore()

	const injectWindowFn = () => {
		window.receiveAppParams = (config: string) => {
			console.log('app调用webview')
			appParams.value = config
			appLoaded.value = true
			isPlatformApp.value = true

			if (appParams.value['exchange-language']) {
				appStore.setGlobalLan(appParams.value['exchange-language'])
			}

			if (appParams.value['exchange-token']) {
				userStore.setIsLogin(true)
				userStore.setLoginToken(appParams.value['exchange-token'])
				userStore.updateUserInfo()
			} else {
				userStore.setIsLogin(false)
				userStore.setLoginToken('')
			}

			const loadedEvent = new CustomEvent('deebit-app-loaded', {})
			dispatchEvent(loadedEvent)
		}
	}

	const postMessage = (params: any) => {
		window.AppChannel.postMessage(JSON.stringify(params))
	}

	return {
		injectWindowFn,
		appParams,
		isPlatformApp,
		isAndroid,
		isIos,
		postMessage,
		appLoaded
	}
})
