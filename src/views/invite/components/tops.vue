<script setup lang="ts">
import { useWindowResize } from '@/hooks/useWindowResize'
import { onMounted, ref, watch } from 'vue'
import * as inviteApi from '@/api/invite'
import { formatNum } from '@/utils/format'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const { isWeb } = useWindowResize()
const page = ref(1)
const pageSize = ref(10)
const total = ref(0)
const onUpdatePageSize = (size: number) => {
	pageSize.value = size
	getList()
}
const onUpdatePage = (val: number) => {
	page.value = val
	getList()
}
const props = defineProps({
	id: {
		type: [String, Number],
		default: null
	}
})
const list = ref([])
const getList = () => {
	console.log(props)
	inviteApi
		.topList({
			id: props.id,
			page: page.value,
			pageSize: pageSize.value
		})
		.then((res) => {
			console.log('res', res)
			total.value = res.count
			list.value = res.list
		})
}
watch(
	() => props.id,
	(val) => {
		if (val !== null) {
			getList()
		}
	},
	{ immediate: true }
)
const getRank = (index: number) => {
	if (index === 1) {
		return '🥇'
	} else if (index === 2) {
		return '🥈'
	} else if (index === 3) {
		return '🥉'
	} else {
		return index
	}
}
</script>
<template>
	<div v-if="isWeb" class="web-container py-20">
		<h2 class="text-style-h-2-700 text-text-primary text-center">{{ t('invite.text294') }}</h2>
		<div class="py-10">
			<div class="border border-border-subtle rounded-[8px]">
				<div class="bg-border-subtle flex rounded-tl-[8px] rounded-tr-[8px]">
					<div class="w-[25%] py-3 px-4">
						<div class="text-text-primary text-style-body-400 text-center">
							{{ t('copy.txt204') }}
						</div>
					</div>
					<div class="w-[25%] py-3 px-4">
						<div class="text-text-primary text-style-body-400 text-center">
							{{ t('invite.text243') }}
						</div>
					</div>
					<div class="w-[25%] py-3 px-4">
						<div class="text-text-primary text-style-body-400 text-center">
							{{ t('my.text219') }}
						</div>
					</div>
					<div class="w-[25%] py-3 px-4">
						<div class="text-text-primary text-style-body-400 text-center">
							{{ t('invite.text295') }}
						</div>
					</div>
				</div>
				<div>
					<div
						class="flex"
						v-for="(item, index) in list"
						:key="index"
						:class="
							(index + 1) % 10 === 0 || index + 1 + (page - 1) * pageSize === list.length
								? ''
								: 'border-b border-border-subtle'
						">
						<div class="w-[25%] py-3 px-4 border-r border-border-subtle">
							<div class="text-style-body-700 text-center">
								{{ getRank(index + 1 + (page - 1) * pageSize) }}
							</div>
						</div>
						<div class="w-[25%] py-3 px-4 border-r border-border-subtle">
							<div class="text-style-body-700 text-center">
								{{ formatNum(item.inviteNum, '', 0, true) }}
							</div>
						</div>
						<div class="w-[25%] py-1 px-4 border-r border-border-subtle">
							<div class="flex items-center">
								<img
									v-if="item.icon"
									:src="item.icon"
									class="w-9 h-9 rounded-[6px] border-border-subtle" />
								<img
									v-else
									src="@/assets/img/copy-trade/avatar.svg"
									class="w-9 h-9 rounded-[6px] border-border-subtle" />
								<div class="ml-2.5">
									<div
										class="text-text-primary text-style-medium-700 max-w-[200px] text-ellipsis overflow-hidden whitespace-nowrap">
										{{ item.nickName || '-' }}
									</div>
								</div>
							</div>
						</div>
						<div class="w-[25%] py-3 px-4 border-border-subtle">
							<div class="text-style-body-700 text-center">
								{{ formatNum(item.amount, '', 0, true) }} USDT
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="flex items-center justify-center">
			<n-pagination
				class="custom-pagination-class"
				v-model:page="page"
				v-model:page-size="pageSize"
				:item-count="total"
				@update-page-size="onUpdatePageSize"
				@update-page="onUpdatePage" />
		</div>
	</div>
	<div v-else class="py-10">
		<h3 class="text-style-h-3-700 text-text-primary text-center mb-6">
			{{ t('invite.text294') }}
		</h3>
		<div>
			<div
				class="flex items-start mx-4 border-b border-border-subtle pt-2"
				v-for="(item, index) in list"
				:key="index">
				<div class="w-[32px] flex-shrink-0 text-style-body-700 mt-1">
					{{ getRank(index + 1 + (page - 1) * pageSize) }}
				</div>
				<div class="flex-1 ml-3">
					<div class="flex items-center mb-1">
						<img
							v-if="item.icon"
							:src="item.icon"
							class="w-8 h-8 border border-border-subtle rounded-[4px]" />
						<img
							v-else
							src="@/assets/img/copy-trade/avatar.svg"
							class="w-8 h-8 border border-border-subtle rounded-[4px]" />
						<div
							class="text-text-primary text-style-medium-700 ml-1 max-w-[250px] text-ellipsis overflow-hidden whitespace-nowrap">
							{{ item.nickName || '-' }}
						</div>
					</div>
					<div class="flex mb-1 justify-between">
						<div class="text-text-tips text-style-medium-400">{{ t('invite.text243') }}</div>
						<div class="text-text-primary text-style-medium-400">
							{{ formatNum(item.inviteNum, '', 0, true) }}
						</div>
					</div>
					<div class="flex mb-2 justify-between">
						<div class="text-text-tips text-style-medium-400">{{ t('invite.text295') }}</div>
						<div class="text-text-primary text-style-medium-400">
							{{ formatNum(item.amount, '', 0, true) }}
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="pt-6 flex items-center justify-center">
			<n-pagination
				class="custom-pagination-class"
				v-model:page="page"
				v-model:page-size="pageSize"
				:item-count="total"
				@update-page-size="onUpdatePageSize"
				@update-page="onUpdatePage" />
		</div>
	</div>
</template>
