/**
 * 数组工具类
 */
import dayjs from 'dayjs'
const SPLIT_REG_EXP = /[,，]/

// 字符串 转 数组
export function strToArr(str: string) {
	let list: string[] = []
	if (str) {
		list = str.split(SPLIT_REG_EXP)
	}
	return list
}

// 数组 转 字符串
export function arrToStr(list: []) {
	let str = ''
	if (list) {
		str = list.join(',')
	}
	return str
}

// 根据数组元素 id 获取元素 name
export function getNameById(list: any[], id: any, nameField = 'name', idField = 'id') {
	let name = ''
	if (list) {
		const item = list.find((item: { [x: string]: any }) => item[idField] === id)
		if (item && item[nameField]) {
			name = item[nameField]
		}
	}
	return name
}

// 获取数组最大最小值
export function arrMinMax(arr: any[], valueField = 'value') {
	let min: number | undefined, max: number | undefined
	arr.forEach((item: { [x: string]: any }) => {
		const value = item[valueField]
		if (min === undefined || value < min) {
			min = value
		}
		if (max === undefined || value > max) {
			max = value
		}
	})
	return [min, max]
}

export function getItemById(arr: any, id: any, idField = 'id') {
	if (!arr) {
		return null
	}
	for (const item of arr) {
		if (item[idField] === id) {
			return item
		}
	}
	return null
}

// 遍历树形数组
export function getTreeNodeById(arr: [], id: string | number, idField = 'id') {
	let res: any = null
	arr.forEach((item) => {
		if (res) {
			return res
		}
		if (item[idField] === id) {
			res = item
		} else if (item['children']) {
			res = getTreeNodeById(item['children'], id, idField)
		}
	})
	return res
}

export function removeArrItem(arr: [], item: never) {
	if (arr && item) {
		const index = arr.indexOf(item)
		if (index !== -1) {
			arr.splice(index)
		}
	}
}

export function uniqueFunc(arr: [], uniId: string | number) {
	const res = new Map()
	return arr.filter((item) => !res.has(item[uniId]) && res.set(item[uniId], 1))
}

export function union(a: [], b: []) {
	return Array.from(new Set([...a, ...b]))
}

export function intersect(a: [], b: []) {
	return a.filter((x) => b.includes(x))
}

export function difference(a: [], b: []) {
	return a.filter((x) => !b.includes(x))
}

export function removeById(arr: [], id: string | number, idField = 'id') {
	let res
	let index = -1
	for (let i = 0; i < arr.length; i++) {
		const item = arr[i]
		if (item[idField] === id) {
			index = i
			break
		}
	}
	if (index > -1) {
		res = arr[index]
		arr.splice(index, 1)
	}
	return res
}

export function getIndexById(arr: [], id: string | number, idField = 'id') {
	for (let i = 0; i < arr.length; i++) {
		const item = arr[i]
		if (item[idField] === id) {
			return i
		}
	}
	return -1
}

// 过滤获取x轴时间数组
export function getAxisX(arr: any[], dateType = 'week') {
	const newTimeArray: any[] = []

	switch (dateType) {
		case 'week':
			{
				const processedDates = new Set()
				arr.forEach((item) => {
					if (item && typeof item === 'string') {
						const datePart = item.split(' ')[0]

						if (!processedDates.has(datePart)) {
							newTimeArray.push(item)
							processedDates.add(datePart)
						} else {
							newTimeArray.push('')
						}
					} else {
						newTimeArray.push('')
					}
				})
			}
			break
		case 'month':
			{
				let lastSaveDate = null
				arr.forEach((item) => {
					if (item && typeof item === 'string') {
						const datePart = item.split(' ')[0]
						const currentDate = new Date(datePart)

						if (!lastSaveDate || currentDate - lastSaveDate >= 1000 * 60 * 60 * 24 * 3) {
							newTimeArray.push(item)
							lastSaveDate = currentDate
						} else {
							newTimeArray.push('')
						}
					} else {
						newTimeArray.push('')
					}
				})

				console.log(newTimeArray, 'month')
			}
			break
		case 'halfYear':
			{
				let lastSaveDate = null
				arr.forEach((item) => {
					if (item && typeof item === 'string') {
						const datePart = item.split(' ')[0]
						const currentDate = new Date(datePart)

						if (!lastSaveDate || currentDate - lastSaveDate >= 1000 * 60 * 60 * 24 * 13) {
							newTimeArray.push(item)
							lastSaveDate = currentDate
						} else {
							newTimeArray.push('')
						}
					} else {
						newTimeArray.push('')
					}
				})
				console.log(newTimeArray, 'halfYear')
			}
			break
		default:
			return arr
	}

	return newTimeArray
}

// 生成均等分布的日期
export function generateEqualDateArray(arr: any[], dateType: string) {
	if (dateType === 'day') return arr
	const minDate = arr[0]
	const maxDate = arr[arr.length - 1]
	let insertCount = 0
	switch (dateType) {
		case 'week':
			insertCount = 5
			break
		case 'month':
			insertCount = 8
			break
		case 'halfYear':
			insertCount = 12
			break
		default:
			break
	}
	const minTimestamp = dayjs(minDate).valueOf()
	const maxTimestamp = dayjs(maxDate).valueOf()

	const totalDays = (maxTimestamp - minTimestamp) / (24 * 60 * 60 * 1000) // 计算总天数

	// 每个间隔的时间（天数）
	const intervalDays = totalDays / (insertCount + 1)

	const dateArray = [dayjs(minTimestamp).format('MM/DD')] // 首先插入最小日期

	// 均等插入日期
	for (let i = 1; i <= insertCount; i++) {
		const newTimestamp = minTimestamp + Math.round(i * intervalDays * 24 * 60 * 60 * 1000)
		dateArray.push(dayjs(newTimestamp).format('MM/DD'))
	}

	dateArray.push(dayjs(maxTimestamp).format('MM/DD')) // 最后插入最大日期
	return dateArray
}
