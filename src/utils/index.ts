import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import { REG_RULE } from './Constant'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { fixD, thousandsComma } from './MathUtils'
import { app } from '@/main.ts'
import { useMarketStore } from '@/store/modules/market'
import { ICommunityContentSpanType } from '@/enums/community-enum.ts'
import { DEFAULT_LANG } from '@/constants'
import Big from 'big.js'
import copy from 'copy-to-clipboard'
import { standardShowSymbol } from './futures'
export const generateUUID = () => {
	return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
		const r = (Math.random() * 16) | 0,
			v = c === 'x' ? r : (r & 0x3) | 0x8
		return v.toString(16)
	})
}

export function generateRandomId(length = 16) {
	const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
	let result = ''
	for (let i = 0; i < length; i++) {
		result += chars.charAt(Math.floor(Math.random() * chars.length))
	}
	return result
}

export function getOrCreateDeviceId() {
	const key = 'device_id'
	let deviceId = localStorage.getItem(key)
	if (!deviceId) {
		deviceId = generateRandomId(16)
		localStorage.setItem(key, deviceId)
	}
	return deviceId
}

export const getUTC8TimeString = () => {
	// 获取当前时区偏移量（以分钟为单位）
	const offsetMinutes = new Date().getTimezoneOffset()

	const offsetHours = -offsetMinutes / 60

	// 构建 UTC+8 的时区字符串
	return `UTC${offsetHours >= 0 ? '+' : ''}${offsetHours}`
}

// 时间格式化
export const formatTime = (dateTime: any) => {
	if (!dateTime) return ''
	const date = new Date(dateTime)
	const year = date.getFullYear()
	const month = date.getMonth() + 1
	const day = date.getDate()
	const hours = date.getHours()
	const minutes = date.getMinutes()
	const seconds = date.getSeconds()
	function s(t: any) {
		return t < 10 ? `0${t}` : t
	}
	return `${year}/${s(month)}/${s(day)} ${s(hours)}:${s(minutes)}:${s(seconds)}`
}

// 获取日-月
export const getMonthAndDay = (dateTime: any) => {
	if (!dateTime) return ''
	const date = new Date(dateTime)
	const month = date.getMonth() + 1
	const day = date.getDate()
	// 返回格式化的月份和日期
	return `${month}-${day}`
}

// 时间戳转格式化
export const formatDate = (
	date?: [string, number],
	fmtStr = 'YYYY/MM/DD HH:mm:ss',
	isUTC?: false
) => {
	dayjs.extend(utc)
	if (date) {
		if (isUTC) {
			return dayjs.utc(date).format(fmtStr)
		}
		return dayjs(date).format(fmtStr)
	} else {
		if (isUTC) {
			return dayjs.utc().format(fmtStr)
		}
		return dayjs().format(fmtStr)
	}
}

// 获取权限并复制文本到剪贴板
export const copyTextToClipboard = (text: string, options?: { cb: () => void }) => {
	copy(text, {
		format: 'text/plain',
		onCopy: options?.cb
	})
}
// 获取权限并复制文本到剪贴板
export const pasteText = () => {
	// 请求剪贴板权限
	return navigator.clipboard.readText()
}
export const getIsPhoneStatus = (account: string) => {
	return account.length > 2 && !account.includes('@') && REG_RULE.OnlyNumber.test(account)
}
/**
 * 舍去小数点后 n 位
 * @param {number} number - 需要处理的数值
 * @param {number} n - 要舍去的小数位数
 * @return {string} - 处理后的字符串
 */
function truncateDecimals(number, n) {
	const factor = Math.pow(10, n)
	const truncatedNumber = Math.floor(number * factor) / factor
	return truncatedNumber.toLocaleString('zh-CN', {
		minimumFractionDigits: n,
		maximumFractionDigits: n
	})
}
export const fixRateUSDT = (
	price: number | string, // 金额
	coin: string, // 当前货币
	fiatInfo: any, // 目标法币
	showLogo: boolean = true,
	precision?: number,
	showLTS?: boolean, // 是否显示'< 0.01'
	isCurrency?: boolean //是否显示货币单位
) => {
	const appStore = useAppStore()
	// 存储货币单位
	appStore.setCurrencyUnit(fiatInfo.lang_logo)
	if (!fiatInfo) {
		return isCurrency ? fiatInfo.lang_logo + '0.00' : '--'
	}
	if (!fiatInfo[coin]) {
		return isCurrency ? fiatInfo.lang_logo + '0.00' : '--'
	}
	if (!price) return isCurrency ? fiatInfo.lang_logo + '0.00' : '0.00'
	const pric = Big(price).times(fiatInfo[coin]).toFixed()
	if (`${parseFloat(pric as any)}` !== 'NaN') {
		const rate = precision
			? precision
			: typeof fiatInfo.symbolPrecision !== 'undefined'
				? fiatInfo.symbolPrecision
				: Number(fiatInfo.coin_fiat_precision) || 4

		const amount = pric.split('.')[0]
		const decimalCount = pric.split('.')[1]
		let displayDecimalCount = decimalCount
			? decimalCount.substring(0, rate).replace(/0+$/, '')
			: '00' // 避免小数位按精度截取后都是0
		if (displayDecimalCount.length < 2) {
			displayDecimalCount = displayDecimalCount.padEnd(2, '0')
		} //如果截取后的小数部分长度不足两位，补足至两位

		let result = truncateDecimals(amount, 0) + '.' + displayDecimalCount
		// 如果结果为 0，则去掉负号
		if (parseFloat(result) === 0) {
			result = result.replace('-', '')
		}
		// 如果截取后的 result 是 "0.00"，并且实际的 pric 在 0 到 0.01 之间，则根据 showLTS 来显示 "<0.01"
		if (showLTS && parseFloat(result) === 0 && parseFloat(pric) > 0 && parseFloat(pric) < 0.01) {
			result = '<0.01'
		}

		return showLogo ? fiatInfo.lang_logo + result : result
	}
	return isCurrency ? fiatInfo.lang_logo + '0.00' : '--'
}

// 成交量
export const fixRateNumUnit = (
	price: number | string, // 金额
	coin: string, // 当前货币
	fiatInfo: any // 目标法币
) => {
	if (!fiatInfo) {
		return '--'
	}
	if (!fiatInfo[coin]) {
		return '--'
	}
	if (!price) return '--'
	const pric = fiatInfo[coin] * Number(price)
	const rate =
		typeof fiatInfo.symbolPrecision !== 'undefined'
			? fiatInfo.symbolPrecision
			: fiatInfo.coin_fiat_precision || 4
	if (`${parseFloat(pric as any)}` !== 'NaN') {
		const numUnit = formatNumUnit(Number(pric.toFixed(rate)))
		return fiatInfo.lang_logo ? fiatInfo.lang_logo + numUnit : numUnit
	}
	return '--'
}
const timeCondition = {
	minute: 60 * 1000,
	hour: 60 * 60 * 1000,
	day: 60 * 60 * 24 * 1000,
	day2: 60 * 60 * 24 * 2 * 1000,
	day3: 60 * 60 * 24 * 3 * 1000,
	day4: 60 * 60 * 24 * 4 * 1000,
	year: 60 * 60 * 24 * 365 * 1000
}

export const calcDisplayTimeText = (time: string | Date) => {
	const t = app.config.globalProperties.$t
	const currentDate = new Date()
	const timeStamDate = new Date(time)
	const dayDiff = currentDate.setHours(0, 0, 0, 0) - timeStamDate.setHours(0, 0, 0, 0)
	const currentTimeStamp = +new Date()
	const timeStampParams = +new Date(time)
	const diffTimeParams = currentTimeStamp - timeStampParams // 相差的秒数

	// 处理后台生成帖子 选择未来时间情况
	if (diffTimeParams <= 0) {
		return t('utils.txt1')
	}

	switch (true) {
		case dayDiff === 0:
			if (diffTimeParams < timeCondition.minute) {
				return t('utils.txt1')
			} else if (diffTimeParams < timeCondition.hour) {
				return `${Math.floor(diffTimeParams / 60 / 1000)}${t('utils.txt2')}`
			} else {
				return `${Math.floor(diffTimeParams / 60 / 60 / 1000)}${t('utils.txt3')}`
			}
		case dayDiff === timeCondition.day: // 两天内
			return `${t('utils.txt4')}`
		case dayDiff === timeCondition.day2: // 三天内
			return `${t('utils.txt5')}`
		case dayDiff === timeCondition.day3: // 四天内
			return `${t('utils.txt6')}`
		case diffTimeParams < timeCondition.year &&
			timeStamDate.getFullYear() === currentDate.getFullYear(): // 一年内
			return dayjs(timeStampParams).format('MM-DD')
		default:
			return dayjs(timeStampParams).format('YYYY-MM-DD')
	}
}

// export const getImage = (path: string) => {
// 	return new URL(path, import.meta.url).href
// }

// 计算M K
export const formatNumUnit = (val: number, fixNum?: number, isMAxB?: boolean) => {
	if (!val) return 0
	const getNum = function (num: number, str: string, unit: string) {
		const int: any = str.slice(0, 0 - num)
		const inM = str.slice(0 - num)
		const thousandsInt = thousandsComma(int)
		return `${thousandsInt}.${inM.slice(0, fixNum || 2)}${unit}`
	}
	if (!Number.isNaN(val)) {
		const valStr = val?.toString()
		const integer = valStr?.split('.')[0]
		let returnStr: any = val
		if (integer.length < 4) {
			returnStr = fixD(val, fixNum)
		} else if (integer.length < 7) {
			returnStr = getNum(3, integer, 'K')
		} else if (integer.length < 10) {
			returnStr = getNum(6, integer, 'M')
		} else if (integer.length === 10 || integer.length === 11 || integer.length === 12 || isMAxB) {
			returnStr = getNum(10, integer, 'B')
		} else if (integer.length === 13 && !isMAxB) {
			returnStr = getNum(13, integer, 'T')
		}
		return `${returnStr ? returnStr : fixD(val, fixNum)}`
	}
	return `${fixNum ? fixD(val, fixNum) : val}`
}

// 获取默认coin
export const getCoin = (base?: any) => {
	if (!base) return ''
	const appStore = useAppStore()
	const commonPublicCoin = appStore?.publicIcon || {}
	return commonPublicCoin[base]
}

export const getIconUrl = (symbol: string) => {
	const appStore = useAppStore()
	if (!symbol) return
	const iconUrl = appStore.publicIcon[symbol] || ''
	return iconUrl
}
export const roundToNDecimalPlaces = (amount: string, coinName: string, decimalCount?: number) => {
	if (!amount || !Number(amount)) return '0.00'
	const appStore = useAppStore()
	const n = decimalCount ?? appStore.publicInfo.market?.coinList[coinName]?.showPrecision ?? 2
	const amountStr = amount.toString()

	const [integerPart, decimalPart] = amountStr.split('.')

	let truncatedDecimalPart = decimalPart ? decimalPart.slice(0, n).replace(/0+$/, '') : '' // 截取精度并 末尾去零处理

	// 如果截取后的小数部分长度不足两位，补足至两位
	if (truncatedDecimalPart.length < 2) {
		truncatedDecimalPart = truncatedDecimalPart.padEnd(2, '0')
	}

	let formattedAmount = integerPart
	if (truncatedDecimalPart) {
		formattedAmount += '.' + truncatedDecimalPart
	}
	const formattedInteger = new Intl.NumberFormat('zh-CN').format(Number(integerPart))
	return isNaN(Number(formattedAmount))
		? '0.00'
		: truncatedDecimalPart
			? formattedInteger + '.' + (Number(truncatedDecimalPart) ? truncatedDecimalPart : '00')
			: formattedInteger + '.00'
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

	// if (value && value !== '--') {
	// 	const numValue = Number(value)
	// 	if (!isNaN(numValue) && numValue > 0 && numValue < 0.01) {
	// 		return '+0.01'
	// 	}

	// 	let slie = ''
	// 	const val = parseFloat(value)
	// 	if (val > 0) {
	// 		slie = '+'
	// 	}
	// 	if (val < 0) {
	// 		slie = '-'
	// 	}
	// 	const num = Math.abs((value * 10000) / 100)
	// 	const format = `${slie}${Number(num.toString().match(/^\d+(?:\.\d{0,2})?/))}`
	// 	if (format === '0') {
	// 		return '0.00'
	// 	}
	// 	return format
	// }
	// return '0.00'
}

// 涨跌幅文字处理
export const fixdRoseTxtColor = (rose: any) => {
	if (
		!rose ||
		rose === 0 ||
		rose === '0' ||
		rose === '0%' ||
		rose === '0.00%' ||
		rose === '--' ||
		rose === '0.00'
	)
		return 'text-text-tertiary'
	if (rose > 0) return 'text-function-buy'
	return ' text-function-sell'
}
// 涨跌幅文字处理
export const fixdRoseTxtAndBgColor = (rose: any) => {
	if (
		!rose ||
		rose === 0 ||
		rose === '0' ||
		rose === '0%' ||
		rose === '0.00%' ||
		rose === '--' ||
		rose === '0.00'
	)
		return 'text-text-tertiary'
	if (rose > 0) return 'text-function-buy bg-function-buy-light-background'
	return ' text-function-sell bg-function-sell-light-background'
}
// 开单颜色和背景色处理
export const directionTxtAndBgColor = (direction: any) => {
	if (direction === 'BUY') return 'text-function-buy bg-function-buy-light-background'
	return 'text-function-sell bg-function-sell-light-background'
}
// 涨跌幅背景颜色处理
export const fixdRoseBgColor = (rose: any, theme: any) => {
	if (
		!rose ||
		rose === 0 ||
		rose === '0' ||
		rose === '0%' ||
		rose === '0.00%' ||
		rose === '--' ||
		rose === '0.00'
	)
		return theme === 'dark' ? 'bg-background-tooltip' : 'bg-text-inverse-secondary'
	if (rose > 0) return 'bg-function-buy'
	return 'bg-function-sell'
}
// 涨跌幅文字大小处理
export const fixdRoseSize = (rose: any) => {
	if (
		!rose ||
		rose === 0 ||
		rose === '0' ||
		rose === '0%' ||
		rose === '0.00%' ||
		rose === '--' ||
		rose === '0.00'
	)
		return 'text-style-medium-400'
	if (rose.length > 12) return 'text-style-small-400'
	return 'text-style-medium-400'
}

// h5 币种名称大小样式
export const fixdBaseSize = (data: any) => {
	if (!data || !data.length) return 'text-style-body-700'
	if (data.length > 7) return 'text-style-small-700'
	return 'text-style-body-700'
}
export const filterEmptyFields = <T>(obj: T): Partial<T> => {
	return Object.fromEntries(
		Object.entries(obj).filter(
			// eslint-disable-next-line @typescript-eslint/no-unused-vars
			([key, value]) => value !== null && value !== undefined && value !== ''
		)
	) as Partial<T>
}
const googleLangEnum = {
	el_GR: 'zh-TW',
	en_US: 'en',
	it_IT: 'it',
	ja_JP: 'ja',
	ko_KR: 'ko',
	pt_BR: 'pt-BR',
	ru_RU: 'ru',
	th_TH: 'th',
	vi_VN: 'vi'
} as const

// 本机语言对应值
export const localLangEnum = {
	'zh-CN': `zh_CN`,
	'zh-TW': `el_GR`,
	'zh-HK': `el_GR`,
	en: `en_US`,
	ja: `ja_JP`,
	ko: `ko_KR`,
	ru: `ru_RU`,
	fr: `fr_FR`,
	es: `es_ES`,
	pt: `pt_BR`,
	tr: `tr_TR`,
	vi: `vi_VN`,
	th: `th_TH`,
	id: `id_ID`,
	it: `it_IT`,
	pl: `pl_PL`,
	uk: `uk_UA`,
	sk: `sk_SK`,
	sl: `sl_SI`,
	sv: `sv_SE`,
	ro: `ro_RO`,
	hu: `hu_HU`,
	lo: `lo_LA`,
	lv: `lv_LV`,
	bg: `bg_BG`,
	cs: `cs_CZ`,
	xl: `xl_XL`,
	da: `da_DK`,
	de: `de_DE`,
	kk: `kk_KZ`
} as any

// export const getUserLolLang = () => {
// 	const lang = (navigator.language || '').toLocaleLowerCase().split('-')[0]
// 	if (navigator.language.includes('zh')) {
// 		return localLangEnum[navigator.language]
// 	} else {
// 		return localLangEnum[lang] || DEFAULT_LANG
// 	}
// }
// 系统语言简体中文改为繁体中文
export const getUserLolLang = () => {
	const lang = (navigator.language || '').toLocaleLowerCase()
	if (lang.startsWith('zh')) {
		return 'el_GR'
	}
	const shortLang = lang.split('-')[0]
	return localLangEnum[lang] || localLangEnum[shortLang] || DEFAULT_LANG
}

// 使用 `keyof typeof` 来获取键的类型
type GoogleLangEnumKeys = keyof typeof googleLangEnum
export const initCaptchaV3Script = (config: { v2Key: string; v3Key: string }) => {
	return
	const v3ScriptEl = document.createElement('script')
	const globalLan = useAppStore().globalLan
	const lang = googleLangEnum[globalLan as GoogleLangEnumKeys] || localStorage.getItem('language')
	const { v3Key } = config
	v3ScriptEl.onload = () => {
		grecaptcha.enterprise.ready(async () => {
			// new CustomEvent('google-captcha-v3-ready')
		})
	}
	v3ScriptEl.src = `https://www.google.com/recaptcha/enterprise.js?render=${v3Key}&hl=${lang}`
	document.getElementsByTagName('head')[0].appendChild(v3ScriptEl)
}
export const initCaptchaScriptV2 = (config: {
	v2Key: string
	v3Key: string
	action: string
	callback?: () => void
}) => {
	return
	const v2ScriptEl = document.createElement('script')
	const { v2Key, callback, action = 'LOGIN' } = config
	const globalLan = useAppStore().globalLan
	const lang = googleLangEnum[globalLan as GoogleLangEnumKeys]

	v2ScriptEl.async = true
	v2ScriptEl.defer = true
	window.onCaptchaV2LoadCallback = () => {
		console.log('v2script', v2Key)
		grecaptcha.enterprise.render('html_element', {
			sitekey: v2Key,
			callback: callback,
			// size: 'invisible',
			action: action
		})
	}
	v2ScriptEl.src = `https://www.google.com/recaptcha/enterprise.js?onload=onCaptchaV2LoadCallback&render=explicit&hl=${lang}`
	document.getElementsByTagName('head')[0].appendChild(v2ScriptEl)
}

/**
 * 检测是否PC
 * @returns
 */
export function checkIsWeb() {
	let mq = 'web'
	const mqlWeb = window.matchMedia('(min-width: 1200px)')
	const mqlPd = window.matchMedia('(min-width: 744px) and (max-width: 1200px)')
	const mqlPh = window.matchMedia('(max-width: 744px)')
	if (mqlWeb.matches) {
		mq = 'web'
	} else if (mqlPd.matches) {
		mq = 'pd'
	} else if (mqlPh.matches) {
		mq = 'ph'
	}
	return mq === 'web'
}

export const getPaymentColor = (key: string) => {
	if (!key) return
	const ksyStr = key.toLocaleLowerCase()
	switch (true) {
		case ksyStr.includes('all'):
			return 'bg-link-default'
		case ksyStr.includes('alipay'):
			return '#01A9F2'
		case ksyStr.includes('wxpay'):
			return '#2DC100'
		case ksyStr.includes('paytm'):
			return '#0B2D6E'
		case ksyStr.includes('upi'):
			return '#6D6E72'
		case ksyStr.includes('bank.transfer'):
			return '#F0B90B'
		case ksyStr.includes('paypal'):
			return '#3B85E1'
		case ksyStr.includes('paynow'):
			return '#175FF8'
		case ksyStr.includes('qiwi'):
			return '#EE9235'
		case ksyStr.includes('interac'):
			return '#F4BC4D'
		case ksyStr.includes('western.union'):
			return '#365578'
		case ksyStr.includes('swift'):
			return '#DA7F50'
		case ksyStr.includes('imps'):
			return '#F5791F'
		default:
			return ''
	}
}

export enum IEventBusName {
	closeCreatOrderDialog = 'closeCreatOrderDialog',
	closeLayoutSearchDialog = 'closeLayoutSearchDialog',
	loadedI18NLang = 'loadedI18NLang',
	updateEditorContent = 'updateEditorContent',
	saveChartImage = 'saveChartImage',
	showSettingModal = 'showSettingModal',
	closeTraderEvaluaDialog = 'closeTraderEvaluaDialog',
	updateKolStatus = 'updateKolStatus',
	updateNoMessageCount = 'updateNoMessageCount',
	reRenderCapitalChart = 'reRenderCapitalChart'
}

export const topicContentToHtml = (content: string) => {
	const marketStore = useMarketStore()
	let str = content

	if (!str) {
		return ''
	}
	// 帖子内容转html
	// 话题转换
	str = str.replace(
		/#(((?!#).)*?)\s/g,
		(match) =>
			`<span class="text-style-body-2-700 cursor-pointer hover-underline text-link-default topic-content-point-trigger-container" data-topicContent="${match.trim()}" data-type="${ICommunityContentSpanType.talkingPoint}">${match}</span>`
	)
	// 币对转换
	str = str.replace(/\[0f250d4882f9ebb9\{(?<contractType>.+?)\|(?<id>.+?)}]/g, (_, ...group) => {
		const namedObj = group[group.length - 1]
		// 去掉了标准合约列表(这里不可用)
		// const showItem = marketStore.standardMarketList.find((x) => x.id === +namedObj.id)
		// 使用合约币种列表(已经去掉了标准合约列表)
		const showItem = marketStore.pertualMarketList.find((x) => x.id === +namedObj.id)
		let url = ''

		if (showItem?.contractType?.startsWith('B_0') && showItem?.base) {
			url = getCoin(showItem.base)
		} else if (showItem?.name) {
			url = getCoin(showItem.base)
			// url = getCoin(showItem.name)
		}
		if (url) {
			return `<img src="${url}" data-id="${namedObj.id}" data-cusymbol="${showItem ? showItem.cusymbol : ''}" data-type="${ICommunityContentSpanType.tradeSymbol}" style="width: 16px; height: 16px; margin: 0 4px; display: inline-block; vertical-align: center; transform: translateY(-2px);" /><span class="text-style-body-2-700 hover-underline cursor-pointer text-link-default topic-content-point-trigger-container" data-id="${namedObj.id}" data-cusymbol="${showItem ? showItem.cusymbol : ''}" data-type="${ICommunityContentSpanType.tradeSymbol}">${showItem ? standardShowSymbol(showItem) : namedObj.id} </span>`
		}

		return `<span class="text-style-body-2-700 hover-underline cursor-pointer text-link-default topic-content-point-trigger-container" data-id="${namedObj.id}" data-cusymbol="${showItem ? showItem.cusymbol : ''}" data-type="${ICommunityContentSpanType.tradeSymbol}">${showItem ? standardShowSymbol(showItem) : namedObj.id} </span>`
	})
	// @转换
	str = str.replace(/\[25738CEBDAC49C49\{(?<nickName>.+?)\|(?<uid>.+?)}]/g, (_, ...group) => {
		const namedObj = group[group.length - 1]
		return `<span class="text-style-body-2-700 hover-underline cursor-pointer text-link-default topic-content-point-trigger-container" data-uid="${namedObj.uid}" data-nickName="${namedObj.nickName}" data-type="${ICommunityContentSpanType.mention}">@${namedObj.nickName} </span>`
	})
	return str
}
export const loadScript = (
	src: string | string[],
	successCallback?: () => void,
	errorCallback?: () => void
) => {
	if (typeof src === 'string') {
		const scriptEl = document.createElement('script')
		scriptEl.onload = () => {
			successCallback && successCallback()
		}
		scriptEl.onerror = () => {
			errorCallback && errorCallback()
		}
		scriptEl.src = src
		document.getElementsByTagName('head')[0].appendChild(scriptEl)
	} else {
		let suc = 0
		let fail = 0
		src.forEach((item) => {
			const scriptEl = document.createElement('script')
			scriptEl.onload = () => {
				suc += 1
				if (suc === src.length) {
					successCallback && successCallback()
				}
			}
			scriptEl.onerror = () => {
				fail += 1
				if (!fail) {
					errorCallback && errorCallback()
				}
			}
			scriptEl.src = item
			document.getElementsByTagName('head')[0].appendChild(scriptEl)
		})
	}
}
// 脱敏处理用户名
export const handleName = (str: string | number) => {
	if (str !== 0 && !str) return ''
	str = str + ''
	if (str.includes('@')) {
		const arr = str.split('@')
		if (arr.length === 2) {
			const str1 = arr[0]
			const str2 = arr[1]
			if (str1.length <= 3) {
				return str1.slice(0, 1) + '*' + '@' + str2
			} else {
				return str1.slice(0, 1) + '*'.repeat(str1.length - 2) + str1.slice(-1) + '@' + str2
			}
		}
	} else if (str.match(/^\d+$/g)) {
		if (str.length > 8) {
			return str.slice(0, 3) + '****' + str.slice(-4)
		} else if (str.length > 5) {
			return str.slice(0, 2) + '**' + str.slice(-2)
		}
	} else if (str.length >= 20) {
		return str.slice(0, 16) + '...'
	}
	return str
}
export const isUndefinedOrNull = (obj: any) => {
	const typeStr = Object.prototype.toString.call(obj).slice(8, -1).toLowerCase()
	return typeStr === 'undefined' || typeStr === 'null'
}
