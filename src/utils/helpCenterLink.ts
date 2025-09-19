import { helpURL } from '@/constants/help/index'

// 获取Zendesk帮助中心语言
const getHelpLang = (locale: string) => {
	switch (locale) {
		case 'el_GR':
			return 'el_GR'
			break

		case 'ar_AE':
			return 'ar_AE'
			break

		default:
			return 'en_US'
			break
	}
}

// 根据当前语言获取帮助中心链接
export const getHelpLink = (type: string, locale: string) => {
	const helpLang = getHelpLang(locale)
	return helpURL[type]?.[helpLang]
}
