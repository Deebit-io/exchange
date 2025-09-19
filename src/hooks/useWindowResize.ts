import { ref, onMounted, onUnmounted } from 'vue'
interface callBackFn {
	(): void
}
export function useWindowResize(callback?: callBackFn) {
	const mq = ref('')
	const width = ref(document.body.offsetWidth)
	const isMinWeb = ref(false)
	const isWeb = ref(true)
	const isPd = ref(false)
	const isPh = ref(false)
	const ios = ref(false)
	const android = ref(false)
	const isMac = ref(false)
	function checkScreenWidth() {
		const mqlWeb = window.matchMedia('(min-width: 1200px)')
		const mqlMinWeb = window.matchMedia('(min-width: 1200px) and (max-width: 1470px)')
		const mqlPd = window.matchMedia('(min-width: 744px) and (max-width: 1200px)')
		const mqlPh = window.matchMedia('(max-width: 744px)')
		width.value = document.body.offsetWidth
		if (mqlWeb.matches) {
			mq.value = 'web'
		} else if (mqlPd.matches) {
			mq.value = 'pd'
		} else if (mqlPh.matches) {
			mq.value = 'ph'
		}
		isWeb.value = mq.value === 'web'
		isMinWeb.value = mqlMinWeb.matches && mq.value === 'web'
		isPd.value = mq.value === 'pd'
		isPh.value = mq.value === 'ph'
		ios.value = /iphone|ipad|ipod|ios/i.test(window?.navigator.userAgent.toLocaleLowerCase())
		android.value = /android/i.test(window?.navigator.userAgent.toLocaleLowerCase())
		isMac.value = /macintosh|mac os x/i.test(window?.navigator.userAgent.toLocaleLowerCase())
	}
	checkScreenWidth()
	const onResize = () => {
		checkScreenWidth()
		typeof callback === 'function' && callback()
	}
	onMounted(() => {
		window.addEventListener('resize', onResize)
	})
	onUnmounted(() => {
		window.removeEventListener('resize', onResize)
	})
	return {
		mq,
		isWeb,
		isMinWeb,
		isPd,
		isPh,
		ios,
		android,
		width,
		isMac
	}
}
