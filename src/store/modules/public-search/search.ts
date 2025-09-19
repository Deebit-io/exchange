import { defineStore } from 'pinia'
import { SearchTabsEnum } from '@/enums/index'
export const useSearchStore = defineStore({
	id: 'app-search',
	state: () => {
		return {
			searchValue: '',
			noData: false,
			refreshing: false,
			loading: false,
			pageInfo: {
				page: 0,
				pageSize: 10
			},
			noMore: false,
			active: 'all',
			activeArr: [],
			historySearchArr: JSON.parse(localStorage.getItem('searchList') || '[]') || ([] as any),
			result: {},
			searchConfig: {
				keywords: {},
				trade: [],
				trader: []
			}
		}
	},
	actions: {
		setactiveArr(val: any) {
			// 保存搜索所有菜单
			this.activeArr = val
		},
		setSearchResult(result: any) {
			this.result = result
		},
		setSearchConfig(config: any) {
			this.searchConfig = config
		},
		clearResult() {
			this.result = {}
		},
		setNoData(flag: boolean) {
			this.noData = flag
		},
		setActive(active: SearchTabsEnum) {
			this.active = active
		},
		setPageInfo() {
			this.pageInfo.page++
		},
		setRefreshing(flag: boolean) {
			this.refreshing = flag
		},
		setNoMore(flag: boolean) {
			this.noMore = flag
		},
		resetPageInfo() {
			this.pageInfo.page = 0
		},
		setLoading(loading: boolean) {
			this.loading = loading
		},
		setSearchValue(searchValue: string) {
			this.searchValue = searchValue
		},
		setHistorySearch(searchText: string) {
			this.historySearchArr.unshift(searchText)
			this.historySearchArr = [...new Set(this.historySearchArr)]
			if (this.historySearchArr.length >= 10) {
				this.historySearchArr = this.historySearchArr.slice(0, 10)
			}

			localStorage.setItem('searchList', JSON.stringify(this.historySearchArr))
		},
		clearSearchHistory() {
			this.historySearchArr = []
			localStorage.setItem('searchList', JSON.stringify(this.historySearchArr))
		}
	}
})
