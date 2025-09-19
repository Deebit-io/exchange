<script setup lang="ts">
import Button from 'base/button/index.vue'
import Switch from 'base/switch/index.vue'
import Dialog from '@/components/common/dialog.vue'
import { computed, ref } from 'vue'
import { routeTo } from '@/utils/routeTo'
import { useI18n } from 'vue-i18n'
import { useUserStore } from '@/store/modules/user'

const userStore = useUserStore()
const { t } = useI18n()
const holdType = ref(3)
const holdOptions = computed(() => {
	;[
		{
			label: t(`my.text249`),
			value: 1
		},
		{
			label: t(`my.text250`),
			value: 2
		},
		{
			label: t(`my.text251`),
			value: 3
		}
	]
})
const allowFollow = ref<boolean>(true)
const holdDialogVisible = ref(false)
const holdLabel = computed(() => {
	return holdOptions.value.find((item) => item.value === holdType.value)?.label
})
const changeHoldType = (type: any) => {
	// holdType.value = type
	console.log(type)
}
const confirmHoldType = (type: any) => {
	holdType.value = type
	holdDialogVisible.value = false
}
const showHoldDialog = () => {
	holdDialogVisible.value = true
}
</script>
<template>
	<div class="copy-management">
		<div class="web-container pt-[24px]">
			<div class="px-[24px] border border-border-gutter rounded-2xl">
				<h4 class="text-style-h-4-700 text-text-primary py-[24px]">{{ t(`my.text253`) }}</h4>
				<div>
					<div v-if="userStore.isTrader" class="flex items-start justify-between py-[12px]">
						<div>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none">
								<g clip-path="url(#clip0_9649_48573)">
									<path
										d="M10.125 15C13.2316 15 15.75 12.4816 15.75 9.375C15.75 6.2684 13.2316 3.75 10.125 3.75C7.0184 3.75 4.5 6.2684 4.5 9.375C4.5 12.4816 7.0184 15 10.125 15Z"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M2.25 18.75C4.17656 16.4578 6.89625 15 10.125 15C13.3537 15 16.0734 16.4578 18 18.75"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M20.25 14.25C21.0784 14.25 21.75 13.5784 21.75 12.75C21.75 11.9216 21.0784 11.25 20.25 11.25C19.4216 11.25 18.75 11.9216 18.75 12.75C18.75 13.5784 19.4216 14.25 20.25 14.25Z"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M20.25 11.25V10.125"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M18.9506 12L17.9766 11.4375"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M18.9506 13.5L17.9766 14.0625"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M20.25 14.25V15.375"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M21.5508 13.5L22.5248 14.0625"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M21.5508 12L22.5248 11.4375"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
								</g>
								<defs>
									<clipPath id="clip0_9649_48573">
										<rect width="24" height="24" fill="white" />
									</clipPath>
								</defs>
							</svg>
						</div>
						<div class="flex-1 items-center justify-between flex ml-[12px]">
							<div>
								<div class="text-style-body-500 text-text-primary">{{ t(`my.text252`) }}</div>
								<div class="text-text-tertiary text-style-small-400">{{ t(`my.text254`) }}</div>
							</div>
							<div class="flex items-center justify-end">
								<div class="text-style-medium-400 text-text-primary mr-[32px]">{{ holdLabel }}</div>
								<Button @click="showHoldDialog">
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
								<g clip-path="url(#clip0_9649_48582)">
									<path
										d="M15 9L9 15"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M9 9L15 15"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
									<path
										d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
								</g>
								<defs>
									<clipPath id="clip0_9649_48582">
										<rect width="24" height="24" fill="white" />
									</clipPath>
								</defs>
							</svg>
						</div>
						<div class="flex-1 items-center justify-between flex ml-[12px]">
							<div>
								<div class="text-style-body-500 text-text-primary">{{ t(`my.text256`) }}</div>
								<div class="text-text-tertiary text-style-small-400">
									{{ t(`my.text257`) }}
								</div>
							</div>
							<div class="flex items-center justify-end">
								<div class="text-style-medium-400 text-text-primary mr-[32px]">
									32{{ t(`my.text260`) }}
								</div>
								<Button @click="routeTo('block-list')">
									<div class="text-style-medium-500 text-text-primary">{{ t(`my.text255`) }}</div>
								</Button>
							</div>
						</div>
					</div>
					<div v-if="userStore.isTrader">
						<div class="flex items-start justify-between py-[12px]">
							<div>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none">
									<g clip-path="url(#clip0_9664_50831)">
										<path
											d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z"
											stroke="#8E8E92"
											stroke-width="2"
											stroke-linecap="round"
											stroke-linejoin="round" />
										<path
											d="M12 12.75V7.5"
											stroke="#8E8E92"
											stroke-width="2"
											stroke-linecap="round"
											stroke-linejoin="round" />
										<path
											d="M12 17.0625C12.5178 17.0625 12.9375 16.6428 12.9375 16.125C12.9375 15.6072 12.5178 15.1875 12 15.1875C11.4822 15.1875 11.0625 15.6072 11.0625 16.125C11.0625 16.6428 11.4822 17.0625 12 17.0625Z"
											fill="#8E8E92" />
									</g>
									<defs>
										<clipPath id="clip0_9664_50831">
											<rect width="24" height="24" fill="white" />
										</clipPath>
									</defs>
								</svg>
							</div>
							<div class="flex-1 items-center justify-between flex ml-[12px]">
								<div>
									<div class="text-style-body-500 text-text-primary">{{ t(`my.text258`) }}</div>
									<div class="text-text-tertiary text-style-small-400">{{ t(`my.text259`) }}</div>
								</div>
								<div class="flex items-center justify-end">
									<div class="text-style-medium-400 text-text-primary mr-[32px]">
										342{{ t(`my.text260`) }}
									</div>
									<Button @click="routeTo('forbid-list')">
										<div class="text-style-medium-500 text-text-primary">{{ t(`my.text255`) }}</div>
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
									<g clip-path="url(#clip0_10286_41220)">
										<path
											d="M0.960938 18.75C1.71008 17.5982 2.73506 16.6517 3.94281 15.9965C5.15056 15.3412 6.50284 14.998 7.87688 14.998C9.25091 14.998 10.6032 15.3412 11.8109 15.9965C13.0187 16.6517 14.0437 17.5982 14.7928 18.75"
											stroke="#8E8E92"
											stroke-width="2"
											stroke-linecap="round"
											stroke-linejoin="round" />
										<path
											d="M16.125 15C17.499 14.9992 18.8513 15.3418 20.0592 15.9967C21.267 16.6517 22.292 17.5981 23.0409 18.75"
											stroke="#8E8E92"
											stroke-width="2"
											stroke-linecap="round"
											stroke-linejoin="round" />
										<path
											d="M7.875 15C10.5674 15 12.75 12.8174 12.75 10.125C12.75 7.43261 10.5674 5.25 7.875 5.25C5.18261 5.25 3 7.43261 3 10.125C3 12.8174 5.18261 15 7.875 15Z"
											stroke="#8E8E92"
											stroke-width="2"
											stroke-linecap="round"
											stroke-linejoin="round" />
										<path
											d="M14.3164 5.59687C14.9833 5.3309 15.7006 5.2155 16.4173 5.25893C17.1339 5.30235 17.8321 5.50352 18.462 5.84806C19.0918 6.19261 19.6378 6.67202 20.0609 7.25204C20.484 7.83206 20.7738 8.49838 20.9095 9.20338C21.0452 9.90837 21.0236 10.6346 20.8461 11.3303C20.6686 12.026 20.3396 12.6738 19.8827 13.2276C19.4258 13.7814 18.8522 14.2274 18.2029 14.5338C17.5536 14.8402 16.8447 14.9994 16.1267 15"
											stroke="#8E8E92"
											stroke-width="2"
											stroke-linecap="round"
											stroke-linejoin="round" />
									</g>
									<defs>
										<clipPath id="clip0_10286_41220">
											<rect width="24" height="24" fill="white" />
										</clipPath>
									</defs>
								</svg>
							</div>
							<div class="flex-1 items-center justify-between flex ml-[12px]">
								<div>
									<div class="text-style-body-500 text-text-primary">{{ t(`my.text261`) }}</div>
									<div class="text-text-tertiary text-style-small-400">
										<span>{{ t(`my.text262`) }}</span>
										<span
											v-if="!allowFollow"
											class="text-link-default pl-[10px] cursor-pointer"
											@click="routeTo('apply-list')">
											{{ t(`my.text263`) }}
										</span>
									</div>
								</div>
								<div class="flex items-center justify-end">
									<Switch v-model:value="allowFollow"></Switch>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<Dialog
			:title="'t(`my.text252`)'"
			v-model:show="holdDialogVisible"
			type="select"
			:options="holdOptions"
			:selected="holdType"
			@select="changeHoldType"
			@confirm="confirmHoldType"></Dialog>
	</div>
</template>
