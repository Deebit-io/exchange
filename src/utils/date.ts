import dayjs from 'dayjs'

const DATA_FORMAT = 'YYYY-MM-DD'
const TIME_FORMAT = 'HH:mm:ss'
const DATA_TIME_FORMAT = `${DATA_FORMAT} ${TIME_FORMAT}`

export function dateFormat(val: string | number | Date, format = DATA_FORMAT) {
	return dayjs(val).format(format)
}

export function timeFormat(val: string | number | Date, format = TIME_FORMAT) {
	return dayjs(val).format(format)
}

export function dateTimeFormat(val: string | number | Date, format = DATA_TIME_FORMAT) {
	return dayjs(val).format(format)
}
