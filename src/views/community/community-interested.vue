<script lang="ts" setup>
import { onMounted, reactive, ref } from 'vue'
import { getInterestPeopleList, postCancelFocusTrader, postFocusTrader } from '@/api/comunity.ts'
import { useRouter } from 'vue-router'
import { routeTo } from '@/utils/routeTo'
import Avatar from '@/components/common/avatar.vue'
import defaultAvatar from '@/assets/img/copy-trade/avatar.svg'
import { useUserStore } from '@/store/modules/user'
import LoadingIcon from '@/components/common/lottie-icon.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
const userStore = useUserStore()
const { isWeb } = useWindowResize()
const state = reactive({
	list: [],
	originList: []
})
const router = useRouter()
const loading = ref(false)
const fetchData = async () => {
	if (!userStore.isLogin) return
	loading.value = true
	const list = await getInterestPeopleList().finally(() => {
		loading.value = false
	})
	if (Array.isArray(list)) {
		state.originList = list
		state.list = state.originList.slice(0, 3)
	}
}
const handleFocusTrader = async (item: any, e) => {
	e.stopPropagation()
	e.preventDefault()
	if (item.followStatus) {
		// 取消关注
		await postCancelFocusTrader({ focusUid: item.uid })
	} else {
		// 关注
		await postFocusTrader({ focusUid: item.uid })
	}
	fetchData()
}

onMounted(() => {
	//
	fetchData()
})
</script>
<template>
	<div v-if="userStore.isLogin">
		<div class="w-full">
			<!--			<base-input v-model="inputModel" size="small" placeholder="搜索" class="!w-full"></base-input>-->
			<!-- 你可能感兴趣的人 -->
			<div
				:class="
					isWeb ? 'border border-border-subtle rounded-xl' : 'border-y-2 py-6  border-border-subtle'
				">
				<div class="flex justify-between items-center">
					<div :class="isWeb ? 'mx-6 my-3' : 'px-4'" class="text-style-body-700 text-text-primary">
						{{ $t(`community.text8`) }}
					</div>
					<router-link v-if="!isWeb" class="mr-4" to="/copy-trade">
						<base-icon name="right-arrow-icon" :size="16"></base-icon>
					</router-link>
				</div>
				<div :class="isWeb ? '' : 'mt-[14px]'">
					<div class="relatvie flex items-center justify-center h-[300px]" v-if="loading">
						<loading-icon :size="28" />
					</div>
					<router-link
						:to="`/trader-detail/${item.uid}/overview`"
						:key="item.uid"
						:class="isWeb ? 'px-6' : 'px-4'"
						class="flex items-center justify-between py-3.5 hover:bg-background-secondary cursor-pointer"
						v-for="item in state.list">
						<Avatar
							:avatar="item.pictureUrl || defaultAvatar"
							:avatar-size="36"
							:level-type="item.levelType"
							:round="false"
							:radius="6"
							:level-size="18"></Avatar>
						<div class="ml-2 flex-1 w-[56%]">
							<p class="text-style-medium-500 text-text-primary">{{ item.nickName }}</p>
							<p class="text-style-small-400 text-text-tertiary line-clamp-2 overflow1Ellipsis">
								{{ item.signatureInfo }}
							</p>
						</div>
						<div
							class="flex text-always-black items-center justify-center text-style-small-500 rounded-full px-2 py-1 min-w-[60px]"
							:class="[
								item.followStatus
									? 'bg-background-disabled text-text-disabled'
									: 'bg-function-brand'
							]"
							@click.stop="handleFocusTrader(item, $event)">
							{{ item.followStatus ? $t(`community.text4`) : $t(`home.text141`) }}
							<!-- <base-button
								@click="handleFocusTrader(item)"
								type="primary"
								size="small"
								class="text-style-small-500 !min-w-[60px] !px-[8px]"
								:class="[]">
								{{ item.followStatus ? $t(`community.text4`) : $t(`home.text141`) }}
							</base-button> -->
						</div>
					</router-link>
					<router-link
						v-if="state.originList.length > 6 && isWeb"
						to="/copy-trade"
						:class="isWeb && 'px-6 pb-3'"
						class="px-2 text-link-default text-style-medium-400 cursor-pointer">
						{{ $t(`home.text30`) }}
					</router-link>
				</div>
			</div>
		</div>
	</div>
</template>
