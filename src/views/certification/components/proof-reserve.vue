<script lang="ts" setup>
import { useWindowResize } from '@/hooks/useWindowResize'
import { useI18n } from 'vue-i18n'
import mainDark from '@/assets/img/proof-of-reserve/what-is-proofOfReserve.svg'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
const { isPh } = useWindowResize()
const { t } = useI18n()
</script>
<template>
	<div v-if="!isPh" class="w-[1200px] mt-[80px] mx-auto items-center relative">
		<div class="flex justify-between items-center">
			<div class="w-[877px]">
				<h2 class="text-style-h-3-700 text-text-primary">
					<!-- What is Proof of Reserves (PoR)? -->
					{{ t('reserve.text7') }}
				</h2>
				<div class="text-text-secondary mt-6 text-style-body-400">
					{{ t('reserve.text8') }}
				</div>
				<div class="mt-3 text-text-secondary text-style-body-400">
					{{ t('reserve.text9') }}
				</div>
				<div class="mt-3 text-text-secondary text-style-body-400">
					{{ t('reserve.text10') }}
				</div>
				<div class="mt-3 text-text-secondary text-style-body-400">
					{{ t('reserve.text11') }}
				</div>
			</div>
			<img :src="mainDark" class="w-[240px] h-[236px]" />
		</div>
	</div>
	<div v-else class="px-4 py-6">
		<img
			src="@/assets/img/proof-of-reserve/what-is-proofOfReserve.svg"
			class="w-[125px] h-[120px]" />
		<div class="mt-4">
			<h5 class="text-style-h-5-700 text-text-primary mt-2">
				<!-- What is Proof of Reserves (PoR)? -->
				{{ t('reserve.text7') }}
			</h5>
			<div class="text-text-secondary mt-6 text-style-medium-400">
				{{ t('reserve.text8') }}
			</div>
			<div class="mt-3 text-text-secondary text-style-medium-400">
				{{ t('reserve.text9') }}
			</div>
			<div class="mt-3 text-text-secondary text-style-medium-400">
				{{ t('reserve.text10') }}
			</div>
			<div class="mt-3 text-text-secondary text-style-medium-400">
				{{ t('reserve.text11') }}
			</div>
		</div>
	</div>
</template>
