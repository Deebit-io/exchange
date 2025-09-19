<template>
	<n-modal v-model:show="isShow" :mask-closable="false">
		<div
			:class="isPh ? 'w-full mx-[8px]' : 'w-[400px]'"
			class="border-[1px] border-solid border-border-subtle rounded-[8px] bg-background-primary">
			<div
				:class="isPh ? 'px-[16px] py-[24px]' : 'px-[24px] py-[40px]'"
				class="flex flex-col items-center justify-center">
				<base-icon name="trade/success" :size="80" class="mb-[16px]"></base-icon>
				<h5 class="text-style-h-5-700 text-text-primary mb-[4px]">{{ $t('my.text125') }}</h5>
				<h4 class="text-style-h-4-700 text-text-primary">
					{{
						convertInfo.side === 'BUY'
							? convertInfo?.baseAmount + ' ' + convertInfo?.base
							: convertInfo?.quoteAmount + ' ' + convertInfo?.quote
					}}
				</h4>
				<div class="w-full mt-[24px]">
					<div class="w-full flex justify-between items-center">
						<div class="text-style-medium-400 text-text-tertiary">{{ $t('sfutures.text97') }}</div>
						<div class="text-style-medium-500 text-text-primary">
							{{ convertInfo?.orderType === '2' ? $t('sfutures.text13') : '--' }}
						</div>
					</div>
					<div class="w-full flex justify-between items-center my-[8px]">
						<div class="text-style-medium-400 text-text-tertiary">{{ $t('convert.text17') }}</div>
						<div class="text-style-medium-500 text-text-primary">
							{{ convertInfo?.channel === 'spot' ? $t('my.text331') : '--' }}
						</div>
					</div>
					<div class="w-full flex justify-between items-center">
						<div class="text-style-medium-400 text-text-tertiary">{{ $t('convert.text19') }}</div>
						<div class="text-style-medium-500 text-text-primary">
							{{
								convertInfo.side === 'BUY'
									? convertInfo?.quoteAmount + ' ' + convertInfo?.quote
									: convertInfo?.baseAmount + ' ' + convertInfo?.base
							}}
						</div>
					</div>
					<div class="w-full flex justify-between items-center my-[8px]">
						<div class="text-style-medium-400 text-text-tertiary">{{ $t('convert.text18') }}</div>
						<div class="text-style-medium-500 text-text-primary">
							{{ convertInfo?.fee }} {{ $t('pay.text45') }}
						</div>
					</div>
					<div class="w-full flex justify-between items-center">
						<div v-if="isWeb" class="text-style-medium-400 text-text-tertiary flex items-center">
							{{ $t('convert.text12') }}
							<n-popover
								trigger="hover"
								placement="bottom"
								class="!p-[10px] !bg-background-tooltip"
								arrow-class="!bg-background-tooltip">
								<template #trigger>
									<base-icon
										class="text-text-tertiary ml-[4px]"
										:size="16"
										name="trade/warnMark"></base-icon>
								</template>
								<div class="text-style-small-400 text-always-white">{{ $t('convert.text14') }}</div>
							</n-popover>
						</div>
						<div
							v-else
							@click="emits('showRateNote')"
							class="text-style-medium-400 text-text-tertiary flex items-center">
							{{ $t('convert.text12') }}
							<base-icon
								class="text-text-tertiary ml-[4px]"
								:size="16"
								name="trade/warnMark"></base-icon>
						</div>
						<div class="text-style-medium-500 text-text-primary">
							{{ rateStr }}
						</div>
					</div>
					<div class="w-full flex justify-between items-center mt-[8px]">
						<div class="text-style-medium-400 text-text-tertiary">{{ $t('convert.text22') }}</div>
						<div class="text-style-medium-500 text-text-primary">
							{{ formatDate(convertInfo?.ctime) }}
						</div>
					</div>
				</div>
			</div>
			<div
				:class="isPh ? 'px-[16px]' : 'px-[24px] '"
				class="border-t border-border-gutter flex items-center justify-between py-[12px]">
				<div
					@click="goToWallet"
					class="px-[16px] py-[10px] w-[170px] text-center cursor-pointer text-style-medium-500 text-text-primary rounded bg-background-primary border border-border-strong">
					{{ $t(`convert.text21`) }}
				</div>
				<div
					@click="closeWarningPopup"
					class="px-[16px] py-[10px] w-[170px] text-center cursor-pointer text-style-medium-500 text-text-inverse-primary rounded bg-background-inverse-primary">
					{{ $t(`c2c.txt7375`) }}
				</div>
			</div>
		</div>
	</n-modal>
</template>

<script setup>
import { ref, computed } from 'vue'
import { formatDate } from '@/utils'
import { useRouter } from 'vue-router'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isPh } = useWindowResize()
const router = useRouter()

const isShow = ref(false)
const closeWarningPopup = () => {
	isShow.value = false
	emits('close')
}
const rateStr = computed(() => {
	if (props.convertInfo?.side === 'BUY') {
		return `1 ${props.convertInfo?.quote} ≈ ${props.convertInfo?.rate} ${props.convertInfo?.base}`
	} else {
		return `1 ${props.convertInfo?.base} ≈ ${props.convertInfo?.rate} ${props.convertInfo?.quote}`
	}
})
const props = defineProps({
	convertInfo: Object
})
const emits = defineEmits(['showRateNote', 'close'])
const goToWallet = () => {
	router.push('/my/assets/spot-account')
}

defineExpose({
	isShow
})
</script>

<style scoped></style>
