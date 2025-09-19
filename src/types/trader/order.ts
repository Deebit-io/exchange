/**  types @trader-order  */
export type TOrder = {
	name: string
	long: boolean
	longShort: string
	profitLoss: string
	returnRate: string
	noPositions: string
	margin: string
	marginRatio: string
	avgOpenPrice: string
	currentPrice: string
	liquidityPrice: string
}

export type THistoricalOrder = {
	name: string
	long: boolean
	longShort: string
	openingT: string
	closingT: string
	avgOpenPrice: string
	avgClosePrice: string
	yield: string
	rateOfReturn: string
	closeVolume: string
	ended: boolean
}
