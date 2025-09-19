<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { ref, watch } from 'vue'
const { t, locale } = useI18n()
import { noticeInfoList } from '@/api/message-center'
import empty from '@/components/common/empty.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import dayjs from 'dayjs'
const loading = ref(true)
const list = ref([])
const initNotice = () => {
	loading.value = true
	noticeInfoList({
		page: 1,
		pageSize: 3,
		type: 1
	})
		.then((res) => {
			list.value = res.noticeInfoList
		})
		.finally(() => {
			loading.value = false
		})
}
initNotice()
const handleClick = (item: any) => {
	window.open(item.contentText || item.httpUrl)
}
watch(locale, () => {
	initNotice()
})
</script>
<template>
	<div class="border border-border-gutter rounded-[12px] py-6">
		<div class="flex items-center justify-between pb-6 px-6">
			<h5 class="text-style-h-5-700">{{ t('router.txt35') }}</h5>
			<div class="flex items-center cursor-pointer" @click="$router.push('/message-center')">
				<div class="text-style-medium-500">{{ t('pay.text34') }}</div>
				<div>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="16"
						height="16"
						viewBox="0 0 16 16"
						fill="none">
						<path
							fill-rule="evenodd"
							clip-rule="evenodd"
							d="M8.19556 7.99918L5.60156 10.5925L6.78023 11.7712L10.5516 7.99985L6.78023 4.22852L5.60156 5.40718L8.1949 7.99985L8.19556 7.99918Z"
							fill="currentColor" />
					</svg>
				</div>
			</div>
		</div>
		<div v-if="loading" class="h-[200px] flex items-center justify-center">
			<LottieIcon :size="20" />
		</div>
		<div v-else>
			<template v-if="list?.length">
				<div
					v-for="item in list"
					:key="item.id"
					class="py-3 px-6 hover:bg-background-secondary cursor-pointer"
					@click="handleClick(item)">
					<div class="flex items-center justify-between pb-2">
						<div class="text-text-secondary text-style-medium-400">
							{{ dayjs(item.timeLong).format('YYYY-MM-DD HH:mm:ss') }}
						</div>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="16"
							height="16"
							viewBox="0 0 16 16"
							fill="none"
							class="stroke:text-text-tertiary">
							<g clip-path="url(#clip0_31226_79363)">
								<path
									d="M6 3L11 8L6 13"
									stroke="currentColor"
									stroke-width="1.33333"
									stroke-linecap="round"
									stroke-linejoin="round" />
							</g>
							<defs>
								<clipPath id="clip0_31226_79363">
									<rect width="16" height="16" fill="white" />
								</clipPath>
							</defs>
						</svg>
					</div>
					<div class="text-style-medium-400 text-text-secondary line-clamp-2">
						{{ item.title }}
					</div>
				</div>
			</template>
			<div v-else class="h-[200px] flex items-center justify-center">
				<empty />
			</div>
		</div>
	</div>
</template>
