<script lang="ts" setup>
import { useWindowResize } from '@/hooks/useWindowResize'
import { useThemeStore } from '@/store/modules/theme'
import hashDark from '@/assets/img/proof-of-reserve/hash-dark.svg'
import hashLight from '@/assets/img/proof-of-reserve/hash-light.svg'
import hashPhoneDark from '@/assets/img/proof-of-reserve/hash-dark-phone.svg'
import hashPhoneLight from '@/assets/img/proof-of-reserve/hash-light-phone.svg'
import { useI18n } from 'vue-i18n'
const { isPh } = useWindowResize()
const theme = useThemeStore()
const { t } = useI18n()
</script>
<template>
	<div v-if="!isPh" class="mt-[80px] w-[1200px] mx-auto">
		<h2 class="text-text-primary text-style-h-3-700">
			<!-- Merkle Tree -->
			{{ t('reserve.text12') }}
		</h2>
		<div class="text-style-body-400 text-text-secondary mt-6">
			{{ t('reserve.text13') }}
		</div>

		<h3 class="text-text-primary text-style-h-3-700 mt-20">
			<!-- What is a Merkle tree? -->
			{{ t('reserve.text14') }}
		</h3>
		<div class="text-style-body-400 text-text-secondary mt-6">
			{{ t('reserve.text15') }}
		</div>
		<div class="block border border-border-subtle rounded-[8px] mt-6 p-10">
			<img
				:src="theme.value === 'dark' ? hashDark : hashLight"
				class="self-center ml-auto mr-auto" />
		</div>
	</div>
	<div v-else>
		<div class="px-4 py-6">
			<h5 class="text-text-primary text-style-h-5-700">
				<!-- Merkle Tree -->
				{{ t('reserve.text12') }}
			</h5>
			<div class="text-style-medium-400 text-text-secondary mt-2">
				{{ t('reserve.text13') }}
			</div>
		</div>
		<div class="px-4 py-6">
			<h5 class="text-text-primary text-style-h-5-700">
				<!-- What is a Merkle tree? -->
				{{ t('reserve.text14') }}
			</h5>
			<div class="text-style-medium-400 text-text-secondary mt-2">
				{{ t('reserve.text15') }}
			</div>
		</div>
		<div class="border border-border-subtle rounded-[8px] mt-6 py-10 mx-4">
			<img
				:src="theme.value === 'dark' ? hashPhoneDark : hashPhoneLight"
				class="self-center ml-auto mr-auto" />
		</div>
	</div>
</template>
<style lang="scss" scoped></style>
