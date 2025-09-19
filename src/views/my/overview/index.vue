<script setup lang="ts">
import BaseIcon from '@/components/base/icon/index.vue'
import { useUserStore } from '@/store/modules/user'
import { computed, onMounted } from 'vue'
import { copyTextToClipboard } from '@/utils'
import { useRouter } from 'vue-router'
import notice from '@/components/base/notice'
import { IdentityAuditStatus_Enum } from '@/enums/setting'
import { useAssetsStore } from '@/store/modules/assets'
import Avatar from '@/components/common/avatar.vue'
import defaultAvatar from '@/assets/img/copy-trade/avatar.svg'
import { useI18n } from 'vue-i18n'
import market from './components/market.vue'
import discover from './components/discover.vue'
import recommend from './components/recommend.vue'
import welfare from './components/welfare.vue'
import trade from './components/trade.vue'
import announcement from './components/notice.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import OverviewInfo from './components/overviewInfo.vue'
import InviteFriend from './components/inviteFriend.vue'
import NoAsset from './components/noAsset.vue'
const { isWeb } = useWindowResize()
const { t } = useI18n()

const assetsStore = useAssetsStore()
const userStore = useUserStore()
const router = useRouter()

const handleCopyUid = () => {
	copyTextToClipboard(userStore.traderInfo?.id, {
		cb: () => {
			notice.success(t(`home.text134`))
		}
	})
}

const linkToEdit = () => {
	router.push('/my/account-settings')
}

const linkToIdentity = () => {
	router.push('/my/account/authentication')
}
const nickName = computed(() =>
	userStore?.traderInfo?.nickName
		? userStore?.traderInfo?.nickName
		: userStore?.traderInfo?.userAccount
)
const isIdenityAuth = computed(() => {
	return (
		userStore.kycInfo?.kycStatus !== IdentityAuditStatus_Enum.REVIEWFAILURE ||
		userStore.kycInfo?.authStatus === IdentityAuditStatus_Enum.REVIEWING
	)
})

const isTrader = computed(() => assetsStore.isTrader)

onMounted(async () => {
	await assetsStore.GetAssetInfo()
})

const hasAsset = computed(() => {
	const assetNum = assetsStore.overViewInfo.totalBalance
	const amount = String(assetNum).split('.')[0]
	const decimalCount = String(assetNum).split('.')[1]
		? String(assetNum).split('.')[1].substring(0, 4)
		: ''
	const fullNumstr = `${amount}.${decimalCount}`

	return Number(fullNumstr) > 0
})
</script>

<template>
	<div class="ph:hidden pd:hidden w-full py-6">
		<h3 class="text-style-h-3-700 pb-10">
			{{
				t('home.text237', {
					name: nickName
				})
			}}
		</h3>
		<!-- 认证信息 -->
		<div
			class="mb-10 p-6 flex items-center justify-between border border-border-subtle rounded-[12px]">
			<div class="flex items-center relative">
				<Avatar
					:avatar="userStore.traderInfo?.profilePictureUrl || defaultAvatar"
					:avatar-size="84"
					@click="linkToEdit"
					:level-type="userStore.traderInfo?.levelType"
					:level-size="24"></Avatar>
				<div class="ml-6">
					<h5 class="text-style-h-5-700 text-text-primary pb-4 w-[200px]">
						<div class="line-clamp-1 overflow1Ellipsis">{{ nickName }}</div>
					</h5>
					<div class="inline-block bg-background-tertiary rounded-full py-2.5 px-4">
						<div class="flex items-center" @click="handleCopyUid">
							<div class="text-text-tertiary text-style-small-500">
								{{ `UID ${userStore.traderInfo.id}` }}
							</div>
							<div class="ml-2.5">
								<base-icon
									:fill-class="'text-text-tertiary'"
									:size="16"
									name="my/overview/my-copy-icon"></base-icon>
							</div>
						</div>
					</div>
				</div>
				<div class="w-[1px] h-[46px] bg-border-subtle ml-20"></div>
			</div>
			<div class="flex-1 pl-20">
				<div class="flex items-center justify-between">
					<div>
						<div class="text-text-tertiary text-style-medium-400 pb-1.5">{{ t(`my.text48`) }}</div>
						<div
							v-if="isIdenityAuth"
							class="flex items-center text-style-medium-400 h-[20px] text-text-success">
							<base-icon
								:size="24"
								name="my/overview/verify"
								fill-class="text-text-success"
								class="!cursor-default mr-[2px]"></base-icon>
							{{ t(`my.text9`) }}
						</div>
						<div
							v-else
							@click="linkToIdentity"
							class="text-style-medium-400 h-[20px] text-link-default cursor-pointer">
							{{ t(`my.text210`) }}
						</div>
					</div>
					<div>
						<div class="text-text-tertiary text-style-medium-400 pb-1.5">{{ t(`my.text211`) }}</div>
						<div class="text-style-medium-400 text-text-primary h-[20px]">
							{{
								Number(userStore?.traderInfo?.levelType) === 4
									? 'KOL'
									: isTrader
										? t(`my.text212`)
										: t(`my.text213`)
							}}
						</div>
					</div>
					<div>
						<div class="text-text-tertiary text-style-medium-400 pb-1.5">{{ t(`my.text209`) }}</div>
						<div class="text-style-medium-400 text-text-primary">
							{{ userStore.traderInfo.mobileNumber || '-' }}
						</div>
					</div>
					<div>
						<div class="text-text-tertiary text-style-medium-400 pb-1.5">
							{{ t(`login.text61`) }}
						</div>
						<div class="text-style-medium-400 text-text-primary">
							{{ userStore.traderInfo.email || '-' }}
						</div>
					</div>
					<div>
						<div
							@click="$router.push('/my/account-settings')"
							class="text-text-inverse-primary bg-background-inverse-primary hover:bg-background-inverse-disabled rounded-full py-2 px-4 cursor-pointer">
							<div class="text-style-medium-500">{{ t(`my.text240`) }}</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<!-- 总览推荐 -->
		<div class="flex justify-between items-start">
			<div class="flex-1 pr-6 min-w-0">
				<!-- 总览 -->
				<div class="w-full mb-10">
					<OverviewInfo v-if="hasAsset" />
					<NoAsset v-else />
				</div>
				<!-- 邀请好友 -->
				<div class="w-full">
					<InviteFriend />
				</div>
				<div class="flex w-full items-stretch justify-between gap-4 mt-10">
					<!-- 行情 -->
					<div class="w-full">
						<market />
					</div>
					<!-- 发现 -->
					<!-- <div class="w-1/2 border border-border-subtle rounded-[12px]">
						<discover />
					</div> -->
				</div>
			</div>
			<div class="w-[320px]">
				<recommend
					v-if="
						(!assetsStore.isTrader && assetsStore.overViewInfo.totalBalanceSymbol) ||
						!Number(assetsStore.overViewInfo?.totalBalance)
					" />
				<welfare />
				<trade />
				<announcement />
			</div>
		</div>
	</div>
	<div v-if="!isWeb" class="w-full pt-6">
		<!-- 认证信息 -->
		<div class="px-4 pb-6">
			<h5 class="text-style-h-5-700 pb-6">
				{{
					t('home.text237', {
						name: nickName
					})
				}}
			</h5>
			<div class="flex items-center relative mb-4">
				<Avatar
					:avatar="userStore.traderInfo?.profilePictureUrl || defaultAvatar"
					:avatar-size="84"
					@click="linkToEdit"
					:level-type="userStore.traderInfo?.levelType"
					:level-size="24"></Avatar>
				<div class="text-style-body-700 text-text-primary ml-4">
					{{ nickName }}
				</div>
			</div>
			<div class="flex justify-between items-center mb-4">
				<span class="text-text-tertiary text-style-medium-400">UID</span>
				<div class="flex items-center" @click="handleCopyUid">
					<div class="text-text-primary text-style-medium-400">
						{{ userStore.traderInfo.id }}
					</div>
					<div class="ml-2">
						<base-icon
							:fill-class="'text-text-tertiary'"
							:size="16"
							name="my/overview/my-copy-icon"></base-icon>
					</div>
				</div>
			</div>
			<div class="flex justify-between items-center mb-4">
				<span class="text-text-tertiary text-style-medium-400">{{ t(`my.text48`) }}</span>
				<div v-if="isIdenityAuth" class="flex items-center text-style-medium-400 text-text-success">
					<base-icon
						:size="24"
						name="my/overview/verify"
						fill-class="text-text-success"
						class="!cursor-default mr-[2px]"></base-icon>
					{{ t(`my.text9`) }}
				</div>
				<div v-else @click="linkToIdentity" class="text-style-medium-400 text-link-default">
					{{ t(`my.text210`) }}
				</div>
			</div>
			<div class="flex justify-between items-center mb-4">
				<span class="text-text-tertiary text-style-medium-400">{{ t(`my.text211`) }}</span>
				<div class="text-style-medium-400 text-text-primary">
					{{ isTrader ? t(`my.text212`) : t(`my.text213`) }}
				</div>
			</div>
			<div class="flex justify-between items-center mb-4">
				<span class="text-text-tertiary text-style-medium-400">{{ t(`my.text209`) }}</span>
				<div class="text-style-medium-400 text-text-primary">
					{{ userStore.traderInfo.mobileNumber || '-' }}
				</div>
			</div>
			<div class="flex justify-between items-center mb-4">
				<span class="text-text-tertiary text-style-medium-400">{{ t(`login.text61`) }}</span>
				<div class="text-style-medium-400 text-text-primary">
					{{ userStore.traderInfo.email || '-' }}
				</div>
			</div>
			<div
				@click="$router.push('/my/account-settings')"
				class="text-text-inverse-primary bg-background-inverse-primary text-center rounded-full py-2 px-4 cursor-pointer">
				<div class="text-style-medium-500">{{ t(`my.text240`) }}</div>
			</div>
		</div>
		<!-- 总览 -->
		<div class="w-full px-4">
			<OverviewInfo v-if="hasAsset" />
			<NoAsset v-else />
		</div>
		<!-- 行情 -->
		<div class="w-full px-4">
			<market />
		</div>
		<!-- 发现 -->
		<div class="w-full px-4">
			<discover />
		</div>
		<!-- 邀请好友 -->
		<div class="w-full px-4">
			<InviteFriend />
		</div>
		<div class="px-4">
			<recommend
				v-if="
					(!assetsStore.isTrader && assetsStore.overViewInfo.totalBalanceSymbol) ||
					!Number(assetsStore.overViewInfo?.totalBalance)
				" />
			<welfare />
			<trade />
			<announcement />
		</div>
	</div>
</template>

<style scoped lang="scss"></style>
