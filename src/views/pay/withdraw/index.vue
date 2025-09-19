<template>
	<AccountSelect v-if="appStore.mq !== 'web'" />
	<div class="w-full relative" :class="isWeb ? 'pb-[50px]' : 'pb-[40px]'">
		<h3
			class="w-full pt-[24px] text-style-h-3-700 text-text-primary"
			:class="[isWeb ? 'mb-[40px]' : ' pb-[16px] px-[16px] !text-[24px]']">
			{{ t('pay.text125') }}
		</h3>
		<div class="flex w-full items-start justify-between" :class="[isWeb ? '' : 'px-[16px]']">
			<div :class="[isWeb ? 'flex-1' : 'w-full']">
				<BaseStep :total="3" :value="depositStep">
					<BaseStepItem
						:title="t(`pay.text15`)"
						:value="1"
						:step="depositStep"
						:isChecked="state.symbol !== ''">
						<template #formData>
							<symbolSelect
								v-model:model-value="state.symbol"
								:width="selectWidth"
								optionClass="!px-[8px]"
								:size="isWeb ? 'large' : ''"
								class="pt-[16px] hover:cursor-pointer"
								@select="handleSymbolSelect" />
							<div class="flex items-center flex-wrap">
								<div
									v-for="(item, key) in hotCoinList"
									:key="key"
									class="flex hover:opacity-[0.8] items-center border-solid border-[1px] border-border-strong rounded-full py-[6px] px-[8px] mt-[12px] mr-[12px] cursor-pointer"
									@click="handleSelectCoin(item)">
									<img
										v-if="item.icon"
										:src="item.icon"
										alt=""
										class="w-[20px] h-[20px] mr-[8px]" />
									<div class="text-style-medium-500 text-text-primary">{{ item.name }}</div>
								</div>
							</div>
						</template>
						<template #content>
							<symbolSelect
								v-model:model-value="state.symbol"
								:width="selectWidth"
								:size="isWeb ? 'large' : ''"
								class="pt-[16px]"
								@select="handleSymbolSelect" />
						</template>
					</BaseStepItem>
					<BaseStepItem
						:title="t(`pay.text16`)"
						:value="2"
						:step="depositStep"
						:isChecked="isStepTwoChecked">
						<template #formData>
							<div v-if="state.symbol !== ''">
								<div
									class="text-text-primary mt-[16px] mb-[4px]"
									:class="[isWeb ? 'text-style-medium-400' : 'text-style-medium-500']">
									{{ t(`pay.text17`) }}
								</div>
								<base-input
									v-model:model-value="state.address"
									:width="selectWidth"
									inputFontClass="text-style-body-500"
									:size="isWeb ? 'large' : ''"
									:placeholder="t('copy.txt357')"
									:error="addressError"
									:search="false"></base-input>
								<div
									class="text-text-primary pt-[16px]"
									:class="[isWeb ? 'text-style-medium-400' : 'text-style-medium-500']"
									:search="false">
									{{ t(`pay.text18`) }}
								</div>
								<NetWorkSelect
									v-model:model-value="state.mainnet"
									:options="netWorkList"
									:size="isWeb ? 'large' : ''"
									@select="handleNetworkSelect"
									:width="selectWidth" />
								<!-- <div class="w-full p-[8px] flex items-start bg-text-brand/20 rounded mt-[4px]">
								<base-icon
									name="pay/pay-network-warning"
									:size="16"
									class="mr-[4px] text-text-brand"></base-icon>
								<div class="text-style-small-400 text-text-primary w-[328px]">
									{{ t(`pay.text19`) }}
								</div>
							</div> -->
							</div>
						</template>
						<template #content>
							<div v-if="state.symbol !== ''">
								<div
									class="text-text-primary mt-[16px] mb-[4px]"
									:class="[isWeb ? 'text-style-medium-400' : 'text-style-medium-500']">
									{{ t(`pay.text17`) }}
								</div>
								<!-- <base-input
									v-model:model-value="state.address"
									:width="selectWidth"
									inputFontClass="text-style-body-500"
									:size="isWeb ? 'large' : ''"
									:placeholder="t('copy.txt357')"
									:error="addressError"
									:search="false"
									></base-input> -->
								<base-input
									v-model:model-value="state.address"
									:width="selectWidth"
									inputFontClass="text-style-body-500"
									:size="isWeb ? 'large' : ''"
									:placeholder="t('copy.txt357')"
									:search="false"
									ref="inputRef"></base-input>
								<p v-show="isNetwork" class="text-xs text-red-500 mt-[2px] ml-[10px]">
									{{ $t('pay.text104') }}
								</p>
								<div
									class="text-text-primary pt-[16px]"
									:class="[isWeb ? 'text-style-medium-400' : 'text-style-medium-500']"
									:search="false">
									{{ t(`pay.text18`) }}
								</div>
								<NetWorkSelect
									v-model:model-value="state.mainnet"
									:options="netWorkList"
									:size="isWeb ? 'large' : ''"
									@select="handleNetworkSelect"
									:width="selectWidth" />
							</div>
						</template>
					</BaseStepItem>
					<BaseStepItem
						:title="t(`pay.text20`)"
						:value="3"
						:step="depositStep"
						:isChecked="isStepThreeChecked">
						<template #formData>
							<div v-if="state.mainnet && state.address" class="mt-[16px]">
								<div
									v-if="state.feeInfo.tagType === '1'"
									class="text-text-primary"
									:class="[isWeb ? 'text-style-medium-400' : 'text-style-medium-500']">
									Memo
								</div>
								<base-input
									v-if="state.feeInfo.tagType === '1'"
									v-model:model-value="state.memo"
									:size="isWeb ? 'large' : ''"
									:width="selectWidth"
									:search="false"></base-input>
								<div
									class="text-text-primary mb-[4px]"
									:class="[isWeb ? 'text-style-medium-400' : 'text-style-medium-500']">
									{{ t(`pay.text20`) }}
								</div>
								<base-input-amount
									v-model="state.amount"
									:adecimalFix="8"
									v-model:currency="state.symbol"
									:placeholder="`${t('pay.text131') + ' ' + (state.feeInfo?.withdraw_min ? state.feeInfo?.withdraw_min : 0)}`"
									:max="maxAmount"
									@update:right-click="handleAmountMax"
									@update:model-value="onAmountInput"
									:error="state.amountError"
									:width="selectWidth"
									textAlign="left"
									:size="isWeb ? 'large' : ''"
									title=""
									:rigth-btn="t(`pay.text5`)" />
								<div v-if="isWeb">
									<div class="flex items-center text-style-small-400 text-text-primary mt-[4px]">
										{{ t(`my.text431`) }}
										{{ roundToNDecimalPlaces(currencyInfo.normal_balance, state.symbol, 8) }}
										{{ state.symbol }}
										<div @click="state.transferPopShow = true">
											<base-icon
												name="pay/transfer"
												:size="16"
												class="mx-[2px] text-link-default hover:text-link-hover"></base-icon>
										</div>
									</div>
									<div class="flex items-center text-style-small-400 text-text-secondary mt-[4px]">
										{{ t(`pay.text21`) }}
										<!-- <base-icon
											name="pay/pay-network-warning"
											:size="16"
											class="mx-[2px] !cursor-default"></base-icon> -->
										{{
											Number(state.feeInfo.withdraw_max_day_balance) < 0
												? '0'
												: state.feeInfo.withdraw_max_day_balance
										}}
										{{ state.symbol }} / {{ state.feeInfo.withdraw_max_day }} {{ state.symbol }}
									</div>
									<div class="mt-[40px] flex items-center justify-between">
										<div class="flex-1">
											<p class="text-style-small-400 text-text-tertiary">{{ t(`pay.text22`) }}</p>
											<h6
												:class="[
													isWeb
														? 'text-style-h-6-700 text-text-primary mt-[4px]'
														: 'text-style-medium-400 text-text-primary mt-[4px]'
												]">
												{{ receiveAmount }} {{ state.symbol }}
											</h6>
										</div>
										<div class="flex-1">
											<p class="text-style-small-400 text-text-tertiary">{{ t(`pay.text23`) }}</p>
											<h6
												:class="[
													isWeb
														? 'text-style-h-6-700 text-text-primary mt-[4px]'
														: 'text-style-medium-400 text-text-primary mt-[4px]'
												]">
												{{ feeAmount }} {{ state.symbol }}
											</h6>
										</div>
									</div>
								</div>
								<div v-else>
									<div
										class="flex items-center justify-between text-style-small-400 text-text-primary mt-[4px]">
										<div class="text-text-tertiary">{{ t(`pay.text6`) }}</div>
										<div class="text-text-primary">
											{{ roundToNDecimalPlaces(currencyInfo.normal_balance, state.symbol, 8) }}
											{{ state.symbol }}
										</div>
									</div>
									<div
										class="flex items-center justify-between text-style-small-400 text-text-secondary mt-[4px]">
										<div class="flex items-center text-text-tertiary">
											{{ t(`pay.text21`) }}
											<!-- <base-icon
												name="pay/pay-network-warning"
												:size="16"
												class="mx-[2px]"></base-icon> -->
										</div>
										<div class="text-text-primary">
											{{
												Number(state.feeInfo.withdraw_max_day_balance) < 0
													? '0'
													: state.feeInfo.withdraw_max_day_balance
											}}
											{{ state.symbol }} /
											<span class="text-text-tertiary">
												{{ state.feeInfo.withdraw_max_day }} {{ state.symbol }}
											</span>
										</div>
									</div>
									<div class="w-full border-b border-border-subtle my-[16px]"></div>
									<div>
										<div>
											<p class="text-style-small-400 text-text-tertiary">{{ t(`pay.text22`) }}</p>
											<h6 :class="['text-style-h-6-700 text-text-primary mt-[4px]']">
												{{ receiveAmount }} {{ state.symbol }}
											</h6>
										</div>
										<div class="flex items-center">
											<p class="text-style-small-400 text-text-tertiary">{{ t(`pay.text23`) }}</p>
											<p :class="['text-style-medium-400 text-text-tertiary ml-[4px]']">
												{{ feeAmount }} {{ state.symbol }}
											</p>
										</div>
									</div>
								</div>
								<Button
									:disabled="!state.amount || !!state.amountError || !!addressError || isNetwork"
									type="primary"
									class="rounded-full w-full h-[48px] mt-[16px] hover:bg-function-brand-hover"
									:class="
										!state.amount || !!state.amountError || !!addressError || isNetwork
											? 'bg-function-disabled'
											: 'bg-function-brand'
									"
									@click="submitWithdraw">
									<div
										class="text-style-body-500"
										:class="
											!state.amount || !!state.amountError || isNetwork
												? 'text-text-disabled'
												: 'text-always-white'
										">
										{{ t(`pay.text12`) }}
									</div>
								</Button>
							</div>
						</template>
					</BaseStepItem>
				</BaseStep>
			</div>
			<div class="ml-[80px] w-[420px] ph:hidden pd:hidden">
				<div class="w-full p-[24px] rounded-lg border border-border-strong">
					<h4 class="text-style-h-4-500 text-text-secondary mb-[24px]">{{ t(`pay.text27`) }}</h4>
					<n-popover
						trigger="click"
						placement="left"
						:style="{ width: isWeb ? '500px' : '100%' }"
						:class="[
							theme.value === 'dark'
								? '!bg-text-inverse-primary border border-solid border-text-primary'
								: '!bg-always-white border border-solid border-text-secondary'
						]">
						<template #trigger>
							<p
								class="text-style-body-2-500 text-text-secondary my-[16px] flex items-center justify-between cursor-pointer hover:text-link-default">
								{{ t(`pay.text95`) }}
							</p>
						</template>
						<div>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text96') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text97') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text98') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text99') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text100') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text101') }}
							</p>
						</div>
					</n-popover>
					<n-popover
						trigger="click"
						placement="left"
						:style="{ width: isWeb ? '500px' : '100%' }"
						:class="[
							theme.value === 'dark'
								? '!bg-text-inverse-primary border border-solid border-text-primary'
								: '!bg-always-white border border-solid border-text-secondary'
						]">
						<template #trigger>
							<p
								class="text-style-body-2-500 text-text-secondary flex items-center justify-between cursor-pointer hover:text-link-default">
								{{ t(`pay.text102`) }}
							</p>
						</template>
						<div>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text103') }}
							</p>
						</div>
					</n-popover>
					<n-popover
						trigger="click"
						placement="left"
						:style="{ width: isWeb ? '500px' : '100%' }"
						:class="[
							theme.value === 'dark'
								? '!bg-text-inverse-primary border border-solid border-text-primary'
								: '!bg-always-white border border-solid border-text-secondary'
						]">
						<template #trigger>
							<p
								class="text-style-body-2-500 text-text-secondary my-[16px] flex items-center justify-between cursor-pointer hover:text-link-default">
								{{ t(`pay.text105`) }}
							</p>
						</template>
						<div>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text106') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text107') }}
							</p>
						</div>
					</n-popover>
					<n-popover
						trigger="click"
						placement="left"
						:style="{ width: isWeb ? '500px' : '100%' }"
						:class="[
							theme.value === 'dark'
								? '!bg-text-inverse-primary border border-solid border-text-primary'
								: '!bg-always-white border border-solid border-text-secondary'
						]">
						<template #trigger>
							<p
								class="text-style-body-2-500 text-text-secondary flex items-center justify-between cursor-pointer hover:text-link-default">
								{{ t(`pay.text108`) }}
							</p>
						</template>
						<div>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text109') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text110') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text111') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text112') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text113') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text114') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text115') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text116') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text117') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text118') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text119') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text120') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text121') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text122') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text123') }}
							</p>
							<p class="text-style-medium-500 text-text-secondary my-[16px]">
								{{ t('pay.text124') }}
							</p>
						</div>
					</n-popover>
				</div>
			</div>
		</div>
		<div class="mt-[40px] w-full">
			<div
				class="flex items-center justify-between cursor-pointer mb-[24px]"
				:class="[isWeb ? '' : 'px-[16px]']"
				@click="linkToOrder">
				<h5 :class="['text-style-h-5-700']">{{ t(`pay.text33`) }}</h5>
				<div class="cursor-pointer flex items-center">
					<span
						:class="[
							isWeb
								? 'text-style-small-400 text-text-secondary'
								: 'text-style-medium-400 text-text-primary'
						]">
						{{ t(`pay.text34`) }}
					</span>
					<base-icon
						v-if="isWeb"
						name="right-arrow-icon"
						:size="16"
						class="ml-[4px] text-text-secondary"></base-icon>
					<base-icon v-else name="arrow" :size="18" class="ml-[4px] text-text-tertiary"></base-icon>
				</div>
			</div>
			<base-table
				v-if="isWeb"
				:options="options"
				:data="tableInfo.data"
				:total="tableInfo.total"
				rowClass="!h-[64px] !border-0 !border-b ">
				<template #Assets="{ data }">
					<div class="flex items-center">
						<img :src="data.icon" class="w-[40px] h-[40px] mr-[16px]" />
						<div>
							<div class="flex items-center mb-[2px]">
								<p class="text-style-medium-700 text-text-primary">
									{{ data.coinSymbol }}
								</p>
								<div
									:class="getStatusClass(data.status)"
									class="px-[6px] py-[4px] rounded text-style-small-500 ml-[14px]">
									{{ data.status_text }}
								</div>
							</div>
							<p class="text-style-small-400 text-text-secondary">
								{{ formatDate(data.createdAtTime) }}
							</p>
						</div>
					</div>
				</template>
				<template #amount="{ data }">
					<div class="text-style-medium-500 text-text-primary flex items-center">
						{{ data.amount }}
					</div>
				</template>
				<template #mainnet="{ data }">
					<div class="text-style-medium-500 text-text-primary flex items-center">
						{{ data.mainnet }}
					</div>
				</template>
				<template #address="{ data }">
					<div class="text-style-medium-500 text-text-primary flex items-center">
						<div class="truncate">{{ truncateString(data.addressTo, 10) }}</div>
						<base-icon
							@click="handleCopy(data.addressTo)"
							name="copy"
							:size="16"
							class="ml-[6px]"></base-icon>
					</div>
				</template>
				<template #id="{ data }">
					<div class="text-style-medium-500 text-text-primary flex items-center">
						<div class="truncate">{{ truncateString(data.txid, 10) || '--' }}</div>
						<base-icon
							v-if="data.txid"
							@click="handleCopy(data.txid)"
							name="copy"
							:size="16"
							class="ml-[6px]"></base-icon>
					</div>
				</template>
				<template #account="{ data }">
					<div class="text-style-medium-500 text-text-primary flex items-center justify-end">
						{{ data.account }}
					</div>
				</template>
			</base-table>
			<div v-if="isWeb && !tableInfo.data.length" class="pt-[80px]">
				<Empty />
			</div>
			<div v-if="!isWeb">
				<div v-if="tableInfo.data?.length">
					<div
						class="deposit-item p-[16px] border-b border-solid border-border-gutter"
						v-for="item in tableInfo.data"
						:key="item.txid">
						<div
							class="flex items-center justify-start mb-[12px] text-style-body-700 text-text-primary">
							<img :src="item.icon" class="w-[24px] rounded-circle" />
							<span class="mx-[8px]">{{ item.amount }}</span>
							<span>{{ item.coinSymbol }}</span>
						</div>
						<!-- 状态 -->
						<div class="flex items-center justify-between mb-[8px]">
							<div class="text-style-medium-400 text-text-tertiary">
								{{ t('sfutures.text103') }}
							</div>
							<div class="text-style-medium-500" :class="getStatusClass(item.status)">
								{{ item.status_text }}
							</div>
						</div>
						<!-- 时间 -->
						<div class="flex items-center justify-between mb-[8px]">
							<div class="text-style-medium-400 text-text-tertiary">{{ t('futures.txt71') }}</div>
							<div class="text-style-medium-500 text-text-primary">{{ item.createTime }}</div>
						</div>
						<!-- 提币账户 -->
						<div class="flex items-center justify-between mb-[8px]">
							<div class="text-style-medium-400 text-text-tertiary">{{ t('pay.text128') }}</div>
							<div class="text-style-medium-500 text-text-primary">{{ item.account }}</div>
						</div>
						<!-- 数量 -->
						<div class="flex items-center justify-between mb-[8px]">
							<div class="text-style-medium-400 text-text-tertiary">{{ t('pay.text20') }}</div>
							<div class="text-style-medium-500 text-text-primary">
								{{ item.amount }} {{ item.coinSymbol }}
							</div>
						</div>
						<!-- 手续费 -->
						<div class="flex items-center justify-between mb-[8px]">
							<div class="text-style-medium-400 text-text-tertiary">{{ t('pay.text45') }}</div>
							<div class="text-style-medium-500 text-text-primary">
								{{ item.fee }} {{ item.coinSymbol }}
							</div>
						</div>
						<!-- 地址 -->
						<div class="flex items-center justify-between mb-[8px]">
							<div class="text-style-medium-400 text-text-tertiary">{{ t('pay.text17') }}</div>
							<div class="text-style-medium-500 text-text-primary flex">
								<div>{{ truncateString(item.addressTo, 10) }}</div>
								<div>
									<base-icon
										name="copy"
										:size="16"
										class="ml-[6px] text-text-tertiary"
										@click="handleCopy(item.addressTo)"></base-icon>
								</div>
							</div>
						</div>
						<!-- 网络 -->
						<div class="flex items-center justify-between mb-[8px]">
							<div class="text-style-medium-400 text-text-tertiary">{{ t('pay.text18') }}</div>
							<div class="text-style-medium-500 text-text-primary">{{ item.mainnet || '-' }}</div>
						</div>
						<!-- txID -->
						<div class="flex items-center justify-between">
							<div class="text-style-medium-400 text-text-tertiary">{{ 'TxID' }}</div>
							<div class="text-style-medium-500 text-text-primary flex">
								<div class="truncate">{{ truncateString(item.txid, 12) || '-' }}</div>
								<base-icon
									v-if="item.txid"
									name="copy"
									:size="16"
									class="ml-[6px] min-w-[16px] text-text-tertiary"
									@click="handleCopy(item.txid)"></base-icon>
							</div>
						</div>
					</div>
				</div>
				<div v-else class="pt-[80px]">
					<Empty />
				</div>
			</div>
		</div>
	</div>
	<withdrawPopup
		ref="withdrawPopupRef"
		v-model="state.withdrawCaseVerify"
		:error-text="state.verifyError"
		@resetErrTxt="state.verifyError = ''"
		@submit-click="sendCodeCallback"></withdrawPopup>
	<n-modal class="text-t-1" :show="state.withdrawToConfirmShow" :on-mask-click="onToConfirmClose">
		<div
			class="bg-background-primary rounded-[8px] flex flex-col border border-border-subtle"
			:class="[isWeb ? 'w-[550px] p-[24px]' : 'w-[95%] max-w-[550px] p-[16px]']">
			<div class="flex justify-between items-center text-text-primary">
				<h5 class="text-style-h-5-700">{{ t(`pay.text12`) }}</h5>
				<base-icon name="close" class="text-text-tertiary" :size="24" @click="onToConfirmClose" />
			</div>
			<div class="rounded web:bg-background-secondary web:px-[24px] web:py-[16px] web:my-[24px]">
				<div class="flex items-center justify-between my-[8px] ph:mt-[16px] pd:mt-[16px]">
					<p class="text-style-medium-400 text-text-tertiary">{{ t(`pay.text13`) }}</p>
					<p class="text-style-medium-400 text-text-primary break-all text-right ml-[8px]">
						{{ state.address }}
					</p>
				</div>
				<div class="flex items-center justify-between my-[8px]">
					<p class="text-style-medium-400 text-text-tertiary">{{ t(`pay.text14`) }}</p>
					<p class="text-style-medium-400 text-text-primary">{{ state.mainnet }}</p>
				</div>
				<div class="flex items-center justify-between my-[8px]">
					<p class="text-style-medium-400 text-text-tertiary">{{ t(`pay.text4`) }}</p>
					<p class="text-style-medium-400 text-text-primary">{{ state.amount }}</p>
				</div>
				<div class="flex items-center justify-between my-[8px] ph:mb-[16px] pd:mb-[16px">
					<p class="text-style-medium-400 text-text-tertiary">{{ t(`pay.text37`) }}</p>
					<p class="text-style-medium-400 text-text-primary">{{ t(`my.text331`) }}</p>
				</div>
			</div>
			<div
				class="text-text-secondary"
				:class="isWeb ? 'mb-[24px] text-style-medium-400 ' : 'mb-[16px] text-style-small-400'">
				<div class="flex items-center">
					<div v-if="isWeb" class="w-[3px] h-[3px] mx-[9px] rounded-full bg-text-secondary"></div>
					{{ t(`pay.text39`) }}
				</div>
				<div class="flex items-center">
					<div v-if="isWeb" class="w-[3px] h-[3px] mx-[9px] rounded-full bg-text-secondary"></div>
					{{ t(`pay.text40`) }}
				</div>
			</div>
			<Button size="large" type="secondary" @click="withdrawToConfirm">
				{{ t(`pay.text41`) }}
			</Button>
		</div>
	</n-modal>
	<n-modal class="text-t-1" :show="state.withdrawToResultShow" :on-mask-click="onToResultClose">
		<div
			class="bg-background-primary rounded-[4px] flex flex-col border border-border-subtle"
			:class="[isWeb ? 'w-[550px] pt-[40px]' : 'w-[95%] max-w-[550px] pt-[24px]']">
			<div class="text-center" :class="isWeb ? 'px-[24px]' : 'px-[16px]'">
				<base-icon name="pay/pay-success-icon" class="m-auto" :size="80" />
				<p class="my-[12px] text-style-body-700 text-text-primary">{{ t(`pay.text42`) }}</p>
				<p class="mb-[12px] text-style-medium-400 text-text-secondary">
					{{ t(`pay.text43`) }}
				</p>
				<p class="mb-[12px] text-style-medium-400 text-text-tertiary">{{ t(`pay.text44`) }}</p>
				<p :class="isWeb ? 'mb-[12px]' : 'mb-[24px]'" class="text-style-body-700 text-text-primary">
					{{ resultInfo.amount }} {{ resultInfo.coinSymbol }} （{{ t(`pay.text45`) }}：{{
						state.feeInfo.defaultFee
					}}{{ state.symbol }}）
				</p>
			</div>
			<div
				:class="
					isWeb
						? 'mb-[40px] px-[24px] py-[16px] rounded bg-background-secondary text-style-medium-400 mx-[24px]'
						: 'pb-[24px] text-style-small-400 px-[16px]'
				">
				<div class="flex items-center justify-between mb-[8px]">
					<p class="text-text-tertiary">{{ t(`pay.text13`) }}</p>
					<p class="text-text-primary break-all text-right ml-[8px]">
						{{ state.address }}
					</p>
				</div>
				<div class="flex items-center justify-between mb-[8px]">
					<p class="text-text-tertiary">{{ t(`pay.text14`) }}</p>
					<p class="text-text-primary">{{ state.mainnet }}</p>
				</div>
				<div class="flex items-center justify-between mb-[8px]">
					<p class="text-text-tertiary">{{ t(`pay.text4`) }}</p>
					<p class="text-text-primary">{{ state.amount }}</p>
				</div>
				<div class="flex items-center justify-between">
					<p class="text-text-tertiary">{{ t(`pay.text37`) }}</p>
					<p class="text-text-primary">{{ t(`my.text331`) }}</p>
				</div>
			</div>
			<div
				class="w-full py-[12px] border-t border-border-gutter"
				:class="isWeb ? 'px-[24px]' : 'px-[16px]'">
				<Button class="!w-full" size="large" type="secondary" @click="onToResultConfirm">
					{{ t(`pay.text8`) }}
				</Button>
			</div>
		</div>
	</n-modal>
	<TransferPop
		v-model:show="state.transferPopShow"
		@confirm="transferSuccess"
		:from="'contract'"
		:to="'wallet'"></TransferPop>
	<riskPopup v-model:isShow="showRisk" @confirm="() => (state.withdrawToConfirmShow = true)" />

	<AuthDialog v-model="showAuth" @close="handleClose" />
</template>
<script setup lang="ts">
import BaseStep from '@/components/base/steps/index.vue'
import TransferPop from '@/components/transfer/index.vue'
import BaseStepItem from '@/components/base/step-item/index.vue'
import symbolSelect from '@/components/common/symbol-select.vue'
import NetWorkSelect from '../components/network-select.vue'
import Button from 'base/button/index.vue'
import BaseTable from '@/components/base/table/index.vue'
import BaseInput from '@/components/base/input/index.vue'
import AccountSelect from '@/views/my/assets/components/accountSelect.vue'
import {
	getRechargeNetWork,
	getChargeAddress,
	getFeeInfo,
	doWithdrawCash,
	checkoutPreWithdraw
} from '@/api/pay'
import { computed, onMounted, reactive, ref, watch, nextTick } from 'vue'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import BaseInputAmount from '@/components/base/input-amount/index.vue'
import { truncateString } from '@/utils/stringUtils.ts'
import { useAssetsStore } from '@/store/modules/assets'
import { useUserStore } from '@/store/modules/user'
import { getHistoryRecordList } from '@/api/assets'
import notice from '@/components/base/notice'
import { useRouter, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import withdrawPopup from './components/withdraw-popup.vue'
import riskPopup from './components/riskPopup.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import Empty from '@/components/base/empty/index.vue'
import { copyTextToClipboard, formatDate, roundToNDecimalPlaces } from '@/utils/index'
import { fixFn } from '@/utils/MathUtils'
import { useThemeStore } from '@/store/modules/theme'
import { IdentityAuditStatus_Enum } from '@/enums/setting'
import AuthDialog from '@/components/verify/AuthDialog.vue'
import { detectNetwork } from '@/utils/detectNetwork'
const { isWeb } = useWindowResize()

const theme = useThemeStore()
const selectWidth = computed(() => {
	return isWeb.value ? '100%' : '100%'
})
const { t, locale } = useI18n()
const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const assetsStore = useAssetsStore()
const appStore = useAppStore()
const depositStep = ref(1)
const withdrawPopupRef = ref(null)
const showRisk = ref(false)
const state = reactive({
	withdrawCaseVerify: false,
	withdrawToConfirmShow: false,
	withdrawToResultShow: false,
	memo: '',
	symbol: '',
	mainnet: '',
	address: '',
	amount: '',
	coinRechargeInfo: {},
	feeInfo: {},
	amountError: '',
	currencyInfo: {},
	verifyError: '',
	transferPopShow: false
})
const isGoogleAuth = computed(() => userStore.traderInfo.googleStatus)
const isPhoneAuth = computed(() => userStore.traderInfo.isOpenMobileCheck)
const isEmailAuth = computed(() => userStore.traderInfo.email)
const tableInfo = ref({
	data: [],
	total: 2
})
const showAuth = ref(false)
const handleClose = () => {
	showAuth.value = false
}
const isStepTwoChecked = computed(() => {
	return state.symbol !== '' && state.mainnet !== '' && state.address !== ''
})
const isStepThreeChecked = computed(() => {
	return state.symbol !== '' && state.mainnet !== '' && state.address !== '' && state.amount !== ''
})
const options = computed(() => {
	return [
		{
			label: t('pay.text126'),
			prop: 'symbol',
			width: '20%',
			slot: 'Assets'
		},
		{
			label: t('futures.txt54'),
			prop: 'amount',
			width: '20%',
			slot: 'amount'
		},
		{
			label: t('pay.text18'),
			prop: 'mainnet',
			width: '15%',
			slot: 'mainnet'
		},
		{
			label: t('pay.text17'),
			prop: 'address',
			width: '15%',
			slot: 'address'
		},
		{
			label: t('pay.text127'),
			prop: 'id',
			width: '15%',
			slot: 'id'
		},
		{
			label: t('pay.text128'),
			prop: 'account',
			width: '15%',
			headerClass: 'text-right',
			contentClass: 'text-right',
			slot: 'account'
		}
	]
})
const addressError = computed(() => {
	const reg = /^[a-z0-9]+$/i
	return state.address ? (reg.test(state.address) ? '' : t('pay.text66')) : ''
})
const handleCopy = (data: any) => {
	copyTextToClipboard(data, {
		cb: () => {
			notice.success(t(`home.text134`))
		}
	})
}
const getStatusClass = (status: number) => {
	// 值状态: 1 进行中，2 已完成，3 异失败
	if (status === 1) {
		return 'text-text-brand web:bg-function-brand-light1-background'
	} else if (status === 2) {
		return 'text-text-success web:bg-function-buy-light-background'
	} else if (status === 3) {
		return 'text-text-error web:bg-function-sell-light-background'
	} else {
		return 'text-text-primary'
	}
}
const feeAmount = computed(() => state.feeInfo.defaultFee)
const currencyInfo = computed(() => state.currencyInfo)
const hotCoinList = computed(() => {
	const sublist = ['TOK', 'BTC', 'USDT', 'ETH', 'USDC']
	const coinList = appStore.publicInfo.market?.coinList || {}
	const coins = Object.values(coinList).filter((item: any) => sublist.includes(item.name))
	// 按 sublist 的顺序排序(TOK排第一)
	return coins.sort((a: any, b: any) => sublist.indexOf(a.name) - sublist.indexOf(b.name))
})

const receiveAmount = computed(() => {
	if (Number(state.amount)) {
		const amount = Number(state.amount) - Number(feeAmount.value)
		if (amount < 0) {
			return 0
		} else {
			const intPart = amount.toString().split('.')[0]
			const decimalPart = amount.toString().split('.')[1]
			let amountStr = intPart
			if (decimalPart) {
				const cal_decimal = decimalPart.slice(0, 8)
				amountStr = `${intPart}.${cal_decimal}`
			}
			return Number(amountStr)
		}
	} else {
		return 0
	}
})

const handleAmountMax = () => {
	if (!currencyInfo.value.normal_balance) return
	state.amount = parseFloat(fixFn(currencyInfo.value.normal_balance, 8)).toString()
	onAmountInput(parseFloat(fixFn(currencyInfo.value.normal_balance, 8))) // 触发验证 amountError
}
const maxAmount = computed(() => {
	const balance = isNaN(Number(state.currencyInfo.normal_balance))
		? 0
		: Number(state.currencyInfo.normal_balance)
	const withdrawBalance = isNaN(Number(state.feeInfo.withdraw_max_day_balance))
		? 0
		: Number(state.feeInfo.withdraw_max_day_balance)
	return Math.min(balance, withdrawBalance)
})
const onAmountInput = (amount: number) => {
	if (isNaN(amount)) {
		state.amountError = t(`c2c.text97`)
	} else if (amount > maxAmount.value) {
		state.amountError = t(`pay.text46`)
	} else if (amount < Number(state.feeInfo.withdraw_min)) {
		// 如果输入框为空则不提示
		if (!amount) return (state.amountError = '')
		state.amountError = t('pay.text130')
	} else if (amount == 0) {
		state.amountError = t('pay.text67')
	} else {
		state.amountError = ''
	}
}

const handleSelectCoin = (item: any) => {
	state.symbol = item.name
	getNetWork(item.name)
	handleGetFeeInfo()
	state.currencyInfo =
		assetsStore.spotCoinsList.find((item) => item.coinName === state.symbol) || {}
	depositStep.value = 2
}
const handleSymbolSelect = async (symbols: any) => {
	getNetWork(symbols.coinSymbol)
	handleGetFeeInfo()
	state.currencyInfo =
		assetsStore.spotCoinsList.find((item) => item.coinName === state.symbol) || {}
	depositStep.value = 2
	state.amount = ''
	state.amountError = ''
	state.mainnet = ''
	state.address = ''
}
//在币种选择后，assetsStore.spotCoinsList数组获取到后，触发
watch(
	() => assetsStore.spotCoinsList,
	() => {
		state.currencyInfo =
			assetsStore.spotCoinsList.find((item) => item.coinName === state.symbol) || {}
	},
	{ deep: true }
)

// 提币地址与网络校验
let isNetwork = ref(false)
let inputRef = ref(false)
// 监听提币地址输入框和网络下拉框
watch(
	[() => state.address, () => state.mainnet],
	([newAddress, newMainnet], [oldAddress, oldMainnet]) => {
		// 如果有某一个值发生变化，则去判断这个地址是属于哪个网络
		if (newAddress !== oldAddress || newMainnet !== oldMainnet) {
			// 判断提币地址是属于哪个网络
			if (detectNetwork(state.address, state.mainnet)?.network === state.mainnet) {
				isNetwork.value = false
			} else {
				nextTick(() => {
					inputRef.value?.focus?.()
				})
				isNetwork.value = true
			}
		}
	}
)

interface NetWorkItem {
	name: string // 网络
	newSymbol: string // 币对
	defaultFee: string // 手续费
}

const netWorkList = ref<NetWorkItem[]>([])

const getNetWork = async (symbol: string) => {
	const networkResult = await getRechargeNetWork({ symbol: symbol || 'USDT' })
	const resultList: NetWorkItem[] = []

	const newSymbol = symbol || 'USDT'

	for (const name of networkResult) {
		const feeInfo = await handleNetworkSelect(name)
		resultList.push({
			name,
			newSymbol,
			...feeInfo
		})
	}

	netWorkList.value = resultList
}
// 选择网络
const handleNetworkSelect = async (network: any) => {
	const feeInfo = await getFeeInfo({ symbol: state.symbol, mainnet: network })
	state.feeInfo = feeInfo
	return feeInfo
	// const result = await getChargeAddress({
	// 	symbol: state.symbol || 'USDT',
	// 	mainnet: network
	// })
	// if (result) {
	// 	state.coinRechargeInfo = result
	// }
}
// watch(() => state.symbol, (val) => {
// 	// handleNetworkSelect(state.symbol)
// })
watch([() => state.address, () => state.mainnet], () => {
	if (state.address == '') {
		state.amount = ''
		state.amountError = ''
	}
	if (state.address && state.mainnet) {
		depositStep.value = 3
	}
})
const handleGetFeeInfo = async () => {
	const feeInfo = await getFeeInfo({ symbol: state.symbol || 'USDT' })
	state.feeInfo = feeInfo
}
const checkoutKYCLimit = async () => {
	const params = {
		symbol: state.symbol,
		addressId: state.memo ? state.address + '_' + state.memo : state.address,
		amount: Number(state.amount),
		mainnet: state.mainnet,
		memo: state.memo
	}
	const result = await checkoutPreWithdraw(params)
	return result
}
// const isKyc1 = computed(() => {
// 	return (
// 		userStore.kycInfo?.kycStatus !== IdentityAuditStatus_Enum.REVIEWFAILURE ||
// 		userStore.kycInfo?.authStatus === IdentityAuditStatus_Enum.REVIEWING
// 	)
// })
const submitWithdraw = async () => {
	//
	// if ([isEmailAuth.value, isPhoneAuth.value, isGoogleAuth.value].filter((i) => i).length < 2) {
	// 	notice.error(t(`pay.text47`))
	// 	return
	// }
	// if (!isKyc1.value && state.symbol === 'USDT') {
	// 	try {
	// 		await checkoutKYCLimit()
	// 		showRisk.value = true
	// 	} catch (error) {
	// 		showAuth.value = true
	// 	}
	// } else if (!isKyc1.value) {
	// 	showAuth.value = true
	// } else {
	showRisk.value = true
	// }
}
const sendCodeCallback = async (result: any) => {
	const { email, phone, google } = result
	if ([email, phone, google].filter((item) => item).length < 2) {
		notice.error(t(`pay.text48`))
		return
	}

	const params = {
		symbol: state.symbol,
		addressId: state.memo ? state.address + '_' + state.memo : state.address,
		amount: Number(state.amount),
		smsAuthCode: phone,
		googleCode: google,
		emailCode: email,
		mainnet: state.mainnet
	}
	try {
		resultInfo.value = await doWithdrawCash(params)
		state.withdrawCaseVerify = false
		state.withdrawToResultShow = true
	} catch (error: any) {
		state.verifyError = error?.msg as string
	}
	withdrawPopupRef.value?.resetForm()
}
const resultInfo = ref({})
const withdrawToConfirm = async () => {
	state.withdrawToConfirmShow = false
	state.withdrawCaseVerify = true
}
const getWithdrawHistory = async () => {
	const list = await getHistoryRecordList({
		coinSymbol: '',
		transactionScene: 'withdraw',
		status: '',
		page: 1,
		pageSize: 3
	})
	tableInfo.value.data = list.financeList
}
// 二次确认
const onToConfirmClose = () => {
	state.withdrawToConfirmShow = false
}
const onToResultClose = () => {
	// state.withdrawToResultShow = false
	return
}
const onToResultConfirm = () => {
	router.back()
}

const linkToOrder = () => {
	router.push('/my/my-order/wallet-history-record')
}
watch(
	() => route.query,
	() => {
		if (route.query.coinName) {
			handleSymbolSelect({ coinSymbol: route.query.coinName })
		}
	}
)
watch(
	() => locale.value,
	() => getWithdrawHistory()
)
const transferSuccess = async () => {
	await assetsStore.GetSpot()
	state.currencyInfo = assetsStore.spotCoinsList.find((item) => item.coinName === state.symbol)
}
watch(
	() => currencyInfo.value.normal_balance,
	() => {
		if (
			currencyInfo.value.normal_balance &&
			Number(currencyInfo.value.normal_balance) < state.amount
		) {
			state.amountError = t(`pay.text46`)
		}
	}
)
onMounted(async () => {
	await assetsStore.GetSpot()
	await getWithdrawHistory()
	if (route.query.coinName) {
		state.symbol = String(route.query?.coinName)
		handleSymbolSelect({ coinSymbol: route.query.coinName })
	}
})
</script>
