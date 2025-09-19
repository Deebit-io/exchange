<script setup lang="ts">
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
import { onMounted, ref } from 'vue'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
import { getBannerList } from '@/api'
const props = defineProps({
	position: {
		type: String,
		default: '6'
	},
	size: {
		type: Number,
		defaul: 99
	},
	cuClass: {
		type: String,
		default: () => ''
	}
})
const banners = ref([])
const getBannerData = () => {
	const params = {
		position: props.position,
		size: props.size
	}
	getBannerList(params).then((res) => {
		banners.value = res.list || []
	})
}
onMounted(() => {
	getBannerData()
})
</script>
<template>
	<div v-if="banners.length" :class="[isWeb ? 'mb-6 w-[460px]' : 'mx-4 mb-4 mt-4', cuClass]">
		<n-carousel
			v-if="banners.length"
			draggable
			effect="fade"
			:class="[isWeb ? ' h-[110px]' : 'w-full h-[85px]', cuClass]">
			<n-carousel-item v-for="item in banners" :key="item.id" :class="[cuClass]">
				<a :href="item.url" :target="'new'">
					<img
						class="carousel-img ph:w-full pd:w-full web:h-[110px] pd:h-[85px] ph:h-[85px] object-cover rounded-md web:rounded-[12px]"
						:src="
							item.comImgUrl
								? item.comImgUrl
								: theme.value === 'light' && item.whiteImgUrl
									? item.whiteImgUrl
									: item.imgUrl
						"
						:class="[cuClass]" />
				</a>
			</n-carousel-item>
			<template #dots="{ total, currentIndex, to }">
				<ul class="flex absolute bottom-[16px] left-[24px]">
					<li
						v-for="index of total"
						:key="index"
						class="w-[24px] h-[4px] bg-background-inverse-primary mr-[3px] cursor-pointer rounded-[4px]"
						:class="{
							['!w-[8px] h-[4px] !bg-text-disabled']: currentIndex === index - 1
						}"
						@click="to(index - 1)" />
				</ul>
			</template>
		</n-carousel>
		<n-skeleton v-else class="h-[120px]"></n-skeleton>
	</div>
</template>

<style scoped lang="scss"></style>
