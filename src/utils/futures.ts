import { fixD, nul } from './MathUtils'
import { stContractStorageEnum } from '@/enums/storageKey-enum'
import { getItem, setItem } from '@/utils/storage.ts'
import { quotationTabThreeEnum } from '@/enums/quotation-enum'

/**
 * 设置合约 name  contract  无设置过 默认取合约列表第一位
 * @param {Array=} dataList - 合约列表
 */
export const setCoMarket = (dataList: any[]) => {
	let sort0 = ''
	if (dataList) {
		const contractList = dataList.sort((a, b) => a.sort - b.sort)
		const contractListName: any = []
		const contractListId: any = {}
		contractList.forEach((item, index) => {
			if (index === 0) {
				sort0 = item.contractName
			}
			contractListName.push(item.contractName)
			contractListId[item.contractName] = item.id
		})
		// todo 先复用之前逻辑
		const clientPathName = window.location.pathname.split('/')
		const clientContractNameArr = clientPathName.filter((x) => contractListName.includes(x))
		const clientContractName = clientContractNameArr[0]
		if (clientContractName) {
			localStorage.setItem('contractName', clientContractName)
			localStorage.setItem('contractId', contractListId[clientContractName])
		} else {
			const contractName = getItem('contractName')
			if (!contractName || contractListName.indexOf(contractName) === -1) {
				localStorage.setItem('contractName', sort0)
				localStorage.setItem('contractId', contractListId[sort0])
			}
		}
	}
}
/**
 * 设置合约 name  contract  无设置过 默认取合约列表第一位
 * @param {Array=} dataList - 合约列表
 */
export const setStandardDefault = (dataList: any[]) => {
	// 设置当前合约名称
	const stContractInfo: any = getItem(stContractStorageEnum.stContractInfo)
	// 1.url上是的有币对，有取币对 2.内存里面是否有合约，有取内存 3。没有就取合约列表第一位
	let contractInfo = {}
	// 默认没选择就取合约列表第一位
	if (dataList && dataList?.length > 0) {
		const firstItem = dataList[0]
		const coTypeSymbol = `${firstItem.contractType}_${firstItem.kind}_${firstItem.symbol.replace('-', '')}`
		contractInfo = {
			contractName: firstItem.contractName,
			contractId: firstItem.id,
			symbol: firstItem.symbol,
			coTypeSymbol: firstItem.subSymbol ? firstItem.subSymbol : coTypeSymbol
		}
	}
	// 内存里面是否有合约，有取内存
	if (stContractInfo && stContractInfo.contractId) {
		contractInfo = {
			contractName: stContractInfo.contractName,
			contractId: stContractInfo.contractId,
			symbol: stContractInfo.symbol,
			coTypeSymbol: stContractInfo.coTypeSymbol
		}
	}
	// url上是的有币对
	const hasUrl = hasSymbolURl(dataList)
	if (hasUrl) {
		contractInfo = {
			contractName: hasUrl.contractName,
			contractId: hasUrl.contractId,
			symbol: hasUrl.symbol,
			coTypeSymbol: hasUrl?.coTypeSymbol
		}
	}
	setItem(stContractStorageEnum.stContractInfo, contractInfo)
}
/**
 * 判断是否存在url上有币对
 * @param  dataList - 合约列表
 */
export const hasSymbolURl = (dataList: any[]) => {
	// url上是的有币对
	const clientPathName = window.location.pathname.split('/')
	//  标准合约列表中有，url币对，
	const urlContractName = dataList.find((item) => item.symbol === clientPathName[2])
	if (urlContractName) {
		const coTypeSymbol = `${urlContractName.contractType}_${urlContractName.kind}_${urlContractName.symbol.replace('-', '')}`
		const contractInfo = {
			...urlContractName,
			contractName: urlContractName.contractName,
			contractId: urlContractName.id,
			symbol: urlContractName.symbol,
			coTypeSymbol: urlContractName.subSymbol ? urlContractName.subSymbol : coTypeSymbol
		}
		return contractInfo
	}
	return false
}

/**
 * 设置合约类型
 * @param {Array=} data -
 */
export const setCoTypeSymbol = (data) => {
	if (data?.toLocaleLowerCase()) {
		const arr = data.split('-')
		return `${arr[0]}_${arr[1]}${arr[2]}`
	}
	return null
}
let isIframe = false
/* eslint-disable */
if (self !== top) {
	isIframe = true
}

// 计算小数点后面的数量
export const getDigit = (num: any) => {
	const arr = String(num).split('.')
	if (arr.length < 2) {
		return 0
	}
	return arr[1].length
}

/**
 * 数组排重
 * @param key 根据key进行排重
 * @param ar  数组
 * @param time 如果重复，根据time进行保留最新
 */
export const excludeRepeatArray = (key?: any, ar?: [], time?: string) => {
	let obj = {}
	if (!key || !ar || Object.prototype.toString.call(ar) !== '[object Array]') return
	ar.map((item) => {
		if (obj[item[key]]) {
			// 如果重复，保留time最新的数据
			if (time && item[time] - obj[item[key]][time] >= 0) {
				obj[item[key]] = item
			}
		} else {
			obj[item[key]] = item
		}
	})
	let newar = []
	for (let k in obj) {
		newar.push(obj[k])
	}
	return newar
}

/**
 * 新价精度
 * @param value  [number]  - 价格
 * @param pricefix [number] -精度单位
 */
export const fixPrice = (value: number, pricefix: number) => {
	if (value && Number(value)) {
		return fixD(value, pricefix)
	}
	return '--'
}

// 处理资金费率
export const fundRate = (value: number, precision: number = 5) => {
	if (value === 0) {
		return value
	}
	if (value) {
		let slie
		const val = parseFloat(value + '')
		if (val > 0) {
			slie = ''
		}
		if (val < 0) {
			slie = '-'
		}
		const num = Math.abs((value * 10000) / 100)
		return `${slie}${fixD(num, precision)}`
	}
	return '--'
}

// 将合约- 替换成空
export const replaceName = (name: string) => {
	if (!name) return '--'
	return name.replace('-', '')
}

// 涨跌幅处理
export const fixdRose = (value: any) => {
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
		const num = Math.abs((value * 10000) / 100)
		const newNum = Number(num.toString().match(/^\d+(?:\.\d{0,2})?/))
		if (newNum === 0) {
			return '0.00'
		}
		const format = `${slie}${fixD(newNum, 2)}`
		if (format === '0') {
			return '0.00'
		}
		return format
	}
	return '0.00'
}
// 张数转数量  数量  保留位数  合约面值
export const setVolume = (vol: any, fix: any, multiplier: any) => {
	let volume = vol
	volume = fixD(nul(vol, multiplier), fix)
	return volume
}
/**
 * @description: 方向颜色处理   开多（绿色） 开空（红色） 平多（红色） 平空（绿色）
 * @param {object} item 订单列表信息
 ** 开多 【OPEN & BUY】  开空【 OPEN & SELL】
 **	 平空 【 CLOSE & BUY】 平多【CLOSE & SELL】
 */
export const sideClass = (item: any) => {
	if (!item) return ''
	const { open, side } = item
	if ((open === 'OPEN' && side === 'BUY') || (open === 'CLOSE' && side === 'BUY')) {
		return 'text-function-buy'
	} else {
		return 'text-function-sell'
	}
}
/**
 * @description: 订单状态颜色
 * @param {object} item 订单列表信息
 */
export const statusOrderClass = (item: any) => {
	if (!item) return ''
	const { status } = item
	if (status === 2) {
		return 'text-text-success'
	} else if (status === 4) {
		return 'text-text-disabled'
	} else {
		return 'text-text-primary'
	}
}
/**
 * @description: 方向
 * @param {object} item 订单列表信息
 ** 开多 【OPEN & BUY】  开空【 OPEN & SELL】
 **	 平空 【 CLOSE & BUY】 平多【CLOSE & SELL】
 */
export const sideText = (item: any) => {
	if (!item) return ''
	const { open, side } = item
	if (open === 'OPEN' && side === 'BUY') {
		return 'sfutures.text19'
	} else if (open === 'OPEN' && side === 'SELL') {
		return 'sfutures.text21'
	} else if (open === 'CLOSE' && side === 'BUY') {
		return 'sfutures.text22'
	} else {
		return 'sfutures.text20'
	}
}
// 保证金比率 <40% 绿色 40%-79.99% 黄色  >79.99%黄色
export const marginRateColor = (rate: number) => {
	if (!rate) return 'text-function-buy'
	const formatRate = nul(rate, 100)
	if (!formatRate) return 'text-function-buy'
	if (formatRate < 40) {
		return 'text-function-buy'
	} else if (formatRate > 79.99) {
		return 'text-function-sell'
	} else {
		return 'text-link-default'
	}
}
// 设置红跌绿涨
export const setPosAndNegColor = (amount: any) => {
	if (amount < 0 || !amount) return 'text-function-sell'
	return 'text-function-buy'
}

/**
 * 标准合约币种显示
 * @param  symbol - 当前币种
 * @param  symbolInfo - 对应标准合约对应信息
 */
export const standardSymbol = (symbol: string, symbolInfo: object) => {
	if (!symbol) return '--'
	// 显示币种
	let name = ''
	const showIdex = symbolInfo.contractType === quotationTabThreeEnum.forex
	if (!showIdex) {
		name = symbolInfo?.base
	} else {
		name = symbolInfo?.base.replace(symbolInfo?.quote, '')
	}
	if (
		[quotationTabThreeEnum.cryptoCurrency, quotationTabThreeEnum.forex].includes(
			symbolInfo.contractType
		)
	) {
		return `${name}${symbolInfo?.quote}`
	} else {
		return name ? `${name}` : ''
	}
}

/**
 * array 多字段排序
 * @param  list - 排序列表
 * @param  filedInfo - 按照排序数组
 */
export const fieldSort = (list: [], filedInfo?: {}) => {
	if (!list) return list
	const filterInfo: any = filedInfo || {}
	if (filterInfo.upOrDown) {
		list.sort(function (a, b) {
			const prop = filterInfo.sortName
			const sortType = filterInfo.sortType
			const valueA = sortType === 1 ? (a[prop] === '--' ? 0 : parseFloat(a[prop])) : a[prop]
			const valueB = sortType === 1 ? (b[prop] === '--' ? 0 : parseFloat(b[prop])) : b[prop]
			const direction = filterInfo.upOrDown
			const multiplier = direction === 'asc' ? 1 : -1
			// 数字对比
			if (sortType === 1) {
				if (valueA < valueB) {
					return -1 * multiplier
				} else if (valueA > valueB) {
					return 1 * multiplier
				}
			} else {
				// 字符串对比
				if (direction === 'asc') {
					return valueA?.localeCompare(valueB)
				} else if (direction === 'desc') {
					return valueB?.localeCompare(valueA)
				}
			}
			return 0
		})
	}
	return list
}
/**
 * 标准合约币种显示
 * @param  symbolInfo - 对应标准合约对应信息
 */
export const standardShowSymbol = (symbolInfo: object, line?: false) => {
	if (!symbolInfo) return '--'
	// 显示币种
	let name = ''
	const showIdex = symbolInfo.contractType === quotationTabThreeEnum.forex
	if (!showIdex) {
		name = symbolInfo?.base
	} else {
		name = symbolInfo?.base.replace(symbolInfo?.quote, '')
	}
	if (
		[
			quotationTabThreeEnum.bulk,
			quotationTabThreeEnum.index,
			quotationTabThreeEnum.stock,
			quotationTabThreeEnum.etf
		].includes(symbolInfo.contractType)
	) {
		return symbolInfo?.base
	}
	return `${name}${symbolInfo?.quote}`
}
/**
 * 标准合约+永续合约币对显示
 * @param  symbolInfo - 合约对应信息
 */

export const contractSymbol = (symbol: object) => {
	// console.log(symbol,'symbol=====')
	if (symbol.contractType?.startsWith('B_')) {
		return standardShowSymbol(symbol)
	} else {
		return `${symbol.base}${symbol?.quote}`
	}
}

/**
 * 标准合约+永续合约根据合约名称 标准： B_3-AUDCAD-CAD  永续
 * @param  contractName - 合约名称
 * @param  isStand - 是否是标准
 */

export const contractNameSymbol = (contractName: string, isStand?: boolean) => {
	if (!contractName) return
	const splictSym: any = contractName?.split('-')
	// 标准
	if (isStand || (splictSym && splictSym.length > 2)) {
		const contractType = splictSym[0]
		if (
			[
				quotationTabThreeEnum.bulk,
				quotationTabThreeEnum.index,
				quotationTabThreeEnum.stock,
				quotationTabThreeEnum.etf,
				quotationTabThreeEnum.forex
			].includes(contractType)
		) {
			return splictSym[1]
		} else {
			return `${splictSym[1]}${splictSym[2]}`
		}
	} else {
		return contractName.replace('-', '')
	}
}

/**
 * 标准合约+永续合约币对显示
 * @param  symbolInfo - 合约对应信息
 * @param symbol 分割的symbol key值
 * @param contractName  contractName key值
 */
export const contractShowSymbol = (
	symbolInfo: object,
	contractName = 'contractName',
	symbol = 'symbol'
) => {
	if (!symbolInfo) return '--'
	if (symbolInfo.contractType === 'E' || symbolInfo[contractName].startsWith('E-')) {
		return symbolInfo[symbol]?.replace('-', '')
	} else {
		// 显示币种
		// console.log(symbolInfo,'symbolInfo===')
		const sliceName = symbolInfo[symbol] ? symbolInfo[symbol] : symbolInfo[contractName]
		const splictSym = sliceName?.split('-') || ['', '']
		if (!splictSym.length) return symbolInfo.contractName?.replace('-', '')
		let name = ''
		const showIdex = symbolInfo.contractType === quotationTabThreeEnum.forex
		if (!showIdex) {
			name = splictSym[0] || ''
		} else {
			name = splictSym[0].replace(splictSym[1], '') || ''
		}
		if (
			[quotationTabThreeEnum.cryptoCurrency, quotationTabThreeEnum.forex].includes(
				symbolInfo.contractType
			)
		) {
			return `${name}${splictSym[1]}`
		} else {
			return `${name || ''}`
		}
	}
}

export function formatNumberZero(num: string) {
	let str = num
	// 去除末尾的零
	str = str.replace(/\.?0+$/, '')
	// 如果结果是空字符串（如 0.000 的情况），返回 "0"
	return str === '' ? '0' : str
}
