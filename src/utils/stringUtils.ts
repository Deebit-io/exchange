export function truncateString(str: string, length: number): string {
	if (!str) return ''
	if (str.length <= length) {
		return str
	}

	const prefixLength = Math.floor((length - 3) / 2)
	const suffixLength = Math.ceil((length - 3) / 2)

	const prefix = str.substr(0, prefixLength)
	const suffix = str.substr(str.length - suffixLength)
	return `${prefix}...${suffix}`
}

/**
 * @description: 字符串脱密
 * @param  str 字符串
 * @param  prefixLength 前缀长度
 * @param  suffixLength 后缀长度
 * @param  replaceStr 脱敏标识
 * @param  useMask 字符小于前缀和后缀的长度时 返回脱敏标识还字符本身
 */
export function strDesensitization(
	str: string,
	prefixLength: number = 3,
	suffixLength: number = 3,
	replaceStr: string = '****',
	useMask: boolean = false
): string {
	// 如果字符串长度不足以截取指定的前缀和后缀，直接返回原字符串或脱敏标识
	if (str.length <= prefixLength + suffixLength) {
		return useMask ? replaceStr : str
	}

	// 截取前缀和后缀，中间部分用 replaceStr 替换
	const prefix = str.slice(0, prefixLength)
	const suffix = str.slice(-suffixLength)
	return `${prefix}${replaceStr}${suffix}`
}
