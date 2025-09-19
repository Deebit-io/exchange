import { ref } from 'vue'

export default function useScrollBottom(config?: { id: string; distance: number }) {
	const footerRef = document.querySelector('#footer')
	let footerHeight = 0
	const scrollTop = ref(0) as any
	let scrollEl: any = null
	const loading = ref(false)
	const distance = config?.distance || 200
	let loadFn: any = null
	const isDone = ref(false)
	if (footerRef) {
		// 寻找最下面的 footer
		const { height } = footerRef.getBoundingClientRect()
		footerHeight = height
	}

	if (config?.id) {
		scrollEl = document.querySelector(`#${config.id}`)
		if (!scrollEl) {
			throw new Error('Scroll element not find, Please check.')
		}
	} else {
		scrollEl = document.getElementById('app')
	}

	const handleScroll = () => {
		const app = document.getElementById('app') as HTMLElement
		// 获取文档总高度
		const documentHeight = app.scrollHeight

		// 获取窗口可视高度
		const viewportHeight = window.innerHeight || document.documentElement.clientHeight

		// 获取滚动高度
		const scrollHeight = app.scrollTop
		scrollTop.value = scrollHeight
		// 计算滚动距离底部的距离
		const distanceToBottom = documentHeight - (viewportHeight + scrollHeight) - footerHeight

		// 判断是否滚动到底部
		if (distanceToBottom < distance && !loading.value) {
			// console.log('已经滚动到底部了！')
			if (loadFn && !isDone.value) {
				loadFn()
			}
		}
	}

	scrollEl.addEventListener('scroll', handleScroll)
	const loadMore = (fetchFn: () => void) => {
		loadFn = fetchFn
	}

	const removeListener = () => {
		if (scrollEl) {
			scrollEl.removeEventListener('scroll', handleScroll)
		}
	}

	const isLoading = (state: boolean) => {
		loading.value = state
	}

	return {
		loadMore,
		removeListener,
		isLoading,
		loading,
		isDone,
		scrollTop
	}
}
