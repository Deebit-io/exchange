<template>
	<div>
		<div class="w-full mb-4">
			<div
				class="flex items-center justify-between text-style-medium-500 text-text-primary px-4 web:px-[16px] py-3">
				{{ $t(`home.text9`) }}
				<div class="flex item-center">
					<base-icon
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
						v-if="ranklist.length > 3"
						class="rotate-[180deg] z-20 cursor-pointer w-5"
						:size="20"></base-icon>
					<base-icon
						v-if="ranklist.length > 3"
						@click="scrollRight"
						@mouseover="state.icon2 = searchIcon.hover"
						@mouseleave="state.icon2 = ''"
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
			<div v-else class="text-link-default">
				<div
					v-if="ranklist.length === 0"
					:class="isWeb ? 'pt-10 ' : 'pt-[180px]'"
					class="w-full flex items-center justify-center">
					<Empty />
				</div>
				<div
					class="h-full overflow-x-auto grid grid-flow-col no-scrollbar"
					ref="scrollableContent"
					@scroll="checkOverflow">
					<div :key="i" class=" " v-for="(groud, i) in formatTrader">
						<div class="w-[400px] grid grid-flow-col justify-start gap-x-2 px-4">
							<div
								v-for="key in groud"
								class="py-2 flex items-center hover:bg-background-tertiary border border-border-strong rounded-xl w-[116px] h-[161px]"
								@click="handleGoLink(key)">
								<HotTraderItem :data="key" :index="i + 1" :ishot="true" />
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { getSearchConfig } from '@/api/index'
import { useSearchStore } from '@/store/modules/public-search/search'
const searchStore = useSearchStore()
import { useAppStore } from '@/store/modules/app/myPagesStore.ts'
import HotTraderItem from './hotTraderItem.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import Empty from '@/components/base/empty/index.vue'
import { useRouter } from 'vue-router'
import bus from '@/utils/event-bus.ts'
import { IEventBusName } from '@/utils'
import { useMarketStore } from '@/store/modules/market/index'
import { useWindowResize } from '@/hooks/useWindowResize'
import { computed } from 'vue'
const marketStore = useMarketStore()
const { isWeb } = useWindowResize()
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
const router = useRouter()
const appStore = useAppStore()
const state = reactive({
	icon1: '',
	icon2: '',
	currentScrollWidth: 0,
	ranklist: [],
	isMore: true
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
			state.isMore = false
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
const ranklist = computed(() => searchStore.searchConfig?.trader || [])
const formatTrader = computed(() => {
	const arr = ranklist.value
	const result = []
	for (let i = 0; i < arr.length; i += 3) {
		result.push(arr.slice(i, i + 3))
	}
	return result
})
// 获取热门搜索
const getRecommendList = async () => {
	try {
		searchStore.setLoading(true)
		if (!searchStore.searchConfig?.trader.length) {
			const res = await getSearchConfig()
			searchStore.setSearchConfig(res)
			searchStore.setLoading(false)
		}
	} catch (error) {
		searchStore.setLoading(false)
	}
}
const handleGoLink = (item: object) => {
	router.push('/trader-detail/' + item.uid + '/overview')
	bus.emit(IEventBusName.closeLayoutSearchDialog)
}
onMounted(() => {
	getRecommendList()
	// marketStore.listenerWebWorker()
	// marketStore.listenerPerpetuaWebWorker()
	// marketStore.listenerStandarStWebWorker()
})
</script>

<style scoped lang="scss">
/* Hide scrollbars but allow scrolling */
.no-scrollbar::-webkit-scrollbar {
	display: none;
	/* Chrome, Safari, Edge */
}

.no-scrollbar {
	-ms-overflow-style: none;
	/* IE and Edge */
	scrollbar-width: none;
	/* Firefox */
}
</style>
