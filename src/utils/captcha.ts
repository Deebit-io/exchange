import { initCaptchaScriptV2 } from '@/utils'
import { useAppStore } from '@/store/modules/app/myPagesStore'

const appStore = useAppStore()
export const googleCaptcha = async (cb: () => void, optionalType: string, type?: boolean) => {
	type && (await handleV2Captcha(cb, optionalType))
	!type && (await handleV3Captcha(cb, optionalType))
}
export const getCaptchaResponse = async (isV2: boolean, optionalType: string) => {
	const params = {
		g_recaptcha_response: '',
		verificationType: '3'
	}
	if (isV2) {
		await initCaptchaScriptV2({
			...appStore.captchaIdConfig,
			action: optionalType || 'LOGIN',
			callback: (token: string) => {
				params.verificationType = '4'
				params.g_recaptcha_response = token
			}
		})
	} else {
		params.g_recaptcha_response = await grecaptcha.enterprise.execute(
			appStore.captchaIdConfig.v3Key,
			{
				action: optionalType || 'LOGIN'
			}
		)
		params.verificationType = '3'
	}
	return params
}
const handleV3Captcha = async (fn: (a: any) => void) => {
	// 暂时去掉google验证
	// const token = await grecaptcha.enterprise.execute(appStore.captchaIdConfig.v3Key, {
	// 	action: optionalType || 'LOGIN'
	// })
	const token = ''
	const params = {
		verificationType: '3',
		g_recaptcha_response: token
	}
	fn(params)
}
const handleV2Captcha = async (fn: (a: any) => void, optionalType: string) => {
	initCaptchaScriptV2({
		...appStore.captchaIdConfig,
		action: optionalType || 'LOGIN',
		callback: (token: string) => {
			const params = {
				verificationType: '4',
				g_recaptcha_response: token
			}
			fn(params)
		}
	})
}
