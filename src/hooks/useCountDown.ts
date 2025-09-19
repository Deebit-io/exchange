import { ref } from 'vue'

/**
 * @description 倒计时
 */
export function countDownFn(defaultTime?: number) {
	const initialCountDown = defaultTime ? defaultTime : 60
	// const countDown = ref(Number(localStorage.getItem('countDown')) || initialCountDown)
	const countDown = ref(initialCountDown)
	const isCounting = ref(false)
	const reClick = ref(false)
	let timer: ReturnType<typeof setInterval> | null | ReturnType<typeof setTimeout> = null

	const startCountDown = (val: number = initialCountDown) => {
		if (!isCounting.value) {
			countDown.value = val
			isCounting.value = true
			reClick.value = true
			timer = setInterval(() => {
				countDown.value--
				// localStorage.setItem('countDown', String(countDown.value))
				if (countDown.value === 0 && timer !== null) {
					clearInterval(timer)
					// localStorage.removeItem('countDown')
					isCounting.value = false
				}
			}, 1000)
		}
	}

	const clearCountDown = () => {
		if (isCounting.value && timer !== null) {
			clearInterval(timer)
			// localStorage.removeItem('countDown')
			timer = null
			isCounting.value = false
			countDown.value = 0
		}
	}
	// 导出倒计时秒数和两个方法
	return { countDown, startCountDown, clearCountDown, isCounting, reClick }
}
