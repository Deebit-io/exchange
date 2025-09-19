<template>
	<n-infinite-scroll
		:class="`${!isAll && 'web:h-[470px] ph:h-full'}`"
		:distance="10"
		@load="onLoad">
		<div class="w-full">
			<div v-for="(item, i) of rankList" :key="i" @click="handleGoLink(item)">
				<SpotGoodItem :data="item" :index="i + 1" />
			</div>
		</div>
		<!-- <div v-if="!isAll && loading" class="text-text-tertiary text-center my-10">
			{{ $t(`home.text142`) }}
		</div> -->
		<div v-if="!isAll && finished" class="text-text-tertiary text-center my-10">
			{{ $t(`home.text143`) }}
		</div>
	</n-infinite-scroll>
</template>
<script setup lang="ts">
import SpotGoodItem from './spotGoodItem.vue'
import { useSearchStore } from '@/store/modules/public-search/search'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const searchStore = useSearchStore()
const props = defineProps({
	isAll: {
		type: Boolean,
		default: false
	},
	data: {
		type: Object,
		default: () => {}
	}
})
const finished = computed(() => searchStore.noMore)
const loading = computed(() => searchStore.loading)
const rankList = computed(() => searchStore.result?.spot?.list)
const onLoad = () => {
	if (props.isAll || loading.value || finished.value) return
	searchStore.setPageInfo()
}
const handleGoLink = (item: object) => {
	router.push('/spot/' + item.base + '-' + item.quote)
}
</script>
