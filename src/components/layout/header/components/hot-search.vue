<template>
	<div>
		<div class="w-full">
			<div
				class="flex items-center justify-between text-style-medium-500 text-text-primary px-4 web:px-[16px] py-3">
				{{ $t(`home.text136`) }}
				<div class="flex item-center">
					<base-icon
						v-if="ranklist.length > 5"
						@click="scrollLeft"
						@mouseover="state.icon1 = searchIcon.hover"
						@mouseleave="state.icon1 = ''"
						:name="
							!state.icon1
								? !state.currentScrollWidth
									? searchIcon.disabled
									: searchIcon.more
								: state.icon1
						"
						class="rotate-[180deg] z-20 cursor-pointer w-5"
						:size="20"></base-icon>
					<base-icon
						v-if="ranklist.length > 5"
						@mouseover="state.icon2 = searchIcon.hover"
						@mouseleave="state.icon2 = ''"
						@click="scrollRight"
						:name="
							!state.icon2
								? ranklist.length >= 5 && state.isMore
									? searchIcon.more
									: searchIcon.disabled
								: state.icon2
						"
						class="cursor-pointer w-5"
						:size="20"></base-icon>
				</div>
			</div>
			<div
				v-if="ranklist.length === 0 && searchStore.loading"
				:class="isWeb ? 'pt-10 ' : 'pt-[180px]'"
				class="w-full flex items-center justify-center">
				<LottieIcon />
			</div>
			<div v-else>
				<div
					v-if="ranklist.length === 0"
					:class="isWeb ? 'pt-10 ' : 'pt-[180px]'"
					class="w-full flex items-center justify-center">
					<Empty />
				</div>
				<div
					class="h-full overflow-x-auto whitespace-nowrap grid grid-rows-5 grid-flow-col no-scrollbar ph:hidden"
					ref="scrollableContent"
					@scroll="checkOverflow">
					<div
						:key="i"
						class="py-2 flex items-center px-4 hover:bg-background-tertiary w-[400px]"
						v-for="(item, i) in ranklist"
						@click="handleGoLink(item)">
						<FutureItem :data="item" :index="i + 1" :ishot="true" />
					</div>
				</div>
				<div class="web:hidden pd:hidden">
					<div
						:key="i"
						class="py-3 flex items-center px-4 web:px-[16px] hover:bg-background-tertiary"
						v-for="(item, i) in ranklist"
						@click="handleGoLink(item)">
						<FutureItem :data="item" :index="i + 1" :ishot="true" />
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'

import { useMarketStore } from '@/store/modules/market/index'
import { useAppStore } from '@/store/modules/app/myPagesStore.ts'
import FutureItem from './futureItem.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import Empty from '@/components/base/empty/index.vue'
import BaseIcon from 'base/icon/index.vue'
import { useRouter } from 'vue-router'
import bus from '@/utils/event-bus.ts'
import { IEventBusName } from '@/utils'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useSearchStore } from '@/store/modules/public-search/search'
const searchStore = useSearchStore()
const { isWeb } = useWindowResize()
const router = useRouter()
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
const marketStore = useMarketStore()
const appStore = useAppStore()
const state = reactive({
	icon1: '',
	icon2: '',
	currentScrollWidth: 0,
	isMore: true // 有下一页
})
const searchIcon = computed(() => {
	if (theme.value === 'dark') {
		return {
			hover: `header/search-to-more-hover-dark`,
			disabled: `header/search-to-more-disabled-dark`,
			more: `header/search-to-more-dark`
		}
	}
	return {
		hover: `header/search-to-more-hover`,
		disabled: `header/search-to-more-disabled`,
		more: `header/search-to-more`
	}
})
const scrollableContent: any = ref(null)
const scrollLeft = () => {
	if (scrollableContent.value) {
		const { scrollWidth, clientWidth, scrollLeft } = scrollableContent.value
		state.currentScrollWidth = scrollLeft - clientWidth
		if (state.currentScrollWidth <= 0) {
			state.currentScrollWidth = 0
		}
		scrollableContent.value.scroll({
			left: state.currentScrollWidth,
			behavior: 'smooth'
		})
	}
}

const scrollRight = () => {
	if (scrollableContent.value) {
		const { clientWidth } = scrollableContent.value
		if (state.currentScrollWidth >= scrollableContent.value.scrollWidth) {
			state.currentScrollWidth = scrollableContent.value.scrollWidth
		} else {
			state.currentScrollWidth = clientWidth + state.currentScrollWidth
		}
		scrollableContent.value.scroll({
			left: state.currentScrollWidth,
			behavior: 'smooth'
		})
	}
}
const checkOverflow = () => {
	if (scrollableContent.value) {
		const { scrollWidth, clientWidth } = scrollableContent.value
		if (scrollWidth <= clientWidth + state.currentScrollWidth) {
			state.isMore = false
		} else {
			state.isMore = true
		}
	}
}
const ranklist = computed(() => {
	return searchStore.searchConfig?.trade || []
})
// 获取热门搜索

const handleGoLink = (item: object) => {
	if (item.type === 3) {
		router.push('/futures/' + item.symbol)
	} else if (item.type === 2) {
		router.push('/stFuture/' + item.symbol)
	} else {
		router.push('/spot/' + item.symbol)
	}
	bus.emit(IEventBusName.closeLayoutSearchDialog)
}
onMounted(async () => {
	marketStore.listenerWebWorker()
	marketStore.listenerPerpetuaWebWorker()
	// marketStore.listenerStandarStWebWorker()
})
</script>

<style scoped lang="scss">
/* Hide scrollbars but allow scrolling */
.no-scrollbar::-webkit-scrollbar {
	display: none; /* Chrome, Safari, Edge */
}

.no-scrollbar {
	-ms-overflow-style: none; /* IE and Edge */
	scrollbar-width: none; /* Firefox */
}
</style>
