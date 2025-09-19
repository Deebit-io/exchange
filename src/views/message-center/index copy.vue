<script lang="ts" setup>
import { computed, reactive } from 'vue'
import BaseIcon from '@/components/base/icon/index.vue'
import { useRoute, useRouter } from 'vue-router'
import messageCenter from '@/router/modules/message-center.ts'
const router = useRouter()
const route = useRoute()

const active = computed(() => {
	return route.name
})
const state = reactive({
	currentPath: ''
})

const handleClickMenu = (item: { path: string }) => {
	router.push(item.path)
}
const handleClickTitle = (value: string) => {
	router.push({ name: value })
}
const goLinkBack = () => {
	router.push('/')
}
const handleToMessageManage = () => {
	router.push('/my/account-settings')
}
</script>
<template>
	<div class="flex justify-center">
		<div class="h-full w-full">
			<div class="flex justify-center ph:hidden">
				<div class="w-[248px] mt-6">
					<template :key="item.path" v-for="item in messageCenter[0].children">
						<div
							v-if="item.path"
							:class="
								route.path.includes(item.path)
									? 'bg-background-secondary !text-text-primary'
									: 'text-text-tertiary'
							"
							@click="handleClickMenu(item)"
							class="px-6 py-3 flex mb-1 cursor-pointer text-style-body-500 items-center rounded-r-lg">
							<base-icon
								:name="
									route.path.includes(item.path)
										? item.meta?.activateIcon
										: item.meta?.inactivateIcon
								"
								:size="20" />
							<div class="ml-2">{{ $t(item.meta?.title) }}</div>
						</div>
					</template>
				</div>
				<div class="flex-1">
					<div class="py-6 px-10">
						<div class="flex justify-between items-center">
							<h3 class="text-style-h-3-700 text-text-primary">{{ $t(`my.text1`) }}</h3>
							<div
								@click="handleToMessageManage"
								class="bg-background-tertiary cursor-pointer px-4 rounded py-2.5 text-style-medium-500">
								{{ $t(`my.text2`) }}
							</div>
						</div>
						<router-view />
					</div>
				</div>
			</div>
			<div class="web:hidden flex flex-col">
				<div
					class="flex items-center px-4 py-3 cursor-pointer border-b border-t border-border-gutter"
					@click="goLinkBack">
					<base-icon name="message-center/h5-route-back-icon" :size="20" />
					<p class="text-style-body-500 text-text-primary ml-3">{{ $t(`my.text1`) }}</p>
				</div>
				<div class="flex-1 flex flex-col">
					<n-tabs
						type="line"
						:value="active"
						:default-value="active"
						pane-class="!pt-0"
						class="tabClass"
						:tabs-padding="16"
						animated
						@update:value="handleClickTitle">
						<template v-for="item in messageCenter[0].children" :key="item.name">
							<n-tab-pane
								v-if="item.path"
								:name="item.name"
								:tab="$t(item.meta?.title)"></n-tab-pane>
						</template>
					</n-tabs>
					<router-view />
				</div>
			</div>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.tabClass {
	:deep(.n-tabs-tab-pad) {
		width: 16px;
	}
}
</style>
