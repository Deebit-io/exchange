<script lang="ts" setup>
import { getCategories, getBlogs } from '@/api'
import { TBlog } from '@/types/articles/article'
import { useWindowResize } from '@/hooks/useWindowResize'
import topicBlogIcon from '@/assets/img/articles/topic-blog-icon.svg'
import { ref, onMounted, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import LoadingIcon from '@/components/common/lottie-icon.vue'
import { useRouter, useRoute } from 'vue-router'
import Empty from '@/components/base/empty/index.vue'
import poster from './components/poster.vue'

import dayjs from 'dayjs'
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()
const router = useRouter()
const route = useRoute() // Access the current route
const { isPh } = useWindowResize()
const { t } = useI18n()

const typeLoading = ref(true)
const loading = ref(true)

const selectedTag = ref('')
const data = ref<Array<TBlog>>([])

const tags = ref<Array<any>>([])
const selectTag = (tag: any) => {
	router.replace({
		query: {
			typeId: tag.id
		}
	})
	selectedTag.value = tag.id
	articleTypeName.value = tag.articleTypeName
}
// Search
const onSearch = (val: any) => {
	selectedTag.value = ''
	setTimeout(() => {
		getBlogs({ keyword: val.target.value }).then((res) => {
			const datas = res.cmsArticleList || []
			data.value = datas.map((item) => {
				const poster = item.content?.match(/<img\s+[^>]*?src="([^"]+)"/i)?.[1]
				return {
					...item,
					poster
				}
			})
		})
	}, 500)
}
const buildTree: any = (data: any[], parentId?: number = 0) => {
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
const articleTypeName = ref('')
const getTypeList = async () => {
	typeLoading.value = true
	tags.value = []
	const params = {
		// langTypeId: 1,
		currentPage: 1,
		pageSize: 100
	}
	const list = await getCategories(params)
	typeLoading.value = false
	const newList = buildTree(list?.cmsArticleTypeList)
	const allTypeList = newList.filter((item: any) => item.articleTypeEnName === 'SEO')
	tags.value = allTypeList[0]?.children || []
	if (tags.value?.length) {
		if (tags.value.find((item) => item.id === Number(route.query.typeId))) {
			selectedTag.value = Number(route.query.typeId)
		} else {
			selectedTag.value = tags.value[0]?.id
		}
		articleTypeName.value = tags.value.find(
			(item) => item.id === Number(selectedTag.value)
		)?.articleTypeName
	} else {
		loading.value = false
	}
}
onMounted(() => {
	getTypeList()
})

const goToDetail = (article: any) => {
	router.push({
		name: 'articleDetail',
		params: { id: article.id },
		query: { articleTypeName: articleTypeName.value }
	})
}

watch([selectedTag], ([val]) => {
	if (!val) {
		loading.value = false
		return
	}
	loading.value = true
	getBlogs({ articleTypeId: selectedTag.value }).then((res) => {
		loading.value = false
		const datas = res.cmsArticleList || []
		data.value = datas.map((item) => {
			const poster = item.content?.match(/<img\s+[^>]*?src="([^"]+)"/i)?.[1]
			return {
				...item,
				poster
			}
		})
	})
})

watch(
	() => appStore.globalLan,
	() => {
		data.value = []
		tags.value = []
		selectedTag.value = ''
		getTypeList()
	}
)
</script>

<template>
	<!-- @Web  -->
	<div class="w-[1200px] pt-[86px] mx-auto" v-if="!isPh">
		<h3 class="text-text-primary text-style-h-3-700">Deebit {{ t('blog.text1') }}</h3>
		<h6 class="text-text-description text-style-h-6-400">
			{{ t('blog.text2') }}
		</h6>
		<!-- Blag Categories -->
		<div class="flex mt-[48px] w-full flex-wrap">
			<div
				v-for="tag of tags"
				@click="selectTag(tag)"
				:key="tag.id"
				:class="
					Number(tag.id) === Number(selectedTag)
						? 'bg-background-inverse-primary '
						: 'bg-background-secondary'
				"
				class="px-[10px] py-[6px] rounded-full mr-4 mb-2 hover:cursor-pointer">
				<div
					:class="
						Number(tag.id) === Number(selectedTag)
							? 'text-text-inverse-primary'
							: 'bg-background-secondary'
					"
					class="text-style-medium-500 max-w-[300px] truncate">
					{{ tag.articleTypeName === '' ? t('blog.text14') : tag.articleTypeName }}
				</div>
			</div>
		</div>

		<!-- Blogs Cards -->
		<div :class="loading && 'justify-center'" class="flex flex-wrap mt-6">
			<div class="relative flex items-center self-center pt-20" v-if="loading">
				<loading-icon :size="28" />
			</div>
			<div
				class="relative flex items-center self-center py-20 w-full"
				v-if="!typeLoading && !data.length && !loading">
				<Empty />
			</div>
			<div v-if="!loading" class="flex flex-wrap">
				<div
					@click="goToDetail(article)"
					v-for="article of data"
					:key="article.id"
					class="hover:cursor-pointer mb-6 w-[392px] p-3 hover:bg-background-tertiary rounded-[24px]">
					<div class="h-[184px] flex justify-center">
						<img v-if="article.poster" :src="article.poster" class="rounded-[12px] h-[184px]" />
						<poster v-else />
					</div>
					<h5 class="h-[48px] line-clamp-2 text-text-primary text-style-h-5-700 mt-8 break-words">
						{{ article.title }}
					</h5>
					<div class="text-text-secondary text-style-medium-400 line-clamp-3 h-[60px] break-words">
						{{ article.fileName }}
					</div>
					<div class="text-text-primary text-style-small-400 my-6">
						{{ dayjs(article?.mtime).format('YYYY-MM-DD HH:mm:ss') }}
					</div>
				</div>
			</div>
		</div>
		<!-- Load more  -->
		<!-- <div
			class="w-[240px] border-link-default hover:border-link-hover border hover:cursor-pointer py-[10px] rounded-full mx-auto">
			<div class="text-link-default hover:text-link-hover text-center">{{ t('blog.text3') }}</div>
		</div> -->
	</div>
	<!-- @phone -->
	<div class="px-4 py-6" v-else>
		<h4 class="text-text-primary text-style-h-4-700">Deebit {{ t('blog.text1') }}</h4>
		<div class="text-text-description text-style-body-400">
			{{ t('blog.text2') }}
		</div>
		<!--  Search -->
		<div class="mt-6 bg-background-secondary w-full py-[6px] px-2 rounded-full flex">
			<base-icon name="search" :size="20" class="text-text-tertiary mr-1"></base-icon>
			<input
				class="ml-[6px] flex-1 w-1 bg-transparent outline-none text-text-primary text-style-medium-500 placeholder:text-text-disabled placeholder:text-style-medium-400"
				:placeholder="t('blog.text4')"
				@input="onSearch"
				type="text" />
		</div>
		<!-- Blogs Categories -->
		<div class="flex">
			<div class="w-full overflow-x-auto whitespace-nowrap no-scrollbar py-4">
				<div
					v-for="tag of tags"
					:key="tag.id"
					:class="
						Number(tag.id) === Number(selectedTag)
							? 'bg-background-inverse-primary text-text-inverse-primary '
							: 'bg-background-secondary'
					"
					@click="selectTag(tag)"
					class="scrollbar-hide hover:cursor-pointer inline-block text-style-medium-500 px-[10px] py-[6px] rounded-full mx-2 max-w-[300px] truncate">
					{{ tag.articleTypeName === '' ? t('blog.text14') : tag.articleTypeName }}
				</div>
			</div>
		</div>
		<!-- Blogs Content -->
		<div class="py-20 flex items-center justify-center" v-if="loading">
			<loading-icon :size="22" />
		</div>
		<template v-if="!loading && data.length">
			<div
				@click="goToDetail(article)"
				v-for="article of data"
				:key="article.id"
				class="mx-auto hover:cursor-pointer py-4 hover:bg-background-tertiary rounded-[24px]">
				<div class="min-h-[150px]">
					<img v-if="article.poster" :src="article.poster" class="rounded-[12px] w-full" />
					<poster v-else class="w-full" />
				</div>
				<h5 class="text-text-primary text-style-h-5-700 mt-6 break-words line-clamp-2">
					{{ article.title }}
				</h5>
				<div class="text-text-secondary text-style-medium-400 mt-1 break-words line-clamp-3">
					{{ article.fileName }}
				</div>
				<div class="text-text-primary text-style-small-400 mt-4">
					{{ dayjs(article?.mtime).format('YYYY-MM-DD HH:mm:ss') }}
				</div>
			</div>
		</template>
		<div v-if="!loading && !data.length" class="py-20 flex items-center justify-center">
			<Empty />
		</div>
	</div>
</template>

<style lang="scss" scoped>
/* Hide scrollbars but allow scrolling */
.no-scrollbar::-webkit-scrollbar {
	display: none; /* Chrome, Safari, Edge */
}

.no-scrollbar {
	-ms-overflow-style: none; /* IE and Edge */
	scrollbar-width: none; /* Firefox */
}
.F37-700-24 {
	font-family: 'F37 Judge';
	font-weight: 700;
	font-size: 20px;
	line-height: 24px;
}
</style>
