import { ref, watch, isReactive } from 'vue'
// import { useUserStore } from '@/store/modules/user'
// const userStore = useUserStore()

export default function usePage(dataFn: any, conditions?: any, immediate?: boolean) {
	const page = ref(1)
	const pageSize = ref(10 || conditions.pageSize)
	const total = ref(0)
	const loading = ref(false)
	const data = ref<any>([])

	const getData = () => {
		loading.value = true
		let params = {
			page: page.value,
			pageNo: page.value,
			pageSize: pageSize.value,
			cancelWatch: false
		}
		if (conditions) {
			params = {
				...params,
				...conditions
			}
		}
		if (params?.cancelWatch) {
			delete params.cancelWatch
		}
		return dataFn(params)
			.then((res: any) => {
				data.value = res.list || res.records
				total.value = res.count || res.total
			})
			.finally(() => {
				loading.value = false
			})
	}
	// 监听page和pageSize的变化
	watch([page, pageSize], () => {
		// 重新获取数据
		if (conditions.cancelWatch) return
		getData()
	})
	if (isReactive(conditions)) {
		watch(conditions, () => {
			if (conditions.cancelWatch) return
			resetData()
			getData()
		})
	}
	const resetData = () => {
		data.value = []
		page.value = 1
		total.value = 0
	}
	if (immediate) {
		getData()
	}
	return {
		page,
		pageSize,
		total,
		loading,
		data,
		resetData,
		getData
	}
}
