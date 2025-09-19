<script lang="ts" setup>
import { ref } from 'vue'
// import { vue3ScrollSeamless } from 'vue3-scroll-seamless'
import { vue3ScrollSeamless } from '@/components/vue3-scroll-seamless.js'
import logo_1 from '@/assets/img/home/logo_1.png'
import logo_2 from '@/assets/img/home/logo_2.png'
import logo_3 from '@/assets/img/home/logo_3.png'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const list = ref([
	{
		id: 1,
		logo: logo_1
	},
	{
		id: 2,
		logo: logo_2
	},
	{
		id: 3,
		logo: logo_2
	},
	{
		id: 4,
		logo: logo_2
	},
	{
		id: 5,
		logo: logo_2
	},
	{
		id: 6,
		logo: logo_2
	},
	{
		id: 7,
		logo: logo_2
	},
	{
		id: 8,
		logo: logo_3
	}
])
const classOptions = {
	limitMoveNum: 2,
	direction: 2
}
</script>

<template>
	<div
		class="flex mt-[56px] w-full pl-[56px] h-[100px] items-center relative border-t border-b border-border-strong">
		<h6 class="text-style-h-6-500 text-[#666] mr-[24px] W-[160px]">{{ t(`home.text111`) }}</h6>
		<vue3ScrollSeamless
			class="flex-1 overflow-hidden"
			:classOptions="classOptions"
			:dataList="list">
			<ul class="flex">
				<li class="mr-10 w-[160px]" v-for="(item, i) of list" :key="i">
					<img :src="item.logo" alt="" class="h-[30px] w-[160px]" />
				</li>
			</ul>
		</vue3ScrollSeamless>
		<!-- 左侧渐变 -->
		<div
			class="left_shade"
			:class="[theme.value === 'dark' ? 'left_bg_dark' : 'left_bg_light']"></div>
		<!-- 右侧渐变 -->
		<div
			class="right_shade"
			:class="[theme.value === 'dark' ? 'right_bg_dark' : 'right_bg_light']"></div>
	</div>
</template>
<style lang="scss" scoped>
.left_shade {
	position: absolute;
	top: 26px;
	left: 230px;
	width: 171px;
	height: 48px;
}
.left_bg_dark {
	background: linear-gradient(90deg, #0c0d0f 0%, rgba(12, 13, 15, 0) 100%);
}
.left_bg_light {
	background: linear-gradient(90deg, #fff 0%, rgba(255, 255, 255, 0) 100%);
}
.right_shade {
	position: absolute;
	top: 26px;
	right: 0px;
	width: 171px;
	height: 48px;
}
.right_bg_dark {
	background: linear-gradient(270deg, #0c0d0f 0%, rgba(12, 13, 15, 0) 100%);
}
.right_bg_light {
	background: linear-gradient(270deg, #fff 0%, rgba(255, 255, 255, 0) 100%);
}
</style>
