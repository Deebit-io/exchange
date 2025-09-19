<script lang="ts" setup>
import { ref, computed } from 'vue'
import BaseButton from '@/components/base/button/index.vue'
import BaseIcon from '@/components/base/icon/index.vue'
import communityPublish from './community-publish/index.vue'
import { useI18n } from 'vue-i18n'
import { useCommunityStore } from '@/store/modules/community'
import { CommunityAction, CommunityHeadTabEnum } from '@/enums/community-enum'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import { USERLEVER } from '@/enums/user-enum'
const communityStore = useCommunityStore()
const { t } = useI18n()
const emits = defineEmits(['update:modelValue'])
const router = useRouter()
const userStore = useUserStore()
const props = defineProps({
	modelValue: {
		type: Number,
		required: true
	}
})
const publishShow = ref(false)
const publishShowChange = () => {
	if (router.currentRoute.value.name !== 'community-main') {
		publishShow.value = true
	} else {
		communityStore.setTitleFocus(true)
	}
}
const list = computed(() => {
	return [
		{
			id: 1,
			icon: 'home',
			text: t('community.text33'),
			name: 'community-main'
		},
		{ id: 2, icon: 'message', text: t('community.text34') },
		{ id: 3, icon: 'person', text: t('community.text35') },
		{ id: 4, icon: 'collectAndLike', text: t('community.text36'), name: 'community-detail' }
	]
})
const getTabPath = (id: number) => {
	if (id === 1) {
		return '/community/index'
	} else if (id === 2) {
		return '/community/message'
	} else if (id === 3) {
		if (userStore.traderInfo.id) {
			if (Number(userStore?.traderInfo?.levelType) === 4) {
				return `/kol/${userStore.traderInfo.id}/overview`
			} else {
				return `/trader-detail/${userStore.traderInfo.id}/overview`
			}
		} else {
			return '/login'
		}
	} else if (id === 4) {
		return '/community/collect'
	} else {
		return ''
	}
}
const tabChange = (id: number) => {
	communityStore.setKeywords('')
	switch (id) {
		case 1:
			communityStore.setCurrentActon(CommunityAction.publish)
			communityStore.tabActive = CommunityHeadTabEnum.comment
			break
		case 2:
			// communityStore.setCurrentActon(CommunityAction.notify)
			// router.push('/message-center?tab=100')
			communityStore.setCurrentActon(CommunityAction.notify)
			break
		case 4:
			communityStore.setCurrentActon(CommunityAction.like)
			communityStore.tabActive = CommunityHeadTabEnum.collect
			break
		default:
			break
	}
	emits('update:modelValue', id)
}

const handleModalClose = () => {
	communityStore.setQuoteTopic({})
}
const communityPublishRef = ref()
const init = () => {
	if (router.currentRoute.value.name === 'community-collect') {
		communityStore.setCurrentActon(CommunityAction.like)
		communityStore.tabActive = CommunityHeadTabEnum.collect
		emits('update:modelValue', 4)
	}
}
init()
</script>
<template>
	<div>
		<router-link
			:to="getTabPath(item.id)"
			@click="tabChange(item.id)"
			:class="[
				props.modelValue === item.id
					? 'bg-background-secondary text-text-primary'
					: 'text-text-tertiary'
			]"
			class="flex px-6 py-3 text-style-body-500 items-center cursor-pointer rounded-xl hover:bg-background-secondary hover:text-[var(--color-link-primary)]"
			v-for="(item, index) in list"
			:key="index"
			:style="props.modelValue === item.id ? 'color:var(--color-link-primary)' : ''">
			<base-icon
				:name="`community/${item.icon}${props.modelValue === item.id ? '-light' : ''}`"
				:size="20"></base-icon>
			<span class="ml-2" style="">{{ item.text }}</span>
		</router-link>
		<!-- 发帖 -->
		<base-button
			v-if="
				(userStore.isLogin && userStore.isTrader) ||
				(userStore.isLogin && userStore.traderInfo.levelType === USERLEVER.kol)
			"
			class="h-[48px] mt-6 rounded-full !text-[16px] text-always-black"
			block
			openStop
			@click="publishShowChange"
			size="large"
			type="primary">
			{{ t('community.text37') }}
		</base-button>
		<n-modal
			v-model:show="publishShow"
			:maskClosable="false"
			@afterLeave="handleModalClose"
			transform-origin="center"
			class="bg-background-primary">
			<div class="w-[600px] pb-4 rounded-lg border border-border-gutter">
				<div class="pt-2 pb-[6px] px-2 flex justify-end">
					<div
						class="cursor-pointer rounded-full bg-background-secondary p-[5px]"
						@click="publishShow = false">
						<base-icon name="close" class="text-text-tertiary" :size="24" />
					</div>
				</div>
				<communityPublish
					ref="communityPublishRef"
					@close="publishShow = !publishShow"
					bodyCss="overflow-y-auto"
					is-modal />
			</div>
		</n-modal>
	</div>
</template>
<style scoped lang="scss"></style>
