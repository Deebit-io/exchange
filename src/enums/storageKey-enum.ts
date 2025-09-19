/**
 * @description 永续合约存储key
 */
export enum contractStorageEnum {
	contractInfo = 'contractInfo',
	publicInfo = 'publicInfo',
	contractName = 'contractName',
	coUnitType = 'coUnitType',
	isShowCurPosition = 'isShowCurPosition'
}
/**
 * @description 标准合约存储key
 */
export enum stContractStorageEnum {
	stContractInfo = 'stContractInfo', // 标准合约所有信息都存在里面
	contractGroupList = 'contractGroupList',
	stContractName = 'stContractName',
	stCoUnitType = 'stCoUnitType'
}

/**
 * @description k线存储key
 */
export enum klineStorageEnum {
	mainActive = 'mainActive', // 主图指标
	subActive = 'subActive', // 副图指标
	candleType = 'candleType', //k线类型
	priceType = 'priceType', //价格类型
	lastTimeS = 'lastTimeS', // 时间间隔
	studyTemplate = 'studyTemplate' // tv模板
}
