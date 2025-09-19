<script lang="ts" setup>
import { useWindowResize } from '@/hooks/useWindowResize'
import { useConnectAppStore } from '@/store/modules/connect-app/connect-app-store.ts'
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import LoadingIcon from '@/components/common/lottie-icon.vue'
import startStockDark from '@/assets/img/articles/start-stock-dark.svg'
import startStockLight from '@/assets/img/articles/start-stock-light.svg'
import topicSelectedDark from '@/assets/img/articles/topic-selected-dark.svg'
import topicSelectedLight from '@/assets/img/articles/topic-selected-light.svg'
import topicUnselectedLight from '@/assets/img/articles/topic-unselected-light.svg'
import topicUnselectedDark from '@/assets/img/articles/topic-unselected-dark.svg'
import tradeStockDark from '@/assets/img/articles/trade-stock-dark.svg'
import tradeStockLight from '@/assets/img/articles/trade-stock-light.svg'
import { useThemeStore } from '@/store/modules/theme'
import blogRenderer from './components/blog-render.vue'
import { copyTextToClipboard } from '@/utils'
import { message } from '@/utils/customNavieComponent'
import { TBlog, TTopic } from '@/types/articles/article'
import { useI18n } from 'vue-i18n'
import { getBlogs } from '@/api'
import { TshareList } from '@/types/invite-job/details'
import { getBlog } from '@/api'
import { useUserStore } from '@/store/modules/user'
import dayjs from 'dayjs'
import { useAppStore } from '@/store/modules/app/myPagesStore'
const theme: any = useThemeStore()
const { t } = useI18n()
const connectAppStore = useConnectAppStore()
const userStore = useUserStore()
const appStore = useAppStore()
connectAppStore.injectWindowFn()
const { isPh } = useWindowResize()
const router = useRouter()
const route = useRoute()
const postDetail = ref<TBlog>()
const isShare = ref<Boolean>(false)
const isList = ref<Boolean>(false)
/**
 *  @Props : /detail/[:id]
 */
const props = defineProps({
	id: {
		type: String,
		default: ''
	}
})

/** Icons || themed  */
const selectedTopicIcon = computed(() => {
	switch (theme.value) {
		case 'dark':
			return topicSelectedDark
		default:
			return topicSelectedLight
	}
})
const unSelectedTopicIcon = computed(() => {
	switch (theme.value) {
		case 'dark':
			return topicUnselectedDark
		default:
			return topicUnselectedLight
	}
})

const onSharePop = () => {
	isShare.value = !isShare.value
}
const onListPop = () => {
	isList.value = !isList.value
}

const selectedTopics = ref<TTopic>()
const topics = ref<Array<TTopic>>([])
const relatedArticles = ref<Array<TBlog>>([])

const mobileShareUrl = location.href
const selectTopic = (val: any) => {
	isList.value = false
	const section = document.getElementById(val.id)
	if (section) {
		section.scrollIntoView({ behavior: 'smooth' })
		selectedTopics.value = val
	}
}

const shareList: Array<TshareList> = [
	{
		type: 'copy',
		iconName: 'link',
		name: `${t('community.text52')}`
	},
	{
		type: 'X',
		iconName: 'job/job_share_x',
		url: `https://x.com/intent/tweet?text=${mobileShareUrl}`,
		name: 'X'
	},
	{
		type: 'faecbook',
		iconName: 'facebook',
		url:
			`https://www.facebook.com/sharer/sharer.php?u=${mobileShareUrl}` +
			'&t=' +
			encodeURIComponent(document.title),
		name: 'Facebook'
	},
	{
		type: 'telegram',
		iconName: 'job/job_share_telegram',
		url: 'https://t.me/share/url?url=' + location.href,
		name: 'Telegram'
	},
	{
		type: 'discord',
		iconName: 'job/job_share_discord',
		url: `https://discord.gg/N7qvnHrv`,
		name: 'Discord'
	},
	{
		type: 'reddit',
		iconName: 'reddit',
		name: 'reddit',
		url: `https://reddit.com/submit?url=${mobileShareUrl}&title=${postDetail.value?.title}`
	}
]

onMounted(() => {
	getBlogDetail(props.id)
	window.addEventListener('scroll', handleScroll)
})

const getBlogDetail = (id: string) => {
	loading.value = true
	getBlog({ id })
		.then((res) => {
			loading.value = false
			postDetail.value = res
			if (res.cmsArticleSeo) {
				const cmsArticleSeo = res.cmsArticleSeo
				document.title = cmsArticleSeo.seoTitle
				document
					.querySelector('meta[name="description"]')
					?.setAttribute('content', cmsArticleSeo.meta)
				document
					.querySelector('meta[name="keywords"]')
					?.setAttribute('content', cmsArticleSeo.kyeword)
			}
			getBlogss()
		})
		.catch((err) => console.log(err))
}

onUnmounted(() => {
	window.removeEventListener('scroll', handleScroll)
})
const middleContent = ref<any>(null)
const rightSidebar = ref<any>(null)
const sidebarFixed = ref(false)
const offsetTop = ref(0)
const loading = ref(false)
const handleScroll = () => {
	const sidebarBottom = rightSidebar.value.getBoundingClientRect().bottom
	// Stop the sidebar when its bottom reaches the middle content bottom
	if (sidebarBottom <= window.innerHeight) {
		sidebarFixed.value = true
		offsetTop.value = window.innerHeight - rightSidebar.value.offsetHeight
	} else {
		sidebarFixed.value = false
	}
}

const handleOpenUri = async (item: TshareList) => {
	switch (item.type) {
		case 'download':
			return {}
		case 'faecbook':
			return window.open(item.url)
		case 'reddit':
			return window.open(item.url)
		case 'discord':
			return window.open(item.url)
		case 'telegram':
			return window.open(item.url)
		case 'X':
			return window.open(item.url)
		case 'copy':
			return copyTextToClipboard(mobileShareUrl, {
				cb: () => {
					message.success(t(`home.text134`))
				}
			})
		default:
			break
	}
	if (item.type === 'download') {
	}
}

const redirect = (blog: TBlog) => {
	router.push(`/articles/${blog.id}?articleTypeName=${route.query.articleTypeName}`)
	postDetail.value = {}
	getBlogDetail(blog.id)
}
const goBack = (route: string, topicId?: string) => {
	router.push({ path: route, query: { typeId: Number(topicId) } })
}

const getHeadings = (topic: any) => {
	topics.value = topic
	// selectedTopics.value = topic[0]
}

const registerNow = () => {
	router.push('/register')
}

const getBlogss = () => {
	loading.value = true
	getBlogs({ articleTypeId: postDetail.value?.articleTypeId }).then((res) => {
		loading.value = false
		relatedArticles.value = res.cmsArticleList.slice(0, 6)
	})
}

watch(
	() => appStore.globalLan,
	() => {
		getBlogDetail(props.id)
	}
)
</script>

<template>
	<!-- @Web  -->
	<div class="pt-[86px] web:mb-4 mx-auto" v-if="!isPh">
		<div class="flex justify-between mx-auto w-[1200px] pb-[200px]">
			<!-- Article Detail -->
			<div ref="middleContent" class="ml-4 mr-20 middle-content flex-1">
				<div class="relative flex items-center justify-center" v-if="loading">
					<loading-icon :size="28" />
				</div>
				<div v-if="!loading">
					<!-- Breadcumbs -->
					<div class="pb-6">
						<n-breadcrumb separator=">">
							<n-breadcrumb-item
								@click="$router.push(`/articles?typeId=${postDetail?.articleTypeId}`)">
								<div class="text-text-tertiary text-style-medium-400 max-w-[300px] truncate">
									{{ $route.query.articleTypeName }}
								</div>
							</n-breadcrumb-item>
							<n-breadcrumb-item>
								<div class="text-style-medium-400 text-text-primary max-w-[600px] truncate">
									{{ postDetail?.title }}
								</div>
							</n-breadcrumb-item>
						</n-breadcrumb>
					</div>
					<!--Post name  -->
					<h3 class="text-text-primary text-style-h-3-700">
						{{ postDetail?.title }}
					</h3>
					<!-- Post Date  -->
					<div class="text-text-tertiary text-style-smal-700 mt-[2px] mb-5">
						{{ dayjs(postDetail?.mtime).format('YYYY-MM-DD HH:mm:ss') }}
					</div>
					<!--  Posts data -->
					<blogRenderer @getHeading="getHeadings" :htmlContent="postDetail?.content"></blogRenderer>
				</div>
			</div>

			<!-- Article SideNav -->
			<div ref="rightSidebar" class="w-[320px] right-sidebar">
				<div>
					<!-- Sharing -->
					<div class="px-6 py-[6px]">
						<div class="text-text-primary text-style-body-700">
							{{ t('blog.text7') }}
						</div>
						<div class="flex mt-4">
							<div @click="handleOpenUri(share)" class="mr-6" v-for="share of shareList">
								<base-icon
									class="text-text-tertiary hover:text-text-primary"
									:name="share.iconName"
									:size="24"
									fill-class=""></base-icon>
							</div>
						</div>
					</div>

					<div v-if="!userStore.isLogin" class="bg-background-secondary px-6 py-4 mt-6">
						<div>
							<img :size="80" :src="theme === 'dark' ? tradeStockDark : tradeStockLight" alt="" />
						</div>
						<h5 class="text-text-primary text-style-h-5-700 mt-4">{{ t('blog.text8') }}</h5>
						<div
							@click="registerNow"
							class="w-[160px] p-[6px] mt-4 bg-background-inverse-primary rounded-full hover:cursor-pointer">
							<div class="text-text-inverse-primary text-center">
								{{ t('blog.text9') }}
							</div>
						</div>
					</div>
					<div class="mt-6 px-6 py-4">
						<div v-for="topic of topics">
							<div v-if="topic.title !== ''">
								<div
									:class="topic.id.split('-')[0] === 'h3' && 'ml-3'"
									class="flex mt-4 hover:cursor-pointer"
									@click="selectTopic(topic)">
									<img
										class="mr-2"
										:src="topic === selectedTopics ? selectedTopicIcon : unSelectedTopicIcon"
										alt="" />
									<div
										:class="topic === selectedTopics && ' text-style-medium-700'"
										class="text-text-primary">
										{{ topic.title }}
									</div>
								</div>
							</div>
						</div>
					</div>
					<!-- Related Articles  -->
					<div class="mt-6 mx-6 my-4 h-[264px]">
						<div class="text-style-body-700 text-text-primary">
							{{ t('blog.text10') }}
						</div>
						<div class="relative flex items-center justify-center" v-if="loading">
							<loading-icon :size="28" />
						</div>
						<div
							v-if="!loading"
							class="mt-4 hover:cursor-pointer"
							@click="redirect(related)"
							v-for="related of relatedArticles">
							<div class="text-style-medium-400 text-text-primary mt-4">
								{{ related.title }}
							</div>
							<div class="text-style-small-400 text-text-tertiary mt-1 truncate">
								{{ related.fileName }}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<!-- Trade  -->
		<div
			v-if="!userStore.login"
			class="w-full bg-background-secondary py-[56px] justify-center mx-auto items-center content-center px-6 mt-[120px]">
			<img
				class="mx-auto"
				:size="120"
				:src="theme === 'dark' ? startStockDark : startStockLight"
				alt="" />
			<h4 class="mt-6 text-text-primary text-style-h-4-700 text-center">
				{{ t('blog.text11') }}
			</h4>
			<div
				class="mx-auto mt-6 w-[180px] py-[10px] text-text-inverse-primary bg-background-inverse-primary rounded-full text-center">
				{{ t('blog.text12') }}
			</div>
		</div>
	</div>
	<!-- @phone -->
	<div class="px-4 py-6" v-else>
		<!--  Steppr -->
		<div class="pb-4">
			<n-breadcrumb separator=">">
				<n-breadcrumb-item @click="goBack('/articles', postDetail?.articleTypeId)">
					<div class="text-text-tertiary text-style-medium-400 max-w-[100px] truncate">
						{{ route.query.articleTypeName }}
					</div>
				</n-breadcrumb-item>

				<n-breadcrumb-item>
					<div class="text-style-medium-400 text-text-primary max-w-[260px] truncate">
						{{ postDetail?.title }}
					</div>
				</n-breadcrumb-item>
			</n-breadcrumb>
		</div>
		<!-- Title  -->
		<h5 class="text-text-primary text-style-h-5-700 mt-2">
			{{ postDetail?.title }}
		</h5>
		<!--  date  -->
		<div class="text-text-tertiary text-style-small-700 mt-2 mb-5">
			{{ dayjs(postDetail?.mtime).format('YYYY-MM-DD HH:mm:ss') }}
		</div>
		<!--  content -->
		<blogRenderer @getHeading="getHeadings" :htmlContent="postDetail?.content"></blogRenderer>
		<!-- Trade -->

		<div
			v-if="!userStore.login"
			class="w-full bg-background-secondary py-[56px] justify-center mx-auto items-center content-center px-6 mt-[120px]">
			<img
				class="mx-auto"
				:size="120"
				:src="theme === 'dark' ? startStockDark : startStockLight"
				alt="" />
			<div class="mt-6 text-text-primary text-style-body-700 text-center">
				{{ t('blog.text11') }}
			</div>
			<div
				class="mx-auto mt-6 w-[180px] py-[10px] text-text-inverse-primary bg-background-inverse-primary rounded-full text-center text-style-medium-500">
				{{ t('blog.text12') }}
			</div>
		</div>
		<!-- Sharing  / Topics -->
		<div class="absolute bottom-10 z-[100] left-0 right-0 flex justify-center items-center">
			<div
				@click="onSharePop"
				class="bg-background-tertiary w-12 h-12 content-center rounded-full mr-6">
				<base-icon
					class="hover:text-text-primary mx-auto"
					:name="theme === 'dark' ? 'share-dark' : 'share-light'"
					:size="24"
					c
					fill-class=""></base-icon>
			</div>
			<div
				@click="onListPop"
				class="bg-background-tertiary w-12 h-12 content-center rounded-full mr-6">
				<base-icon
					class="hover:text-text-primary mx-auto"
					:name="theme === 'dark' ? 'list-dark' : 'list-light'"
					:size="24"
					fill-class=""></base-icon>
			</div>
		</div>
		<!-- Share Modal -->
		<Dialog
			:maskClose="true"
			footerClass="hidden"
			dialogClass="bottom-0 h-[280px] bg-white !w-full !border-0 rounded-bl-none rounded-br-none"
			:show="isShare"
			type="alert">
			<h5 class="text-style-h-5-700 absolute top-4 left-4 text-always-black">
				{{ t('copy.txt203') }}
			</h5>
			<img
				src="@/assets/icon/cross.svg"
				class="absolute right-4 top-4 cursor-pointer justify-center"
				@click="onSharePop" />
			<div class="flex flex-wrap mt-10 gap-2">
				<div
					v-for="shareItem in shareList"
					:key="shareItem.type"
					class="w-[78px] h-[60px] gap-[26px] mt-3">
					<div
						class="bg-always-white p-2 rounded-full w-10 h-10 justify-center mx-auto"
						@click="handleOpenUri(shareItem)">
						<base-icon
							class="text-text-secondary"
							:name="shareItem.iconName"
							:size="24"
							fill-class=""></base-icon>
					</div>
					<div class="text-text-secondary text-style-small-500 text-center">
						{{ shareItem.name }}
					</div>
				</div>
			</div>
			<template #footer>
				<Button @click="onSharePop" class="w-full rounded-full h-10 py-[10px]">
					<!-- Cancel -->
					{{ t('reserve.text32') }}
				</Button>
			</template>
		</Dialog>
		<!-- Topics Modal -->
		<Dialog
			:maskClose="true"
			footerClass="hidden"
			dialogClass="bottom-0 bg-white max-h-[400px] !w-full !border-0 rounded-bl-none rounded-br-none"
			:show="isList"
			type="alert">
			<h5 class="text-style-h-5-700 absolute top-4 left-4 text-always-black">
				{{ t('home.text239', 'Article Summary') }}
			</h5>
			<img
				src="@/assets/icon/cross.svg"
				class="absolute right-4 top-4 cursor-pointer justify-center"
				@click="onListPop" />
			<div class="overflow-y-auto max-h-[300px] mt-5 no-scrollbar">
				<div class="gap-2 mt-4">
					<div v-for="topic of topics">
						<div v-if="topic.title !== ''">
							<div
								:class="topic.id.split('-')[0] === 'h3' && 'ml-3'"
								class="flex mt-4 hover:cursor-pointer"
								@click="selectTopic(topic)">
								<img
									class="mr-2"
									:src="topic === selectedTopics ? unSelectedTopicIcon : selectedTopicIcon"
									alt="" />
								<div
									:class="topic === selectedTopics && ' text-style-medium-700'"
									class="text-always-black line-clamp-2">
									{{ topic.title }}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<template #footer>
				<Button @click="onListPop" class="w-full rounded-full h-10 py-[10px]">
					<!-- Cancel -->
					{{ t('reserve.text32') }}
				</Button>
			</template>
		</Dialog>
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
</style>
