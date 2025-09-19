<template>
	<div class="w-full h-full" v-if="!isShowKyc2 && !isShowKyc1">
		<h1 class="text-style-h-3-700 text-text-primary mt-6" v-if="isWeb">{{ t('my.text48') }}</h1>
		<!-- 用户头像 -->
		<div class="py-6 flex items-center justify-start" :class="{ 'px-4': !isWeb }">
			<Avatar
				:avatar="userStore.traderInfo.profilePictureUrl || defaultAvatar"
				:avatar-size="84"
				:radius="14"
				:level-type="userStore.traderInfo.levelType"
				class="!cursor-default" />
			<div class="ml-4">
				<h4 class="text-style-h-4-700 text-text-primary mb-1">
					{{ nickName }}
				</h4>
				<div v-if="isKycLevel1" class="flex items-center">
					<base-icon
						:size="24"
						name="my/overview/verify"
						fill-class="text-text-success"
						class="!cursor-default mr-[2px]"></base-icon>
					<span class="text-style-medium-400 text-text-success mr-2">{{ t(`my.text9`) }}</span>
					<span class="text-style-small-500 text-text-tertiary">Level {{ levelStr }}</span>
				</div>
				<div v-else class="text-style-medium-400 text-text-disabled flex items-center">
					<base-icon
						:size="16"
						name="my/userAuth"
						fill-class="text-text-disabled"
						class="!cursor-default mr-1"></base-icon>
					{{ t(`my.text10`) }}
				</div>
			</div>
		</div>
		<!-- kyc认证通过信息 -->
		<BaseAuth
			v-if="isKycLevel1"
			:name="level1Info.name"
			:country="level1Info.country"
			:id="level1Info.id"
			:withdrawLimit="level1Info.withdrawLimit"
			:authDate="level1Info.authDate"
			:isKyc2="userStore.kycInfo?.kycStatus === IdentityAuditStatus_Enum.REVIEWING" />
		<!-- 认证级别权益表 -->
		<AuthStatus
			v-if="userStore.kycInfo?.kycStatus !== IdentityAuditStatus_Enum.REVIEWING"
			:is-kyc1="isKycLevel1"
			:reviewing="isReviewing"
			:failed="isFailed"
			@goVerify="handleToVerify" />
	</div>
	<ApplyKyc1 v-model:isShow="isShowKyc1" />
	<ApplyKyc2
		v-model:isShow="isShowKyc2"
		:name="level1Info.name"
		:country="level1Info.country"
		:id-type="level1Info.idType"
		:id-number="level1Info.id" />
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import defaultAvatar from '@/assets/img/copy-trade/avatar.svg'
import BaseIcon from '@/components/base/icon/index.vue'
import Avatar from '@/components/common/avatar.vue'
import BaseAuth from './components/base-auth.vue'
import AuthStatus from './components/auth-status.vue'
import ApplyKyc1 from './components/apply-kyc1.vue'
import ApplyKyc2 from './components/apply-kyc2.vue'
import { IdentityAuditStatus_Enum } from '@/enums/setting'
import { useUserStore } from '@/store/modules/user'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useI18n } from 'vue-i18n'
import { ref, computed } from 'vue'
const { isWeb } = useWindowResize()
const { t } = useI18n()

const userStore = useUserStore()

const isShowKyc1 = ref(false)
const isShowKyc2 = ref(false)
const isKycLevel1 = computed(() => {
	return (
		userStore.kycInfo?.kycStatus !== IdentityAuditStatus_Enum.REVIEWFAILURE ||
		userStore.kycInfo?.authStatus === IdentityAuditStatus_Enum.REVIEWING
	) // 用户正在申请kyc2 或者 kyc1通过,代表已经为kyc1
})
const isReviewing = computed(() => {
	return (
		userStore.kycInfo?.kycStatus === IdentityAuditStatus_Enum.UNSUBMITTED ||
		userStore.kycInfo?.authStatus === IdentityAuditStatus_Enum.UNSUBMITTED
	) // 审核中
})

const isFailed = computed(() => {
	return (
		userStore.kycInfo?.kycStatus === IdentityAuditStatus_Enum.REVIEWED ||
		userStore.kycInfo?.authStatus === IdentityAuditStatus_Enum.REVIEWED
	)
})
// kyc 认证信息
const level1Info = computed(() => {
	return {
		country: userStore.kycInfo?.countryEnglishName,
		name: userStore.kycInfo?.realName,
		id: userStore.kycInfo?.certificateNumber,
		idType: userStore.kycInfo?.certificateType ? getIdType(userStore.kycInfo?.certificateType) : '',
		withdrawLimit: userStore.kycInfo?.withdrawMaxDayKyc2?.toLocaleString('en-US'),
		authDate: dayjs(userStore.kycInfo?.authTime).format('YYYY.MM.DD')
	}
})

const getIdType = (idType: number) => {
	switch (idType) {
		case 1:
			return t(`my.text49`)
		case 2:
			return t(`my.text51`)
		case 3:
			return t(`my.text50`)
		default:
			return t(`my.text52`)
	}
}

const handleToVerify = () => {
	if (isKycLevel1.value) {
		// kyc2 升级认证
		isShowKyc2.value = true
	} else {
		// kyc1 普通认证
		isShowKyc1.value = true
	}
}

const levelStr = computed(() => {
	if (userStore.kycInfo?.kycStatus === IdentityAuditStatus_Enum.REVIEWING) {
		return 2
	} else if (
		userStore.kycInfo?.kycStatus === IdentityAuditStatus_Enum.UNSUBMITTED ||
		userStore.kycInfo?.kycStatus === IdentityAuditStatus_Enum.REVIEWED
	) {
		return 1
	} else {
		if (userStore.kycInfo?.authStatus === IdentityAuditStatus_Enum.REVIEWING) {
			return 1
		} else {
			return 0
		}
	}
})

const nickName = computed(() =>
	userStore?.traderInfo?.nickName
		? userStore?.traderInfo?.nickName
		: userStore?.traderInfo?.userAccount
)
</script>

<style scoped></style>
