<script setup lang="ts">
import BaseImage from '@/components/base/image/index.vue'
import { useThemeStore } from '@/store/modules/theme'
import { computed } from 'vue'
const theme = useThemeStore()
const props = defineProps({
	text: {
		type: String,
		default: ''
	},
	iconType: {
		type: Number,
		default: 1
	}
})

const iconUrl = computed(() => {
	if (theme.value === 'dark') {
		switch (props.iconType) {
			case 1:
				return 'no-data/data-dark.svg' //暂无数据
			case 2:
				return 'no-data/comment-dark.svg' //暂无评论
			case 3:
				return 'no-data/content-dark.svg' //暂无内容
			case 4:
				return 'no-data/hide-position-dark.svg' //该交易员已隐藏持仓
			case 5:
				return 'no-data/internet-error-dark.svg' //网络错误
			case 6:
				return 'no-data/message-dark.svg' //暂无消息
			case 7:
				return 'no-data/payments-dark.svg' //暂无收款方式
			case 8:
				return 'no-data/search-dark.svg' //搜索为空
			case 9:
				return 'no-data/trader-dark.svg' //这个人还不是交易员
			default:
				return 'no-data/data-dark.svg' //暂无数据
		}
	} else {
		switch (props.iconType) {
			case 1:
				return 'no-data/data.svg' //暂无数据
			case 2:
				return 'no-data/comment.svg' //暂无评论
			case 3:
				return 'no-data/content.svg' //暂无内容
			case 4:
				return 'no-data/hide-position.svg' //该交易员已隐藏持仓
			case 5:
				return 'no-data/internet-error.svg' //网络错误
			case 6:
				return 'no-data/message.svg' //暂无消息
			case 7:
				return 'no-data/payments.svg' //暂无收款方式
			case 8:
				return 'no-data/search.svg' //搜索为空
			case 9:
				return 'no-data/trader.svg' //这个人还不是交易员
			default:
				return 'no-data/data.svg' //暂无数据
		}
	}
})
</script>
<template>
	<div class="py-[80px]" v-bind="$attrs">
		<div class="flex items-center justify-center">
			<base-image :src="iconUrl" class="!cursor-default"></base-image>
		</div>
		<div class="text-style-small-400 pt-[16px] text-center text-text-tips">
			{{ text || $t(`home.text155`) }}
		</div>
	</div>
</template>
