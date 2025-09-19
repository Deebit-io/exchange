import { defineStore } from 'pinia'
export const useRegisterStore = defineStore('app-register', {
	state: () => ({
		kolName: '', // kol的昵称
		isKolInvited: false // 是否是通过kol邀请的
	}),
	actions: {
		setKolName(name: string) {
			this.kolName = name
		}
	},
	getters: {}
})
