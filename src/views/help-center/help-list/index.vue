<template>
	<div class="web:w-[1200px] mx-auto pdph:px-[16px] py-[24px]">
		<div class="web:flex items-center justify-between web:mt-[32px]">
			<div v-if="isWeb">
				<n-breadcrumb>
					<n-breadcrumb-item href="/help-center">
						<span class="text-style-body-400 text-text-tertiary truncate">
							{{ t('helpCenter.text001') }}
						</span>
						<template #separator>
							<base-icon
								name="help-center/help-break-arrow"
								:size="16"
								fill="text-text-tertiary"></base-icon>
						</template>
					</n-breadcrumb-item>
					<n-breadcrumb-item>
						<span class="text-style-body-400 text-text-tertiary truncate">
							{{ t('helpCenter.text005') }}
						</span>
						<template #separator>
							<base-icon
								name="help-center/help-break-arrow"
								:size="16"
								fill="text-text-tertiary"></base-icon>
						</template>
					</n-breadcrumb-item>
				</n-breadcrumb>
			</div>
			<div class="web:w-[210px pdph:w-full]">
				<n-auto-complete
					v-model:value="search"
					:input-props="{
						autocomplete: 'disabled'
					}"
					:options="searchList"
					:placeholder="t('helpCenter.text003')"
					size="large"
					blur-after-select
					:render-label="renderLabel"
					:menu-props="{ class: 'help-auto-complete' }"
					class="bg-background-input border-border-strong h-[40px]"
					@update:value="changeSearchValue"
					clearable>
					<template #prefix>
						<base-icon name="search" :size="20" class="text-text-text-tertiary"></base-icon>
					</template>
				</n-auto-complete>
			</div>
			<div v-if="!isWeb" class="pdph:mt-[24px]">
				<n-breadcrumb>
					<n-breadcrumb-item href="/help-center">
						<p class="text-style-body-400 text-text-tertiary max-w-[100px] truncate">
							{{ t('helpCenter.text001') }}
						</p>
						<template #separator>
							<base-icon name="arrow" :size="16"></base-icon>
						</template>
					</n-breadcrumb-item>
					<n-breadcrumb-item>
						<p
							class="text-style-body-400 text-text-tertiary max-w-[100px] truncate"
							@click="linkAllQa">
							{{ t('helpCenter.text005') }}
						</p>
						<template #separator>
							<base-icon name="arrow" :size="16"></base-icon>
						</template>
					</n-breadcrumb-item>
					<n-breadcrumb-item v-if="state.phQuestionItem?.issue">
						<p class="text-style-body-400 text-text-tertiary max-w-[100px] truncate">
							{{ t(state.phQuestionItem?.issue) }}
						</p>
						<template #separator>
							<base-icon name="arrow" :size="16"></base-icon>
						</template>
					</n-breadcrumb-item>
				</n-breadcrumb>
			</div>
		</div>
		<div>
			<h1
				class="text-text-primary web:my-[32px] pdph:my-[24px]"
				:class="isWeb ? 'text-style-h-1-700 ' : 'text-style-h-4-700 '">
				{{ t('helpCenter.text005') }}
			</h1>
			<div v-if="isWeb" class="border-t border-solid border-border-subtle">
				<n-tabs
					type="line"
					animated
					placement="left"
					v-model:value="state.active"
					:bar-width="0"
					tab-class="px-[16px]">
					<n-tab-pane
						:name="item?.id"
						:tab="t(item?.articleTypeName)"
						:key="item?.id"
						v-for="item in questionTypeList">
						<div class="py-[24px] px-[12px] min-h-[600px] relative">
							<template v-for="(el, i) in questionList" :key="el?.id">
								<div
									@click="handleToDetail(el.id, el.typeName)"
									class="text-style-body-400 text-text-primary py-[16px] cursor-pointer hover:text-link-default">
									{{ el?.title }}
								</div>
							</template>
							<template v-if="!questionList.length">
								<empty />
							</template>
							<n-pagination
								v-if="state.totalCount"
								class="justify-center absolute bottom-0 left-[50%] translate-x-[-50%]"
								:page="state.page"
								:page-size="state.pageSize"
								:item-count="state.totalCount"
								:on-update:page="onPageChange">
								<template #prev>
									<base-icon
										name="help-center/pagination-arrow"
										:size="32"
										:fill-class="
											state.page != 1 ? 'text-text-secondary' : 'text-text-tertiary'
										"></base-icon>
								</template>
								<template #next>
									<base-icon
										name="help-center/pagination-arrow"
										:size="32"
										class="rotate-[180deg]"
										:fill-class="
											state.page != Math.ceil(state.totalCount / state.pageSize)
												? 'text-text-secondary'
												: 'text-text-tertiary'
										"></base-icon>
								</template>
							</n-pagination>
						</div>
						<template #tab>
							<div class="w-[232px] px-[16px]">
								<div
									class="flex items-center justify-between hover:text-link-default"
									@click.stop="changeTabs(item.id)"
									:class="`${state.active === item.id ? 'text-link-default' : ''}`">
									<p class="truncate">{{ t(item?.articleTypeName) }}</p>
									<base-icon
										v-if="item?.children"
										name="common/arrow-right"
										:size="22"
										:class="`${item?.showChildren ? 'rotate-90' : ''}`"
										@click="
											() => {
												if (item.children) {
													item.showChildren = !item.showChildren
													if (!item.showChildren) {
														getList('search', item.id)
													}
												}
											}
										" />
								</div>
								<div v-if="item?.showChildren">
									<template v-for="j in item.children" :key="j.id">
										<div
											class="flex items-center justify-between pt-8 hover:text-link-default text-style-body-400"
											:class="`${state.childrenId === j.id ? 'text-link-default' : ''}`"
											@click="handleGetChildren(j.id)">
											<p class="truncate pl-4">{{ t(j?.articleTypeName) }}</p>
										</div>
									</template>
								</div>
							</div>
						</template>
					</n-tab-pane>
				</n-tabs>
			</div>
			<div v-else>
				<div v-if="state.phListType === 'type'">
					<div
						:key="item?.id"
						v-for="item in questionTypeList"
						class="text-style-h-6-700 text-text-primary py-4 cursor-pointer"
						@click="changePhType(item)">
						{{ item?.articleTypeName }}
						<div v-if="item?.children">
							<template v-for="j in item.children" :key="j.id">
								<div
									class="flex items-center justify-between pt-8 hover:text-link-default text-style-body-400"
									:class="`${state.childrenId === j.id ? 'text-link-default' : ''}`"
									@click="handleGetChildren(j.id)">
									<p class="truncate pl-4">{{ t(j?.articleTypeName) }}</p>
								</div>
							</template>
						</div>
					</div>
					<LottieIcon v-if="!questionTypeList.length" class="mt-[170px] mx-auto"></LottieIcon>
				</div>
				<div v-if="state.phListType === 'question'">
					<div
						:key="item?.id"
						v-for="item in questionList"
						class="text-style-body-400 text-text-primary py-4 cursor-pointer"
						@click="handleToDetail(item.id, item.typeName)">
						{{ item.title }}
					</div>
					<LottieIcon v-if="!questionList.length" class="mt-[170px] mx-auto"></LottieIcon>
				</div>
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import { useWindowResize } from '@/hooks/useWindowResize'
import BaseIcon from '@/components/base/icon/index.vue'
import OriginList from '../content/zh-zh.json'
import LottieIcon from '@/components/common/lottie-icon.vue'
import { computed, h, onMounted, reactive, ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { SelectRenderLabel } from 'naive-ui'
import { useI18n } from 'vue-i18n'
import { articleList, getArticleType } from '@/api/home'
import { useAppStore } from '@/store/modules/app/myPagesStore'
const router = useRouter()
const route = useRoute()
const { isWeb } = useWindowResize()

const appStore = useAppStore()

const { t } = useI18n()
const state = reactive({
	phListType: 'type',
	phQuestionItem: {},
	phListTypeId: 1,
	active: 0,
	childrenId: '',
	page: 1,
	pageSize: 10,
	totalCount: 0,
	activeTypeName: ''
})

const searchLoading = ref(false)
const search = ref()
const searchList = ref([])

const searchValue = ref()
const questionList = ref([])
const questionTypeList = ref([])

const changeSearchValue = (value: string) => {
	searchValue.value = value
	getList('search')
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
		pageSize: 100
	}
	const list = await getArticleType(params)
	const newList = buildTree(list?.cmsArticleTypeList)
	const allTypeList = newList.filter((item: any) => item.articleTypeEnName === 'Help center')
	questionTypeList.value = allTypeList[0].children.map((item) => {
		return {
			...item,
			showChildren: false
		}
	})
}

watch(
	() => appStore.globalLan,
	() => {
		getTypeList()
	}
)
const getList = async (type?: any, id?: any) => {
	let params = {
		articleTypeId: id || state.childrenId || state.active || '',
		hotArticleTypeId: '',
		keyword: '',
		currentPage: state.page,
		pageSize: state.pageSize
	}
	if (type === 'hot') {
		params.isHot = 1
	} else if (type === 'search') {
		searchLoading.value = true
		params.keyword = searchValue.value
	}
	const list = await articleList(params)
	if (type === 'search') {
		searchList.value = list?.cmsArticleList
		searchLoading.value = false
	}
	questionList.value = list?.cmsArticleList
	state.totalCount = list?.count
}
const onPageChange = (value) => {
	state.page = value
	getList()
}
const handleGetChildren = (typeName: any) => {
	state.page = 1
	state.childrenId = typeName
	getList('search', typeName)
}
const handleToDetail = (id: number, typeName: any) => {
	router.push({ path: '/help-detail/' + id, query: { type: 'all', typeName: typeName } })
}
const linkAllQa = () => {
	if (!isWeb.value) {
		state.phQuestionItem = {}
		state.phListTypeId = 0
		state.phListType = 'type'
	}
}
// 切换分类
const changeTabs = (id: any) => {
	const item = questionTypeList.value.find((k) => k.id === id)
	state.page = 1
	state.active = id
	state.activeTypeName = item?.typeName
	state.childrenId = ''
	router.replace('/help-list/' + id)
	getList()
}
const changePhType = (item: any) => {
	questionList.value = []
	state.page = 1
	state.active = item.id
	state.activeTypeName = item?.typeName
	state.phListType = 'question'
	getList()
}
const renderLabel: SelectRenderLabel = (option: any, selected: boolean) => {
	return h(
		'div',
		{
			class:
				'w-full px-[16px] py-[12px] text-style-medium-400 text-text-text-tertiary bg-background-primary hover:bg-background-secondary',
			onClick: () => {
				handleToDetail(option.id, option.typeName)
			}
		},
		[
			(option.title as string).split(searchValue.value)[0],
			(option.title as string).split(searchValue.value)[1]
				? h('span', { class: 'text-text-primary' }, searchValue.value)
				: '',
			(option.title as string).split(searchValue.value)[1]
		]
	)
}
onMounted(async () => {
	state.active = Number(route.params.id)
	state.activeTypeName = route.query?.typeName as string
	await getTypeList()
	getList()
})
</script>
<style lang="scss" scoped>
@use '@/styles/index';
:deep(.n-tabs-wrapper) {
	margin-top: 24px;

	.n-tabs-tab-wrapper {
		.n-tabs-tab {
			padding: 16px;
			justify-content: start;

			.n-tabs-tab__label {
				@extend .text-style-h-6-400;
				// &:hover {
				// @extend .text-style-h-6-700;
				// color: var(--color-link-default);
				// }
			}

			&.n-tabs-tab--active {
				.n-tabs-tab__label {
					@extend .text-style-h-6-700;
				}
			}
		}
	}
}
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
}
:deep(
		.n-pagination .n-pagination-item:not(.n-pagination-item--disabled).n-pagination-item--active
	) {
	background: var(--color-border-strong);
	@extend .text-style-medium-500;
}
:deep(.n-breadcrumb-item__separator) {
	margin: 0 2px !important;
}
</style>
