export function isExternal(str: string) {
	return /^(https?:|mailto:|tel:)/.test(str)
}

export function isCode(str: string) {
	return /^[0-9]{6}$/.test(str)
}

export function isObject(obj: any) {
	return Object.prototype.toString.call(obj) === '[object Object]'
}

export function isEmail(str: string) {
	return /^\w+([-+.]\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*$/.test(str)
}

export function isMobile(str: string) {
	if (/[+\s]/.test(str)) {
		try {
			const phone = str.split(' ')[1]
			return /^[0-9]{7,15}$/.test(phone)
		} catch {
			return false
		}
	}
	return /^[0-9]{7,15}$/.test(str)
}

export function isUsername(str: string) {
	return /^[a-zA-Z0-9]{1,}$/.test(str)
}

export function isUsernameFull(str: string) {
	return /(?=.*[a-zA-Z])[a-zA-Z0-9]{6,16}/g.test(str) || isEmail(str)
}

export function isPassword(str: string) {
	return /[a-zA-Z]/.test(str) && /[0-9]/.test(str)
}

export function isLength(str: string, min: number, max: number) {
	const length = str.length
	return length >= min && length <= max
}

export function hasSpace(str: string) {
	return /\s+/g.test(str)
}

export function hasSpecialChar(str: string) {
	// eslint-disable-next-line prefer-regex-literals
	return RegExp(
		"[`~!@#$^&*()=|{}':;',\\[\\].<>/?~！@#￥……&*（）——|{}【】‘；：”“'。，、？\"+]"
	).test(str)
}
export function ipFlag(val: any) {
	let flag = false
	if (!val) {
		flag = true
	} else {
		const ip = '^((25[0-5]|2[0-4]\\d|[01]?\\d\\d?)($|(?!\\.$)\\.)){4}$' // ip正则
		flag = new RegExp(ip, 'g').test(val)
	}
	return flag
}
export function ipMax(value: any) {
	if (value.indexOf(',') !== -1) {
		if (value.charAt(value.length - 1) === ',') {
			// 如果最后一位是,删除最后一位再进行处理
			const attr = value.substring(0, value.length - 1).split(',')
			const len = attr.length
			console.log(len <= 5, len, 'len <= 5=====')
			return len <= 5
		} else {
			// 否则正常处理
			const attr = value.split(',')
			const len = attr.length
			console.log(len <= 5, len, 'len <= 5=====')
			return len <= 5
		}
	}
	return true
}
// 校验IP
export function dealIp(value: string) {
	let a = true
	if (value.indexOf(',') !== -1) {
		if (value.charAt(value.length - 1) === ',') {
			// 如果最后一位是,删除最后一位再进行处理
			const attr = value.substring(0, value.length - 1).split(',')
			const len = attr.length
			if (len <= 5) {
				attr.forEach((obj: any) => {
					if (ipFlag(obj)) {
						a = true
					} else {
						a = false
					}
				})
			} else {
				a = false
			}
		} else {
			// 否则正常处理
			const attr = value.split(',')
			const len = attr.length
			if (len <= 5) {
				attr.forEach((obj: any) => {
					if (ipFlag(obj)) {
						a = true
					} else {
						a = false
					}
				})
			} else {
				a = false
			}
		}
	} else {
		a = ipFlag(value)
	}
	return a
}
