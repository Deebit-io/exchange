<template>
	<div class="web:w-[1200px] mx-auto web:pt-[42px] pdph:p-4">
		<div class="flex items-center justify-between">
			<div class="pdph:w-full">
				<h5 class="text-text-primary" :class="isWeb ? 'text-style-h-5-700' : 'text-style-h-6-700'">
					{{ t('helpCenter.text001') }}
				</h5>
				<h1
					v-if="isWeb"
					class="text-text-primary text-style-large-2-700 mt-6"
					:class="isWeb ? '' : 'text-style-h-4-700 mt-1'">
					{{ t('helpCenter.text002') }}
				</h1>
				<h4 v-else class="text-text-primary text-style-h-4-700 mt-1">
					{{ t('helpCenter.text002') }}
				</h4>
				<div ref="searchInput" class="web:w-[600px] web:mt-[48px] pdph:w-full pdph:mt-3">
					<n-auto-complete
						v-model:value="search"
						:input-props="{
							autocomplete: 'disabled'
						}"
						:options="searchList"
						:placeholder="t('helpCenter.text003')"
						size="large"
						blur-after-select
						show-empty
						:loading="searchLoading"
						:render-label="renderLabel"
						:menu-props="{ class: 'help-auto-complete' }"
						class="bg-background-input border-border-strong h-[56px]"
						@update:value="changeSearchValue"
						@select="handleToDetail">
						<template #prefix>
							<base-icon name="search" :size="20" class="text-text-tertiary"></base-icon>
						</template>
						<template #suffix>
							<base-icon
								v-show="searchValue"
								name="clear"
								:size="24"
								@click.stop.prevent="searchClear"></base-icon>
						</template>
						<template #empty>
							<div class="text-style-medium-400 text-text-tertiary text-left w-full py-[12px]">
								{{ t('helpCenter.text008') }}
							</div>
						</template>
					</n-auto-complete>
				</div>
			</div>
			<img :src="TipsImg" alt="" class="pdph:hidden w-[320px] h-[240px]" />
		</div>
		<div class="web:mt-[56px] pdph:mt-[48px]">
			<div class="flex items-center justify-between">
				<h3 class="text-text-primary" :class="isWeb ? 'text-style-h-3-700' : 'text-style-h-6-700'">
					{{ t('helpCenter.text004') }}
				</h3>
				<!-- <p @click="handleToList()" class="text-style-body-500 text-text-primary cursor-pointer">
					{{ t('home.text30') }}>
				</p> -->
			</div>
			<div class="grid grid-cols-1 web:grid-cols-3 gap-4 web:gap-6">
				<div
					v-for="item in newQAList"
					:key="item.id"
					class="web:w-[384px] web:h-[228px] pdph:w-full bg-background-secondary web:p-[24px] pdph:p-[16px] rounded-lg">
					<div
						class="text-text-primary flex items-center justify-between"
						@click="!isWeb && handleChangeShow(item)">
						<h5 :class="isWeb ? 'text-style-h-5-700' : 'text-style-body-500'">
							{{ item.articleTypeName }}
						</h5>
						<base-icon
							v-if="!isWeb"
							name="down"
							class="text-text-tertiary text-sm duration-300"
							:size="10"
							:class="{
								'rotate-180': item._show
							}"></base-icon>
					</div>
					<div v-if="isWeb" class="mt-6 overflow-hidden">
						<template v-for="(child, j) in item?.children" :key="child.id">
							<div
								v-if="j < 3"
								@click="handleToDetail(child.id)"
								class="hover:cursor-pointer mb-[12px] hot-issue">
								<div class="text-style-body-400 text-text-primary truncate">
									{{ child.title }}
								</div>
							</div>
						</template>
						<div
							v-if="item?.children.length > 3"
							class="flex items-center cursor-pointer text-text-primary hover:text-link-default check-more"
							@click="handleToHotList(item)">
							<p class="text-style-body-500 border-b border-text-primary border-solid">
								{{ t('home.text30') }}
							</p>
							<base-icon name="arrow" :size="16"></base-icon>
						</div>
					</div>
					<div
						v-if="!isWeb"
						class="overflow-hidden"
						:class="item._show ? 'mt-6 h-auto' : 'h-0'"
						@click="handleToHotList(item)">
						<template v-for="(child, j) in item?.children" :key="child.id">
							<p
								v-if="j < 3"
								@click="handleToDetail(child.id)"
								class="mb-[12px] text-style-body-400 text-text-primary hover:underline hover:cursor-pointer truncate">
								{{ child.title }}
							</p>
						</template>
						<p
							class="text-style-body-500 text-text-primary cursor-pointer hover:text-link-default underline">
							{{ t('home.text30') }}
						</p>
					</div>
				</div>
			</div>
		</div>
		<div class="web:mt-[56px] pdph:mt-[24px]">
			<h3 class="text-text-primary" :class="isWeb ? 'text-style-h-3-700' : 'text-style-h-6-700'">
				{{ t('helpCenter.text005') }}
			</h3>
			<div class="mt-[32px] flex items-center justify-start flex-wrap gap-x-[32px]">
				<div
					v-for="(item, i) in allQuestionList"
					:key="item.id"
					@click="handleToList(item)"
					class="flex items-center web:w-[276px] pdph:w-full web:mb-[32px] pdph:mb-[24px] hover:bg-background-secondary cursor-pointer p-2 rounded">
					<BaseIcon :name="'help-center/hp-' + (i + 1)" :size="24"></BaseIcon>
					<p class="ml-2 text-style-body-500 text-text-secondary">{{ item.articleTypeName }}</p>
				</div>
			</div>
		</div>
	</div>
</template>
<script lang="ts" setup>
import TipsImg from '@/assets/img/help-center.svg'
import BaseIcon from '@/components/base/icon/index.vue'
import OriginList from './content/zh-zh.json'
import { computed, h, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useWindowResize } from '@/hooks/useWindowResize'
import { getArticleType, articleList } from '@/api/home'
import { SelectRenderLabel } from 'naive-ui'
import { useI18n } from 'vue-i18n'
const { isWeb } = useWindowResize()
const router = useRouter()
const { t } = useI18n()
const searchValue = ref()
const questionList = OriginList.map((item) => {
	return { ...item, _show: false }
})
const newQAList = ref([])
// const copyList = computed(() => {
// 	let list = [] as any
// 	questionList.forEach((item) => {
// 		list = list.concat(item.types[0].questions)
// 	})
// 	return list
// })
const searchLoading = ref(false)
const search = ref()
// const searchList = computed(() => {
// 	let list = [] as any
// 	copyList.value.forEach((item) => {
// 		const content = item.contents.map((k) => t(k.content)).join()
// 		if (t(item.question).includes(searchValue.value) || content.includes(searchValue.value)) {
// 			list.push({
// 				value: item.qaId,
// 				label: t(item.question)
// 			})
// 		}
// 	})
// 	list = list.splice(0, 4)
// 	return list
// })
const searchList = ref([])
const timer = ref(null)
const searchFlag = ref(false)
const changeSearchValue = (value: string) => {
	searchValue.value = value
	if (searchFlag.value) return
	getList('search')
}
// watch(searchValue.value, () => {
// 	if (searchValue.value) {
// 		debugger
// 		getList('search')
// 	}
// })
const handleChangeShow = (item) => {
	item._show = !item._show
	console.log(item)
}
const renderLabel: SelectRenderLabel = (option: any, selected: boolean) => {
	const strList = (option.title as string).split(searchValue.value)
	return h(
		'div',
		{
			class:
				'w-full px-[16px] py-[12px] text-style-medium-400 text-text-tertiary bg-background-primary hover:bg-background-secondary',

			onClick: () => {
				handleToDetail(option.id)
			}
		},
		[
			...strList.map((x, i) => {
				return i === strList.length - 1
					? x
					: [x, h('span', { class: 'text-text-primary' }, searchValue.value)]
			})
		]
	)
}
const searchClear = () => {
	searchValue.value = ''
}
const allQuestionList = ref([])
const handleToList = (item?: any) => {
	console.log('-------------', item)
	router.push({
		path: '/help-list/' + (item.id || 1),
		query: {
			typeName: item.typeName
		}
	})
}
const handleToHotList = (item?: any) => {
	router.push({
		path: '/help-list-hot/' + (item.id || 1),
		query: {
			typeName: item.typeName
		}
	})
}
const handleToDetail = (id: number) => {
	router.push({ path: '/help-detail/' + id, query: { type: 'hot' } })
}
const buildTree = (data: any[], parentId?: number = 0) => {
	return data
		.filter((item) => item.parentId === parentId)
		.map((item: any) => {
			const children = buildTree(data, item.id)
			return {
				...item,
				children: children.length ? children : null
			}
		})
}
const getTypeList = async () => {
	const params = {
		// langTypeId: 1,
		currentPage: 1,
		pageSize: 1000
	}
	const list = await getArticleType(params)
	const newList = buildTree(list?.cmsArticleTypeList)
	const allTypeList = newList.filter((item: any) => item.articleTypeEnName === 'Help center')
	const hotTypeList = newList.filter((item: any) => item.articleTypeEnName === 'FAQ')
	allQuestionList.value = allTypeList[0].children
	newQAList.value = hotTypeList[0].children?.map((item) => {
		return { ...item, _show: false }
	})
}
const handleResetHotList = (list: any) => {
	if (!list) return
	newQAList.value?.forEach((item) => {
		item.children = list.filter((k) => k.hotArticleTypeId === item.id)
	})
}
const getList = async (type?: any) => {
	let params = {
		articleTypeId: '',
		hotArticleTypeId: '',
		keyword: '',
		currentPage: 1,
		pageSize: 1000
	}
	if (type === 'hot') {
		params.isHot = 1
	} else if (type === 'search') {
		searchFlag.value = true
		searchLoading.value = true
		params.keyword = searchValue.value
	}
	const list = await articleList(params)
	if (type === 'search') {
		searchList.value = list?.cmsArticleList
		searchLoading.value = false
		searchFlag.value = false
	}
	if (type === 'hot') {
		handleResetHotList(list?.cmsArticleList)
	}
}
onMounted(async () => {
	await getTypeList()
	getList('hot')
})
</script>
<style lang="scss" scoped>
@use '@/styles/index';
:deep(.n-auto-complete) {
	background-color: var(--color-background-input) !important;
	.n-input {
		background-color: var(--color-background-input) !important;
		border-color: var(--color-border-strong) !important;
		.n-input-wrapper {
			.n-input__input {
				.n-input__input-el {
					@extend .text-style-h-6-500;
					height: 100%;
					padding-left: 8px;
				}
				.n-input__placeholder {
					padding-left: 10px;
				}
			}
		}
	}
	.n-input:not(.n-input--disabled).n-input--focus {
		border: 1px solid var(--color-border-input) !important;
	}
}
.check-more {
	&:hover {
		p {
			border-color: var(--color-link-default);
		}
	}
}
.hot-issue {
	&:hover {
		span {
			border-bottom: 1px solid var(--color-text-primary);
		}
	}
}
</style>
