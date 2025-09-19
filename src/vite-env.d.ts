/// <reference types="vite/client" />
interface Window {
	initGeetest: any
	grecaptcha: any
	onCaptchaV2LoadCallback: any
	trader: {
		yieldRate: number
		copyWinRate: number
		copyTotal: number
		wealth: number
		reputation: number
		transactionCount: number
	}
	receiveAppParams: (config: string) => void
	AppChannel: any
}
