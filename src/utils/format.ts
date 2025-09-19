import Big from 'big.js'
import { thousandsComma } from './MathUtils'
export const setClass = (val: string | number, defaultClass?: string) => {
	const num = Number(val)
	if (num > 0) {
		return 'text-function-buy'
	} else if (num < 0) {
		return 'text-function-sell'
	} else {
		return defaultClass
	}
	return ''
}

export const setPnlClass = (val: string | number, defaultClass?: string) => {
	const newVal = String(val)
		.replace(/[^\d.-]/g, '')
		.trim()
	// 如果 val 是有效数字
	if (!isNaN(Number(newVal))) {
		const numVal = Number(newVal)
		if (numVal === 0) {
			return defaultClass // 返回默认类名
		}
		return numVal < 0 ? 'text-function-sell' : 'text-function-buy'
	}

	// 如果 val 无法解析为数字，返回默认类名或空字符串
	return defaultClass || ''
}

export const formatNum = (
	val: string | number,
	suffix?: string | undefined,
	precision?: number | undefined,
	removePrefix?: boolean
) => {
	const num = Number(val)
	if (precision !== 0) {
		precision = precision || 2
	}
	let result = '--'
	if (val === '' || val === undefined) return result
	if (num === 0) {
		if (precision !== 0) {
			result = '0.0'.padEnd(20, '0').slice(0, precision + 2)
		} else {
			result = '0'
		}
	} else if (num > 0) {
		if (!removePrefix) {
			result = '+' + thousandsComma(Big(num).toFixed(precision, Big.roundDown))
		} else {
			result = thousandsComma(Big(num).toFixed(precision, Big.roundDown))
		}
	} else if (num < 0) {
		result = thousandsComma(Big(num).toFixed(precision, Big.roundUp))
	}
	if (suffix && result !== '--') {
		result += suffix
	}
	return result
}
export const inputNum = (val: string | number, precision = 2, retain?: boolean) => {
	val = String(val)
	val = val.replace(/[^\d\\.]/g, '')
	if (precision === 0) {
		val = val.replace(/[^\d]/g, '')
	}
	// 验证码可能是0开头的，这里需要校验传值
	if (!retain && !new RegExp(`^(0|[1-9]\\d*)(\\.\\d{0,${precision}})?$`).test(val)) {
		val = val.slice(0, -1)
	}
	return val
}
export function maskEmail(email: string) {
	const parts = email.split('@')
	if (parts.length !== 2) {
		return email
	}
	const name = parts[0]
	if (name.length < 3) {
		return email
	}
	const maskedName =
		name.substring(0, 2) + name.substring(2, name.length).replace(/./g, '*') + '@' + parts[1]
	return maskedName
}
export function maskPhoneNum(phoneNum: string) {
	if (phoneNum.length < 6) {
		return phoneNum
	}
	const maskedName =
		phoneNum.substring(0, 3) +
		phoneNum.substring(3, phoneNum.length - 3).replace(/./g, '*') +
		phoneNum.substring(phoneNum.length - 3, phoneNum.length)
	return maskedName
}
