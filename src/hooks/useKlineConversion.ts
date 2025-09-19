export function useKlineConversion() {
	/**
	 * K线数据去重
	 */
	const insertUniqueKlineDataArray = (existingArray: Array<any>, newDataArray: Array<any>) => {
		const array: any[] = []
		newDataArray.forEach((newData: any) => {
			const idExists = existingArray.some((item: any) => item.id === newData.id)
			if (!idExists) {
				// 如果 id 不存在，则插入新数据
				array.push(newData)
			}
		})
		return array
	}

	return {
		insertUniqueKlineDataArray
	}
}
