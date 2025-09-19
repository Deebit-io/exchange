<template>
	<div
		:class="
			isWeb ? 'w-1/2 my-6 p-6 border border-border-subtle rounded-[16px]' : 'w-full px-4 pb-6'
		">
		<h5 class="text-style-h-5-700 text-text-primary">{{ $t('my.text444') }}</h5>
		<div class="mt-2">
			<div class="flex items-center py-[6px]">
				<label class="min-w-20 text-style-medium-400 text-text-tertiary mr-3">
					{{ $t('my.text25') }}
				</label>
				<p class="text-style-medium-400 text-text-primary">{{ name }}</p>
			</div>
			<div class="flex items-center py-[6px]">
				<label class="min-w-20 text-style-medium-400 text-text-tertiary mr-3">
					{{ $t('my.text445') }}
				</label>
				<p class="text-style-medium-400 text-text-primary">{{ country }}</p>
			</div>
			<div class="flex items-center py-[6px]">
				<label class="min-w-20 text-style-medium-400 text-text-tertiary mr-3">
					{{ $t('my.text51') }}
				</label>
				<p class="text-style-medium-400 text-text-primary">{{ strDesensitization(id, 3, 3) }}</p>
			</div>
		</div>
		<!-- 高级认证 -->
		<div v-if="isKyc2">
			<h5 class="text-style-h-5-700 text-text-primary mt-6">{{ $t('my.text453') }}</h5>
			<div class="mt-2">
				<div class="flex items-center py-[6px]">
					<label class="min-w-20 text-style-medium-400 text-text-tertiary mr-3">
						{{ $t('my.text459') }}
					</label>
					<p class="text-style-medium-400 text-text-primary">{{ authDate }}</p>
				</div>
				<div class="flex items-center py-[6px]">
					<label class="min-w-20 text-style-medium-400 text-text-tertiary mr-3">
						{{ $t('my.text448') }}
					</label>
					<p class="text-style-medium-400 text-text-primary">{{ withdrawLimit }} USDT</p>
				</div>
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
import { defineProps } from 'vue'
import { strDesensitization } from '@/utils/stringUtils.ts'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()

defineProps({
	name: {
		type: String,
		default: ''
	},
	country: {
		type: String,
		default: ''
	},
	id: {
		type: String,
		default: ''
	},
	authDate: {
		type: String,
		default: ''
	},
	withdrawLimit: {
		type: String,
		default: ''
	},
	isKyc2: {
		type: Boolean,
		default: false
	}
})
</script>

<style scoped></style>
