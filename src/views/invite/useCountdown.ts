import { ref, computed } from 'vue'
import { useNow, useIntervalFn } from '@vueuse/core'

export function useCountdown(endTime: number, currentTime: number) {
	const now = useNow()
	const offset = Date.now() - currentTime // 本地时间和服务器时间的差
	const remain = ref(endTime - (now.value.getTime() - offset))

	const { pause } = useIntervalFn(
		() => {
			remain.value = endTime - (now.value.getTime() - offset)
			if (remain.value <= 0) {
				remain.value = 0
				pause()
			}
		},
		1000,
		{ immediate: true }
	)

	const days = computed(() => Math.floor(remain.value / (1000 * 60 * 60 * 24)))
	const hours = computed(() =>
		Math.floor((remain.value % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
	)
	const minutes = computed(() => Math.floor((remain.value % (1000 * 60 * 60)) / (1000 * 60)))
	const seconds = computed(() => Math.floor((remain.value % (1000 * 60)) / 1000))

	const format = (val: number) => String(val).padStart(2, '0')

	return {
		days,
		hours,
		minutes,
		seconds,
		remain,
		formatted: computed(() => ({
			days: currentTime < endTime ? format(days.value) : '00',
			hours: currentTime < endTime ? format(hours.value) : '00',
			minutes: currentTime < endTime ? format(minutes.value) : '00',
			seconds: currentTime < endTime ? format(seconds.value) : '00'
		}))
	}
}
