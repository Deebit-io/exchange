<template>
	<div v-if="reverseKeywordArr.length">
		<div class="flex items-center justify-between px-4 web:px-[16px] py-[10px] relative">
			<div class="text-style-medium-500 text-text-primary">{{ $t(`home.text137`) }}</div>
			<base-icon
				v-if="showScroll"
				@click="scrollLeft"
				@mouseover="state.icon1 = searchIcon.hover"
				@mouseleave="state.icon1 = searchIcon.more"
				:name="state.icon1"
				class="absolute right-10 top-[50%] translate-y-[-50%] rotate-[180deg] z-20 cursor-pointer w-5"
				:size="20"></base-icon>
			<base-icon
				v-if="showScroll"
				@click="scrollRight"
				@mouseover="state.icon2 = searchIcon.hover"
				@mouseleave="state.icon2 = searchIcon.more"
				:name="state.icon2"
				class="absolute right-4 top-[50%] translate-y-[-50%] z-20 cursor-pointer w-5"
				:size="20"></base-icon>
		</div>
		<div class="relative mx-4">
			<div
				class="flex items-center overflow-x-auto whitespace-nowrap scrollHidden"
				ref="scrollableContent"
				@scroll="checkOverflow">
				<div class="flex items-center pr-6">
					<template :key="item" v-for="item of reverseKeywordArr">
						<div
							class="flex items-center border border-border-strong rounded-full px-2 py-1 mr-2 hover:bg-background-tertiary"
							@click="handleClickHistorySearch(item)">
							<div class="text-style-small-500 text-text-tertiary hover:text-text-primary">
								{{ showText(item) }}
							</div>
						</div>
					</template>
				</div>
				<div
					@click="deleteHistoryArr"
					class="absolute right-0 top-[50%] translate-y-[-50%] h-[26px]"
					:class="[theme.value === 'dark' ? 'bg-background-secondary' : 'bg-background-primary']">
					<base-icon
						name="header/search-history-del"
						:class="'stroke-text-primary text-text-secondary'"
						:size="20"></base-icon>
				</div>
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import BaseIcon from 'base/icon/index.vue'
import { useSearchStore } from '@/store/modules/public-search/search'
import { computed, reactive, ref } from 'vue'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
const searchStore = useSearchStore()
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
const state = reactive({
	seachText: '',
	icon1: searchIcon.value.more,
	icon2: searchIcon.value.more,
	currentScrollWidth: 0
})
const emits = defineEmits(['update:onSearch', 'update:delHistory'])
const reverseKeywordArr = computed(() => searchStore.historySearchArr)
const handleClickHistorySearch = (keyword: string) => {
	state.seachText = keyword
	emits('update:onSearch', keyword)
}
const deleteHistoryArr = () => {
	searchStore.clearSearchHistory()
}

const scrollableContent: any = ref(null)
const scrollLeft = () => {
	if (scrollableContent.value) {
		const { scrollWidth, clientWidth, scrollLeft } = scrollableContent.value
		state.currentScrollWidth = scrollLeft - clientWidth
		if (state.currentScrollWidth < 0) {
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
		const { scrollWidth, clientWidth, scrollLeft } = scrollableContent.value
		state.currentScrollWidth = clientWidth + state.currentScrollWidth
		if (state.currentScrollWidth > scrollableContent.value.scrollWidth) {
			state.currentScrollWidth = scrollableContent.value.scrollWidth
		}
		scrollableContent.value.scroll({
			left: state.currentScrollWidth,
			behavior: 'smooth'
		})
	}
}
const checkOverflow = () => {
	if (scrollableContent.value) {
		const { scrollWidth, clientWidth, scrollLeft } = scrollableContent.value
		const maxScrollLeft = scrollWidth - clientWidth
	}
}
const showText = (searchText: any) => {
	if (!searchText) return
	let formatKey = searchText
	if (formatKey.length > 20) {
		formatKey = formatKey?.slice(0, 20)
		formatKey = formatKey + '...'
	}
	return formatKey
}

const showScroll = computed(() => {
	if (!scrollableContent.value) return false
	const { scrollWidth, clientWidth } = scrollableContent.value
	return scrollWidth > clientWidth
})
</script>
