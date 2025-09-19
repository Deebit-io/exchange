import { watch } from 'vue'
import i18n from '@/i18n'
import { DEFAULT_LANG, LANG } from '@/constants'
import { getItem } from '@/utils/storage'
import { useLangStore } from '@/store/modules/lang'

export const getLang = () => {
	let lang = getItem(LANG)?.value
	if (!lang) {
		lang = (navigator.language || '').toLocaleLowerCase().split('-')[0]
	}
	if (!lang) {
		lang = DEFAULT_LANG
	}
	return lang
}

export const changeLang = (lang: any) => {
	i18n.global.locale.value = lang
	window.document.documentElement.setAttribute('lang', lang)
}

export const useLang = () => {
	const lang = useLangStore()
	watch(
		() => lang.value,
		(val) => {
			changeLang(val)
		},
		{
			immediate: true
		}
	)
}
