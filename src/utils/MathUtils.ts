import Big from 'big.js'
import type { RoundingMode } from 'big.js'

import { app } from '@/main.ts'
//向上保留两位小数
export const mathCell = (num: number | string | Big, precision = 2) => {
	const newNum = Number(num)
	return newNum ? Number(Big(newNum).toFixed(precision, Big.roundUp)) : 0
}
//向下保留两位小数
export const mathFloor = (num: number | string | Big, precision = 2) => {
	const newNum = Number(num)
	return newNum ? Number(Big(newNum).toFixed(precision - 0, Big.roundDown)) : 0
}
export const getFormatterTime = (date = '2020-01-01') => {
	const t = app.config.globalProperties.$t
	const minute = 1000 * 60
	const hour = minute * 60
	const day = hour * 24
	const year = day * 365
	const timestamp_current = new Date().getTime()
	const _date = new Date(date)
	const timestamp_input = _date.getTime()
	const timestamp_diff = timestamp_current - timestamp_input
	const minC = timestamp_diff / minute
	const hourC = timestamp_diff / hour
	const dayC = timestamp_diff / day
	const yearC = timestamp_diff / year
	if (yearC >= 1) {
		return date
	} else if (dayC >= 3) {
		return date.split(' ')[0]
	} else if (dayC >= 1 && dayC < 3) {
		return parseInt(dayC) + t('utils.txt3')
	} else if (hourC >= 1 && hourC < 24) {
		return parseInt(hourC) + t('utils.txt2')
	} else if (minC >= 1 && minC < 60) {
		return parseInt(minC) + t('utils.txt7')
	} else if (timestamp_diff >= 0 && timestamp_diff <= minute) {
		// 时间差大于0并且小于1分钟
		return t('utils.txt8')
	} else {
		return date
	}
}
// 精度计算
export const fixD = (num: number, precision: any) => {
	// num初始化
	if (`${num}` === '0') {
		if (!parseFloat(precision)) {
			return 0
		}
		return '0.'.padEnd(precision + 2, '0')
	}
	if (!num) {
		return '--'
	}
	const newnum = `${parseFloat(num)}`
	if (newnum === 'NaN') {
		return '--'
	}
	let fixNum: any = newnum
	// 科学计数法计算
	if (newnum.toLowerCase().indexOf('e') > -1) {
		const a = newnum.toLowerCase().split('e')
		let b = a[0]
		const c = Math.abs(parseFloat(a[1]))
		let d = ''
		let h = b.length
		let i
		if (a[0].split('.')[1]) {
			b = a[0].split('.')[0] + a[0].split('.')[1]
			h = a[0].split('.')[0].length
		}
		for (i = 0; i < c - h; i += 1) {
			d += '0'
		}
		fixNum = `0.${d}${b}`
	}
	// 精度格式化
	// precision初始化
	if (`${precision}` !== '0' && !precision) {
		return fixNum
	}
	if (`${parseFloat(num)}` === 'NaN') {
		return fixNum
	}
	const fNum = fixNum.split('.')
	if (precision === 0) {
		fixNum = parseInt(fixNum, 10)
	} else if (precision > 0 && fNum[1]) {
		if (fNum[1].length > precision) {
			if (fNum[1].indexOf('999999999') > -1) {
				const s = parseFloat(fixNum).toFixed(precision + 1)
				fixNum = s.slice(0, s.length - 1)
			} else {
				fixNum = `${fNum[0]}.${fNum[1].slice(0, precision)}`
			}
		} else {
			fixNum = parseFloat(fixNum).toFixed(precision)
		}
	} else {
		fixNum = parseFloat(fixNum).toFixed(precision)
	}
	if (fixNum.length >= 14 && fixNum.indexOf('.') > -1) {
		const arry = fixNum.split('.')
		if (arry[0].length > 14) {
			fixNum = `${arry[0].slice(0, 14)}+`
		} else {
			fixNum = fixNum.slice(0, 13)
			if (fixNum.indexOf('.') === 12) {
				fixNum = fixNum.slice(0, 12)
			}
		}
	}
	return fixNum
}
// 精度计算  去除末尾无效的0
export const fixDzero = (value: string) => {
	return value.replace(/(?:\.0*|(\.\d+?)0+)$/, '$1')
}
// 除法
export const division = (arg1?: any, arg2?: any) => {
	let t1 = 0
	let t2 = 0
	let r1 = 0
	let r2 = 0
	try {
		t1 = arg1?.toString().split('.')[1].length
	} catch (e) {
		// console.log(e);
	}
	try {
		t2 = arg2?.toString().split('.')[1].length
	} catch (e) {
		//  console.log(e);
	}
	r1 = Number(arg1?.toString().replace('.', ''))
	r2 = Number(arg2?.toString().replace('.', ''))
	return (r1 / r2) * 10 ** (t2 - t1)
}

// 乘法
export const nul = (arg1?: any, arg2?: any) => {
	let m = 0
	const s1 = arg1?.toString()
	const s2 = arg2?.toString()
	try {
		m += s1.split('.')[1].length
	} catch (e) {
		// console.log(e);
	}
	try {
		m += s2.split('.')[1].length
	} catch (e) {
		// console.log(e);
	}
	return (Number(s1?.replace('.', '')) * Number(s2?.replace('.', ''))) / 10 ** m
}

// 加法
export const add = (arg1: number | string, arg2: number | string) => {
	let r1
	let r2
	let m = 0
	try {
		r1 = arg1.toString().split('.')[1].length
	} catch (e) {
		r1 = 0
	}
	try {
		r2 = arg2.toString().split('.')[1].length
	} catch (e) {
		r2 = 0
	}
	m = 10 ** Math.max(r1, r2)
	return (arg1 * m + arg2 * m) / m
}
// 默认向下保留2位小数
export const fixFn = (
	val: number | string,
	precision = 2,
	prefix = false,
	roundMode?: RoundingMode
) => {
	val = Number(val) ? `${val}` : '0'
	roundMode = roundMode !== undefined ? roundMode : Big.roundDown
	val = new Big(val).toFixed(precision, roundMode)
	if (prefix) {
		val = Number(val) > 0 ? `+${val}` : val
	}
	return val
}
// 千位数字每三位加逗号
export const thousandsComma = (num: any) => {
	let Num = (num || 0).toString()
	let symbol = ''
	if (new RegExp(/^\+|^-/).test(Num)) {
		symbol = Num.substr(0, 1)
		Num = Num.substr(1)
	}
	let number = 0
	let floatNum = ''
	let intNum: any = ''
	// 判断是否有小数位，有则截取小数点后的数字
	if (Num.indexOf('.') > 0) {
		number = Num.indexOf('.') // 获取小数点出现的位置
		floatNum = Num.substr(number) // 截取arr.substr(form, length)
		intNum = Num.substring(0, number) // 截取arr.substring(start, end)
	} else {
		intNum = Num
	}
	const result = []
	let counter = 0
	intNum = intNum.split('')
	// 利用3的倍数，向数组插入','
	for (let i = intNum.length - 1; i >= 0; i -= 1) {
		counter += 1
		result.unshift(intNum[i])
		if (!(counter % 3) && i !== 0) {
			result.unshift(',')
		}
	}
	return symbol + result.join('') + floatNum || ''
}

export const cut = (arg1: any, arg2: any) => {
	let r1
	let r2
	let m = 0
	let n = 0
	try {
		r1 = arg1.toString().split('.')[1].length
	} catch (e) {
		r1 = 0
	}
	try {
		r2 = arg2.toString().split('.')[1].length
	} catch (e) {
		r2 = 0
	}
	m = 10 ** Math.max(r1, r2)
	n = r1 >= r2 ? r1 : r2
	return ((arg1 * m - arg2 * m) / m).toFixed(n)
}

export const fixDepthNumber = (val: any) => {
	if (val.indexOf('-') >= 0) {
		const pn = val.replace('-', '')
		return Math.pow(10, pn)
	} else {
		if (val === 0 || val === '0') {
			return 1
		}
		if (val === 1 || val === '1') {
			return 0.1
		}
		const n = Number(val) - 1
		const num = 0
		const b = num.toFixed(n)
		return `${b}1`
	}
}

export const getAmountUnitFuc = (symbol: any) => {
	if (symbol && symbol.indexOf('-') !== -1) {
		return symbol.split('-')[0]
	} else {
		return ''
	}
}

export const getPriceUnitFuc = () => {
	// if (symbol && symbol.indexOf('-') !== -1) {
	// 	return symbol.split('-')[1]
	// } else {
	// 	return ''
	// }
	return 'USDT'
}
export const fixdRosePrecision = (value: any, precision: any) => {
	if (value && value !== '--') {
		const numValue = Number(value)
		if (numValue === 0 || isNaN(numValue)) {
			return '0.00'
		}
		if (numValue > 0 && numValue < 0.0001) {
			return '+0.01'
		}
		if (numValue < 0 && numValue > -0.0001) {
			return '-0.01'
		}
		let slie = ''
		const val = parseFloat(value)
		if (val > 0) {
			slie = '+'
		}
		if (val < 0) {
			slie = '-'
		}
		let num = Math.abs((value * 10000) / 100)
		if (num) {
			num = fixD(num, precision)
		} else {
			return '0.00'
		}
		const format = `${slie}${num}`
		return format
	}
	return '0.00'
}
// 设置精度
export const fixDset = (value: any, fix: any) => {
	if (value && fix?.toString()) {
		return fixD(value, fix)
	}
	return '0.00'
}
// 设置精度 采用进位制
export const fixDCell = (value: any, fix: any) => {
	if (value && fix?.toString()) {
		const res = mathCell(value, fix)
		return res.toString()
	}
	return '0.00'
}
// 换算百分比
export const setRate = (data: any) => {
	if (data) {
		return `${fixDset(nul(data, 100), 2)}%`
	}
	return '0.00%'
}

// 换算百分比 保证金比率
export const setPositionRate = (data: any) => {
	if (data) {
		const numValue = nul(data, 100)
		if (numValue > 0 && numValue < 0.01) {
			return '0.01%'
		}
		return `${fixDset(nul(data, 100), 2)}%`
	}
	return '0.00%'
}

// 强平价格 根据精度截取之后，如小于0 就显示为--
export const setReturnPrice = (data: any, pricePrecision: any) => {
	if (data) {
		const numValue = fixD(data, pricePrecision)
		if (numValue < 0) {
			return '--'
		}
		return fixD(data, pricePrecision)
	}
	return '--'
}

//  n 变成 n / (n * 1000)（即 3 → 0.001、4 → 0.0001
export const convertNumber = (n = 4) => {
	return n / (n * Math.pow(10, n))
}
