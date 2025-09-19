<template>
	<n-infinite-scroll
		:class="`${!isAll && 'web:h-[470px] ph:h-full'}`"
		:distance="10"
		@load="onLoad">
		<div class="w-full">
			<div v-for="(item, i) of rankList" :key="i" class="flex" @click="handleGoLink(item)">
				<TraderIsAllItem :item="item" />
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
import { isKol } from '@/api/follow'
import TraderIsAllItem from './traderItem.vue'
import { useSearchStore } from '@/store/modules/public-search/search'
import { computed, provide, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
const router = useRouter()
const searchStore = useSearchStore()
const props = defineProps({
	isAll: {
		type: Boolean,
		default: false
	}
})
const finished = computed(() => searchStore.noMore)
const loading = computed(() => searchStore.loading)
const rankList = computed(() => searchStore.result?.traders?.list ?? [])

const onLoad = () => {
	if (props.isAll || loading.value || finished.value) return
	searchStore.setPageInfo()
}
const handleGoLink = (item: any) => {
	router.push(`/trader-detail/${item.uid}/overview`)
}
const isTrader = ref(false)
provide('isTrader', isTrader)
const initIsTrader = () => {
	isKol().then((res) => {
		isTrader.value = res.count > 1
	})
}
const init = () => {
	if (useUserStore().isLogin) {
		initIsTrader()
	}
}
init()
</script>
