<script setup lang="ts">
import payRoutes from '@/router/modules/pay.ts'
import { onMounted, reactive, watch, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseIcon from '@/components/base/icon/index.vue'
import { useUserStore } from '@/store/modules/user'
import AuthDialog from '@/components/verify/AuthDialog.vue'
import { IdentityAuditStatus_Enum } from '@/enums/setting'
import { useI18n } from 'vue-i18n'
import withdrawPopup from '@/views/pay/withdraw/components/withdraw-popup.vue'
const { t } = useI18n()

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const showAuth = ref(false)
const state = reactive({
	paySidebarMenus: JSON.parse(JSON.stringify(payRoutes[0].children)),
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
let isModel = ref(false)
const handleClickMenu = (menu) => {
	if (menu?.children?.length) {
		menu.meta.isExpand = !menu.meta.isExpand
	} else {
		const { email, mobileNumber, googleStatus } = userStore.traderInfo
		const trueCount = [email, mobileNumber, googleStatus].filter(Boolean).length
		const selectMenu = router.getRoutes().find((item) => item.name === menu.name)

		if (trueCount < 2 && selectMenu?.path == '/withdraw') {
			// 至少需要绑定两种方式才能进入提币页面
			isModel.value = true
		} else {
			// const selectMenu = router.getRoutes().find((item) => item.name === menu.name)
			// if (
			// 	selectMenu?.path === '/withdraw' &&
			// 	userStore.traderInfo.authStatus !== IdentityAuditStatus_Enum.REVIEWING
			// ) {
			// 	return (showAuth.value = true)
			// }
			router.push(selectMenu?.path)
		}
	}
}

watch(
	() => route.path,
	() => {
		handleDefaultExpand(state.paySidebarMenus)
	}
)

onMounted(() => {
	handleDefaultExpand(state.paySidebarMenus)
})
</script>

<template>
	<div class="w-[248px] min-w-[248px] mt-6">
		<template :key="item.path" v-for="item in state.paySidebarMenus">
			<div class="text-text-tertiary cursor-pointer items-center">
				<div
					:class="isActivate(item) ? 'bg-background-secondary !text-text-primary' : ''"
					class="flex px-6 py-3 mb-1 hover:bg-background-secondary rounded-r-xl"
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
						class="w-full px-6 flex py-3 mb-1 hover:bg-background-secondary text-text-tertiary cursor-pointer items-center rounded-r-lg"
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
	<AuthDialog v-model="showAuth" />
	<withdrawPopup
		ref="withdrawPopupRef"
		v-model="isModel"
		:error-text="t('my.text467')"
		@resetErrTxt="''"></withdrawPopup>
</template>

<style scoped lang="scss"></style>
