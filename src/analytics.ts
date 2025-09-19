// src/analytics.ts

import { StorageKeyEnum } from './enums'
import { getOrCreateDeviceId } from './utils'

export const trackEvent = (eventName: string, eventParams: Record<string, any> = {}) => {
	if (typeof gtag !== 'undefined') {
		const isH5 = window.matchMedia('(max-width: 768px)').matches
		const TraderInfo = JSON.parse(localStorage.getItem(StorageKeyEnum.traderInfo) || '{}')
		window.gtag('event', eventName, {
			platform: isH5 ? 'h5' : 'web',
			device_id: getOrCreateDeviceId(),
			u_id: TraderInfo.id,
			...eventParams
		})
	} else {
		console.warn('Google Analytics has not been initialized properly.')
	}
}
// 发送关键事件
export const trackConversionEvent = (eventName: string, eventParams: Record<string, any>) => {
	trackEvent(eventName, eventParams)
}
// 记录页面加载时的时间戳
let pageLoadTime: number

export const trackPageDuration = () => {
	// 页面加载时的时间戳
	pageLoadTime = Date.now()

	document.addEventListener('visibilitychange', () => {
		if (document.visibilityState === 'hidden') {
			// 页面变为不可见时，记录停留时长
			const duration = Date.now() - pageLoadTime
			trackConversionEvent('page_view_duration', {
				event_category: 'engagement',
				event_label: window.location.pathname,
				value: Math.round(duration / 1000) // 转换为秒
			})
		}
	})
}
