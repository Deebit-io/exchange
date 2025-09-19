import type { App } from 'vue'
import { createDiscreteApi } from 'naive-ui'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()

const messageSymbol = Symbol('useMessage')
export const customMessage = messageSymbol.toString()

// 全局挂载 message 请求响应拦截里面会用
export default {
	install(app: App) {
		// 单独配置全局的 message
		const { message } = createDiscreteApi(['message'], {
			messageProviderProps: {
				placement: isWeb.value ? 'top-right' : 'top',
				containerClass: 'custom-message-container-class',
				max: 1
			}
		})

		app.config.globalProperties[customMessage] = message
		window.$message = message
		// app.provide('customMessage', message)
	}
}
