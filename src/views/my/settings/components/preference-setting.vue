<script setup lang="ts">
import Button from 'base/button/index.vue'
import Dialog from '@/components/common/dialog.vue'
import { computed, reactive } from 'vue'
import { updateRiseColor, updateKlineTime } from '@/api/settings'
import notice from '@/components/base/notice'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const state = reactive({
	BUYSELLColorPopShow: false,
	klinePopShow: false,
	colorType: 1,
	klineTimeType: 1
})
const colorList = computed(() => {
	return [
		{
			label: t(`my.text278`),
			value: 1
		},
		{
			label: t(`my.text279`),
			value: 2
		}
	]
})
const klineList = computed(() => {
	return [
		{
			label: t(`my.text280`),
			value: 0
		},
		{
			label: t(`my.text281`),
			value: 8
		}
	]
})
const setColor = async () => {
	const params = {
		riseFallColor: state.colorType
	}
	await updateRiseColor(params)
	notice.success(t(`my.text267`))
	state.BUYSELLColorPopShow = false
}
const setKlineTime = async () => {
	const params = {
		klineTime: state.klineTimeType
	}
	await updateKlineTime(params)
	notice.success(t(`my.text267`))
	state.klinePopShow = false
}
</script>
<template>
	<div class="copy-management">
		<div class="web-container">
			<div class="px-[24px] border border-border-gutter rounded-2xl">
				<h4 class="text-style-h-4-700 text-text-primary py-[24px]">{{ t(`my.text282`) }}</h4>
				<div>
					<div class="flex items-start justify-between py-[12px]">
						<div>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none">
								<g clip-path="url(#clip0_9800_37145)">
									<path
										d="M1.5 20.25H8.625C9.58918 20.25 10.5317 19.9641 11.3334 19.4284C12.1351 18.8927 12.7599 18.1314 13.1289 17.2406C13.4979 16.3498 13.5944 15.3696 13.4063 14.4239C13.2182 13.4783 12.7539 12.6096 12.0721 11.9279C11.3904 11.2461 10.5217 10.7818 9.57607 10.5937C8.63041 10.4056 7.65021 10.5021 6.75942 10.8711C5.86863 11.2401 5.10726 11.8649 4.57159 12.6666C4.03591 13.4683 3.75 14.4108 3.75 15.375C3.75 18.75 1.5 20.25 1.5 20.25Z"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M10.5391 10.89C12.3381 8.46469 16.825 3 21.0006 3C21.0006 7.17563 15.5359 11.6625 13.1106 13.4616"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M12.4688 8.49707C13.7425 9.21018 14.7941 10.2618 15.5072 11.5355"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
								</g>
								<defs>
									<clipPath id="clip0_9800_37145">
										<rect width="24" height="24" fill="white" />
									</clipPath>
								</defs>
							</svg>
						</div>
						<div class="flex-1 items-center justify-between flex ml-[12px]">
							<div>
								<div class="text-style-body-500 text-text-primary">{{ t(`my.text283`) }}</div>
								<div class="text-text-tertiary text-style-small-400">{{ t(`my.text284`) }}</div>
							</div>
							<div class="flex items-center justify-end">
								<div
									class="text-style-medium-400 text-text-primary mr-[32px] flex items-center justify-center">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none">
										<g clip-path="url(#clip0_9800_37152)">
											<path
												d="M20.2071 17.2071C20.5976 16.8166 20.5976 16.1834 20.2071 15.7929C19.8166 15.4024 19.1834 15.4024 18.7929 15.7929L20.2071 17.2071ZM16.5 19.5L15.7929 20.2071C16.1834 20.5976 16.8166 20.5976 17.2071 20.2071L16.5 19.5ZM14.2071 15.7929C13.8166 15.4024 13.1834 15.4024 12.7929 15.7929C12.4024 16.1834 12.4024 16.8166 12.7929 17.2071L14.2071 15.7929ZM17.5 4.5C17.5 3.94772 17.0523 3.5 16.5 3.5C15.9477 3.5 15.5 3.94772 15.5 4.5H17.5ZM18.7929 15.7929L15.7929 18.7929L17.2071 20.2071L20.2071 17.2071L18.7929 15.7929ZM17.2071 18.7929L14.2071 15.7929L12.7929 17.2071L15.7929 20.2071L17.2071 18.7929ZM15.5 4.5V19.5H17.5V4.5H15.5Z"
												fill="#F6465D" />
											<path
												d="M3.79289 6.79289C3.40237 7.18342 3.40237 7.81658 3.79289 8.20711C4.18342 8.59763 4.81658 8.59763 5.20711 8.20711L3.79289 6.79289ZM7.5 4.5L8.20711 3.79289C7.81658 3.40237 7.18342 3.40237 6.79289 3.79289L7.5 4.5ZM9.79289 8.20711C10.1834 8.59763 10.8166 8.59763 11.2071 8.20711C11.5976 7.81658 11.5976 7.18342 11.2071 6.79289L9.79289 8.20711ZM6.5 19.5C6.5 20.0523 6.94772 20.5 7.5 20.5C8.05228 20.5 8.5 20.0523 8.5 19.5H6.5ZM5.20711 8.20711L8.20711 5.20711L6.79289 3.79289L3.79289 6.79289L5.20711 8.20711ZM6.79289 5.20711L9.79289 8.20711L11.2071 6.79289L8.20711 3.79289L6.79289 5.20711ZM8.5 19.5V4.5H6.5V19.5H8.5Z"
												fill="#2EBD85" />
										</g>
										<defs>
											<clipPath id="clip0_9800_37152">
												<rect width="24" height="24" fill="white" />
											</clipPath>
										</defs>
									</svg>
									{{ t(`my.text278`) }}
								</div>
								<Button @click="state.BUYSELLColorPopShow = true">
									<div class="text-style-medium-500 text-text-primary">{{ t(`my.text64`) }}</div>
								</Button>
							</div>
						</div>
					</div>
					<div class="flex items-start justify-between py-[12px]">
						<div>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none">
								<g clip-path="url(#clip0_9800_37160)">
									<path
										d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M12 6.75V12H17.25"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
								</g>
								<defs>
									<clipPath id="clip0_9800_37160">
										<rect width="24" height="24" fill="white" />
									</clipPath>
								</defs>
							</svg>
						</div>
						<div class="flex-1 items-center justify-between flex ml-[12px]">
							<div>
								<div class="text-style-body-500 text-text-primary">{{ t(`my.text285`) }}</div>
								<div class="text-text-tertiary text-style-small-400">{{ t(`my.text286`) }}</div>
							</div>
							<div class="flex items-center justify-end">
								<div class="text-style-medium-400 text-text-primary mr-[32px]">
									{{ t(`my.text280`) }}
								</div>
								<Button>
									<div class="text-style-medium-500 text-text-primary">{{ t(`my.text64`) }}</div>
								</Button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
	<Dialog
		:title="t(`my.text283`)"
		v-model:show="state.BUYSELLColorPopShow"
		type="select"
		:options="colorList"
		:selected="state.colorType"
		@confirm="setColor"></Dialog>
	<Dialog
		:title="t(`my.text285`)"
		v-model:show="state.klinePopShow"
		type="select"
		:options="klineList"
		:selected="state.klineTimeType"
		@confirm="setKlineTime"></Dialog>
</template>
