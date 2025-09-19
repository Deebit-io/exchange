<script lang="ts" setup>
import CommunityMenuCollect from '@/assets/icon/community/community-menu-home.svg'
import CommunityMenuHome from '@/assets/icon/community/community-menu-collect.svg'
import CommunityMenuMine from '@/assets/icon/community/community-menu-mine.svg'
import CommunityMenuNonify from '@/assets/icon/community/community-menu-nonify.svg'
import BaseIcon from 'base/icon/index.vue'
import { useUserStore } from '@/store/modules/user'
import { onMounted, computed, reactive } from 'vue'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
const { t } = useI18n()
const userStore = useUserStore()

const state = reactive({
	menuActive: 'home' as string
})
const communityMenu = computed(() => {
	const menuList = [
		{
			src: CommunityMenuHome,
			value: 'home',
			label: t('comcommunity.text33')
		},
		{
			src: CommunityMenuNonify,
			value: 'nofify',
			label: t('comcommunity.text34')
		},
		{
			src: CommunityMenuMine,
			value: 'mine',
			label: t('comcommunity.text35')
		},
		{
			src: CommunityMenuCollect,
			value: 'collect',
			label: t('comcommunity.text36')
		}
	]
	return menuList
})
onMounted(() => {
	if (userStore.isLogin) {
		userStore.getIsTrader()
	}
})
const handleActive = (active: string) => {
	state.menuActive = active
}
</script>
<template>
	<div class="text-style-body-500 pt-6 pr-6 border-r border-border-gutter w-[264px]">
		<div
			v-for="(menu, idx) in communityMenu"
			:key="menu.value"
			class="flex items-center cursor-pointer py-[14px] px-6"
			:class="[
				state.menuActive === menu.value
					? 'text-text-primary bg-background-secondary rounded-xl'
					: 'text-text-tertiary',
				communityMenu.length !== idx + 1 && 'mb-1'
			]"
			@click="handleActive(menu.value)">
			<base-icon
				name="community/community-menu-nonify"
				:size="20"
				fillClass="text-text-primary"></base-icon>
			<span class="ml-2">{{ menu.label }}</span>
		</div>
	</div>
</template>
