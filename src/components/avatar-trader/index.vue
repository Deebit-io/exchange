<template>
	<div class="relative">
		<img :src="avatarUrl" alt="" :class="`w-[${size}px] h-[${size}px] rounded`" />
		<div class="absolute top-[16px] left-[16px]">
			<BaseIcon name="vip" :size="vipSize"></BaseIcon>
		</div>
	</div>
</template>
<script lang="ts" setup>
import BaseIcon from 'base/icon/index.vue'
defineProps({
	avatarUrl: {
		type: String,
		default: ''
	},
	size: {
		type: Number,
		default: 24
	},
	vipSize: {
		type: Number,
		default: 12
	}
})
</script>
