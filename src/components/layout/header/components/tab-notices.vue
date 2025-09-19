<template>
	<n-infinite-scroll
		:class="`${!isAll && 'web:h-[470px] ph:h-full'}`"
		:distance="10"
		@load="onLoad">
		<div class="w-full">
			<div v-for="(item, i) of rankList" :key="i" class="flex" @click="handleGoLink(item)">
				<NoticesItem :data="item" :index="i + 1" />
			</div>
		</div>
		<!-- <div v-if="!isAll && loading" class="text-text-tertiary text-center my-2">
			{{ $t(`home.text142`) }}
		</div> -->
		<div v-if="!isAll && finished" class="text-text-tertiary text-center my-2">
			{{ $t(`home.text143`) }}
		</div>
	</n-infinite-scroll>
</template>
<script setup lang="ts">
import NoticesItem from './noticesItem.vue'
import { useSearchStore } from '@/store/modules/public-search/search'
import { computed, watch } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const searchStore = useSearchStore()
import bus from '@/utils/event-bus.ts'
import { IEventBusName } from '@/utils'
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
const rankList = computed(() => {
	return searchStore.result?.notices?.list
})
const onLoad = () => {
	if (props.isAll || loading.value || finished.value) return
	searchStore.setPageInfo()
}
const httpReg = /^https?/
const handleGoLink = (item: any) => {
	if (item.url?.match(httpReg)) {
		window.open(item.url)
	} else {
		router.push(item.url)
	}
}
</script>
