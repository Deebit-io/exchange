import { defineStore } from 'pinia'
import { getLang } from '@/utils/lang'
import { LANG } from '@/constants'

export const useLangStore = defineStore('lang', {
	state: () => ({
		value: getLang()
	}),
	actions: {
		setLang(val: string) {
			this.value = val
		}
	},
	persist: {
		key: LANG
	}
})
