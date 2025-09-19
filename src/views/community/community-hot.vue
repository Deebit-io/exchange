<script lang="ts" setup>
import BaseIcon from '@/components/base/icon/index.vue'
import { computed, onMounted, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCommunityStore } from '@/store/modules/community'
import { CommunityAction, CommunityHeadTabEnum } from '@/enums/community-enum'
import { talkingPointList } from '@/api/comunity'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useRouter } from 'vue-router'
import LoadingIcon from '@/components/common/lottie-icon.vue'
import TopBg1 from '@/assets/icon/community/topic-bg-1.svg'
import TopBg2 from '@/assets/icon/community/topic-bg-2.svg'
import TopBg3 from '@/assets/icon/community/topic-bg-3.svg'
import { formatNumUnit } from '@/utils'
const router = useRouter()
const { isWeb } = useWindowResize()
const { t } = useI18n()
const communityStore = useCommunityStore()
const props = defineProps({
	showBack: {
		type: Boolean,
		default: true
	}
})
const state = reactive({
	talkingList: []
})
const loading = ref(false)
const getList = async () => {
	loading.value = true
	const list = await talkingPointList()
	loading.value = false
	state.talkingList = list.talkingPointList.map((item, index) => {
		return { ...item, sort: index + 1 }
	})
}
const listLength = computed(() => {
	if (communityStore.state.cuAction !== CommunityAction.topic) return 3
	return 10
})
const getDetailPath = (item: any) => {
	return item && item.name ? `/community/topic-detail/${item.name.replace('/#/t', '')}` : null
}
const handleToDetail = (item: any) => {
	communityStore.setKeywords(item.name)
	communityStore.setHotDetailItem(item)
	communityStore.tabActive = CommunityHeadTabEnum.hot
	communityStore.setCurrentActon(CommunityAction.hotDetail)
}
const getTopicsPath = () => {
	return `/community/topics`
}
const moreTopics = () => {
	communityStore.setCurrentActon(CommunityAction.topic)
}
const back = () => {
	router.back()
	communityStore.setCurrentActon(CommunityAction.publish)
}
onMounted(() => {
	getList()
})
// onBeforeRouteLeave(() => {
// 	communityStore.setKeywords('')
// })
</script>
<template>
	<div :class="isWeb && !showBack && 'h-[248px]'">
		<div
			:class="[
				props.showBack
					? 'flex items-center justify-between px-4 absolute bg-background-primary w-[600px] z-10'
					: '',
				isWeb ? (props.showBack ? 'h-[64px] ' : 'h-[48px]') : ' h-[48px]'
			]"
			class="py-[12px]">
			<base-icon
				v-if="props.showBack"
				@click="back"
				class="text-text-primary"
				name="community/left-arrow-icon"
				:size="20"></base-icon>
			<div class="flex flex-1 justify-between items-center px-0 ph:pl-3 pd:pl-3 web:px-6">
				<div
					class="text-text-primary"
					:class="
						props.showBack
							? isWeb
								? 'text-style-h-5-700'
								: 'text-style-body-500'
							: 'text-style-body-700'
					">
					{{ t('community.text31') }}
				</div>
				<router-link :to="getTopicsPath()" v-if="isWeb" class="mr-4" @click="moreTopics">
					<base-icon
						:name="props.showBack ? 'community/topic-light-big' : 'community/topic-light'"
						:size="props.showBack ? 40 : 16"></base-icon>
				</router-link>
				<router-link
					:to="getTopicsPath()"
					v-if="!props.showBack && !isWeb"
					class="mr-4"
					@click="moreTopics">
					<base-icon name="right-arrow-icon" :size="props.showBack ? 40 : 16"></base-icon>
				</router-link>
			</div>
		</div>
		<div :class="[!isWeb && 'mt-4', isWeb && showBack && 'pt-[80px]']">
			<div class="relative flex items-center justify-center" v-if="loading">
				<loading-icon :size="28" />
			</div>
			<template v-for="(item, index) in state.talkingList" :key="index">
				<router-link
					:to="getDetailPath(item)"
					v-if="index < listLength"
					@click="handleToDetail(item)"
					class="flex items-center cursor-pointer px-4 web:px-6 hover:bg-background-secondary"
					:class="[
						props.showBack ? 'py-3 mb-2  rounded-[6px]' : 'py-2',
						props.showBack && index === 0
							? 'topic-top-1'
							: props.showBack && index === 1
								? 'topic-top-2'
								: props.showBack && index === 2
									? 'topic-top-3'
									: props.showBack
										? 'topic-item-bg'
										: '',
						props.showBack ? (isWeb ? 'mx-2' : 'mx-2 w-[374px]') : '',
						!isWeb ? ' h-[48px]' : 'h-[56px]'
					]">
					<div class="w-full">
						<div class="flex items-center w-full">
							<div
								v-if="props.showBack"
								class="w-[24px] h-[24px] mr-[8px] relative"
								:class="[index <= 2 ? 'text-always-white' : 'text-text-tertiary']">
								<img
									v-if="index < 3"
									:src="index === 0 ? TopBg1 : index === 1 ? TopBg2 : index === 2 ? TopBg3 : ''"
									class="absolute index-[0] w-[24px] h-[24px]"
									alt="" />
								<div
									class="absolute w-full h-full flex itemsc justify-center mt-[2px]"
									:class="[isWeb ? 'text-style-small-400' : '']"
									style="line-height: 19px">
									{{ index + 1 }}
								</div>
							</div>
							<base-icon
								v-if="!props.showBack && index === 0"
								name="community/topic-icon-1"
								:size="16"></base-icon>
							<base-icon
								v-if="!props.showBack && index === 1"
								name="community/topic-icon-2"
								:size="16"></base-icon>
							<base-icon
								v-if="!props.showBack && index === 2"
								name="community/topic-icon-3"
								:size="16"></base-icon>
							<div
								class="flex-1 ml-1 text-text-primary"
								:class="[props.showBack ? 'text-style-medium-500' : 'text-style-medium-400']">
								{{ item.name }}
							</div>

							<div v-if="props.showBack" class="text-text-tertiary text-style-small-400">
								{{ formatNumUnit(item.pageViewNum, 0) }}
							</div>
						</div>
						<div class="flex mt-1 ml-5 items-center text-style-small-400" v-if="!props.showBack">
							<div>
								<span class="text-text-secondary mr-[2px]">
									{{ formatNumUnit(item.pageViewNum, 0) }}
								</span>
								<span class="text-text-tertiary mr-3">{{ t('community.text45') }}</span>
							</div>
							<div>
								<span class="text-text-secondary mr-[2px]">{{ item.quoteNum }}</span>
								<span class="text-text-tertiary">{{ t('community.text46') }}</span>
							</div>
						</div>
					</div>
				</router-link>
			</template>
		</div>
		<router-link
			:to="getTopicsPath()"
			v-show="isWeb"
			v-if="communityStore.state.cuAction !== CommunityAction.topic"
			@click="moreTopics"
			class="px-6 pb-3 text-link-default text-style-medium-400 cursor-pointer">
			{{ $t(`home.text30`) }}
		</router-link>
	</div>
</template>
<style lang="scss" scoped>
.topic-top-1 {
	background: linear-gradient(90deg, rgba(48, 90, 243, 0.3) 0%, rgba(48, 90, 243, 0) 100%);
}
.topic-top-2 {
	background: linear-gradient(90deg, rgba(48, 90, 243, 0.2) 0%, rgba(48, 90, 243, 0) 100%);
}
.topic-top-3 {
	background: linear-gradient(90deg, rgba(48, 90, 243, 0.1) 0%, rgba(48, 90, 243, 0) 100%);
}
.topic-item-bg {
	background: linear-gradient(90deg, rgba(195, 195, 199, 0.1) 0%, rgba(195, 195, 199, 0) 100%);
}
</style>
