import { createApp } from 'vue'
import './style.css'
import './styles/scrollbar.scss'
import App from './App.vue'
import store from './store'
import { useUserStore } from '@/store/modules/user/index.ts'
import router from './router'
import setupNavieUi from './utils/setupNavieUi.ts'
import i18n from './i18n'
import components from './components'
import directives from './directives'
import { checkIsWeb, getOrCreateDeviceId } from '@/utils'
// import 'virtual:svg-icons-register'
import './assets/font/index.css'
import './styles/animate.css'
import './styles/index.scss'
import './styles/overrideNavieUi.scss'
// import VueCropper from 'vue-cropper'
import { useConnectAppStore } from '@/store/modules/connect-app/connect-app-store.ts'
import { useAppStore } from '@/store/modules/app/myPagesStore'
// import VConsole from 'vconsole'

// 生成device_id
getOrCreateDeviceId()

// 添加google analytics
const isProduction = import.meta.env.PROD
const isTestEnv = location.hostname.includes('test.')
if (isProduction && !isTestEnv) {
	const script = document.createElement('script')
	script.async = true
	script.src = 'https://www.googletagmanager.com/gtag/js?id=G-MP9PK5KVY4'
	document.head.appendChild(script)
}

const setupApp = () => {
	const app = createApp(App)

	// 添加全局变量,PC标识，true/false
	app.config.globalProperties.$isWeb = checkIsWeb()
	app.config.errorHandler = (err, vm, info) => {
		console.log('全局捕获的错误', err, vm, info)
	}
	app.use(store)

	const token = new URLSearchParams(location.search).get('tt')
	if (token) {
		useUserStore().setIsLogin(true)
		useUserStore().setLoginToken(token.slice(3, -2))
	}
	const appStore = useAppStore() // pinia 里用 store 要在 use(pinia) 之后调用
	app.provide('app-store', appStore)
	app.use(router)
	app.use(i18n)
	app.use(directives)
	app.use(components)
	app.use(setupNavieUi)
	// app.use(VueCropper)
	app.mount('#app')

	const connectAppStore = useConnectAppStore()
	connectAppStore.injectWindowFn()
	// 取消vconsole
	// if (import.meta.env.MODE === 'test') {
	// new VConsole({
	// 	maxLogNumber: 500, // 最大日志条数
	// 	onReady() {
	// 		console.log('vConsole is ready')
	// 	},
	// 	onClearLog() {
	// 		console.log('Logs have been cleared')
	// 	}
	// })
	// }
	return app
}

export const app = setupApp()
