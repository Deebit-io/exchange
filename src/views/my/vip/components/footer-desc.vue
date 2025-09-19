<script setup lang="ts">
import { computed } from 'vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const { isPh, isWeb } = useWindowResize()
const titleFontClass = computed(() => {
	if (isPh) {
		return 'text-style-medium-700 text-text-primary mb-[8px]'
	}
	return 'text-style-body-400 text-text-primary mb-[8px]'
})
const descFontClass = computed(() => {
	if (isPh) {
		return 'dot text-style-medium-400 text-text-tips'
	}
	return 'dot text-style-body-400 text-text-tips'
})
const otherFontClass = computed(() => {
	if (isPh) {
		return 'flex-1 text-style-medium-400 text-text-primary'
	}
	return 'flex-1 text-style-body-400 text-text-primary'
})
</script>
<template>
	<div class="ph:px-[16px] ph:py-[24px]">
		<div class="mt-[36px]">
			<div class="flex">
				<img
					v-if="!isPh"
					class="w-[16px] h-[16px] mr-[16px] mt-[4px]"
					src="@/assets/img/vip/vip-icon-2.png" />
				<div class="flex-1">
					<div :class="titleFontClass">{{ t('other.text46') }}</div>
					<div :class="descFontClass">
						{{ t('other.text47') }}
					</div>
					<div :class="descFontClass">
						{{ t('other.text48') }}
					</div>
					<div :class="descFontClass">{{ t('other.text49') }}</div>
				</div>
			</div>
		</div>

		<div class="mt-[24px]">
			<div class="flex">
				<img
					v-if="!isPh"
					class="w-[16px] h-[16px] mr-[16px] mt-[4px]"
					src="@/assets/img/vip/vip-icon-2.png" />
				<div class="flex-1">
					<div :class="titleFontClass">{{ t('other.text50') }}</div>
					<div :class="descFontClass">
						{{ t('other.text51') }}
					</div>
					<div :class="descFontClass">
						{{ t('other.text52') }}
					</div>
					<div :class="descFontClass">
						{{ t('other.text53') }}
					</div>
					<div :class="descFontClass">
						{{ t('other.text54') }}
					</div>
				</div>
			</div>
		</div>

		<div class="mt-[24px]">
			<div class="flex">
				<img
					v-if="!isPh"
					class="w-[16px] h-[16px] mr-[16px] mt-[4px]"
					src="@/assets/img/vip/vip-icon-2.png" />
				<div class="flex-1">
					<div :class="titleFontClass">{{ t('other.text55') }}</div>
					<div class="flex items-center mb-[8px]">
						<img class="w-[16px] h-[16px] mr-[8px]" src="@/assets/img/vip/vip-icon-8.svg" />
						<div :class="otherFontClass">{{ t('other.text56') }}</div>
					</div>
					<div class="flex items-center mb-[8px]">
						<img class="w-[16px] h-[16px] mr-[8px]" src="@/assets/img/vip/vip-icon-3.svg" />
						<div :class="otherFontClass">{{ t('other.text57') }}</div>
					</div>
					<div class="flex items-center mb-[8px]">
						<img class="w-[16px] h-[16px] mr-[8px]" src="@/assets/img/vip/vip-icon-7.svg" />
						<div :class="otherFontClass">{{ t('other.text58') }}</div>
					</div>
					<div class="flex items-center mb-[8px]">
						<img class="w-[16px] h-[16px] mr-[8px]" src="@/assets/img/vip/vip-icon-4.svg" />
						<div :class="otherFontClass">{{ t('other.text59') }}</div>
					</div>
					<div class="flex items-center mb-[8px]">
						<img class="w-[16px] h-[16px] mr-[8px]" src="@/assets/img/vip/vip-icon-5.svg" />
						<div :class="otherFontClass">{{ t('other.text60') }}</div>
					</div>
					<div class="flex items-center">
						<img class="w-[16px] h-[16px] mr-[8px]" src="@/assets/img/vip/vip-icon-6.svg" />
						<div :class="otherFontClass">{{ t('other.text61') }}</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.dot {
	display: flex;

	&::before {
		content: '•';
		color: var(--text-tertiary);
		font-size: 16px;
		margin-right: 3px;
		display: block;
	}
}
</style>
