<template>
	<div class="w-full">
		<div
			class="ph:hidden pd:hidden w-full pb-[40px] relative"
			:class="NoScroll ? 'h-[400px] overflow-hidden' : 'max-h-full overflow-y-auto'">
			<div
				class="w-full h-[124px] border-[1px] border-solid border-border-gutter rounded-2xl p-[24px] mt-[24px]">
				<h4 class="text-style-h-4-700 text-text-primary">{{ t(`my.text54`) }}</h4>
				<div class="flex items-center justify-start mt-[24px]">
					<div
						class="text-style-medium-400 mr-[40px] flex items-center"
						:class="userInfo.googleStatus ? 'text-text-primary' : 'text-link-default'">
						<base-icon
							:size="16"
							:name="userInfo.googleStatus ? 'my/my-security-success' : 'my/my-security-close'"
							class="mr-[8px] !cursor-default" />
						{{ t(`my.text55`) }}
					</div>
					<div
						class="text-style-medium-400 mr-[40px] flex items-center"
						:class="
							userInfo.authStatus === IdentityAuditStatus_Enum.REVIEWING
								? 'text-text-primary'
								: 'text-link-default'
						">
						<base-icon
							:size="16"
							:name="
								userInfo.authStatus === IdentityAuditStatus_Enum.REVIEWING
									? 'my/my-security-success'
									: 'my/my-security-close'
							"
							class="mr-[8px] !cursor-default" />
						{{ t(`my.text48`) }}
					</div>
				</div>
			</div>
			<div
				class="w-full border-[1px] border-solid border-border-gutter rounded-2xl p-[24px] mt-[24px]">
				<h4 class="text-style-h-4-700 text-text-primary">{{ t(`my.text55`) }}</h4>
				<div
					v-if="!userInfo.googleStatus"
					class="h-[56px] bg-background-tertiary rounded-lg mt-[12px] p-[8px] flex items-start">
					<base-icon :size="20" name="my/my-security-info" />
					<div class="ml-[8px]">
						<div class="text-style-small-400 text-text-primary">
							{{ t(`my.text56`) }}
						</div>
						<div
							class="text-style-small-400 text-link-default mt-[4px] cursor-pointer"
							@click="bindGoogle">
							{{ t(`my.text57`) }}
						</div>
					</div>
				</div>
				<div class="flex items-start justify-between py-[12px]">
					<div>
						<base-icon
							:size="24"
							name="my/my-security-identity"
							class="!cursor-default"></base-icon>
					</div>
					<div class="flex-1 items-center justify-between flex ml-[12px]">
						<div>
							<div class="text-style-body-500 text-text-primary">{{ t(`my.text58`) }}</div>
							<div class="text-text-tertiary text-style-small-400">{{ t(`my.text59`) }}</div>
						</div>
						<div class="flex items-center justify-end">
							<div
								v-if="userInfo.googleStatus"
								class="text-style-small-400 text-text-primary mr-[32px] max-w-[300px] truncate max-h-[32px] overflow-hidden leading-[16px] flex items-center">
								<base-icon
									:size="16"
									:name="userInfo.googleStatus ? 'my/my-security-success' : 'my/my-security-close'"
									class="mr-[8px] !cursor-default"></base-icon>
								<span class="text-text-tertiary">
									{{ userInfo.googleStatus ? t(`my.text60`) : t(`my.text61`) }}
								</span>
							</div>
							<Button>
								<div class="text-style-medium-500 text-text-primary" @click="bindGoogle">
									{{ userInfo.googleStatus ? t(`my.text61`) : t(`my.text62`) }}
								</div>
							</Button>
						</div>
					</div>
				</div>
				<div class="flex items-start justify-between py-[12px]">
					<div>
						<base-icon :size="24" name="my/my-security-email" class="!cursor-default"></base-icon>
					</div>
					<div class="flex-1 items-center justify-between flex ml-[12px]">
						<div>
							<div class="text-style-body-500 text-text-primary">{{ t(`login.text61`) }}</div>
							<div class="text-text-tertiary text-style-small-400">{{ t(`my.text63`) }}</div>
						</div>
						<div class="flex items-center justify-end">
							<div
								class="text-style-small-400 text-text-primary mr-[32px] max-w-[300px] truncate max-h-[32px] overflow-hidden leading-[16px] flex items-center">
								{{ userInfo.email }}
							</div>
							<Button @click="bindEmail">
								<div class="text-style-medium-500 text-text-primary">
									{{ userInfo.email ? t(`my.text64`) : t(`my.text62`) }}
								</div>
							</Button>
						</div>
					</div>
				</div>
				<div class="flex items-start justify-between py-[12px]">
					<div>
						<base-icon :size="24" name="my/my-security-phone" class="!cursor-default"></base-icon>
					</div>
					<div class="flex-1 items-center justify-between flex ml-[12px]">
						<div>
							<div class="text-style-body-500 text-text-primary">{{ t(`my.text65`) }}</div>
							<div class="text-text-tertiary text-style-small-400">
								{{ t(`my.text66`) }}
							</div>
						</div>
						<div class="flex items-center justify-end">
							<div
								v-if="userInfo.mobileNumber"
								class="text-style-small-400 text-text-primary mr-[32px] max-w-[300px] truncate max-h-[32px] overflow-hidden leading-[16px] flex items-center">
								<base-icon
									:size="16"
									:name="userInfo.mobileNumber ? 'my/my-security-success' : 'my/my-security-close'"
									class="mr-[8px] !cursor-default"></base-icon>
								<span>{{ userInfo.countryCode }} {{ userInfo.mobileNumber }}</span>
								<Button class="ml-[32px]" @click="toogleMobileCheck">
									<div class="text-style-medium-500 text-text-primary">
										{{ userInfo.isOpenMobileCheck ? t(`my.text61`) : t(`my.text60`) }}
									</div>
								</Button>
							</div>
							<Button @click="bindPhone">
								<div class="text-style-medium-500 text-text-primary">
									{{ userInfo.mobileNumber ? t(`my.text64`) : t(`my.text62`) }}
								</div>
							</Button>
						</div>
					</div>
				</div>
				<div class="flex items-start justify-between py-[12px]">
					<div>
						<base-icon :size="24" name="my/my-security-pwd" class="!cursor-default"></base-icon>
					</div>
					<div class="flex-1 items-center justify-between flex ml-[12px]">
						<div>
							<div class="text-style-body-500 text-text-primary">{{ t(`my.text67`) }}</div>
							<div class="text-text-tertiary text-style-small-400">{{ t(`my.text68`) }}</div>
						</div>
						<div class="flex items-center justify-end">
							<Button @click="changePassword">
								<div class="text-style-medium-500 text-text-primary">{{ t(`my.text64`) }}</div>
							</Button>
						</div>
					</div>
				</div>

				<div class="flex items-start justify-between py-[12px]">
					<div>
						<base-icon
							:size="24"
							name="my/third-part-manage"
							class="test-text-primary !cursor-default"></base-icon>
					</div>
					<div class="flex-1 items-center justify-between flex ml-[12px]">
						<div>
							<div class="text-style-body-500 text-text-primary">{{ t('login.text86') }}</div>
							<div class="text-text-tertiary text-style-small-400">{{ t('login.text87') }}</div>
						</div>
						<div class="flex items-center justify-end">
							<Button @click="changeThirdAccount">
								<div class="text-style-medium-500 text-text-primary">{{ t('my.text255') }}</div>
							</Button>
						</div>
					</div>
				</div>
			</div>
			<div
				class="w-full border-[1px] border-solid border-border-gutter rounded-2xl p-[24px] mt-[24px]">
				<h4 class="text-style-h-4-700 text-text-primary">{{ t(`my.text69`) }}</h4>
				<div class="flex items-start justify-between py-[12px]">
					<div>
						<base-icon
							:size="24"
							name="my/my-security-login-history"
							class="!cursor-default"></base-icon>
					</div>
					<div class="flex-1 items-center justify-between flex ml-[12px]">
						<div>
							<div class="text-style-body-500 text-text-primary">{{ t(`my.text70`) }}</div>
							<div
								v-if="state.firstLoginInfo?.formatLgInTime"
								class="text-text-tertiary text-style-small-400">
								{{ t(`my.text71`) }}:
								{{ formatDate(state.firstLoginInfo.formatLgInTimestamp, 'YYYY-MM-DD HH:mm:ss') }}
							</div>
						</div>
						<div class="flex items-center justify-end">
							<Button @click="state.loginHistoryShow = true">
								<div class="text-style-medium-500 text-text-primary">{{ t(`pay.text34`) }}</div>
							</Button>
						</div>
					</div>
				</div>
				<div class="flex items-start justify-between py-[12px]">
					<div>
						<base-icon :size="24" name="my/my-security-safe" class="!cursor-default"></base-icon>
					</div>
					<div class="flex-1 items-center justify-between flex ml-[12px]">
						<div>
							<div class="text-style-body-500 text-text-primary">{{ t(`my.text72`) }}</div>
							<div
								v-if="state.firstSettingInfo?.ctime"
								class="text-text-tertiary text-style-small-400">
								{{ t(`my.text73`) }}:{{ lastSetting }}
							</div>
						</div>
						<div class="flex items-center justify-end">
							<Button @click="state.safeHistoryShow = true">
								<div class="text-style-medium-500 text-text-primary">{{ t(`pay.text34`) }}</div>
							</Button>
						</div>
					</div>
				</div>
			</div>
			<div
				class="w-full border-[1px] border-solid border-border-gutter rounded-2xl p-[24px] mt-[24px]">
				<h4 class="text-style-h-4-700 text-text-primary">{{ t(`my.text74`) }}</h4>
				<div class="flex items-start justify-between py-[12px]">
					<div>
						<base-icon :size="24" name="my/my-security-unlock" class="!cursor-default"></base-icon>
					</div>
					<div class="flex-1 items-center justify-between flex ml-[12px]">
						<div>
							<div class="text-style-body-500 text-text-primary">{{ t(`my.text75`) }}</div>
							<div class="text-text-tertiary text-style-small-400">
								{{ t(`my.text76`) }}
							</div>
						</div>
						<div class="flex items-center justify-end">
							<Button @click="deleteAccount">
								<div class="text-style-medium-500 text-text-primary">
									{{ t(`community.text2`) }}
								</div>
							</Button>
						</div>
					</div>
				</div>
			</div>
		</div>
		<!-- 手机视窗 -->
		<div class="web:hidden bg-background-primary px-[16px]" :class="NoScroll ? 'hidden' : ''">
			<div class="w-full mt-[24px] mb-[16px]">
				<h6 class="text-style-h-6-700 text-text-primary">{{ t(`my.text54`) }}</h6>
				<div class="mt-[16px]">
					<div
						class="text-style-medium-400 flex items-center mb-[8px]"
						:class="userInfo.googleStatus ? 'text-text-primary' : 'text-link-default'">
						<base-icon
							:size="16"
							:name="userInfo.googleStatus ? 'my/my-security-success' : 'my/my-security-close'"
							class="mr-[8px]" />
						{{ t(`my.text55`) }}
					</div>
					<div
						v-if="userInfo.authStatus === IdentityAuditStatus_Enum.REVIEWING"
						class="text-style-medium-400 text-text-primary flex items-center">
						<base-icon :size="16" name="my/my-security-success" class="mr-[8px]" />
						{{ t(`my.text48`) }}
					</div>
					<div
						v-else
						@click="$router.push('/my/account/authentication')"
						class="text-style-medium-400 text-link-default flex items-center">
						<base-icon :size="16" name="my/my-security-close" class="mr-[8px]" />
						{{ t(`my.text48`) }}
					</div>
				</div>
			</div>
			<div class="w-full py-[24px]">
				<h6 class="text-style-h-6-700 text-text-primary">{{ t(`my.text55`) }}</h6>
				<div class="flex items-start justify-between py-[24px] border-b border-border-gutter">
					<div>
						<base-icon
							:size="24"
							name="my/my-security-identity"
							class="text-text-tertiary"></base-icon>
					</div>
					<div class="flex-1 ml-[12px]">
						<div>
							<div class="text-style-body-500 text-text-primary">{{ t(`my.text58`) }}</div>
							<div class="text-text-tertiary text-style-medium-400 mt-[4px]">
								{{ t(`my.text59`) }}
							</div>
						</div>
						<div class="flex items-center justify-between mt-[16px]">
							<div class="text-style-medium-400 text-text-primary flex items-center">
								<base-icon
									:size="16"
									:name="userInfo.googleStatus ? 'my/my-security-success' : 'my/my-security-close'"
									class="mr-[8px]"></base-icon>
								<span :class="!userInfo.googleStatus ? 'text-text-tertiary' : ''">
									{{ userInfo.googleStatus ? t(`my.text60`) : t(`my.text61`) }}
								</span>
							</div>
							<Button>
								<div class="text-style-medium-500 text-text-primary" @click="bindGoogle">
									{{ userInfo.googleStatus ? t(`my.text61`) : t(`my.text62`) }}
								</div>
							</Button>
						</div>
					</div>
				</div>
				<div class="flex items-start justify-between py-[24px] border-b border-border-gutter">
					<div>
						<base-icon
							:size="24"
							name="my/my-security-email"
							class="text-text-tertiary"></base-icon>
					</div>
					<div class="flex-1 ml-[12px]">
						<div>
							<div class="text-style-body-500 text-text-primary">{{ t(`login.text61`) }}</div>
							<div class="text-text-tertiary text-style-medium-400 mt-[4px]">
								{{ t(`my.text63`) }}
							</div>
						</div>
						<div class="flex items-center justify-between mt-[16px]">
							<div class="text-style-medium-400 text-text-primary">
								{{ userInfo.email }}
							</div>
							<Button @click="bindEmail">
								<div class="text-style-medium-500 text-text-primary">
									{{ userInfo.email ? t(`my.text64`) : t(`my.text62`) }}
								</div>
							</Button>
						</div>
					</div>
				</div>
				<div class="flex items-start justify-between py-[24px] border-b border-border-gutter">
					<div>
						<base-icon
							:size="24"
							name="my/my-security-phone"
							class="text-text-tertiary"></base-icon>
					</div>
					<div class="flex-1 ml-[12px]">
						<div>
							<div class="text-style-body-500 text-text-primary">{{ t(`my.text65`) }}</div>
							<div class="text-text-tertiary text-style-medium-400 mt-[4px]">
								{{ t(`my.text66`) }}
							</div>
						</div>
						<div class="flex items-center justify-between mt-[16px]">
							<div class="text-style-medium-400 text-text-primary flex items-center">
								<base-icon
									:size="16"
									:name="userInfo.mobileNumber ? 'my/my-security-success' : 'my/my-security-close'"
									class="mr-[8px]"></base-icon>
								<span v-if="userInfo.mobileNumber">
									{{ userInfo.countryCode }} {{ userInfo.mobileNumber }}
								</span>
								<span v-else>{{ t(`my.text61`) }}</span>
							</div>
							<div class="flex">
								<Button v-if="userInfo.mobileNumber" class="mr-[8px]" @click="toogleMobileCheck">
									<div class="text-style-medium-500 text-text-primary">
										{{ userInfo.isOpenMobileCheck ? t(`my.text61`) : t(`my.text60`) }}
									</div>
								</Button>
								<Button @click="bindPhone">
									<div class="text-style-medium-500 text-text-primary">
										{{ userInfo.mobileNumber ? t(`my.text64`) : t(`my.text62`) }}
									</div>
								</Button>
							</div>
						</div>
					</div>
				</div>
				<div class="flex items-start justify-between py-[24px] border-b border-border-gutter">
					<div>
						<base-icon :size="24" name="my/my-security-pwd" class="text-text-tertiary"></base-icon>
					</div>
					<div class="flex-1 ml-[12px]">
						<div>
							<div class="text-style-body-500 text-text-primary">{{ t(`my.text67`) }}</div>
							<div class="text-text-tertiary text-style-medium-400 mt-[4px]">
								{{ t(`my.text68`) }}
							</div>
						</div>
						<div class="flex items-center justify-end">
							<Button @click="changePassword">
								<div class="text-style-medium-500 text-text-primary">{{ t(`my.text64`) }}</div>
							</Button>
						</div>
					</div>
				</div>

				<div class="flex items-start justify-between py-[24px] border-b border-border-gutter">
					<div>
						<base-icon
							:size="24"
							name="my/third-part-manage"
							class="text-text-tertiary"></base-icon>
					</div>
					<div class="flex-1 ml-[12px]">
						<div>
							<div class="text-style-body-500 text-text-primary">{{ t('login.text86') }}</div>
							<div class="text-text-tertiary text-style-small-400">{{ t('login.text87') }}</div>
						</div>
						<div class="flex items-center justify-end">
							<Button @click="changeThirdAccount">
								<div class="text-style-medium-500 text-text-primary">{{ t('my.text255') }}</div>
							</Button>
						</div>
					</div>
				</div>
			</div>
			<div class="w-full py-[24px]">
				<h6 class="text-style-h-6-700 text-text-primary">{{ t(`my.text69`) }}</h6>
				<div class="flex items-start py-[24px] border-b border-border-gutter">
					<div>
						<base-icon
							:size="24"
							name="my/my-security-login-history"
							class="text-text-tertiary"></base-icon>
					</div>
					<div class="flex-1 ml-[12px]">
						<div>
							<div class="text-style-body-500 text-text-primary">{{ t(`my.text70`) }}</div>
							<div
								v-if="state.firstLoginInfo?.formatLgInTime"
								class="text-text-tertiary text-style-small-400 my-[4px]">
								{{ formatDate(state.firstLoginInfo.formatLgInTimestamp, 'YYYY-MM-DD HH:mm:ss') }}
							</div>
							<div
								v-if="state.firstLoginInfo?.formatLgInTime"
								class="text-text-tertiary text-style-small-400">
								{{ state.firstLoginInfo?.lgPlatform }}
							</div>
						</div>
						<div class="flex items-center justify-end mt-[16px]">
							<Button @click="state.loginHistoryShow = true">
								<div class="text-style-medium-500 text-text-primary">{{ t(`pay.text34`) }}</div>
							</Button>
						</div>
					</div>
				</div>
				<div class="flex items-start py-[24px] border-b border-border-gutter">
					<div>
						<base-icon :size="24" name="my/my-security-safe" class="text-text-tertiary"></base-icon>
					</div>
					<div class="flex-1 ml-[12px]">
						<div>
							<div class="text-style-body-500 text-text-primary">{{ t(`my.text72`) }}</div>
							<div
								v-if="state.firstSettingInfo?.formatCtime"
								class="text-text-tertiary text-style-small-400 my-[4px]">
								{{ formatDate(state.firstSettingInfo?.ctime) }}
							</div>
							<div
								v-if="state.firstSettingInfo?.formatCtime"
								class="text-text-tertiary text-style-small-400">
								{{ state.firstSettingInfo?.optTypeName }}
							</div>
						</div>
						<div class="flex items-center justify-end mt-[16px]">
							<Button @click="state.safeHistoryShow = true">
								<div class="text-style-medium-500 text-text-primary">{{ t(`pay.text34`) }}</div>
							</Button>
						</div>
					</div>
				</div>
			</div>
			<div class="w-full py-[24px]">
				<h6 class="text-style-h-6-700 text-text-primary">{{ t(`my.text74`) }}</h6>
				<div class="flex items-start py-[24px] border-b border-border-gutter">
					<div>
						<base-icon
							:size="24"
							name="my/my-security-unlock"
							class="text-text-tertiary"></base-icon>
					</div>
					<div class="flex-1 ml-[12px]">
						<div>
							<div class="text-style-body-500 text-text-primary">{{ t(`my.text75`) }}</div>
							<div class="text-text-tertiary text-style-medium-400 mt-[4px]">
								{{ t(`my.text76`) }}
							</div>
						</div>
						<div class="flex items-center justify-end mt-[16px]">
							<Button @click="deleteAccount">
								<div class="text-style-medium-500 text-text-primary">
									{{ t(`community.text2`) }}
								</div>
							</Button>
						</div>
					</div>
				</div>
			</div>
		</div>
		<BindGoogle v-model="state.bindGoogleShow" />
		<ChangePassword v-model="state.changePwdShow" @showSuccess="changePwdSuccess" />
		<DeleteAccount v-model="state.deleteAccountShow" />
		<LoginHistory v-model="state.loginHistoryShow" @update:first-login="getFirstLogin" />
		<SafeHistory v-model="state.safeHistoryShow" @update:first-setting="getFirstSetting" />
		<ThirdAccount v-model="state.closeThirdAccountPopupShow" />
		<!-- 关闭谷歌验证 -->
		<VerifyPopup
			v-model="state.closeGooglePopupShow"
			ref="closeGoogleRef"
			:back-text="t(`login.text57`)"
			:title="t('login.text58')"
			:desc="' '"
			:submit-text="t(`my.text61`)"
			:need-google-verify="true"
			:need-mobile-verify="true"
			:phone-operation-type="Setting_Send_Code.UNENABLEGOOGLEVERIFY"
			@submit-click="sendCodeCallback($event, 'closeGoogle')" />
		<!-- 绑定邮箱验证 -->
		<VerifyPopup
			v-model="state.bindEmailPopupShow"
			ref="bindEmailRef"
			:back-text="t(`login.text57`)"
			:key="t(`login.text59`)"
			:title="t(`my.text77`)"
			:submit-text="t(`login.text44`)"
			:need-new-email-verify="true"
			:need-google-verify="!!userInfo.googleStatus"
			:need-mobile-verify="!!userInfo.isOpenMobileCheck"
			:email-operation-type="Setting_Send_Email_Code.BINDEMAIL"
			:phone-operation-type="Setting_Send_Code.BINDEMAIL"
			@submit-click="sendCodeCallback($event, 'bindEmail')" />
		<!-- 修改邮箱验证 -->
		<VerifyPopup
			v-model="state.changeEmailPopupShow"
			ref="changeEmailRef"
			:back-text="t(`login.text57`)"
			:desc="t(`login.text59`)"
			:title="t(`my.text78`)"
			:submit-text="t(`login.text44`)"
			:need-email-verify="true"
			:need-new-email-verify="true"
			:need-google-verify="!!userInfo.googleStatus"
			:need-mobile-verify="!!userInfo.isOpenMobileCheck"
			:email-operation-type="Setting_Send_Email_Code.CHANGEEMAIL"
			:phone-operation-type="Setting_Send_Code.UNENABLEGOOGLEVERIFY"
			@submit-click="sendCodeCallback($event, 'changeEmail')" />
		<!-- 绑定手机 -->
		<VerifyPopup
			v-model="state.bindPhoneShow"
			ref="bindPhoneRef"
			:back-text="t(`login.text57`)"
			:desc="' '"
			:title="t(`my.text79`)"
			:submit-text="t(`login.text44`)"
			:need-new-mobile-verify="true"
			:need-google-verify="!!userInfo.googleStatus"
			:phone-operation-type="Setting_Send_Code.BINDPHONE"
			@submit-click="sendCodeCallback($event, 'bindPhone')" />
		<!-- 修改手机 -->
		<VerifyPopup
			v-model="state.changePhoneShow"
			ref="changePhoneRef"
			:back-text="t(`login.text57`)"
			:desc="t(`my.text80`)"
			:title="t(`my.text81`)"
			:submit-text="t(`login.text44`)"
			:need-mobile-verify="true"
			:need-new-mobile-verify="true"
			:need-google-verify="!!userInfo.googleStatus"
			:phone-operation-type="Setting_Send_Code.CHANGEPHONEOLD"
			:new-phone-operation-type="Setting_Send_Code.BINDPHONE"
			@submit-click="sendCodeCallback($event, 'changePhone')" />
		<!-- 关闭手机验证 -->
		<VerifyPopup
			v-model="state.closePhoneCheckShow"
			ref="closePhoneRef"
			:desc="t(`my.text80`)"
			:back-text="t(`login.text57`)"
			:title="t(`my.text82`)"
			:submit-text="t(`my.text61`)"
			:need-mobile-verify="true"
			:need-google-verify="!!userInfo.googleStatus"
			:phone-operation-type="Setting_Send_Code.UNENABLEPHONEVERIFY"
			@submit-click="sendCodeCallback($event, 'closePhone')" />
	</div>
	<!-- 二次确认弹框 -->
	<n-modal v-model:show="state.warningPopupShow">
		<div
			class="w-[402px] min-h-[294px] border-[1px] border-solid border-border-strong rounded-lg bg-background-primary">
			<div class="px-[24px] py-[40px] flex flex-col items-center justify-center">
				<base-icon name="my/my-delete-account-warning" :size="80" class="mb-[12px]"></base-icon>
				<p class="text-style-body-700 text-text-primary mb-[12px]">{{ state.warningTitle }}</p>
				<p class="text-style-medium-400 text-text-primary">{{ state.warningDesc }}</p>
			</div>
			<div
				class="border-[1px] border-top-solid border-border-gutter flex items-center justify-between px-[24px] py-[12px]">
				<div
					@click="closeWarningPopup"
					class="px-[16px] py-[10px] w-[170px] text-center cursor-pointer text-style-medium-500 text-text-primary rounded-full bg-background-tertiary">
					{{ t(`pay.text7`) }}
				</div>
				<div
					@click="handleWarningConfirm"
					class="px-[16px] py-[10px] w-[170px] text-center cursor-pointer text-style-medium-500 text-text-inverse-primary rounded-full bg-background-inverse-primary">
					{{ t(`pay.text8`) }}
				</div>
			</div>
		</div>
	</n-modal>
	<!-- 成功提示弹框 -->
	<n-modal v-model:show="state.successPopupShow">
		<div
			class="w-[402px] min-h-[280px] px-[16px] border-[1px] border-solid border-border-strong rounded-lg bg-background-primary">
			<div class="pt-[24px] pb-[32px] flex flex-col items-center justify-center">
				<base-icon name="pay/pay-success-icon" :size="80" class="mb-[12px]"></base-icon>
				<p class="text-style-body-700 text-text-primary mb-[12px]">{{ state.successTitle }}</p>
				<p class="text-style-medium-400 text-text-primary">{{ state.successSubTitle }}</p>
				<p class="text-style-medium-400 text-text-primary">{{ state.successDesc }}</p>
			</div>
			<div
				@click="state.successPopupShow = false"
				class="py-[10px] w-full text-center cursor-pointer rounded-[4px] text-style-medium-500 text-text-inverse-primary rounded bg-background-inverse-primary">
				{{ t(`copy.txt61`) }}
			</div>
		</div>
	</n-modal>
</template>
<script setup lang="ts">
import BaseIcon from 'base/icon/index.vue'
import BindGoogle from './components/bind-google.vue'
import ChangePassword from './components/change-password.vue'
import VerifyPopup from '@/components/verify/index.vue'
import DeleteAccount from './components/delete-account.vue'
import { computed, onMounted, reactive, watch, ref } from 'vue'
import { IdentityAuditStatus_Enum } from '@/enums/setting'
import { useUserStore } from '@/store/modules/user'
import { Setting_Send_Code, Setting_Send_Email_Code, verifyTypeEnum } from '@/enums/index'
import notice from '@/components/base/notice'
import { unEnableVerifyGoogle } from '@/api/user'
import LoginHistory from './components/login-history.vue'
import SafeHistory from './components/safe-history.vue'
import ThirdAccount from './components/third-account.vue'
import {
	bindUserEmail,
	updateUserEmail,
	bindUserPhone,
	updateUserPhone,
	enableVerifyPhone,
	unEnableVerifyPhone
} from '@/api/settings'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useI18n } from 'vue-i18n'
import { dateTimeFormat } from '@/utils/date'
import { formatDate } from '@/utils'
import { useRoute } from 'vue-router'
const route = useRoute()

const { t } = useI18n()
const userStore = useUserStore()
const userInfo = computed(() => userStore.traderInfo)
const state = reactive({
	bindGoogleShow: false,
	closeGooglePopupShow: false,
	changePwdShow: false,
	deleteAccountShow: false,
	bindEmailPopupShow: false,
	changeEmailPopupShow: false,
	closeThirdAccountPopupShow: false,
	changePhoneShow: false,
	bindPhoneShow: false,
	closePhoneCheckShow: false,
	successPopupShow: false,
	successTitle: '邮箱修改成功',
	successSubTitle: '您的邮箱地址已修改。',
	successDesc: '下次登录时请使用新的邮箱地址。',
	warningPopupShow: false,
	warningType: '',
	warningTitle: '',
	warningDesc: '',
	safeHistoryShow: false,
	loginHistoryShow: false,
	firstLoginInfo: {},
	firstSettingInfo: {}
})

const isPhoneAuth = computed(() => userStore.traderInfo.isOpenMobileCheck)
const isGoogleAuth = computed(() => !!userStore.traderInfo.googleStatus)
const NoScroll = computed(() => {
	return (
		state.bindGoogleShow ||
		state.closeGooglePopupShow ||
		state.changePwdShow ||
		state.deleteAccountShow ||
		state.bindEmailPopupShow ||
		state.changeEmailPopupShow ||
		state.changePhoneShow ||
		state.bindPhoneShow ||
		state.closePhoneCheckShow ||
		state.safeHistoryShow ||
		state.loginHistoryShow ||
		state.closeThirdAccountPopupShow
	)
})
watch(
	() => NoScroll.value,
	(flag) => {
		if (flag) {
			useAppStore().setIsScroll(false)
		} else {
			useAppStore().setIsScroll(true)
		}
	}
)
const lastLoginTime = computed(() => {
	return (
		dateTimeFormat(state.firstLoginInfo?.formatLgInTimestamp) +
		' ' +
		state.firstLoginInfo?.lgPlatform
	)
})
const lastSetting = computed(() => {
	return formatDate(state.firstSettingInfo?.ctime) + ' ' + state.firstSettingInfo?.optTypeName
})
const bindGoogle = () => {
	if (userInfo.value?.googleStatus) {
		if (userInfo.value?.mobileNumber) {
			state.closeGooglePopupShow = true
		} else {
			notice.error(t(`my.text85`))
		}
	} else {
		state.bindGoogleShow = true
	}
}
const bindEmail = () => {
	if (userInfo.value.email) {
		if (!isPhoneAuth.value && !isGoogleAuth.value) return notice.error(t(`my.text86`))
		state.warningTitle = t(`my.text335`)
		state.warningDesc = t(`login.text59`)
		state.warningType = 'email'
		state.warningPopupShow = true
	} else {
		state.bindEmailPopupShow = true
	}
}
// 安全验证弹框
const sendCodeCallback = (result: any, type: string) => {
	const {
		googleCode,
		newCountryCode,
		newEmailCode,
		newMobileCode,
		newMobileNumber,
		originEmailCode,
		originMobileCode,
		newEmail
	} = result
	switch (type) {
		case 'closeGoogle':
			if (!originMobileCode) return notice.error(t(`my.text87`))
			if (!googleCode) return notice.error(t(`login.text8`))
			unEnableGoogle(originMobileCode, googleCode)
			break
		case 'bindEmail':
			if (isGoogleAuth.value && !googleCode) return notice.error(t(`login.text8`))
			if (!newEmailCode) return notice.error(t(`my.text88`))
			handleBindEmail(newEmailCode, originMobileCode, googleCode, newEmail)
			break
		case 'changeEmail':
			handleChangeEmail(originEmailCode, newEmailCode, originMobileCode, googleCode, newEmail)
			break
		case 'bindPhone':
			handleBindPhone(newMobileCode, googleCode, newMobileNumber, newCountryCode)
			break
		case 'changePhone':
			handleChangePhone(
				originMobileCode,
				newMobileCode,
				googleCode,
				newMobileNumber,
				newCountryCode
			)
			break
		case 'closePhone':
			handleClosePhoneCheck(originEmailCode, originMobileCode, googleCode)
			break
		default:
			break
	}
	setTimeout(() => {
		userStore.updateUserInfo()
	}, 1000)
}
const closeGoogleRef = ref(null)
const unEnableGoogle = async (mobileAuthCode: string, googleAuthCode: string) => {
	const params = {
		smsValidCode: mobileAuthCode,
		googleCode: googleAuthCode
	}
	try {
		await unEnableVerifyGoogle(params)
		notice.success(t(`my.text89`))
		state.closeGooglePopupShow = false
		closeGoogleRef.value.handleRespone(true)
	} catch (error) {
		closeGoogleRef.value.handleRespone(false, error)
	}
}
const bindEmailRef = ref(null)
const handleBindEmail = async (
	newEmailAuthCode: string,
	mobileAuthCode: string,
	googleAuthCode: string,
	email: string
) => {
	try {
		await bindUserEmail({
			email: email,
			emailValidCode: newEmailAuthCode,
			smsValidCode: mobileAuthCode,
			googleCode: googleAuthCode
		})
		state.bindEmailPopupShow = false
		bindEmailRef.value.handleRespone(true)
	} catch (error) {
		bindEmailRef.value.handleRespone(false, error)
	}
}
const changeEmailRef = ref(null)
const handleChangeEmail = async (
	emailAuthCode: string,
	newEmailAuthCode: string,
	mobileAuthCode: string,
	googleAuthCode: string,
	email: string
) => {
	//
	const params = {
		emailOldValidCode: emailAuthCode,
		email: email,
		emailNewValidCode: newEmailAuthCode,
		smsValidCode: mobileAuthCode,
		googleCode: googleAuthCode
	}
	try {
		await updateUserEmail(params)
		state.changeEmailPopupShow = false
		state.successTitle = t('my.text337')
		state.successSubTitle = t('my.text338')
		state.successDesc = t('my.text339')
		state.successPopupShow = true
		changeEmailRef.value.handleRespone(true)
	} catch (error) {
		changeEmailRef.value.handleRespone(false, error)
	}
}

const changePwdSuccess = () => {
	state.successTitle = t('my.text343')
	state.successSubTitle = t('my.text344')
	state.successDesc = t('my.text345')
	state.successPopupShow = true
}

// 切换手机验证开启状态
const toogleMobileCheck = () => {
	if (userInfo.value.isOpenMobileCheck) {
		state.closePhoneCheckShow = true
	} else {
		handleOpenPhoneCheck()
	}
}
const closePhoneRef = ref(null)
const handleClosePhoneCheck = async (
	emailAuthCode: string,
	mobileAuthCode: string,
	googleAuthCode: string
) => {
	const params = {
		emailCode: emailAuthCode,
		smsValidCode: mobileAuthCode,
		googleCode: googleAuthCode
	}
	try {
		await unEnableVerifyPhone(params)
		await userStore.updateUserInfo()
		state.closePhoneCheckShow = false
		closePhoneRef.value.handleRespone(true)
	} catch (error) {
		closePhoneRef.value.handleRespone(false, error)
	}
}
const handleOpenPhoneCheck = async () => {
	//
	await enableVerifyPhone()
	await userStore.updateUserInfo()
}
const bindPhone = () => {
	if (userInfo.value.mobileNumber) {
		if (!isGoogleAuth.value) return notice.error(t(`my.text90`))
		state.warningTitle = t(`my.text336`)
		state.warningDesc = t(`my.text80`)
		state.warningType = 'phone'
		state.warningPopupShow = true
	} else {
		state.bindPhoneShow = true
	}
}
const bindPhoneRef = ref(null)
const handleBindPhone = async (
	newMobileAuthCode: string,
	googleAuthCode: string,
	newMobileNumber: string,
	newCountryCode: string
) => {
	try {
		await bindUserPhone({
			mobileNumber: newMobileNumber,
			smsAuthCode: newMobileAuthCode,
			countryCode: newCountryCode,
			googleCode: googleAuthCode
		})
		state.bindPhoneShow = false
		bindPhoneRef.value.handleRespone(true)
	} catch (error) {
		bindPhoneRef.value.handleRespone(false, error)
	}
}
const changePhoneRef = ref(null)
const handleChangePhone = async (
	mobileAuthCode: string,
	newMobileAuthCode: string,
	googleAuthCode: string,
	newMobileNumber: string,
	newCountryCode: string
) => {
	const params = {
		countryCode: newCountryCode,
		mobileNumber: newMobileNumber,
		smsAuthCode: newMobileAuthCode,
		authenticationCode: mobileAuthCode,
		googleCode: googleAuthCode
	}
	try {
		await updateUserPhone(params)
		state.changePhoneShow = false
		state.successTitle = t('my.text340')
		state.successSubTitle = t('my.text341')
		state.successDesc = t('my.text342')
		state.successPopupShow = true
		changePhoneRef.value.handleRespone(true)
	} catch (error) {
		changePhoneRef.value.handleRespone(false, error)
	}
}
const deleteAccount = () => {
	state.deleteAccountShow = true
}

const changePassword = () => {
	if (!isPhoneAuth.value && !isGoogleAuth.value) return notice.error(t(`my.text86`))
	state.warningTitle = t(`my.text83`)
	state.warningDesc = t(`my.text84`)
	state.warningType = 'password'
	state.warningPopupShow = true
}
const closeWarningPopup = () => {
	state.warningTitle = ''
	state.warningDesc = ''
	state.warningPopupShow = false
}
const handleWarningConfirm = () => {
	state.warningPopupShow = false
	if (state.warningType === 'password') {
		state.changePwdShow = true
	} else if (state.warningType === 'email') {
		state.changeEmailPopupShow = true
	} else if (state.warningType === 'phone') {
		state.changePhoneShow = true
	}
}
const getFirstLogin = (item: any) => {
	state.firstLoginInfo = item
}
const getFirstSetting = (item: any) => {
	state.firstSettingInfo = item
}
const changeThirdAccount = () => {
	console.log('changeThirdAccount')
	state.closeThirdAccountPopupShow = true
}
onMounted(() => {
	userStore.updateUserInfo()
	if (route.query.type === verifyTypeEnum.google && !userInfo.value?.googleStatus) {
		state.bindGoogleShow = true
	} else if (route.query.type === verifyTypeEnum.phone && !userInfo.value?.mobileNumber) {
		state.bindPhoneShow = true
	} else if (route.query.type === verifyTypeEnum?.email && !userInfo.value?.email) {
		state.bindEmailPopupShow = true
	}
})
</script>
<style scoped lang="scss"></style>
