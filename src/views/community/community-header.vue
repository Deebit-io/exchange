<script lang="ts" setup>
import { computed, onUnmounted, ref, watch } from 'vue'
import { useUserStore } from '@/store/modules/user/index.ts'
import { CommunityHeadTabEnum, CommunityAction } from '@/enums/community-enum'
import { useCommunityStore } from '@/store/modules/community'
import { useI18n } from 'vue-i18n'
import BaseIcon from 'base/icon/index.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { onClickOutside } from '@vueuse/core'
import { useRouter, useRoute } from 'vue-router'
const router = useRouter()
const route = useRoute()
const { isWeb } = useWindowResize()
const { t } = useI18n()
const communityStore = useCommunityStore()
const userStore = useUserStore()
const tabList = computed(() => {
	if (communityStore.state.cuAction === CommunityAction.like) {
		return [
			{
				name: t(`community.text299`),
				value: CommunityHeadTabEnum.collect
			},
			{
				name: t(`community.text300`),
				value: CommunityHeadTabEnum.like
			}
		]
	}
	if (communityStore.state.cuAction === CommunityAction.hotDetail) {
		return [
			{
				name: t(`community.text301`),
				value: CommunityHeadTabEnum.hot
			},
			{
				name: t(`community.text302`),
				value: CommunityHeadTabEnum.new
			}
		]
	}
	const tab = [
		{
			name: t(`community.text7`),
			value: CommunityHeadTabEnum.comment
		}
	]
	if (userStore.isLogin) {
		tab.push(
			// {
			// 	name: t(`community.text5`),
			// 	value: CommunityHeadTabEnum.collect
			// },
			{
				name: t(`community.text6`),
				value: CommunityHeadTabEnum.follow
			}
		)
	}

	return tab
})
const handleTab = (val: any) => {
	communityStore.tabActive = val
	expand.value = false
}
// 菜单展开与否
const expand = ref(false)
const more = () => {
	expand.value = !expand.value
}
const menus = computed(() => {
	return [
		{
			id: 2,
			name: 'alarm',
			label: t('community.text34')
		},
		{
			id: 3,
			name: 'user',
			label: t('community.text35')
		},
		{
			id: 4,
			name: 'bookmark',
			label: t('community.text36')
		}
	]
})
const emits = defineEmits(['update:modelValue'])
const tabChange = (id: number) => {
	expand.value = false
	switch (id) {
		case 1:
			communityStore.setCurrentActon(CommunityAction.publish)
			break
		case 2:
			router.push('/message-center/system-message?messageType=100')
			break
		case 3:
			router.push(`/trader-detail/${userStore.traderInfo.id}/overview`)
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
watch(
	() => tabList,
	(val) => {
		console.log(val)
		if (val?.length) {
			handleTab(val[0].value)
		}
	}
)
watch(expand, (val) => {
	if (val) {
		document.documentElement.classList.add('overflow-hidden')
	} else {
		document.documentElement.classList.remove('overflow-hidden')
	}
})
onUnmounted(() => {
	document.documentElement.classList.remove('overflow-hidden')
})
const target = ref(null)
onClickOutside(target, (e) => {
	expand.value = false
})
</script>
<template>
	<div ref="target">
		<div
			class="border-border-subtle border-t-0 bg-background-primary"
			:class="[
				communityStore.state.cuAction === CommunityAction.hotDetail
					? 'border-x-0'
					: 'ml-[-0.5px] z-[50] border-b',
				route.name === 'kol' ? 'w-full' : ''
			]"
			v-if="isWeb">
			<div
				class="text-style-body-500 py-3 inline-flex ml-4 hover:border-b-2 cursor-pointer"
				:class="[
					item.value === communityStore.tabActive
						? 'border-b-2 border-border-input text-text-primary'
						: 'text-text-tertiary'
				]"
				v-for="item in tabList"
				:key="item.value"
				@click="handleTab(item.value)">
				{{ item.name }}
			</div>
		</div>
		<div
			v-else
			class="flex items-center justify-between border-b border-solid border-border-subtle z-[8] px-4">
			<div class="flex">
				<div
					v-for="(item, index) in tabList"
					:key="item.value"
					class="text-style-body-500 hover:border-b-2 cursor-pointer"
					:class="[
						communityStore.tabActive === item.value
							? 'border-b-2 text-text-primary border-border-input'
							: 'text-text-tertiary',
						index === tabList.length - 1 ? 'mr-0' : 'mr-[16px]',
						isWeb ? 'py-3' : 'pb-3 pt-4'
					]"
					@click="handleTab(item.value)">
					{{ item.name }}
				</div>
			</div>
			<div v-if="isWeb">
				<div
					v-if="communityStore.state.cuAction !== CommunityAction.like"
					class="flex items-center cursor-pointer text-text-primary"
					@click="more">
					<div class="text-style-body-500 mr-[4px]">
						{{ t('pay.text34') }}
					</div>
					<svg
						class="w-[16px] duration-300 stroke-text-primary"
						:class="[expand ? 'rotate-180' : '']"
						xmlns="http://www.w3.org/2000/svg"
						width="16"
						height="16"
						viewBox="0 0 16 16"
						fill="none">
						<g clip-path="url(#clip0_22127_137458)">
							<path
								d="M13 6L8 11L3 6"
								stroke-width="1.33333"
								stroke-linecap="round"
								stroke-linejoin="round" />
						</g>
						<defs>
							<clipPath id="clip0_22127_137458">
								<rect width="16" height="16" fill="white" />
							</clipPath>
						</defs>
					</svg>
				</div>
			</div>
		</div>
		<div v-if="expand" class="z-10 top-[118px] left-0 right-0 bottom-0">
			<div
				@click="expand = false"
				class="absolute top-0 left-0 right-0 bottom-0 bg-background-mask"></div>
			<div class="absolute top-0 left-0 right-0 bg-background-primary z-[9999999]">
				<div>
					<div
						class="text-text-primary py-[12px] px-[16px] flex items-center w-full"
						v-for="item in menus"
						:key="item.name"
						@click="tabChange(item.id)">
						<base-icon
							class="fill-text-primary text-text-primary"
							:size="24"
							:name="`community/${item.name}`"></base-icon>
						<div class="text-style-body-400 ml-[12px] text-text-primary">
							{{ item.label }}
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
