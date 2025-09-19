<script setup lang="ts">
import myRoutes from '@/router/modules/my.ts'
import { computed, onMounted, reactive, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseIcon from '@/components/base/icon/index.vue'
import { useAssetsStore } from '@/store/modules/assets'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const route = useRoute()
const router = useRouter()
const assetsStore = useAssetsStore()

const state = reactive({
	mySidebarMenus: JSON.parse(JSON.stringify(myRoutes[0].children)),
	currentMenuItem: {}
})

const isActivate = (item: { name: string }) => {
	const selectMenu = router.getRoutes().find((menu) => menu.name === item.name)
	return selectMenu && route.path === selectMenu.path
}

const handleDefaultExpand = (menus) => {
	if (menus.length) {
		menus.forEach((item) => {
			if (item.children?.length) {
				const currentMenu = item.children.find((menu) => menu.name === route.name)
				if (currentMenu) {
					item.meta.isExpand = true
				} else {
					handleDefaultExpand(item.children)
				}
			}
		})
	}
}

const handleClickMenu = (menu) => {
	if (menu?.children?.length) {
		menu.meta.isExpand = !menu.meta.isExpand
	} else {
		const selectMenu = router.getRoutes().find((item) => item.name === menu.name)
		router.push(selectMenu?.path)
	}
}

watch(
	() => route.path,
	() => {
		handleDefaultExpand(state.mySidebarMenus)
	}
)
const isTrader = computed(() => assetsStore.isTrader)
onMounted(() => {
	handleDefaultExpand(state.mySidebarMenus)
	assetsStore.GetIsTrader()
})
</script>

<template>
	<div class="w-[248px] min-w-[248px] mt-6">
		<template :key="item.path" v-for="item in state.mySidebarMenus">
			<div
				v-if="
					item.path !== 'copy-trade-account' || (item.path === 'copy-trade-account' && !isTrader)
				"
				class="text-text-tertiary cursor-pointer items-center">
				<div
					:class="isActivate(item) ? 'bg-background-secondary !text-text-primary' : ''"
					class="flex px-6 py-3 mb-1 hover:bg-background-secondary rounded-r-lg"
					@click="handleClickMenu(item)">
					<div class="flex flex-1">
						<base-icon
							:fill-class="isActivate(item) ? 'text-text-primary' : 'text-text-tertiary'"
							:size="20"
							:name="isActivate(item) ? item.meta.activateIcon : item.meta.inactivateIcon" />
						<div class="ml-2">{{ t(item.meta?.title) }}</div>
					</div>
					<div v-if="item.children?.length">
						<base-icon v-if="item.meta?.isExpand" :size="16" :name="'my/my-sidebar-up-icon'" />
						<base-icon v-else :size="16" :name="'my/my-sidebar-down-icon'" />
					</div>
				</div>
				<div class="" :class="item.meta?.isExpand ? 'block' : 'hidden'">
					<div
						class="w-full px-6 flex py-3 mb-1 hover:bg-background-secondary text-text-tertiary cursor-pointer items-center rounded-r-xl"
						:key="i"
						@click="handleClickMenu(childItem)"
						:class="isActivate(childItem) ? 'bg-background-secondary !text-text-primary' : ''"
						v-for="(childItem, i) in item.children">
						<div>
							<base-icon :size="20" :name="childItem.meta.icon || ''" />
						</div>
						<div class="ml-2">
							{{ t(childItem.meta.title) }}
						</div>
					</div>
				</div>
			</div>
		</template>
	</div>
</template>

<style scoped lang="scss"></style>
