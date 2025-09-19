<script lang="ts" setup>
import { reactive, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import BaseIcon from '@/components/base/icon/index.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useTheme } from '@/utils/theme'
import { wikiList } from '@/api/wiki'
import { throttle } from 'lodash'
import LottieIcon from '@/components/common/lottie-icon.vue'
import Empty from '@/components/base/empty/index.vue'
import { useRoute, useRouter } from 'vue-router'
const route = useRoute()
const router = useRouter()
const theme = useTheme()
const { t } = useI18n()
const { isWeb } = useWindowResize()
const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const wikis = ref([])
const searchParms = reactive({
	initial: 'A',
	keyword: ''
})
const loading = ref(false)
const initLetter = () => {
	if (route.query.initial && letters.includes(route.query.initial as string)) {
		searchParms.initial = route.query.initial as string
	} else {
		searchParms.initial = 'A'
	}
}
initLetter()
const getList = () => {
	if (loading.value) return
	loading.value = true
	wikis.value = []
	wikiList(searchParms)
		.then((res: any) => {
			wikis.value = res?.cmsArticleList || []
		})
		.finally(() => {
			loading.value = false
		})
}
const inputSearch = throttle(
	() => {
		getList()
	},
	500,
	{ leading: false, trailing: true }
)
getList()
watch(
	() => searchParms.initial,
	() => {
		getList()
	},
	{ deep: true }
)
const clickLetter = (letter: string) => {
	searchParms.initial = letter
	router.replace({ query: { initial: letter } })
}
</script>

<template>
	<div v-if="isWeb" class="web-container">
		<div class="flex items-center justify-between pt-16 pb-[56px] px-6">
			<div>
				<div class="text-style-large-2-700 mb-2.5">{{ t('wiki.text1') }}</div>
				<div class="text-style-h-5-400 mb-[56px]">{{ t('wiki.text2') }}</div>
				<div class="w-[560px] relative">
					<div class="absolute top-5 left-5">
						<base-icon :name="'search'" :size="24" class="text-text-tertiary"></base-icon>
					</div>
					<input
						class="w-full border border-border-strong rounded-full py-5 pl-12 pr-5 text-style-h-6-400 outline-none bg-transparent"
						v-model="searchParms.keyword"
						@input="inputSearch"
						:placeholder="t('wiki.text3')" />
				</div>
			</div>
			<div>
				<base-icon
					class="text-text-inverse-primary"
					:size="304"
					:name="theme.curTheme.value === 'dark' ? 'wiki/wiki' : 'wiki/wiki-white'"></base-icon>
			</div>
		</div>
		<div>
			<div
				v-for="(letter, index) in letters"
				:key="index"
				@click="clickLetter(letter)"
				class="rounded-full transition text-style-h-6-400 w-[44px] text-center inline-block cursor-pointer"
				:class="
					searchParms.initial === letter
						? 'bg-background-secondary text-text-primary'
						: 'text-text-tertiary hover:text-text-brand hover:bg-background-BD-bd-10'
				">
				{{ letter }}
			</div>
		</div>
		<!-- 搜索结果 -->
		<div class="min-h-[400px]">
			<div v-if="loading" class="flex py-20 justify-center">
				<LottieIcon :width="100" :height="100" name="loading" />
			</div>
			<div v-else>
				<template v-if="wikis.length">
					<div class="wiki-item">
						<div class="text-text-cue text-style-large-700 py-4 px-6">
							{{ searchParms.initial }}
						</div>
						<div
							v-for="(wiki, index) in wikis"
							:key="index"
							@click="
								$router.push({
									name: 'wiki-detail',
									params: { id: wiki.id },
									query: { initial: searchParms.initial, enTitle: wiki.enTitle }
								})
							"
							class="rounded-[24px] p-6 cursor-pointer hover:bg-background-BD-bd-10 hover:text-text-cue">
							<div class="text-style-h-4-700 mb-2">{{ wiki.enTitle }}({{ wiki.title }})</div>
							<div
								class="text-style-medium-400 !text-text-primary line-clamp-2"
								v-html="wiki.content"></div>
						</div>
					</div>
				</template>
				<div class="flex justify-center py-20" v-else>
					<Empty />
				</div>
			</div>
		</div>
	</div>
	<div v-else>
		<div class="flex justify-center mb-4">
			<base-icon
				class="text-text-inverse-primary"
				:size="220"
				:name="theme.curTheme.value === 'dark' ? 'wiki/wiki' : 'wiki/wiki-white'"></base-icon>
		</div>
		<div class="px-4">
			<div class="text-style-h-4-700 mb-2 text-center">{{ t('wiki.text1') }}</div>
			<div class="text-style-small-400 mb-6 text-center">{{ t('wiki.text2') }}</div>
			<div>
				<div class="relative mb-6">
					<div class="absolute top-3 left-3">
						<base-icon :name="'search'" :size="24" class="text-text-tertiary"></base-icon>
					</div>
					<input
						class="w-full border border-border-strong rounded-full py-3 pl-10 pr-3 text-style-h-6-400 outline-none bg-transparent"
						v-model="searchParms.keyword"
						@input="inputSearch"
						:placeholder="t('wiki.text3')" />
				</div>
			</div>
			<div class="mb-2">
				<div
					v-for="(letter, index) in letters"
					:key="index"
					@click="clickLetter(letter)"
					class="rounded-full transition text-style-h-6-400 py-1 w-[32px] text-center inline-block cursor-pointer"
					:class="
						searchParms.initial === letter
							? 'bg-background-secondary text-text-primary'
							: 'text-text-tertiary hover:text-text-brand hover:bg-background-BD-bd-10'
					">
					{{ letter }}
				</div>
			</div>
		</div>
		<!-- 搜索结果 -->
		<div class="border-t border-border-subtle min-h-[300px]">
			<div v-if="loading" class="flex py-20 justify-center">
				<LottieIcon :width="100" :height="100" name="loading" />
			</div>
			<div v-else>
				<template v-if="wikis.length">
					<div class="wiki-item">
						<div class="text-text-cue text-style-h-4-700 py-2 px-4">
							{{ searchParms.initial }}
						</div>
						<div
							v-for="(wiki, index) in wikis"
							@click="
								$router.push({
									name: 'wiki-detail',
									params: { id: wiki.id },
									query: { initial: searchParms.initial, enTitle: wiki.enTitle }
								})
							"
							:key="index"
							class="rounded-[24px] p-4 cursor-pointer hover:bg-background-BD-bd-10 hover:text-text-cue">
							<div class="text-style-body-700 mb-1">{{ wiki.enTitle }}({{ wiki.title }})</div>
							<div
								class="text-style-small-400 !text-text-primary line-clamp-2"
								v-html="wiki.content"></div>
						</div>
					</div>
				</template>
				<div class="flex justify-center py-20" v-else>
					<Empty />
				</div>
			</div>
		</div>
	</div>
</template>
