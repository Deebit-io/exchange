<template>
	<div class="relative cursor-pointer h-auto" v-bind="$attrs">
		<img
			:src="avatar"
			:style="{
				width: avatarSize + 'px',
				height: avatarSize + 'px',
				'border-radius': radius ? radius + 'px' : ''
			}"
			:class="[
				round ? 'rounded-full' : '',
				radius ? `rounded-[${radius}px]` : '',
				showBorder ? 'border border-solid border-border-strong' : ''
			]"
			alt="" />
		<img
			v-if="icon"
			:src="icon"
			class="absolute !cursor-default"
			:style="{
				width: `${levelSize}px`,
				height: `${levelSize}px`,
				bottom: `${bottom}px`,
				right: `${right}px`,
				borderRadius: `${radius}px`
			}" />
	</div>
</template>
<script lang="ts" setup>
import { ref, watch } from 'vue'
import { useThemeStore } from '@/store/modules/theme'
import Vip1 from '@/assets/icon/avatar_level_1.png'
import Vip1Dark from '@/assets/icon/avatar_level_1-dark.png'
import Vip2 from '@/assets/icon/avatar_level_2.png'
import Vip2Dark from '@/assets/icon/avatar_level_2-dark.png'
import Vip3 from '@/assets/icon/avatar_level_3.png'
import Vip3Dark from '@/assets/icon/avatar_level_3-dark.png'
import Vip4 from '@/assets/icon/avatar_level_4.png'
import Vip4Dark from '@/assets/icon/avatar_level_4-dark.png'
import { USERLEVER } from '@/enums/user-enum'
const themeStore = useThemeStore()
const props = defineProps({
	avatar: {
		type: String,
		default: ''
	},
	avatarSize: {
		type: Number,
		default: 40
	},
	round: {
		type: Boolean,
		default: false
	},
	showBorder: {
		type: Boolean,
		default: true
	},
	levelType: {
		type: Number,
		default: 0
	},
	levelSize: {
		type: Number,
		default: 24
	},
	bottom: {
		type: [Number, String],
		default: -5
	},
	right: {
		type: [Number, String],
		default: -5
	},
	// 圆角
	radius: {
		type: [Number, String],
		default: 8
	}
})
const icon = ref('')
const getLevelTypeIcon = () => {
	// 1 黑V 2 蓝V 3 金V 4 分红V
	if (props.levelType === 1) {
		icon.value = themeStore.value === 'dark' ? Vip1Dark : Vip1
	} else if (props.levelType === 2) {
		icon.value = themeStore.value === 'dark' ? Vip2Dark : Vip2
	} else if (props.levelType === 3) {
		icon.value = themeStore.value === 'dark' ? Vip3Dark : Vip3
	} else if (props.levelType === USERLEVER.kol) {
		icon.value = themeStore.value === 'dark' ? Vip4Dark : Vip4
	} else {
		icon.value = ''
	}
}
getLevelTypeIcon()
watch([() => props.levelType, () => themeStore.value], () => {
	getLevelTypeIcon()
})
</script>
