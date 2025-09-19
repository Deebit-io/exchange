<template>
	<div class="flex items-center justify-center flex-col w-full">
		<Avatar
			:avatar="data.imgUrl || DefaultAvatar"
			radius="8"
			:avatar-size="48"
			@click="routeTo({ name: 'trader-detail', query: { uid: data.uid } })"
			:level-type="data.levelType"
			:level-size="18"></Avatar>
		<div class="text-text-medium-700 text-center text-text-primary pt-[13px] pb-[6px] w-full px-2">
			<p class="line-clamp-1">{{ data.user_name }}</p>
		</div>
		<div class="flex items-center justify-center">
			<!-- <img
				v-if="data.flagIcon"
				:src="data.flagIcon"
				class="w-[16px] h-[12px] ml-[6px] rounded-[2px]" /> -->
			<template v-if="data.organizationIcon">
				<img
					v-for="icon in data.organizationIcon.split(',')"
					:src="icon"
					:key="icon"
					class="w-[12px] h-[12px] ml-[6px] rounded-[2px]" />
			</template>
		</div>
		<div class="text-text-small-400 text-text-tips mt-[13px]">
			{{ t('search.txt1') }}
		</div>
		<div class="text-text-small-700" :class="setClass(data.monthProfitRate, 'text-function-buy')">
			{{ formatNum(data.monthProfitRate, '', 2) }}%
		</div>
	</div>
</template>
<script setup lang="ts">
import { formatNum, setClass } from '@/utils/format'
import DefaultAvatar from '@/assets/icon/header/trader-placeholder-avatar-icon.svg'
import Avatar from '@/components/common/avatar.vue'
import { routeTo } from '@/utils/routeTo'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const props = defineProps({
	data: {
		type: Object,
		default: () => {}
	},
	index: {
		type: Number,
		default: 0
	},
	ishot: {
		type: Boolean,
		default: false
	}
})
</script>
