import { defineStore } from 'pinia'
import { DEFAULT_THEME, THEME, DEFAULT_NEWTHEME, newTHEME } from '@/constants'

export const useThemeStore = defineStore('theme', {
	state: () => ({
		value: DEFAULT_THEME,
		newTHEME: DEFAULT_NEWTHEME
	}),
	actions: {
		setTheme(val: string) {
			this.value = val
		},
		setNewTheme(val: string) {
			this.newTHEME = val
		}
	},
	persist: [
		{
			key: THEME, // 主题色
			paths: ['value']
		},
		{
			key: newTHEME, // 新的主题色(用于首页只有黑色主题)
			paths: ['newTHEME']
		}
	]
})
