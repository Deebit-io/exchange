<template>
	<div class="border border-solid border-border-gutter pb-4 rounded-xl">
		<div class="text-style-body-700 text-text-primary py-3 px-4">{{ t('community.text309') }}</div>
		<router-link
			replace
			:to="`/community/detail/${item.topicNo}`"
			v-for="item in list"
			:key="item.id"
			class="px-4 py-2">
			<div
				class="text-style-medium-400 text-text-primary mb-1 truncate cursor-pointer hover:text-link-default">
				{{ item.topicTitle }}
			</div>
			<div class="text-style-small-400 text-text-tertiary">
				{{ calcDisplayTimeText(item.topicDateTime) }}
			</div>
		</router-link>
	</div>
</template>
<script lang="ts" setup>
import { communitySuperTraderPostItemList } from '@/api/comunity'
import { useCommunityStore } from '@/store/modules/community'
import { onMounted, ref, watch } from 'vue'
import { calcDisplayTimeText } from '@/utils'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
const router = useRouter()

const communityStore = useCommunityStore()
const { t } = useI18n()
const list = ref([])
const getList = async () => {
	if (!communityStore.state.memberId) return
	const result = await communitySuperTraderPostItemList({
		pageSize: 5,
		currentPage: 1,
		memberId: communityStore.state.memberId
	})
	list.value = result?.data
}
watch(
	() => communityStore.state.memberId,
	() => {
		getList()
	}
)
onMounted(() => {
	getList()
})
</script>
