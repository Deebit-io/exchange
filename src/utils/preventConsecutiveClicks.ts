let lastClickTime = 0
const defaultInterval = 1000 // Adjust this interval based on your requirements

export function preventConsecutiveClicks(interval: number = defaultInterval): boolean {
	const now = Date.now()
	if (now - lastClickTime < interval) {
		return true // Consecutive click detected
	}
	lastClickTime = now
	return false
}
