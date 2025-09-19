import routeObj from '@/router'
export const routeTo = (val: string | object, params = {}) => {
	const router = routeObj.router
	if (typeof val === 'string') {
		if (val.startsWith('/')) {
			router.push(val)
		} else {
			router.push({
				name: val,
				...params
			})
		}
	} else if (val && Object.prototype.toString.call(val) === '[object Object]') {
		router.push(val)
	}
}
