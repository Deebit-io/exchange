export interface Item {
	label: string | number
	value: string | number
}
export interface TraderItem {
	uid: number
	copyMode: number
	followType: number
	isBlacklistedUsers: number
	isDisableUsers: number
	follow_status?: number
	kol_uid?: number
	currentNumber: number
	userName: string
	monthProfitAmount: number
	imgUrl: string
	user_name: string
	monthProfitRate: number
	profit_amount: number
	winRate: number
	index: number
	current_number: number
	maxNumber: number
	position: number
}
export interface HoldItem {
	earningsRate: string | number
	side: number
	leverageLevel: number
	positionType: number
	contractType: string
}
export interface User {
	name: string
	imgUrl: string
}
export interface Trader {
	winRate: number | string
	monthProfitRate: number | string
	label: string | number
	rate: number | string
}
