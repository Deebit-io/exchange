<script lang="ts" setup>
import BaseButton from '@/components/base/button/index.vue'
import { onMounted, reactive } from 'vue'
import { getFocusTopicList } from '@/api/comunity.ts'
import PlaceholderAvatar from '@/assets/icon/header/trader-placeholder-avatar-icon.svg'
import { useRouter } from 'vue-router'

const state = reactive({
	list: []
})
const router = useRouter()

const fetchData = async () => {
	const res = await getFocusTopicList()
	if (Array.isArray(res)) {
		state.list = res
	}
}

const handleToDetail = (item: { uid: number }) => {
	router.push(`/trader-detail/${item.uid}/overview`)
}

onMounted(() => {
	fetchData()
})
</script>
<template>
	<div class="border border-border-gutter border-t-0">
		<div :key="item.id" v-for="item in state.list">
			<div class="flex py-3 px-6 hover:bg-background-secondary">
				<img
					@click="handleToDetail(item)"
					:src="item.pictureUrl ? item.pictureUrl : PlaceholderAvatar"
					alt=""
					class="w-10 h-10 rounded-[100%] cursor-pointer" />
				<div class="flex flex-1 ml-2 items-center">
					<div class="w-full">
						<span
							@click="handleToDetail(item)"
							class="text-style-medium-700 hover:decoration-1 cursor-pointer text-text-primary hover:border-b-2">
							{{ item.nickName }}
						</span>
						<div
							class="text-style-small-400 flex-1 text-xs text-text-primary overflow-hidden whitespace-nowrap text-ellipsis">
							{{ item.signatureInfo }}
						</div>
					</div>
					<div class="ml-4">
						<base-button size="small" class="w-[64px] !px-0">
							<span class="text-style-small-500">{{ $t(`community.text4`) }}</span>
						</base-button>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
