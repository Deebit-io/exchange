export default function useOSEnv() {
	const isIOSEnv = () => /iPad|iPhone|iPod/i.test(navigator.userAgent)

	const isAndroidEnv = () => /android/i.test(navigator.userAgent)

	return { isIOSEnv, isAndroidEnv }
}
