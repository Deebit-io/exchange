<script setup lang="ts">
import BaseIcon from '@/components/base/icon/index.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import Empty from '@/components/base/empty/index.vue'
import { NTabs } from 'naive-ui'
import { h, onMounted, reactive, computed } from 'vue'
import { fixD } from '@/utils/MathUtils'
import {
	getAgentInfo,
	getBonusRecordDetail,
	getFollowProfitRecord,
	getInviteUserList,
	getNewAgentInfo,
	getRebateUserInfo,
	getUserRoleStatus
} from '@/api/rebate.ts'
import { copyTextToClipboard, formatDate } from '@/utils'
import { message } from '@/utils/customNavieComponent.ts'
import PlaceholderAvatar from '@/assets/icon/header/trader-placeholder-avatar-icon.svg'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/store/modules/app/myPagesStore.ts'
import { useWindowResize } from '@/hooks/useWindowResize'
import { formatNum } from '@/utils/format'
import Big from 'big.js'
const { t, locale } = useI18n()
const appStore = useAppStore()
const { isWeb } = useWindowResize()

const state = reactive({
	roleInfo: {},
	curRebateType: 0,
	agentInfo: {},
	rebateUserInfo: {},
	column: [
		{
			title: t(`my.text165`),
			width: '35%',
			render(rowData) {
				return h('div', { class: 'flex flex-wrap items-center' }, [
					h(
						'div',
						{ class: 'text-text-secondary text-style-medium-500 w-full' },
						formatDate(rowData['time'], 'YYYY/MM/DD')
					)
				])
			}
		},
		{
			title: t(`my.text219`),
			width: '25%',
			render(row) {
				return h('div', { class: 'flex items-center' }, [
					h('img', {
						src: row.pictureUrl ? row.pictureUrl : PlaceholderAvatar,
						class: 'w-6 h-6 rounded-full mr-2'
					}),
					h('div', { class: 'text-style-medium-400 text-text-secondary' }, row.nickName)
				])
			}
		},
		{
			title: t(`my.text220`),
			width: '40%',
			render(row) {
				return h('div', { class: 'flex flex-wrap items-center' }, [
					h(
						'div',
						{ class: 'text-text-secondary text-style-medium-500 w-full' },
						fixD(row.amount, 6)
					)
				])
			}
		},
		{
			title: '',
			key: ''
		}
	],
	data: [],
	inviteColumn: [],
	inviteData: [],
	phList: [],
	noMore: false,
	loading: false,
	currentPage: 1,
	invitePhList: [],
	inviteNoMore: false,
	inviteLoading: false,
	inviteCurrentPage: 1
})

const t_inviteColum = computed(() => {
	return [
		{
			title: 'UID',
			width: '35%',
			render(row) {
				return h('div', { class: 'flex flex-wrap items-center' }, [
					h('div', { class: 'text-text-secondary text-style-medium-500 w-full' }, row.uid)
				])
			}
		},
		{
			title: t(`my.text221`),
			width: '25%',
			render(row) {
				return h('div', { class: 'flex flex-wrap items-center' }, [
					h(
						'div',
						{ class: 'text-text-secondary text-style-medium-500 w-full' },
						formatDate(row.iniviteDate)
					)
				])
			}
		},
		{
			title: t(`my.text220`),
			width: '40%',
			render(row) {
				return h('div', { class: 'flex flex-wrap items-center' }, [
					h(
						'div',
						{ class: 'text-text-secondary text-style-medium-500 w-full' },
						fixD(row.bonusAmount, 6)
					)
				])
			}
		},
		{
			title: '',
			key: ''
		}
	]
})
const rebateTypes = computed(() => {
	return [
		{ label: t(`spot.text40`), id: 0 },
		{ label: t(`my.text217`), id: 1 },
		{ label: t(`my.text218`), id: 2 }
	]
})
const paginationReactive = reactive({
	class: 'custom-pagination-class mr-6',
	selectProps: {
		menuProps: {
			class: 'custom-pagination-select-menu-class'
		}
	},
	page: 1,
	pageSize: 20,
	itemCount: 0,
	showSizePicker: true,
	pageSizes: [10, 20, 30],
	onChange: (page: number) => {
		paginationReactive.page = page
		fetchRebateList()
	},
	onUpdatePageSize: (pageSize: number) => {
		paginationReactive.pageSize = pageSize
		paginationReactive.page = 1
		state.currentPage = 1
		fetchRebateList()
	}
})

const invitePaginationReactive = reactive({
	class: 'custom-pagination-class mr-6',
	selectProps: {
		menuProps: {
			class: 'custom-pagination-select-menu-class'
		}
	},
	page: 1,
	itemCount: 0,
	pageSize: 20,
	showSizePicker: true,
	pageSizes: [10, 20, 30],
	onChange: (page: number) => {
		invitePaginationReactive.page = page
		getInviteList()
	},
	onUpdatePageSize: (pageSize: number) => {
		invitePaginationReactive.pageSize = pageSize
		invitePaginationReactive.page = 1
		getInviteList()
	}
})

const handleChangeType = (item: { id: number }) => {
	state.curRebateType = item.id
	paginationReactive.page = 1
	state.currentPage = 1
	fetchRebateList()
}

const initFetch = async () => {
	const info = await getNewAgentInfo()
	if (info) {
		state.agentInfo = info
	}

	const rebateUserInfo = await getRebateUserInfo()
	if (rebateUserInfo) {
		state.rebateUserInfo = {
			...rebateUserInfo
		}
	}

	fetchUserRoleStatus()
	onLoad()
}

const getInviteList = async () => {
	if (state.inviteLoading) return
	state.inviteLoading = true
	try {
		if (state.inviteCurrentPage !== 1 && state.inviteNoMore) {
			return (state.inviteLoading = false)
		}
		const listInfo = await getInviteUserList({
			page: invitePaginationReactive.page,
			pageSize: invitePaginationReactive.pageSize
		})

		state.inviteData = listInfo.list
		invitePaginationReactive.itemCount = listInfo.count
		state.invitePhList = listInfo.list
		// state.invitePhList = state.invitePhList.concat(listInfo.list)
		if (listInfo.list.length < invitePaginationReactive.pageSize) {
			state.inviteNoMore = true
		}
	} catch (error) {}
	state.inviteLoading = false
}

const handleCopyInviteCode = (content: string) => {
	copyTextToClipboard(content, {
		cb: () => {
			// 复制成功
			message.success(t(`home.text134`))
		}
	})
}

const handleDownInviteQRCode = () => {
	if (state.rebateUserInfo.inviteQECode) {
		// 创建一个包含 base64 图片数据的 <a> 标签
		const downloadLink = document.createElement('a')
		downloadLink.href = state.rebateUserInfo.inviteQECode
		// 设置文件名
		downloadLink.download = 'inviteQRCode.png'

		// 模拟点击下载
		downloadLink.click()
	}
}

const handleToRule = () => {
	const link = appStore.links.inviteRules?.[locale.value] || appStore.links.inviteRules?.['en_US']
	if (link) {
		open(link)
	}
}

const handleToApply = (url: string) => {
	if (url) {
		open(url)
	}
}

const handleTabsUpdateValue = (value: string) => {
	if (value === 'b') {
		// 初始化邀请列表
		invitePaginationReactive.page = 1
		state.inviteCurrentPage = 1
		getInviteList()
	} else {
		paginationReactive.page = 1
		state.currentPage = 1
		fetchRebateList()
	}
}
const finished = computed(() => state.noMore)
const loading = computed(() => state.loading)
const inviteFinished = computed(() => state.inviteNoMore)
const inviteLoading = computed(() => state.inviteLoading)
const fetchRebateList = async () => {
	let listInfo = {}
	if (state.loading) return
	state.loading = true
	if (state.currentPage !== 1 && state.noMore) {
		state.loading = false
		return false
	}
	// 手续费返佣
	listInfo = await getBonusRecordDetail({
		type: state.curRebateType === 0 ? '' : state.curRebateType === 1 ? '0,1,2,3' : '4,5',
		page: paginationReactive.page,
		pageSize: paginationReactive.pageSize
	})

	state.data = listInfo.list
	paginationReactive.itemCount = listInfo.count
	state.phList = listInfo.list
	// state.phList = state.phList.concat(listInfo.list)
	if (listInfo.list.length < paginationReactive.pageSize) {
		state.noMore = true
	}
	state.loading = false
}

const fetchUserRoleStatus = async () => {
	const info = await getUserRoleStatus()
	if (info) {
		state.roleInfo = info
	}
}

const onLoad = () => {
	paginationReactive.onChange(state.currentPage)
	state.currentPage++
}
const inviteOnLoad = () => {
	invitePaginationReactive.onChange(state.inviteCurrentPage)
	state.inviteCurrentPage++
}
onMounted(() => {
	initFetch()
})
// 返佣比例计算
let rebate = computed(() => {
	const val = state.agentInfo?.scaleReturn
	return val != null ? Big(val).times(100) + '%' : '0%'
})
</script>

<template>
	<div class="web:w-full box-border">
		<div class="pt-6 pb-[40px] px-4 web:rounded-2xl web:border web:border-border-gutter web:flex">
			<div class="web:pt-10 flex-1">
				<h2 class="text-style-h-2-700 text-text-primary">
					{{ t(`my.text222`, { num: rebate }) }}
				</h2>
				<div class="text-text-primary mt-4">
					<div class="text-style-body-2-500">{{ t(`my.text223`) }}</div>
					<h4 class="text-style-h-4-700">
						{{ t(`my.text224`, { num: rebate }) }}
					</h4>
				</div>
				<div class="mt-4 flex items-center" @click="handleToRule">
					<div class="mr-1">
						<base-icon class="text-link-default" name="activity-rules-icon" :size="16"></base-icon>
					</div>
					<div class="text-style-medium-400 text-link-default cursor-pointer">
						{{ t(`my.text225`) }}
					</div>
				</div>
				<div class="mt-6 px-4 py-6 flex-wrap bg-function-brand-light1-background rounded-lg flex">
					<div v-if="isWeb" class="w-full flex">
						<div class="w-1/3 flex justify-end flex-wrap">
							<div class="w-full text-style-medium-400 text-text-tertiary">
								{{ t(`my.text226`) }} USDT
							</div>
							<h4 class="w-full text-text-primary text-style-h-4-700">
								{{ fixD(state.agentInfo?.amountTotal, 2) }}
							</h4>
						</div>
						<div class="w-1/3 flex justify-start flex-wrap">
							<div class="text-style-medium-400 w-full text-text-tertiary">
								{{ t(`my.text227`) }} USDT
							</div>
							<h4 class="text-text-primary w-full text-style-h-4-700">
								{{ fixD(state.agentInfo?.amountYesterday, 2) }}
							</h4>
						</div>
						<div class="w-1/3 flex justify-start flex-wrap">
							<div class="text-style-medium-400 w-full text-text-tertiary">
								{{ t(`other.text98`) }}
							</div>
							<h4 class="text-text-primary w-full text-style-h-4-700">
								{{ formatNum(state.agentInfo?.lastInvite, '', 0, true) }}
							</h4>
						</div>
					</div>
					<div v-if="isWeb" class="w-full mt-6 flex">
						<div class="w-1/3 flex justify-start flex-wrap">
							<div class="text-style-medium-400 w-full text-text-tertiary">
								{{ t(`my.text228`) }}
							</div>
							<h4 class="text-text-primary w-full text-style-h-4-700">
								{{ state.agentInfo?.userCount || '0' }}
							</h4>
						</div>
						<div v-if="state.agentInfo.agentStatus" class="w-1/3 flex justify-start flex-wrap">
							<div class="text-style-medium-400 w-full text-text-tertiary">
								{{ t(`rebate.text1`) }}
							</div>
							<h4 class="text-text-primary w-full text-style-h-4-700">
								{{ state.agentInfo?.totalNumber || '0' }}
							</h4>
						</div>
						<div class="w-1/3 flex justify-start flex-wrap">
							<div class="text-style-medium-400 w-full text-text-tertiary">
								{{ t(`other.text99`) }}
							</div>
							<h4 class="text-text-primary w-full text-style-h-4-700">
								{{ formatNum(state.agentInfo?.lastActive, '', 0, true) }}
							</h4>
						</div>
					</div>
					<div v-if="!isWeb" class="flex flex-wrap">
						<div class="w-1/2 flex justify-end flex-wrap mb-4">
							<div class="w-full text-style-medium-400 text-text-tertiary">
								{{ t(`my.text226`) }} USDT
							</div>
							<h4 class="w-full text-text-primary text-style-h-4-700">
								{{ fixD(state.agentInfo?.amountTotal, 2) }}
							</h4>
						</div>
						<div class="w-1/2 flex justify-start flex-wrap mb-4">
							<div class="text-style-medium-400 w-full text-text-tertiary">
								{{ t(`my.text227`) }} USDT
							</div>
							<h4 class="text-text-primary w-full text-style-h-4-700">
								{{ fixD(state.agentInfo?.amountYesterday, 2) }}
							</h4>
						</div>
						<div class="w-1/2 flex justify-start flex-wrap mb-4">
							<div class="text-style-medium-400 w-full text-text-tertiary">
								{{ t(`other.text98`) }}
							</div>
							<h4 class="text-text-primary w-full text-style-h-4-700">
								{{ formatNum(state.agentInfo?.lastInvite, '', 0, true) }}
							</h4>
						</div>
						<div class="w-1/2 flex justify-start flex-wrap mb-4">
							<div class="text-style-medium-400 w-full text-text-tertiary">
								{{ t(`my.text228`) }}
							</div>
							<h4 class="text-text-primary w-full text-style-h-4-700">
								{{ state.agentInfo?.userCount || '0' }}
							</h4>
						</div>
						<div v-if="state.agentInfo.agentStatus" class="w-1/3 flex justify-start flex-wrap mb-4">
							<div class="text-style-medium-400 w-full text-text-tertiary">
								{{ t(`rebate.text1`) }}
							</div>
							<h4 class="text-text-primary w-full text-style-h-4-700">
								{{ state.agentInfo?.totalNumber || '0' }}
							</h4>
						</div>
						<div class="w-1/2 flex justify-start flex-wrap mb-4">
							<div class="text-style-medium-400 w-full text-text-tertiary">
								{{ t(`other.text99`) }}
							</div>
							<h4 class="text-text-primary w-full text-style-h-4-700">
								{{ formatNum(state.agentInfo?.lastActive, '', 0, true) }}
							</h4>
						</div>
					</div>
				</div>
				<div
					@click="handleToApply(state.agentInfo.agent_apply_form_url)"
					v-if="!state.agentInfo.agentStatus"
					class="my-10 py-[5px] rounded-full bg-function-brand flex justify-center flex-wrap items-center cursor-pointer">
					<div class="w-full text-always-white text-center text-style-medium-500">
						{{ t(`my.text229`) }}
					</div>
					<div class="w-full text-always-white text-center text-style-small-3-400">
						{{ t(`my.text230`) }}
					</div>
				</div>
				<div
					@click="handleToApply(state.agentInfo.agent_site_url)"
					v-else
					class="px-4 rounded-lg border border-border-strong mt-10 text-center py-2.5 text-style-medium-500 text-text-primary">
					{{ t(`my.text231`) }}
				</div>
			</div>
			<div
				class="rounded-lg web:ml-10 web:w-[480px] px-[16px] py-[24px] bg-background-primary border border-solid border-border-subtle">
				<h4 class="text-style-h-4-400 text-text-primary">{{ t(`home.text125`) }}</h4>
				<div class="text-style-body-400 mt-4 text-text-tertiary">{{ t(`my.text232`) }}</div>
				<h3 class="mt-1 text-style-h-3-700 text-text-primary">
					{{ rebate }}
				</h3>
				<div class="mt-4 p-3 flex items-center rounded justify-between bg-background-tertiary">
					<div class="text-style-body-400 text-text-tertiary">{{ t(`my.text233`) }}</div>
					<div class="flex items-center">
						<div class="mr-2 text-style-body-500 text-text-primary">
							{{ state.rebateUserInfo.inviteCode }}
						</div>
						<div
							@click="handleCopyInviteCode(state.rebateUserInfo.inviteCode)"
							class="text-style-medium-400 text-link-default hover:text-link-hover cursor-pointer">
							{{ t(`my.text234`) }}
						</div>
					</div>
				</div>
				<div class="mt-2 p-3 flex items-center rounded justify-between bg-background-tertiary">
					<div class="text-style-body-400 text-text-tertiary mr-2">{{ t(`my.text235`) }}</div>
					<div class="flex-1 truncate items-center text-text-primary max-w-[200px]">
						{{ state.rebateUserInfo.inviteUrl }}
					</div>
					<div
						@click="handleCopyInviteCode(state.rebateUserInfo.inviteUrl)"
						class="text-style-medium-400 text-link-default ml-2 hover:text-link-hover cursor-pointer">
						{{ t(`my.text234`) }}
					</div>
				</div>
				<div
					class="mt-2 px-3 py-[21px] flex items-center rounded justify-between bg-background-tertiary">
					<div class="text-style-body-400 text-text-tertiary">{{ t(`my.text236`) }}</div>
					<div class="flex items-center">
						<div>
							<!--							<qrcode-vue :value="'www.google.com'" :size="78" level="H" />-->
							<img
								class="w-[78px] h-[78px] rounded-[8px]"
								:src="state.rebateUserInfo.inviteQECode"
								alt="" />
						</div>
						<div
							@click="handleDownInviteQRCode"
							class="text-style-medium-400 text-link-default hover:text-link-hover cursor-pointer">
							{{ t(`my.text237`) }}
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="mb-6 h-[4px]"></div>
		<div>
			<h4 class="mb-4 px-6 text-text-primary text-style-h-4-700">{{ t(`my.text238`) }}</h4>
			<n-tabs
				@update-value="handleTabsUpdateValue"
				type="line"
				animated
				size="large"
				:tabs-padding="24">
				<n-tab-pane :tab="t(`my.text239`)" class="!pt-0" name="a">
					<div class="flex px-6 mt-4" v-if="state.agentInfo.agentStatus">
						<div
							:key="item.id"
							v-for="item in rebateTypes"
							@click="handleChangeType(item)"
							:class="
								state.curRebateType === item.id
									? 'bg-background-tertiary rounded text-text-primary'
									: ' text-text-tertiary'
							"
							class="px-2.5 text-style-small-500 py-1 mr-1 cursor-pointer">
							{{ item.label }}
						</div>
					</div>
					<n-data-table
						v-if="isWeb"
						class="custom-data-table-class mb-10 custom-data-table-class-px-24 !pt-4"
						:bordered="false"
						:columns="state.column"
						:loading="loading"
						:data="state.data"
						:pagination="false">
						<template #loading><LottieIcon /></template>
						<template #empty><Empty /></template>
					</n-data-table>
					<div v-if="isWeb" class="flex justify-end">
						<n-pagination
							class="custom-pagination-class"
							:selectProps="{
								menuProps: {
									class: 'custom-pagination-select-menu-class'
								}
							}"
							@update-page="paginationReactive.onChange"
							@update-page-size="paginationReactive.onUpdatePageSize"
							v-model:page="paginationReactive.page"
							:page-sizes="paginationReactive.pageSizes"
							v-model:page-size="paginationReactive.pageSize"
							:item-count="paginationReactive.itemCount"
							show-size-picker />
					</div>
					<div v-else class="web:mt-6 ph:px-4">
						<n-infinite-scroll class="h-full" :distance="50" @load="onLoad">
							<div class="w-full pr-3">
								<div :key="i" v-for="(item, i) in state.phList" class="pb-4">
									<div class="flex items-center justify-between mt-2">
										<p class="text-style-medium-400 text-text-tertiary">
											{{ t(`my.text165`) }}
										</p>
										<p class="text-style-medium-500 text-text-primary">
											{{ formatDate(item['time'], 'YYYY/MM/DD') }}
										</p>
									</div>
									<div class="flex items-center justify-between mt-2">
										<p class="text-style-medium-400 text-text-tertiary">
											{{ t(`my.text219`) }}
										</p>
										<div class="flex items-center">
											<img
												class="w-6 h-6 rounded-full mr-2"
												:src="item.pictureUrl ? item.pictureUrl : PlaceholderAvatar"
												alt="" />
											<div class="text-style-medium-500 text-text-primary">{{ item.nickName }}</div>
										</div>
									</div>
									<div class="flex items-center justify-between mt-2">
										<p class="text-style-medium-400 text-text-tertiary">{{ t(`my.text220`) }}</p>
										<p class="text-style-medium-500 text-text-primary">
											{{ fixD(item.amount, 6) }}
										</p>
									</div>
								</div>
							</div>
							<div v-if="loading" class="text-text-tertiary flex justify-center my-[80px]">
								<!-- {{ $t(`home.text142`) }} -->
								<LottieIcon />
							</div>
							<div
								v-if="finished && !loading && state.phList.length"
								class="text-text-tertiary text-center my-3">
								{{ $t(`home.text143`) }}
							</div>
							<Empty v-if="!loading && !state.phList.length" class="my-[80px]" />
						</n-infinite-scroll>
					</div>
				</n-tab-pane>
				<n-tab-pane class="!pt-4" :tab="t(`my.text238`)" name="b">
					<n-data-table
						v-if="isWeb"
						class="custom-data-table-class mb-10 custom-data-table-class-px-24"
						:bordered="false"
						:columns="t_inviteColum"
						:data="state.inviteData"
						:loading="inviteLoading"
						:pagination="false">
						<template #loading><LottieIcon /></template>
						<template #empty><Empty /></template>
					</n-data-table>
					<div v-if="isWeb" class="flex justify-end">
						<n-pagination
							class="custom-pagination-class"
							:selectProps="{
								menuProps: {
									class: 'custom-pagination-select-menu-class'
								}
							}"
							@update-page="invitePaginationReactive.onChange"
							@update-page-size="invitePaginationReactive.onUpdatePageSize"
							v-model:page="invitePaginationReactive.page"
							:page-sizes="invitePaginationReactive.pageSizes"
							v-model:page-size="invitePaginationReactive.pageSize"
							:item-count="invitePaginationReactive.itemCount"
							show-size-picker />
					</div>
					<div v-else class="web:mt-6 ph:px-4">
						<n-infinite-scroll class="h-full" :distance="50" @load="inviteOnLoad">
							<div class="w-full pr-3">
								<div :key="i" v-for="(item, i) in state.invitePhList" class="pb-4">
									<div class="flex items-center justify-between mt-2">
										<p class="text-style-medium-400 text-text-tertiary">UID</p>
										<p class="text-style-medium-500 text-text-primary">
											{{ item?.uid }}
										</p>
									</div>
									<div class="flex items-center justify-between mt-2">
										<p class="text-style-medium-400 text-text-tertiary">
											{{ t(`my.text221`) }}
										</p>
										<p class="text-style-medium-500 text-text-primary">
											{{ formatDate(item.inviteDate) }}
										</p>
									</div>
									<div class="flex items-center justify-between mt-2">
										<p class="text-style-medium-400 text-text-tertiary">{{ t(`my.text220`) }}</p>
										<p class="text-style-medium-500 text-text-primary">
											{{ fixD(item.bonusAmount, 6) }}
										</p>
									</div>
								</div>
							</div>
							<div v-if="inviteLoading" class="text-text-tertiary flex justify-center my-[80px]">
								<!-- {{ $t(`home.text142`) }} -->
								<LottieIcon />
							</div>
							<div
								v-if="inviteFinished && !inviteLoading && state.invitePhList.length"
								class="text-text-tertiary text-center my-3">
								{{ $t(`home.text143`) }}
							</div>
							<Empty v-if="!inviteLoading && !state.invitePhList.length" class="my-[80px]" />
						</n-infinite-scroll>
					</div>
				</n-tab-pane>
			</n-tabs>
		</div>
	</div>
</template>

<style scoped lang="scss">
:deep(.n-tabs) {
	--n-tab-padding: 10px 0 !important;
	--n-tab-font-size: 14px !important;
	--n-tab-border-color: var(--color-border-gutter) !important;
}
</style>
