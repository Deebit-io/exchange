<script lang="ts" setup>
import { computed } from 'vue'
import courtLight from '@/assets/img/proof-of-reserve/court-light.svg'
import courtDark from '@/assets/img/proof-of-reserve/court-dark.svg'
import protectedLight from '@/assets/img/proof-of-reserve/protected-light.svg'
import safetyLight from '@/assets/img/proof-of-reserve/safety-light.svg'
import protectedDark from '@/assets/img/proof-of-reserve/protected-dark.svg'
import safetyDark from '@/assets/img/proof-of-reserve/safety-dark.svg'
import { useThemeStore } from '@/store/modules/theme'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()

const { t } = useI18n()
const theme = useThemeStore()
const list = computed(() => {
	return [
		{
			id: 1,
			icon: theme.value === 'dark' ? courtDark : courtLight,
			// 'Transparency'
			title: t('reserve.text18'),
			// We always maintain a high degree of transparency with users
			desc: t('reserve.text21')
		},
		{
			id: 2,
			icon: theme.value === 'dark' ? safetyDark : safetyLight,
			// 'Safety First',
			title: t('reserve.text19'),
			// 'Protecting the security of user assets is our top priority'
			desc: t('reserve.text22')
		},
		{
			id: 3,
			icon: theme.value === 'dark' ? protectedDark : protectedLight,
			// 'Protected'
			title: t('reserve.text20'),
			// 'Your assets are protected'
			desc: t('reserve.text23')
		}
	]
})
</script>
<template>
	<!-- web -->
	<div
		v-if="isWeb"
		class="w-[1200px] mt-[80px] bg-background-secondary py-6 px-10 rounded-[8px] mx-auto">
		<h3 class="text-style-h-3-700 text-text-primary">
			<!-- We continue to abide by our commitment to KAIer -->
			{{ t('reserve.text24') }}
		</h3>

		<div class="flex mt-10">
			<div v-for="(items, i) of list" class="flex justify-between" :key="i">
				<img :src="items.icon" class="w-[60px] h-[60px]" />
				<div class="ml-3">
					<h5 class="text-style-h-5-700 text-text-primary mr-3">{{ items.title }}</h5>
					<div class="text-style-body-400 text-text-tertiary w-[312px]">{{ items.desc }}</div>
				</div>
			</div>
		</div>
	</div>
	<!-- phone -->
	<div v-else class="py-6 px-4">
		<div class="bg-background-secondary py-6 px-4 rounded-[8px]">
			<h5 class="text-style-h-5-500 text-text-primary">
				<!-- We continue to abide by our commitment to KAIer -->
				{{ t('reserve.text24') }}
			</h5>
			<div class="">
				<div v-for="(items, i) of list" class="flex mt-6" :key="i">
					<img :src="items.icon" class="w-10 h-10" />
					<div class="ml-3">
						<div class="text-style-body-700 text-text-primary">{{ items.title }}</div>
						<div class="text-style-medium-400 text-text-tertiary mt-1">{{ items.desc }}</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
<style lang="scss" scoped></style>
