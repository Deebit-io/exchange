<script lang="ts" setup>
import { ref, onMounted } from 'vue'
// import { vue3ScrollSeamless } from 'vue3-scroll-seamless'
import { vue3ScrollSeamless } from '@/components/vue3-scroll-seamless.js'
import partner_1 from '@/assets/icon/home/partner1.svg'
import partner_2 from '@/assets/icon/home/partner2.svg'
import partner_3 from '@/assets/icon/home/partner3.svg'
import partner_4 from '@/assets/icon/home/partner4.svg'
import partner_5 from '@/assets/icon/home/partner5.svg'
import partner_6 from '@/assets/icon/home/partner6.svg'
import partner_7 from '@/assets/icon/home/partner7.svg'
import partner_8 from '@/assets/icon/home/partner8.svg'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useIntersectionObserver } from '@vueuse/core'
const { isWeb, isPd, isPh } = useWindowResize()

const list = ref([
	{
		id: 1,
		logo: partner_1
	},
	{
		id: 2,
		logo: partner_2
	},
	{
		id: 3,
		logo: partner_3
	},
	{
		id: 4,
		logo: partner_4
	},
	{
		id: 5,
		logo: partner_5
	},
	{
		id: 6,
		logo: partner_6
	},
	{
		id: 7,
		logo: partner_7
	},
	{
		id: 8,
		logo: partner_8
	}
])
const classOptions = {
	limitMoveNum: 2,
	direction: 2
}
const scrollConRef = ref(null)
onMounted(() => {
	useIntersectionObserver(scrollConRef.value, ([{ isIntersecting }]) => {
		if (isIntersecting) {
			scrollConRef.value.startMove()
		} else {
			scrollConRef.value.stopMove()
		}
	})
})
</script>

<template>
	<div class="mb-[60px] bg-background-primary-m">
		<div
			:class="isWeb ? 'h-[96px]' : 'h-[70px]'"
			class="flex w-full items-center"
			style="
				background: linear-gradient(
					90deg,
					rgba(48, 90, 243, 0.2) 0%,
					#305af3 50%,
					rgba(48, 90, 243, 0.2) 100%
				);
			">
			<vue3ScrollSeamless
				class="flex-1 overflow-hidden"
				:classOptions="classOptions"
				:dataList="list"
				ref="scrollConRef">
				<ul class="flex items-center">
					<li
						:class="isWeb ? 'w-[160px] mx-6' : 'w-[140px] mx-3'"
						class="flex justify-center"
						v-for="(item, i) of list"
						:key="i">
						<img :src="item.logo" alt="" />
					</li>
				</ul>
			</vue3ScrollSeamless>
		</div>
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
