<template>
	<n-infinite-scroll
		:class="`${!isAll && 'web:h-[470px] ph:h-full'}`"
		:distance="10"
		@load="onLoad">
		<div class="w-full">
			<div
				v-for="(item, i) of rankList"
				:key="i"
				class="flex px-4 py-[8px] hover:bg-background-tertiary"
				@click="handleGoLink(item)">
				<FutureItem :data="item" :index="i + 1" />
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
import FutureItem from './futureItem.vue'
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
	return searchStore.result?.futures?.list
})
const onLoad = () => {
	if (props.isAll || loading.value || finished.value) return
	searchStore.setPageInfo()
}
const handleGoLink = (item: object) => {
	if (item.type === 2) {
		const symbol = item.contractName.split('-') || []
		router.push('/stFuture/' + `${symbol[1] - symbol[2]}`)
		bus.emit(IEventBusName.closeLayoutSearchDialog)
	} else {
		const symbol = item.contractName.split('-') || []
		router.push('/futures/' + `${symbol[1]}-${symbol[2]}`)
		// router.push('/futures/' + `${symbol[1] - symbol[2]}`)
		bus.emit(IEventBusName.closeLayoutSearchDialog)
	}
}
</script>
