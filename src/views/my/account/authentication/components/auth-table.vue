<template>
	<div class="w-full">
		<h5
			:class="isWeb ? 'text-style-h-5-700 mb-6' : 'text-style-medium-700 mb-3'"
			class="text-text-primary">
			{{ t('my.text446') }}
		</h5>
		<div class="w-full flex items-center text-text-primary">
			<div class="flex-grow w-0 break-words">
				<div class="h-8"></div>
				<div :class="isWeb ? 'text-style-medium-400 py-[6px]' : 'text-style-small-400 py-2'">
					{{ t('my.text447') }}
				</div>
				<div :class="isWeb ? 'text-style-medium-400 py-[6px]' : 'text-style-small-400 py-2'">
					{{ t('my.text448') }}
				</div>
				<div :class="isWeb ? 'text-style-medium-400 py-[6px]' : 'text-style-small-400 py-2'">
					{{ t('my.text7') }}
				</div>
				<div :class="isWeb ? 'text-style-medium-400 py-[6px]' : 'text-style-small-400 py-2'">
					{{ t('my.text449') }}
				</div>
				<div :class="isWeb ? 'text-style-medium-400 py-[6px]' : 'text-style-small-400 py-2'">
					{{ t('my.text461') }}
				</div>
				<div :class="isWeb ? 'text-style-medium-400 py-[6px]' : 'text-style-small-400 py-2'">
					{{ t('my.text450') }}
				</div>
			</div>
			<!-- 未认证 -->
			<div
				v-if="!isKyc1"
				class="flex-grow w-0 break-words mx-3"
				:class="isWeb ? '' : 'flex flex-col items-end'">
				<div class="flex items-center">
					<span
						:class="isWeb ? 'text-style-medium-400 py-[6px]' : 'text-style-small-400 py-2'"
						class="text-text-tertiary">
						{{ t('my.text10') }}
					</span>
					<div
						class="ml-[7px] text-style-small-400 text-text-inverse-primary px-1 bg-background-inverse-primary rounded-tl-md rounded-br-md">
						{{ t('copy.txt285') }}
					</div>
				</div>
				<div :class="isWeb ? 'text-style-medium-400 py-[6px]' : 'text-style-small-400 py-2'">
					{{ t('my.text451') }}
				</div>
				<div :class="isWeb ? 'text-style-medium-400 py-[6px]' : 'text-style-small-400 py-2'">
					{{ userStore.kycInfo?.withdrawMaxDayNoAuth.toLocaleString('en-US') }} USDT
				</div>
				<div class="py-1">
					<BaseIcon name="my/checkIcon" class="text-text-success !cursor-default" :size="24" />
				</div>
				<div class="py-1">
					<BaseIcon name="close" class="text-text-error !cursor-default" :size="24" />
				</div>
				<div class="py-1">
					<BaseIcon name="my/checkIcon" class="text-text-success !cursor-default" :size="24" />
				</div>
				<div class="py-1">
					<BaseIcon name="close" class="text-text-error !cursor-default" :size="24" />
				</div>
			</div>
			<!-- level1 -->
			<div
				class="flex-grow w-0 break-words"
				:class="[isWeb ? '' : 'flex flex-col items-end', isKyc1 ? 'mx-3' : '']">
				<div class="flex items-center">
					<span
						:class="isWeb ? 'text-style-medium-400 py-[6px]' : 'text-style-small-400 py-2'"
						class="text-text-tertiary">
						Level 1
					</span>
					<div
						v-if="isKyc1"
						class="ml-[7px] text-style-small-400 text-text-inverse-primary px-1 bg-background-inverse-primary rounded-tl-md rounded-br-md">
						{{ t('copy.txt285') }}
					</div>
				</div>
				<div :class="isWeb ? 'text-style-medium-400 py-[6px]' : 'text-style-small-400 py-2'">
					{{ t('my.text451') }}
				</div>
				<div :class="isWeb ? 'text-style-medium-400 py-[6px]' : 'text-style-small-400 py-2'">
					{{ userStore.kycInfo?.withdrawMaxDay?.toLocaleString('en-US') }} USDT
				</div>
				<div class="py-1">
					<BaseIcon name="my/checkIcon" class="text-text-success !cursor-default" :size="24" />
				</div>
				<div class="py-1">
					<BaseIcon name="my/checkIcon" class="text-text-success !cursor-default" :size="24" />
				</div>
				<div class="py-1">
					<BaseIcon name="my/checkIcon" class="text-text-success !cursor-default" :size="24" />
				</div>
				<div class="py-1">
					<BaseIcon name="my/checkIcon" class="text-text-success !cursor-default" :size="24" />
				</div>
			</div>
			<!-- level2 -->
			<div
				v-if="isKyc1"
				class="flex-grow w-0 break-words"
				:class="[isWeb ? '' : 'flex flex-col items-end']">
				<div class="flex items-center">
					<span
						:class="isWeb ? 'text-style-medium-400 py-[6px]' : 'text-style-small-400 py-2'"
						class="text-text-tertiary">
						Level 2
					</span>
				</div>
				<div :class="isWeb ? 'text-style-medium-400 py-[6px]' : 'text-style-small-400 py-2'">
					{{ t('my.text451') }}
				</div>
				<div :class="isWeb ? 'text-style-medium-400 py-[6px]' : 'text-style-small-400 py-2'">
					{{ userStore.kycInfo?.withdrawMaxDayKyc2?.toLocaleString('en-US') }} USDT
				</div>
				<div class="py-1">
					<BaseIcon name="my/checkIcon" class="text-text-success !cursor-default" :size="24" />
				</div>
				<div class="py-1">
					<BaseIcon name="my/checkIcon" class="text-text-success !cursor-default" :size="24" />
				</div>
				<div class="py-1">
					<BaseIcon name="my/checkIcon" class="text-text-success !cursor-default" :size="24" />
				</div>
				<div class="py-1">
					<BaseIcon name="my/checkIcon" class="text-text-success !cursor-default" :size="24" />
				</div>
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { defineProps } from 'vue'
import BaseIcon from '@/components/base/icon/index.vue'
import { useUserStore } from '@/store/modules/user/index.ts'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useI18n } from 'vue-i18n'
const { isWeb } = useWindowResize()
const { t } = useI18n()
const userStore = useUserStore()

defineProps({
	isKyc1: {
		type: Boolean,
		default: false
	}
})
</script>

<style scoped></style>
