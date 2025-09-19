<template>
	<div
		:class="registerStore.isKolInvited ? 'kol-header' : 'bg-background-primary'"
		class="h-[64px] px-6 py-3 items-center justify-between text-text-primary web:!min-w-[1200px] hidden web:flex fixed top-0 z-50 w-full">
		<div class="flex h-full items-center flex-1">
			<router-link
				class="ml-1.5"
				:class="registerStore.isKolInvited ? '' : 'cursor-pointer'"
				:to="getToHomePath()">
				<img :src="theme.value === 'dark' ? LogoWhite : LogoBlack" alt="" class="h-[32px]" />
			</router-link>
			<div v-if="registerStore.isKolInvited" class="flex items-center">
				<svg
					v-if="registerStore.kolName"
					xmlns="http://www.w3.org/2000/svg"
					class="mx-3"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none">
					<g clip-path="url(#clip0_36304_25021)">
						<path
							d="M12 10.5558L17.0558 5.5L18.5 6.94422L13.4442 12L18.5 17.0558L17.0558 18.5L12 13.4442L6.94422 18.5L5.5 17.0558L10.5558 12L5.5 6.94422L6.94422 5.5L12 10.5558Z"
							fill="#FFE5A6" />
					</g>
					<defs>
						<clipPath id="clip0_36304_25021">
							<rect width="24" height="24" fill="white" />
						</clipPath>
					</defs>
				</svg>
				<h5 class="text-style-h-5-700 text-[#FFE5A6]">
					{{ registerStore.kolName }}
				</h5>
			</div>
			<div v-else class="flex h-full items-center ml-8">
				<template v-for="(menu, i) in alterWebMenu" :key="i">
					<!-- 标准合约菜单 -->
					<!-- v-model:show="isSCPopoverVisible" -->
					<n-popover
						v-if="menu.path === '/stFuture/:symbol'"
						placement="bottom-start"
						trigger="hover"
						class="!rounded-[12px] border border-border-subtle !bg-background-menu !mt-4 overflow-hidden shadow-menu"
						:class="isSCPopoverVisible ? '!p-4' : '!p-0'"
						arrow-wrapper-class="hidden"
						display-directive="show"
						@update:show="(show: boolean) => (menu.curShow = show)">
						<template #trigger>
							<router-link
								@mouseover="isSCPopoverVisible = true"
								:to="getMenuPath(menu)"
								:class="menu.curShow ? '' : ''"
								class="ml-2 py-2 px-3 relative flex h-full items-center cursor-pointer text-style-body2-500 hover:bg-background-tertiary rounded-full">
								{{ menu.title }}
								<div v-if="menu.children?.length">
									<!-- <base-icon
										v-if="menu.curShow"
										:size="16"
										name="header/header-up-icon"></base-icon>
									<base-icon
										class="text-text-primary"
										v-if="!menu.curShow"
										:size="16"
										name="header/header-down-icon"></base-icon> -->
								</div>
							</router-link>
						</template>
						<div class="relative">
							<Cascader
								v-if="isSCPopoverVisible"
								@change-popupVisible="(event) => handlePopupVisible(event, menu)" />
						</div>
					</n-popover>
					<!-- 更多 -->
					<n-popover
						v-else-if="menu.path === '/more'"
						placement="bottom-start"
						trigger="hover"
						display-directive="show"
						class="w-[300px] !rounded-[12px] border border-border-subtle !bg-background-menu !p-4 !mt-4 overflow-hidden shadow-menu"
						arrow-wrapper-class="hidden"
						@update:show="(show: boolean) => (menu.curShow = show)">
						<template #trigger>
							<router-link
								:to="getMenuPath(menu)"
								:class="menu.curShow ? '' : ''"
								class="ml-2 py-2 px-3 relative flex h-full items-center cursor-pointer text-style-body2-500 hover:text-text-primary hover:bg-background-tertiary rounded-full">
								{{ t('pay.text34') }}
								<!-- <base-icon v-if="menu.curShow" :size="16" name="header/header-up-icon"></base-icon>
								<base-icon
									class="text-text-primary"
									v-if="!menu.curShow"
									:size="16"
									name="header/header-down-icon"></base-icon> -->
							</router-link>
						</template>
						<OutLink
							:to="item.disabled ? '#' : item.path"
							@click="() => handleMenuSelect(item)"
							:class="[
								item.disabled ? '!text-text-disabled !cursor-not-allowed' : '',
								index === menu.children?.length - 1 ? '' : 'mb-3',
								item.hide ? '!mb-0' : 'p-2'
							]"
							class="rounded-[8px] cursor-pointer items-start flex hover:bg-background-tertiary w-full"
							:key="item.path"
							:target="item.path?.startsWith('http') ? '_blank' : '_self'"
							v-for="(item, index) in menu.children">
							<template v-if="!item.hide">
								<div v-if="item.svgIcon" class="mr-2" :class="item.disabled ? 'opacity-40' : ''">
									<component :is="item.svgIcon" />
								</div>
								<div v-else-if="item.icon" class="mr-2">
									<base-icon
										:class="item.disabled ? '!text-text-disabled' : ''"
										class="text-text-primary"
										:size="24"
										:name="item.icon"></base-icon>
								</div>
								<div :class="item.path === '/invite' ? 'mt-[-8px]' : ''">
									<div class="flex items-center">
										<div
											:class="item.disabled ? '!text-text-disabled' : ''"
											class="text-style-medium-500 text-text-primary">
											{{ item.title }}
										</div>
										<img v-if="item.isHot" class="w-[16px] mt-[-4px]" src="@/assets/img/hot.gif" />
										<base-icon v-if="item.isNew" class="ml-1" :size="32" name="new" />
									</div>
									<div
										class="text-style-small-400 text-text-tertiary"
										:class="item.disabled ? '!text-text-disabled' : ''">
										{{ item.des }}
									</div>
								</div>
							</template>
						</OutLink>
					</n-popover>
					<!-- 买币 -->
					<n-popover
						v-else-if="menu.path === '/buy-coin'"
						display-directive="show"
						placement="bottom-start"
						trigger="hover"
						class="w-[300px] !rounded-[12px] border border-border-subtle !bg-background-menu !p-4 !mt-4 overflow-hidden shadow-menu"
						arrow-wrapper-class="hidden"
						@update:show="(show: boolean) => (menu.curShow = show)">
						<template #trigger>
							<router-link
								:to="getMenuPath(menu)"
								:class="menu.curShow ? '' : ''"
								class="py-2 px-3 relative flex h-full items-center cursor-pointer text-style-body2-500 hover:text-text-primary hover:bg-background-tertiary rounded-full">
								{{ menu.title }}
								<!-- <base-icon v-if="menu.curShow" :size="16" name="header/header-up-icon"></base-icon>
								<base-icon
									class="text-text-primary"
									v-if="!menu.curShow"
									:size="16"
									name="header/header-down-icon"></base-icon> -->
							</router-link>
						</template>
						<router-link
							:to="item.disabled ? '#' : item.path"
							@click="() => handleMenuSelect(item)"
							:class="item.disabled ? '!text-text-disabled !cursor-not-allowed' : ''"
							class="p-2 rounded-[8px] cursor-pointer items-start flex hover:bg-background-tertiary w-full"
							:key="item.path"
							v-for="item in menu.children">
							<div v-if="item.svgIcon" class="mr-2 text-text-primary">
								<component :is="item.svgIcon" />
							</div>
							<div v-else-if="item.icon" class="mr-2">
								<base-icon
									:class="item.disabled ? '!text-text-disabled' : ''"
									class="text-text-primary"
									:size="24"
									:name="item.icon"></base-icon>
							</div>
							<div>
								<div
									:class="item.disabled ? '!text-text-disabled' : ''"
									class="text-style-medium-500 text-text-primary">
									{{ item.title }}
								</div>
								<div
									class="text-style-small-400 text-text-tertiary"
									:class="item.disabled ? '!text-text-disabled' : ''">
									{{ item.des }}
								</div>
							</div>
						</router-link>
					</n-popover>
					<!-- 跟单 -->
					<router-link
						v-else-if="menu.path === '/copy-trade'"
						:to="getMenuPath(menu)"
						:class="menu.curShow ? '' : ''"
						class="ml-2 py-2 px-3 relative flex h-full items-center cursor-pointer text-style-body2-500 hover:text-text-primary hover:bg-background-tertiary rounded-full">
						<img v-if="menu.icon" class="h-[24px] w-[24px] mb-1 mr-1" :src="menu.icon" alt="" />
						{{ menu.title }}
					</router-link>

					<n-popover
						v-else-if="menu.path === '/community'"
						placement="bottom-start"
						trigger="hover"
						display-directive="show"
						class="!rounded-[12px] !p-4 border border-border-subtle !bg-background-menu !mt-4 overflow-hidden shadow-menu"
						arrow-wrapper-class="hidden">
						<template #trigger>
							<div
								class="ml-2 py-2 px-3 relative flex h-full items-center cursor-pointer text-style-body2-500 hover:text-text-primary hover:bg-background-tertiary rounded-full">
								{{ menu.title }}
							</div>
						</template>
						<div
							class="flex justify-between text-text-primary"
							:class="userStore.isLogin ? 'w-[300px]' : 'w-[584px]'">
							<div class="flex-1">
								<!-- <router-link
									to="/community/index"
									class="cursor-pointer p-2 hover:bg-background-tertiary rounded-[8px] mb-3 flex items-start">
									<div class="w-[20px] mr-2">
										<InsightsIcon />
									</div>
									<div>
										<div class="text-style-meidum-500">{{ t('home.text13') }}</div>
										<div class="text-style-small-400 text-text-tertiary">
											{{ t('other.text84') }}
										</div>
									</div>
								</router-link> -->
								<router-link
									class="p-2 flex items-center justify-between cursor-pointer"
									to="/community/topics">
									<div class="text-style-medium-700">{{ t('community.text31') }}</div>
									<base-icon name="arrow" :size="16" />
								</router-link>
								<router-link
									v-for="(item, index) in topics.slice(0, 5)"
									:key="index"
									class="p-2 block rounded-[12px] mt-2 cursor-pointer"
									:class="'bg-topic' + (index + 1)"
									:to="'/community/topic-detail/' + item.name">
									<div class="flex items-center w-full justify-between">
										<div class="flex">
											<div class="w-[20px] h-[18px]" v-if="[0, 1, 2].includes(index)">
												<template v-if="theme.value === 'light'">
													<img
														v-if="index === 0"
														class="w-[20px]"
														src="@/assets/img/header/topic-light-1.png" />
													<img
														v-if="index === 1"
														class="w-[20px]"
														src="@/assets/img/header/topic-light-2.png" />
													<img
														v-if="index === 2"
														class="w-[20px]"
														src="@/assets/img/header/topic-light-3.png" />
												</template>
												<template v-else>
													<img
														v-if="index === 0"
														class="w-[20px]"
														src="@/assets/img/header/topic-dark-1.png" />
													<img
														v-if="index === 1"
														class="w-[20px]"
														src="@/assets/img/header/topic-dark-2.png" />
													<img
														v-if="index === 2"
														class="w-[20px]"
														src="@/assets/img/header/topic-dark-3.png" />
												</template>
											</div>
											<div
												v-else
												class="w-[20px] h-[18px] leading-[18px] text-center text-text-tertiary">
												<div class="text-style-medium-700">{{ index + 1 }}</div>
											</div>
											<div class="text-style-medium-500 ml-2.5 mr-0.5">#</div>
											<div class="w-[150px] truncate text-style-small-500 py-0.5">
												{{ item.name }}
											</div>
										</div>
										<div class="text-style-small-400 text-text-tertiary justify-self-end">
											{{ formatNumUnit(item.pageViewNum, 1) }}
										</div>
									</div>
								</router-link>
							</div>
							<div
								v-if="!userStore.isLogin"
								class="ml-4 flex-1 p-3 border border-border-subtle rounded-[12px]">
								<div class="">
									<div class="text-style-medium-700 mt-3">{{ t('community.text38') }}</div>
								</div>
								<div class="py-3">
									<div class="flex items-start mb-2">
										<base-icon name="header/community-icon1" :size="20" />
										<div class="text-style-small-400 ml-2">{{ t('community.text39') }}</div>
									</div>
									<div class="flex items-start mb-2">
										<base-icon name="header/community-icon2" :size="20" />
										<div class="text-style-small-400 ml-2">{{ t('community.text41') }}</div>
									</div>
									<div class="flex items-start">
										<base-icon name="header/community-icon3" :size="20" />
										<div class="text-style-small-400 ml-2">{{ t('community.text42') }}</div>
									</div>
								</div>
								<div>
									<base-button type="primary" class="w-full">
										<router-link
											to="/register"
											class="w-full h-full flex items-center justify-center">
											{{ t('futures.txt59') }}
										</router-link>
									</base-button>

									<base-button class="w-full mt-2" @click="$router.push('/login')">
										<router-link to="/login" class="w-full h-full flex items-center justify-center">
											{{ t('futures.txt60') }}
										</router-link>
									</base-button>
								</div>
							</div>
						</div>
					</n-popover>
					<n-popover
						v-else-if="menu.path === '/futures/:symbol'"
						placement="bottom-start"
						trigger="hover"
						display-directive="show"
						class="!rounded-[12px] !p-4 !pr-2 border border-border-subtle !bg-background-menu !mt-4 overflow-hidden shadow-menu"
						arrow-wrapper-class="hidden">
						<template #trigger>
							<div
								@click="router.push('/futures/BTC-USDT')"
								class="ml-2 py-2 px-3 relative flex h-full items-center cursor-pointer text-style-body2-500 hover:text-text-primary hover:bg-background-tertiary rounded-full">
								{{ menu.title }}
							</div>
						</template>
						<div class="w-[300px] text-text-primary">
							<base-input
								class="!w-full"
								:placeholder="t('sfutures.text154')"
								v-model="futureSearchText"></base-input>
							<div class="tabs flex items-center py-2">
								<div
									v-for="(item, index) in searchTabs"
									:key="index"
									class="text-style-small-500 py-1 px-2.5 cursor-pointer"
									:class="[
										futureActiveTab === item.id
											? 'bg-background-tertiary rounded-full text-text-primary'
											: 'text-text-tertiary'
									]"
									@click="changeFutureSearchTab(item.id)">
									{{ item.label }}
								</div>
							</div>
							<div
								class="flex items-center scrollHidden overflow-x-auto gap-2 w-full min-w-0 rounded-lg mt-4"
								style="max-width: 100vw"
								v-if="marketStore.symbolBlocks.length">
								<div
									v-for="item in marketStore.symbolBlocks"
									:key="item.id"
									@click="marketStore.handleSymbolBlock(item)"
									class="flex items-center text-style-small-500 text-text-tertiary py-[6px] px-[10px] rounded-full cursor-pointer web:hover:bg-background-disabled whitespace-nowrap"
									:class="item.code === marketStore.pannelActice ? 'bg-background-disabled ' : ''">
									<base-icon
										v-if="item.isHot"
										name="common/hot"
										:size="16"
										class="mr-1"></base-icon>
									{{ item.code === 'All' ? t('spot.text40') : item.name }}
								</div>
							</div>
							<div class="h-[312px] overflow-y-auto">
								<div v-if="perpContractList.length">
									<router-link
										class="flex items-center py-2 px-2.5 hover:bg-background-tertiary cursor-pointer rounded-[4px]"
										v-for="item in sortPerpContractList(perpContractList)"
										:key="item.name"
										:to="`/futures/${item.base}-${item.quote}`">
										<div class="h-6 !w-6 mr-2">
											<SymbolIcon :symbol="item.base" />
										</div>
										<div class="flex-1">
											<div class="flex items-center justify-between text-text-primary">
												<div class="flex items-center">
													<div class="text-style-small-500 mr-0.5">{{ item.symbol }}</div>
													<div
														class="text-style-small-400 text-text-cue bg-secondary px-0.5 rounded-[2px]">
														{{ t(`sfutures.text31`) }}
													</div>
												</div>
												<div class="text-style-small-400">{{ item.close }}</div>
											</div>
											<div class="flex justify-between">
												<div class="text-style-small-400 text-text-tertiary truncate max-w-[120px]">
													{{ item.coinAlias || '--' }}
												</div>
												<div
													class="text-style-small-400"
													:class="item.rose >= 0 ? 'text-function-buy' : 'text-function-sell'">
													{{ item.rose !== undefined ? `${fixdRose(item.rose)}%` : '--' }}
												</div>
											</div>
										</div>
									</router-link>
								</div>
								<div
									v-else-if="
										!perpContractList.length &&
										futureActiveTab === 2 &&
										!futureSearchText &&
										marketStore.pannelActice === 'All'
									"
									class="flex min-h-[200px] items-center justify-center">
									<Lottie-icon :size="20" />
								</div>
								<div v-else>
									<empty :class="userStore.isLogin ? '' : '!py-10'" type="1" />
								</div>
								<div
									class="pt-5 flex items-center justify-center"
									v-if="!userStore.isLogin && futureActiveTab === 1">
									<a
										href="javascript:;"
										class="text-style-medium-500 text-link-default"
										@click="toLogin">
										{{ t(`home.text15`) }}
									</a>
									<span class="mx-1">{{ t('invite.text169') }}</span>
									<a
										href="javascript:;"
										class="text-style-medium-500 text-link-default"
										@click="toRegister">
										{{ t(`home.text16`) }}
									</a>
								</div>
							</div>
						</div>
					</n-popover>
					<n-popover
						v-else-if="!menu.hide"
						trigger="hover"
						:class="
							menu.children?.length
								? '!rounded-[12px] border border-border-subtle !bg-background-menu !p-4 !mt-4 overflow-hidden shadow-menu max-w-[300px]'
								: '!p-0'
						"
						display-directive="show"
						arrow-wrapper-class="hidden"
						placement="bottom-start"
						@update:show="(show: boolean) => (menu.curShow = show)">
						<template #trigger>
							<router-link
								:to="getMenuPath(menu)"
								:class="menu.curShow ? '' : ''"
								class="ml-2 py-2 px-3 relative flex h-full items-center cursor-pointer text-style-body2-500 hover:text-text-primary hover:bg-background-tertiary rounded-full">
								<img v-if="menu.icon" class="h-[24px] w-[24px] mb-1 mr-1" :src="menu.icon" alt="" />
								{{ menu.title }}
								<div v-if="menu.children?.length">
									<!-- <base-icon
										v-if="menu.curShow"
										:size="16"
										name="header/header-up-icon"></base-icon>
									<base-icon
										class="text-text-primary"
										v-if="!menu.curShow"
										:size="16"
										name="header/header-down-icon"></base-icon> -->
								</div>
							</router-link>
						</template>
						<template v-if="menu.children?.length">
							<router-link
								:to="item.disabled ? '#' : item.path"
								@click="handleMenuSelect(item)"
								class="p-2 rounded-[8px] cursor-pointer items-start flex hover:bg-background-tertiary w-full"
								:class="[
									item.disabled ? '!cursor-not-allowed' : '',
									index === menu.children?.length - 1 ? '' : ' mb-3'
								]"
								:key="item.path"
								v-for="(item, index) in menu.children">
								<template v-if="!item.hide">
									<div v-if="item.svgIcon" class="mr-2" :class="item.disabled ? 'opacity-40' : ''">
										<component :is="item.svgIcon" />
									</div>
									<div v-else-if="item.icon" class="mr-2">
										<base-icon
											v-if="menu.curShow"
											class="text-text-primary"
											:class="item.disabled ? '!text-text-disabled !cursor-not-allowed' : ''"
											:size="24"
											:name="item.icon"></base-icon>
									</div>
									<div>
										<div class="flex items-center">
											<div
												class="text-style-medium-500 text-text-primary"
												:class="item.disabled ? '!text-text-disabled' : ''">
												{{ item.disabled ? item.disableTitle : item.title }}
											</div>
											<div class="relative ml-1" v-if="item.isNew">
												<NewIcon />
											</div>
										</div>
										<div
											class="text-style-small-400 text-text-tertiary"
											:class="item.disabled ? '!text-text-disabled' : ''">
											{{ item.des }}
										</div>
									</div>
								</template>
							</router-link>
							<div
								class="text-text-primary bg-background-tertiary rounded-[8px] p-4 mt-3"
								v-if="menu.path === '/market'">
								<div class="relative w-[140px] mx-auto">
									<div class="flex items-center justify-center">
										<FearIcon />
									</div>
									<h3
										class="absolute bottom-[12px] left-0 right-0 text-style-h-3-700 w-full text-center">
										{{ fearValue }}
									</h3>
									<div
										class="absolute bottom-[10px] left-0 w-[70px] h-[14px] origin-right"
										:style="{ transform: `rotate(${(fearValue * 180) / 100 || 0}deg)` }">
										<div
											class="ml-[11px] w-[14px] h-[14px] rounded-[7px] bg-background-inverse-primary border-[3px] border-background-primary"></div>
									</div>
								</div>
								<div class="text-center text-style-small-400 text-text-tertiary">
									{{ t('other.text17') }}
								</div>
							</div>
						</template>
					</n-popover>
				</template>
			</div>
		</div>
		<div class="flex h-full items-center ml-10 ph:hidden pd:hidden">
			<!-- <div>
				<tok-index></tok-index>
			</div> -->
			<div
				v-if="!userStore.isLogin && !registerStore.isKolInvited"
				class="h-full flex items-center">
				<div
					class="text-style-medium-500 mx-2 px-4 py-2.5 cursor-pointer rounded-full hover:bg-background-tertiary"
					@click="toLogin">
					{{ t(`home.text15`) }}
				</div>
				<div
					class="mr-2 text-style-medium-500 text-text-inverse-primary bg-background-inverse-primary px-4 py-2.5 rounded-full text-black cursor-pointer"
					@click="toRegister">
					{{ t(`home.text16`) }}
				</div>
			</div>
			<div
				class="h-full flex items-center"
				:class="!userStore.isLogin ? 'mr-2' : ''"
				v-if="!registerStore.isKolInvited">
				<n-popover
					placement="bottom-end"
					trigger="hover"
					class="!rounded-[12px] border border-border-subtle !bg-background-menu !p-0 !mt-4 shadow-menu"
					:show="state.searchPopoverShow"
					@update:show="(show: boolean) => (state.searchPopoverShow = show)"
					arrow-wrapper-class="hidden">
					<template #trigger>
						<div
							class="p-2 rounded-full hover:bg-background-tertiary flex items-center"
							@click="searchOutsideClick">
							<base-icon
								:size="24"
								name="search"
								:class="
									state.searchPopoverShow ? 'text-link-primary' : 'text-text-primary'
								"></base-icon>
						</div>
					</template>
					<div class="cursor-pointer w-[400px] !bg-background-menu rounded-[12px]">
						<div class="flex justify-between items-center p-4">
							<base-input
								@update:focus="handleSearchInputFocus"
								class="flex-1"
								:needFocus="true"
								:inputClass="'!bg-background-menu'"
								:showPwd="false"
								:placeholder="searchInputPl"
								@update:model-value="searchInput"
								v-model="state.searchInValue"
								@keyup.enter.stop="onSearch(state.searchInValue, false, 'enter')"></base-input>
							<span
								@click="cancelSearch"
								class="ml-3 text-style-medium-500 text-link-default cursor-pointer">
								{{ t('pay.text7') }}
							</span>
						</div>
						<div class="h-[540px] overflow-x-hidden overflow-y-auto no-scrollbar">
							<SearchHistory
								v-if="state.searchStep === 'before' && !searchStore.refreshing"
								@update:on-search="onSearch"></SearchHistory>
							<HotSearch
								v-if="state.searchStep === 'before' && !searchStore.refreshing"></HotSearch>
							<HotCopy v-if="state.searchStep === 'before' && !searchStore.refreshing"></HotCopy>
							<SearchPrefix
								v-if="
									(state.searchStep === 'search' || state.searchStep === 'prefix') &&
									mathRoute(searchText).length
								"
								:value="searchText"
								:searchFunction="mathRoute(searchText)"
								@update:handleFetch="onPrefix"></SearchPrefix>
							<SearchResult
								v-if="state.searchStep === 'result'"
								:search-result="searchData"></SearchResult>
							<div
								v-if="searchStore.refreshing && state.searchStep !== 'result'"
								class="w-full h-full flex items-center justify-center">
								<LottieIcon />
							</div>
						</div>
					</div>
				</n-popover>
			</div>
			<!-- 钱包 -->
			<div v-if="userStore.isLogin" class="flex h-full ml-2 items-center">
				<div class="flex h-full">
					<n-popover
						placement="bottom-end"
						:key="i"
						v-for="(menu, i) in state.traderMenus"
						trigger="hover"
						class="w-[300px] !rounded-[12px] border border-border-subtle !bg-background-menu !p-4 !mt-4 overflow-hidden shadow-menu"
						arrow-wrapper-class="hidden"
						@update:show="(show: boolean) => (menu.curShow = show)">
						<template #trigger>
							<div
								class="p-2 mr-2 hover:bg-background-tertiary rounded-full relative flex items-center cursor-pointer">
								<base-icon :size="24" :name="'header/wallet-overview-icon-pure'"></base-icon>
							</div>
						</template>
						<router-link
							:to="item.disabled ? '#' : item.path"
							@click="handleMenuSelect(item)"
							class="p-2 rounded-[8px] items-center cursor-pointer hover:bg-background-tertiary flex mb-3"
							:key="item.path"
							v-for="item in menu.children">
							<div class="mr-2">
								<div v-if="item.svgIcon" class="w-5 h-5">
									<component :is="item.svgIcon" />
								</div>
								<base-icon
									class="text-text-primary"
									v-else-if="menu.curShow && item.icon"
									:size="20"
									:name="item.icon"></base-icon>
								<img
									v-else-if="item.isImg"
									:src="theme.value == 'dark' ? otc_account_icon_light : otc_account_icon_dark"
									width="20px"
									alt="" />
							</div>
							<div>
								<div class="text-style-medium-500 text-text-primary">{{ item.title }}</div>
							</div>
						</router-link>
					</n-popover>
				</div>
				<!-- 个人中心 -->
				<div class="h-full">
					<n-popover
						placement="bottom-end"
						trigger="hover"
						@update:show="(show: boolean) => (state.traderInfoDropdownShow = show)"
						class="w-[300px] !rounded-[12px] border border-border-subtle !bg-background-menu !p-4 !mt-4 overflow-hidden shadow-menu"
						arrow-wrapper-class="hidden">
						<template #trigger>
							<div class="flex p-2 mr-2 rounded-full hover:bg-background-tertiary items-center">
								<base-icon
									:size="24"
									:fill-class="
										state.traderInfoDropdownShow ? 'text-link-primary' : 'text-text-primary'
									"
									name="header/trader-avatar-icon-activate"></base-icon>
							</div>
						</template>
						<div class="cursor-pointer min-w-[220px]">
							<div class="flex p-3 rounded-[8px] border border-border-subtle mb-3">
								<div class="mr-3">
									<Avatar
										:avatar="userStore.traderInfo?.profilePictureUrl || DefaultAvatar"
										:avatar-size="48"
										class="!w-[48px]"
										:level-type="userStore.traderInfo?.levelType" />
								</div>
								<div>
									<div class="text-text-primary text-style-medium-2-700 overflow1Ellipsis">
										{{ userName || '--' }}
									</div>
									<div class="mt-1 flex items-center">
										<span class="text-text-tertiary text-style-small-400 mr-1">
											UID:{{ userStore.traderInfo?.id }}
										</span>
										<div class="cursor-pointer" @click="handleCopyUID">
											<base-icon
												:size="16"
												fill-class="hover:text-link-default text-text-primary"
												name="header/copy-trader-uid-icon"></base-icon>
										</div>
									</div>
								</div>
							</div>
							<!-- 概览 -->
							<div
								class="flex px-3 py-2 rounded-lg hover:bg-background-tertiary items-center mb-3"
								@click="handleToOverview">
								<div class="mr-2">
									<!-- <base-icon
										:size="20"
										name="header/trader-home-icon"
										class="text-text-primary"></base-icon> -->
									<img
										:src="theme.value == 'dark' ? trader_home_icon_light : trader_home_icon_dark"
										width="20px"
										alt="" />
								</div>
								<div class="text-text-primary text-style-medium-500">{{ t(`home.text26`) }}</div>
							</div>
							<!-- 账户 -->
							<div
								class="flex px-3 py-2 rounded-lg hover:bg-background-tertiary items-center mb-3"
								@click="handleToAccount">
								<div class="mr-2">
									<AccountIcon />
								</div>
								<div class="text-text-primary text-style-medium-500">{{ t(`home.text27`) }}</div>
							</div>
							<!-- 订单 -->
							<div
								class="flex px-3 py-2 rounded-lg hover:bg-background-tertiary items-center mb-3"
								@click="router.push('/my/my-order/futures')">
								<div class="mr-2">
									<!-- <base-icon
										:size="20"
										fill-class="hover:text-link-default text-text-primary"
										name="header/order-spot-icon"></base-icon> -->
									<img
										:src="theme.value == 'dark' ? order_spot_icon_light : order_spot_icon_dark"
										width="20px"
										alt="" />
								</div>
								<div class="text-text-primary text-style-medium-500">{{ t(`home.text17`) }}</div>
							</div>
							<!-- 邀请返佣 -->
							<div
								class="flex px-3 py-2 rounded-lg hover:bg-background-tertiary items-center mb-3"
								@click="handleToInvit">
								<div class="mr-2">
									<RebateIcon />
								</div>
								<div class="text-text-primary text-style-medium-500">{{ t(`my.text289`) }}</div>
							</div>
							<!-- 卡券 -->
							<div
								class="flex px-3 py-2 rounded-lg hover:bg-background-tertiary items-center mb-3"
								@click="handleToCoupon">
								<div class="mr-2">
									<base-icon
										:size="20"
										name="header/my-header-coupon-dark-icon"
										class="text-text-primary"></base-icon>
								</div>
								<div class="text-text-primary text-style-medium-500">{{ t(`my.coupon`) }}</div>
							</div>
							<!-- 设置 -->
							<div
								class="flex px-3 py-2 rounded-lg hover:bg-background-tertiary items-center mb-3"
								@click="router.push('/my/account-settings')">
								<div class="mr-2">
									<SettingIcon />
								</div>
								<div class="text-text-primary text-style-medium-500">{{ t(`my.text290`) }}</div>
							</div>
							<!-- 登出 -->
							<div
								class="flex px-3 py-2 rounded-lg hover:bg-background-tertiary items-center"
								@click="logout">
								<div class="mr-2">
									<ExitIcon />
								</div>
								<div class="text-text-primary text-style-medium-500">{{ t(`home.text28`) }}</div>
							</div>
						</div>
					</n-popover>
				</div>
			</div>
			<!-- 消息中心 -->
			<div class="flex h-full items-center">
				<n-popover
					v-if="userStore.isLogin"
					placement="bottom-end"
					trigger="hover"
					@update:show="(show: boolean) => (state.traderMessageAlarmShow = show)"
					class="!rounded-[12px] border border-border-subtle !bg-background-menu !p-0 !mt-4 shadow-menu"
					arrow-wrapper-class="hidden">
					<template #trigger>
						<div class="p-2 mr-2 rounded-full hover:bg-background-tertiary flex items-center">
							<div class="relative">
								<base-icon
									:size="24"
									:fill-class="
										state.traderMessageAlarmShow ? 'text-link-primary' : 'text-text-primary'
									"
									name="header/trader-message-alarm-icon"></base-icon>
								<div
									v-if="unread"
									class="w-[8px] h-[8px] rounded-md bg-function-sell absolute top-[4px] right-[2px]"></div>
							</div>
						</div>
					</template>
					<div class="cursor-pointer w-[400px]">
						<div class="justify-between px-4 py-3 flex items-center">
							<h6 class="text-text-primary text-style-h-6-700">{{ t(`home.text29`) }}</h6>
							<div
								class="text-text-tertiary flex h-full items-center"
								@click="handleToMessageCenter">
								<div class="text-style-medium-500 mr-1">{{ t(`home.text30`) }}</div>
								<div class="flex h-full items-center">
									<base-icon
										:size="16"
										fill-class="text-text-tertiary"
										name="message-center/message-to-detail-icon"></base-icon>
								</div>
							</div>
						</div>
						<div class="px-2 overflow-y-auto max-h-[300px] mb-2">
							<div
								class="p-2 rounded-[8px] hover:bg-background-tertiary text-text-primary mb-2.5"
								:key="i"
								v-for="(message, i) in state.tradeMessageAlarmList"
								@click="handleMessageDetail(message)">
								<div class="flex items-start">
									<div class="pt-[2px]">
										<base-icon :name="getType(message.tid).activateIcon" :size="20" />
									</div>
									<div class="ml-2 flex-1">
										<div class="flex items-center justify-between">
											<div class="text-style-body-500 mb-[2px]">
												{{ t(getType(message.tid).title) }}
											</div>
											<div
												v-if="message.unreadCount > 0"
												class="px-[3px] min-w-[16px] text-center h-[16px] rounded-[8px] leading-[16px] bg-link-default text-style-small-700 text-always-white">
												{{ message.unreadCount }}
											</div>
										</div>
										<div class="text-style-small-400 text-text-tertiary flex w-full">
											<div class="flex-1 line-clamp-1 w-full">{{ message.news }}</div>
											<div class="w-[50px] text-right">
												{{ dayjs(message.ctime).format('MM/DD') }}
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</n-popover>
			</div>
			<!-- 下载 -->
			<div class="flex h-full items-center" v-if="!registerStore.isKolInvited">
				<n-popover
					placement="bottom-end"
					trigger="hover"
					@update:show="(show: boolean) => (state.appDownloadShow = show)"
					class="!rounded-[12px] border border-border-subtle !bg-background-menu !p-0 !mt-4 shadow-menu"
					arrow-wrapper-class="hidden">
					<template #trigger>
						<div class="p-2 rounded-full hover:bg-background-tertiary mr-2 flex items-center">
							<base-icon
								:size="24"
								:fill-class="state.appDownloadShow ? 'text-link-primary' : 'text-text-primary'"
								name="header/header-app-download-icon"></base-icon>
						</div>
					</template>
					<div class="cursor-pointer p-4 w-200">
						<div class="text-text-primary text-style-medium-500 text-center">
							{{ t(`home.text31`) }}
						</div>
						<div
							class="mt-3 rounded-[8px] p-[11px] flex items-center justify-center"
							:style="{ background: '#fff' }">
							<qrcode-vue :value="state.appDownloadUrl" :size="140" level="H" />
						</div>
					</div>
				</n-popover>
			</div>
			<!-- 多语言 -->
			<div class="flex h-full items-center">
				<n-popover
					placement="bottom-end"
					trigger="hover"
					@update:show="(show: boolean) => (state.changeLangShow = show)"
					class="!rounded-[12px] border border-border-subtle !bg-background-menu !p-0 !mt-4 shadow-menu"
					arrow-wrapper-class="hidden"
					content-class="!bg-background-menu">
					<template #trigger>
						<div class="rounded-full p-2 hover:bg-background-tertiary flex items-center">
							<base-icon
								:size="24"
								:fill-class="state.changeLangShow ? 'text-link-primary' : 'text-text-primary'"
								name="header/change-lang-icon"></base-icon>
						</div>
					</template>
					<div class="flex justify-between w-[420px] py-4 px-2 bg-background-menu rounded-b-[12px]">
						<template v-if="showLangList?.length">
							<div class="flex-1 mr-4">
								<p class="text-style-medium-500 text-text-tips text-left mb-[10px]">
									{{ t(`home.text32`) }}
								</p>
								<base-input
									:search="false"
									width="164px"
									size="small"
									inputClass="!bg-background-secondary"
									:placeholder="$t(`sfutures.text154`)"
									@update:model-value="searchLangInput"
									v-model="state.searchLang"></base-input>
								<div class="h-[310px] overflow-y-auto overflow-x-hidden">
									<div
										@click="handleConfirmChangeLang(item)"
										v-for="(item, index) in showLangList"
										:key="index"
										class="flex items-center justify-between text-style-medium-500 text-text-primary rounded-[8px] hover:bg-background-tertiary w-[164px] h-[40px] py-[8px] px-2 cursor-pointer"
										:class="
											item.langKey === appStore.globalLan && !appStore.languageLoading
												? 'bg-background-tertiary'
												: ''
										">
										<span>{{ item.langName }}</span>
										<base-icon
											v-if="item.langKey === appStore.globalLan && !appStore.languageLoading"
											@click="handleDisplayChangeLangMenu"
											class="text-text-brand"
											fillClass="text-text-primary"
											:size="20"
											name="header/lang-selected-icon"></base-icon>
										<base-icon
											v-else-if="item.langKey === selectLang && appStore.languageLoading"
											@click="handleDisplayChangeLangMenu"
											class="text-text-brand animate-spin"
											fillClass="text-text-primary"
											:size="20"
											name="header/loading"></base-icon>
									</div>
								</div>
							</div>
						</template>
						<div v-else class="flex-1 mr-6">
							<div class="h-[360px] flex items-center justify-center">
								<LottieIcon :size="24" />
							</div>
						</div>
						<div class="flex-1" v-if="showCurrencyList?.length">
							<p class="text-style-medium-500 text-text-tips text-left mb-[10px]">
								{{ t(`home.text33`) }}
							</p>
							<base-input
								:search="false"
								width="164px"
								inputClass="!bg-background-secondary"
								size="small"
								:placeholder="$t(`sfutures.text154`)"
								@update:model-value="searchCurrencyInput"
								v-model="state.searchCurrency"></base-input>
							<div class="h-[310px] overflow-y-auto overflow-x-hidden">
								<div
									@click="handleChangeCurrency(item)"
									v-for="(item, index) in showCurrencyList"
									:key="index"
									class="flex items-center justify-between px-2 hover:bg-background-tertiary rounded-[8px] text-style-medium-500 text-text-primary w-[164px] h-[40px] py-[8px] cursor-pointer"
									:class="
										item.lang_coin === appStore.globalCurrencyInfo.lang_coin
											? 'bg-background-tertiary'
											: ''
									">
									<span>{{ item.displayText }}</span>
									<base-icon
										v-if="item.lang_coin === appStore.globalCurrencyInfo.lang_coin"
										@click="handleDisplayChangeLangMenu"
										class="text-text-brand"
										fillClass="text-text-primary"
										:size="20"
										name="header/lang-selected-icon"></base-icon>
								</div>
							</div>
						</div>
						<div v-else class="flex-1 mr-6">
							<div class="h-[360px] flex items-center justify-center">
								<LottieIcon :size="24" />
							</div>
						</div>
					</div>
				</n-popover>
			</div>
			<div class="flex h-full items-center" v-if="!registerStore.isKolInvited">
				<div
					class="h-full pl-4 flex items-center theme_box cursor-pointer"
					:class="route.path == '/' || route.path === '/download' ? '!cursor-not-allowed' : ''"
					@click="handleChangeTheme">
					<base-icon
						class="theme_icon_hover"
						:size="24"
						:name="theme.value === 'dark' ? 'header/moon-hover' : 'header/sun-hover'"
						:class="route.path == '/' ? '!cursor-not-allowed' : ''"></base-icon>
					<base-icon
						class="theme_icon"
						:size="24"
						:name="theme.value === 'dark' ? 'header/moon' : 'header/sun'"
						:class="route.path == '/' ? '!cursor-not-allowed' : ''"></base-icon>
				</div>
			</div>
		</div>
	</div>
	<div
		:style="{ backgroundImage: `url(${downloadBG})`, backgroundSize: 'contain' }"
		class="z-[1000] h-[64px] top-0 w-full fixed web:hidden pd:hidden items-center flex justify-between p-4 ph:hidden">
		<div><img class="h-[36px] object-contain" :src="downloadBGLogo" alt="" /></div>
		<div
			@click="handleDownloadApp"
			class="px-2.5 py-1.5 rounded text-style-medium-500 flex items-center bg-always-black">
			<div class="mr-1">
				<base-icon
					fill-class="text-always-white"
					:size="16"
					name="header/download-icon"></base-icon>
			</div>
			<div class="text-always-white">{{ t('my.text237') }}</div>
		</div>
	</div>
	<div
		class="h-[64px] web:mt-[64px] justify-between pl-[24px] pr-[8px] items-center bg-background-primary text-text-primary flex web:hidden">
		<div class="flex items-center" :class="registerStore.isKolInvited ? '' : 'cursor-pointer'">
			<router-link :to="getToHomePath()" class="cursor-pointer" v-if="showHead">
				<img :src="theme.value === 'dark' ? LogoWhite : LogoBlack" alt="" class="h-[32px]" />
			</router-link>
			<div v-if="registerStore.isKolInvited" class="flex items-center">
				<svg
					v-if="registerStore.kolName"
					xmlns="http://www.w3.org/2000/svg"
					class="mx-3"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none">
					<g clip-path="url(#clip0_36304_25021)">
						<path
							d="M12 10.5558L17.0558 5.5L18.5 6.94422L13.4442 12L18.5 17.0558L17.0558 18.5L12 13.4442L6.94422 18.5L5.5 17.0558L10.5558 12L5.5 6.94422L6.94422 5.5L12 10.5558Z"
							fill="#FFE5A6" />
					</g>
					<defs>
						<clipPath id="clip0_36304_25021">
							<rect width="24" height="24" fill="white" />
						</clipPath>
					</defs>
				</svg>
				<h5 class="text-style-h-5-700 max-w-[124px] truncate text-[#FFE5A6]">
					{{ registerStore.kolName }}
				</h5>
			</div>
		</div>
		<div
			class="flex items-center justify-between relative z-[440] h-full"
			v-if="!registerStore.isKolInvited">
			<template v-if="showHead">
				<base-icon
					@click="handleSearchMenu"
					name="header/header-search-icon"
					:size="24"
					class="text-text-primary mx-[8px] my-auto cursor-pointer"></base-icon>
				<!-- <div
					class="text-style-medium-500 mx-4 px-2.5 py-1.5 cursor-pointer"
					@click="router.push('/login')">
					{{ t(`home.text15`) }}
				</div> -->
				<div
					@click="toRegister"
					v-if="!userStore.isLogin && $route.path.indexOf('/register') === -1"
					class="px-2.5 rounded-full mx-[16px] text-style-medium-500 !text-xs py-1.5 bg-background-inverse-primary text-text-inverse-primary cursor-pointer">
					{{ t('home.text16') }}
				</div>
				<base-icon
					v-if="userStore.isLogin"
					@click="handleDisplayMycenter"
					class="text-text-primary mx-[8px] my-auto"
					:size="24"
					name="header/trader-avatar-icon-activate"></base-icon>
				<base-icon
					@click="handleDisplayMenu"
					class="text-text-primary mx-[8px] my-auto"
					:size="24"
					name="header/more-menu-icon"></base-icon>
			</template>
			<template v-else>
				<!-- <base-icon
					@click="handleDisplayChangeLangMenu"
					class="text-text-primary mr-4"
					:size="24"
					name="header/change-lang-mobile-icon"></base-icon> -->
				<!-- <base-icon
					@click="handleChangeTheme"
					class="text-text-primary mr-4"
					:size="24"
					name="header/moon-mobile-icon"></base-icon> -->
				<base-icon
					@click="closePopup"
					class="text-text-primary mr-2"
					:size="24"
					name="header/close-drawer-icon"></base-icon>
			</template>
		</div>
		<div v-if="registerStore.isKolInvited">
			<div
				class="rounded-full p-2 hover:bg-background-tertiary flex items-center"
				@click="handleDisplayChangeLangMenu">
				<base-icon
					:size="24"
					:fill-class="state.changeLangShow ? 'text-link-primary' : 'text-text-primary'"
					name="header/change-lang-icon"></base-icon>
			</div>
		</div>
	</div>
	<n-drawer
		v-if="!isWeb"
		v-model:show="state.searchDrawer"
		width="100%"
		height="100"
		placement="right">
		<n-drawer-content class="!bg-background-menu pt-[0px]" style="--n-body-padding: 16px 0">
			<div class="w-full h-full flex flex-col">
				<div class="flex items-center justify-between px-4">
					<base-input
						@update:focus="handleSearchInputFocus"
						class="flex-1"
						type="text"
						:needFocus="true"
						:inputClass="'!bg-background-menu'"
						:placeholder="searchInputPl"
						@update:model-value="searchInput"
						v-model="state.searchInValue"
						@keyup.enter.stop="onSearch(state.searchInValue)"></base-input>
					<div
						class="ml-[16px] text-style-medium-400 text-text-primary cursor-pointer"
						@click="handleSearchMenu">
						{{ t('pay.text7') }}
					</div>
				</div>
				<div class="cursor-pointer w-full h-full overflow-auto">
					<SearchHistory
						v-if="state.searchStep === 'before' && !searchStore.refreshing"
						@update:on-search="onSearch"></SearchHistory>
					<HotSearch v-if="state.searchStep === 'before' && !searchStore.refreshing"></HotSearch>
					<HotCopy v-if="state.searchStep === 'before' && !searchStore.refreshing"></HotCopy>
					<SearchPrefix
						v-if="state.searchStep === 'prefix'"
						:value="searchText"
						@update:handleFetch="onPrefix"></SearchPrefix>
					<SearchResult
						v-if="state.searchStep === 'result'"
						:search-result="searchData"></SearchResult>
					<div
						v-if="searchStore.refreshing && state.searchStep !== 'result'"
						class="w-full h-[calc(100vh-56px)] flex items-center justify-center">
						<LottieIcon />
					</div>
				</div>
			</div>
		</n-drawer-content>
	</n-drawer>
	<n-drawer
		v-model:show="state.activeDrawer"
		width="100%"
		height="100"
		placement="right"
		class="shadow-none"
		to="#drawerContainer">
		<n-drawer-content class="!bg-background-primary">
			<div>
				<div class="flex justify-end items-center h-[64px] px-[24px]">
					<base-icon
						@click="closePopup"
						class="text-text-tertiary"
						:size="24"
						name="header/close-drawer-icon"></base-icon>
				</div>
				<div v-if="!userStore.isLogin" class="flex justify-between px-[24px] py-[12px]">
					<div
						@click="toRegister"
						class="w-1/2 h-[40px] mr-[12px] text-center py-[10px] rounded-full text-style-medium-500 bg-background-inverse-primary text-text-inverse-primary">
						{{ t('home.text16') }}
					</div>
					<div
						@click="toLogin"
						class="w-1/2 h-[40px] text-center py-[10px] rounded-full text-style-medium-500 bg-background-tertiary text-text-primary">
						{{ t('home.text15') }}
					</div>
				</div>
				<div
					v-for="(menu, i) in state.displayMenus"
					v-show="!menu.mobileHidden"
					class="text-text-primary"
					:key="i">
					<template v-if="!menu.hide">
						<router-link
							:to="getDisplayMenuChildrenPath(menu)"
							:class="[menu?.mobileDisplay ? 'py-[16px]' : 'py-[16px]']"
							class="flex justify-between items-center px-[24px] text-style-h-6-400 outline-none"
							@click="handleDisplayMenuChildren(menu)">
							<h6 class="flex items-center">
								<img
									v-if="menu.icon"
									class="h-[24px] w-[24px] mr-[10px] mb-1"
									:src="menu.icon"
									alt="" />
								{{ menu.title }}
							</h6>
							<base-icon
								v-if="menu.children?.length"
								class="text-text-tertiary"
								:size="16"
								:name="
									menu?.mobileDisplay ? 'header/arrow-up-icon' : 'header/arrow-down-icon'
								"></base-icon>
						</router-link>
						<template v-if="menu.children?.length && menu?.mobileDisplay">
							<div class="overflow-hidden pl-[36px] pr-[24px]">
								<router-link
									:to="getMobilePageuPath(childMenu)"
									:key="j"
									@click="handleToMobilePage(childMenu)"
									:class="[
										childMenu.disabled ? '!text-text-disabled' : '',
										childMenu.hide ? '' : 'py-[10px]'
									]"
									v-for="(childMenu, j) in sortStandardMenu(menu.children, menu)"
									class="flex items-start">
									<template v-if="!childMenu.hide">
										<div v-if="childMenu.svgIcon" class="mr-2">
											<component :is="childMenu.svgIcon" />
										</div>
										<div>
											<div class="flex items-center">
												<div class="text-style-medium-500">{{ childMenu.title }}</div>
												<img
													v-if="childMenu.isHot"
													class="mt-[-3px] h-[16px]"
													src="@/assets/img/hot.gif" />
												<div class="relative ml-1" v-if="childMenu.isNew">
													<NewIcon />
												</div>
											</div>
											<div class="text-style-small-400 text-text-tips">{{ childMenu.des }}</div>
										</div>
									</template>
								</router-link>
							</div>
						</template>
					</template>
				</div>
				<div class="px-[24px] border-t border-border-subtle">
					<div @click="handleDisplayChangeLangMenu" class="flex items-center py-[16px]">
						<base-icon
							class="text-text-primary mr-[8px]"
							:size="24"
							name="header/change-lang-mobile-icon"></base-icon>
						<h6 class="text-style-h-6-400 text-text-primary">
							{{ globalLanName }}/{{ appStore.globalCurrencyInfo.lang_coin }}
						</h6>
					</div>
					<div class="flex justify-between py-[16px]">
						<div class="flex items-center">
							<base-icon
								class="text-text-primary mr-[8px]"
								:size="24"
								name="header/moon-mobile-icon"></base-icon>
							<h6 class="text-style-h-6-400 text-text-primary">
								<!-- {{ theme.value === 'dark' ? t(`home.text159`) : t(`home.text160`) }} -->
								{{ t(`home.text159`) }}
							</h6>
						</div>
						<div>
							<Switch
								class="custom-switch"
								v-model:value="state.themeBtnaActive"
								@update:value="handleSwitchChange"
								:disabled="route.path == '/' || route.path === '/download' ? true : false"></Switch>
						</div>
					</div>
					<div class="flex py-[16px]" @click="handleCustomer">
						<base-icon class="mr-[8px]" :size="24" name="common/customer"></base-icon>
						<h6 class="text-style-h-6-400 text-text-primary">
							{{ t(`home.text172`) }}
						</h6>
					</div>
				</div>
				<div class="px-[24px] mt-[48px]">
					<div
						@click="handleDownloadApp"
						class="flex justify-center items-center w-full h-[40px] py-[10px] rounded-full border border-border-strong text-style-body-500 text-text-primary">
						{{ t('my.text237') }} Deebit App
					</div>
				</div>
			</div>
		</n-drawer-content>
	</n-drawer>
	<n-drawer
		v-model:show="state.changeLangDrawer"
		width="100%"
		height="100"
		placement="right"
		class="shadow-none"
		to="#drawerContainer">
		<n-drawer-content class="!bg-background-primary !border-0">
			<div>
				<div class="flex justify-end items-center h-[64px] px-[24px]">
					<base-icon
						@click="closePopup"
						class="text-text-tertiary"
						:size="24"
						name="header/close-drawer-icon"></base-icon>
				</div>
				<n-tabs
					type="line"
					:key="tabKey"
					pane-class="!pt-0 !px-[16px] border-t border-border-strong"
					:tabs-padding="16"
					animated
					v-model:value="state.phLangCurrencyTab"
					size="large">
					<n-tab-pane :tab="t('home.text32')" :name="1">
						<!-- <div class="rounded-lg bg-background-tertiary p-2 mb-[12px] flex items-center">
							<div class="mr-2">
								<base-icon
									:size="20"
									class="text-text-tertiary"
									name="header/change-lang-tip-icon"></base-icon>
							</div>
							<div class="text-style-small-400 text-text-primary">
								{{ t(`home.text34`) }}
							</div>
						</div> -->
						<base-input
							:search="false"
							class="my-[10px]"
							width="w-full"
							inputClass="!bg-background-primary"
							:placeholder="$t(`sfutures.text154`)"
							@update:model-value="searchLangInput"
							v-model="state.searchLang"></base-input>
						<div
							:key="i"
							class="flex justify-between items-center py-[10px] cursor-pointer"
							@click="handleConfirmChangeLang(item)"
							v-for="(item, i) in showLangList">
							<div class="text-style-body-500 text-text-primary">
								{{ item.langName }}
							</div>
							<base-icon
								v-if="item.langKey === appStore.globalLan"
								@click="handleDisplayChangeLangMenu"
								class="text-text-brand"
								fillClass="text-text-primary"
								:size="20"
								name="header/lang-selected-icon"></base-icon>
						</div>
					</n-tab-pane>
					<n-tab-pane :tab="t('home.text33')" :name="2">
						<base-input
							:search="false"
							width="w-full"
							class="my-[10px]"
							inputClass="!bg-background-primary"
							:placeholder="$t(`sfutures.text154`)"
							@update:model-value="searchCurrencyInput"
							v-model="state.searchCurrency"></base-input>
						<div
							:key="i"
							@click="handleChangeCurrency(item)"
							v-for="(item, i) in showCurrencyList"
							class="flex justify-between items-center py-[10px] cursor-pointer">
							<div class="text-style-body-500 text-text-primary">
								{{ item.displayText }}
							</div>
							<base-icon
								v-if="item.lang_coin === appStore.globalCurrencyInfo.lang_coin"
								class="text-text-brand mr-4"
								fillClass="text-text-primary"
								:size="20"
								name="header/lang-selected-icon"></base-icon>
						</div>
					</n-tab-pane>
				</n-tabs>
			</div>
		</n-drawer-content>
	</n-drawer>
	<!-- 个人中心 -->
	<n-drawer
		v-model:show="state.mycenterDrawer"
		width="100%"
		placement="right"
		class="shadow-none"
		to="#drawerContainer">
		<n-drawer-content :native-scrollbar="false" class="!bg-background-primary">
			<div class="flex justify-end items-center h-[64px] px-[24px]">
				<base-icon
					@click="closePopup"
					class="text-text-tertiary"
					:size="24"
					name="header/close-drawer-icon"></base-icon>
			</div>
			<router-link to="/my/overview" class="flex px-6 py-4 outline-none">
				<div class="mr-[4px] relative">
					<!-- <img
						:src="userStore.traderInfo?.profilePictureUrl || DefaultAvatar"
						class="w-[44px] h-[44px] rounded-full"
						alt="" /> -->
					<Avatar
						:avatar="userStore.traderInfo?.profilePictureUrl || DefaultAvatar"
						:avatar-size="44"
						class="!w-[44px]"
						:level-type="userStore.traderInfo?.levelType"
						:level-size="18"></Avatar>
				</div>
				<div>
					<div class="text-style-body-500 text-text-primary">{{ userName || '--' }}</div>
					<div class="mt-1 flex items-center">
						<span class="text-text-tertiary text-style-small-400 mr-1 !text-sm">
							UID:{{ userStore.traderInfo?.id }}
						</span>
						<div class="cursor-pointer" @click="handleCopyUID">
							<base-icon
								:size="16"
								fill-class="hover:text-link-default text-text-primary"
								name="header/copy-trader-uid-icon"></base-icon>
						</div>
					</div>
				</div>
			</router-link>
			<div class="flex justify-between px-[24px] py-[12px]">
				<router-link
					to="/deposit"
					@click="state.mycenterDrawer = false"
					class="w-1/2 h-[40px] mr-[12px] text-center py-[10px] rounded-full text-style-medium-500 bg-function-brand text-always-black">
					{{ t('my.text155') }}
				</router-link>
				<!-- <router-link
					to="/withdraw"
					@click="state.mycenterDrawer = false"
					class="w-1/2 h-[40px] text-center py-[10px] rounded-full text-style-medium-500 bg-background-tertiary text-text-primary">
					{{ t('my.text158') }}
				</router-link> -->
				<div
					@click="withdrawClick"
					class="w-1/2 h-[40px] text-center py-[10px] rounded-full text-style-medium-500 bg-background-tertiary text-text-primary">
					{{ t('my.text158') }}
				</div>
			</div>
			<div>
				<div
					v-for="(menu, i) in state.mycenterMenus"
					class="text-style-body-500 text-text-primary"
					:class="menu.dividing ? 'border-b border-border-gutter' : ''"
					:key="i">
					<router-link
						:to="getDisplayMenuChildrenPath(menu)"
						class="flex justify-between items-center border-border-gutter outline-none px-[24px] py-[16px] text-style-h-6-500"
						@click="handleDisplayMenuChildren(menu)">
						<h6>{{ menu.title }}</h6>
						<base-icon
							v-if="menu.children?.length"
							class="text-text-tertiary"
							:size="16"
							:name="
								menu?.mobileDisplay ? 'header/arrow-up-icon' : 'header/arrow-down-icon'
							"></base-icon>
						<div
							v-if="menu.id === 'message' && unread"
							class="px-[3px] min-w-[16px] text-center h-[16px] rounded-full flex justify-center items-center bg-function-brand text-style-small-700 text-always-white">
							{{ unread }}
						</div>
					</router-link>
					<template v-if="menu.children?.length && menu?.mobileDisplay">
						<div class="overflow-hidden pl-[36px] pr-[24px]">
							<router-link
								:to="getMobilePageuPath(childMenu)"
								:key="j"
								@click="handleToMobilePage(childMenu)"
								v-for="(childMenu, j) in menu.children"
								class="flex items-center py-[10px]">
								{{ childMenu.title }}
							</router-link>
						</div>
					</template>
				</div>
				<h6
					@click="logout"
					class="px-[24px] pt-[48px] pb-[12px] mb-[80px] text-style-h-6-500 text-text-primary">
					<div>{{ t(`home.text28`) }}</div>
				</h6>
			</div>
		</n-drawer-content>
	</n-drawer>
	<div
		class="custom-header-drawer w-full web:hidden block bg-background-primary"
		id="drawerContainer"></div>
	<div
		class="custom-header-change-lang-drawer w-full web:hidden block bg-background-primary"
		id="myCenterContainer"></div>
	<!-- <AuthDialog v-model="showAuth" @close="handleClose" /> -->
	<n-modal v-model:show="showKolModal" :mask-closable="false">
		<div class="bg-background-primary rounded-[12px]">
			<div class="py-10 web:px-6 w-[95%] web:w-[400px]">
				<div class="min-h-[200px] relative">
					<div class="absolute top-[-16px] right-0 cursor-pointer" @click="closeKolAuthModal">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none">
							<g clip-path="url(#clip0_36738_12155)">
								<path
									d="M18.75 5.25L5.25 18.75"
									stroke="#8E8E92"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round" />
								<path
									d="M18.75 18.75L5.25 5.25"
									stroke="#8E8E92"
									stroke-width="2"
									stroke-linecap="round"
									stroke-linejoin="round" />
							</g>
							<defs>
								<clipPath id="clip0_36738_12155">
									<rect width="24" height="24" fill="white" />
								</clipPath>
							</defs>
						</svg>
					</div>
					<kolAuth />
				</div>
				<div class="py-3">
					<div class="text-style-body-700 text-center">{{ t('other.text100') }}</div>
				</div>
				<div class="text-style-medium-400 text-text-secondary text-center">
					{{ t('other.text101') }}
				</div>
			</div>
			<div class="py-3 px-6">
				<div class="py-2.5 px-4 bg-function-brand rounded-full cursor-pointer" @click="toAuth">
					<div
						class="text-style-medium-500 text-always-black text-center hover:bg-function-brand-hover">
						{{ t('other.text102') }}
					</div>
				</div>
			</div>
		</div>
	</n-modal>
	<withdrawPopup
		ref="withdrawPopupRef"
		v-model="isModel"
		:error-text="t('my.text467')"
		@resetErrTxt="''"></withdrawPopup>
</template>
<script setup lang="ts">
import { setNotifyLang } from '@/api/settings'
import kolAuth from './svgs/kol-auth.vue'
import { isKol, kolList } from '@/api/follow'
import { useNotifyStore } from '@/store/modules/spot/notify.ts'
import welfareGifIcon from '@/assets/icon/header/welfareGif.gif'
import Switch from 'base/switch/index.vue'
import BaseIcon from 'base/icon/index.vue'
import DefaultAvatar from '@/assets/icon/header/trader-placeholder-avatar-icon.svg'
import {
	computed,
	markRaw,
	onMounted,
	reactive,
	ref,
	watch,
	onBeforeMount,
	onBeforeUnmount
} from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseInput from '@/components/base/input/index.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import { useUserStore } from '@/store/modules/user'
import { copyTextToClipboard, formatNumUnit, IEventBusName } from '@/utils'
import { getNoReadMessageCount, messageObtain } from '@/api/message-center.ts'
import HotSearch from './components/hot-search.vue'
import HotCopy from './components/hot-copy.vue'
import SearchHistory from './components/search-history.vue'
import SearchPrefix from './components/search-prefix.vue'
import { useMarketStore } from '@/store/modules/market'
import { useSearchStore } from '@/store/modules/public-search/search'
import { useThemeStore } from '@/store/modules/theme'
import { fearGreedHistory } from '@/api/comunity'
import { searchAll } from '@/api/index'
import notice from '@/components/base/notice'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import LogoWhite from '@/assets/logo-white.svg'
import LogoBlack from '@/assets/logo-black.svg'
import { useI18n } from 'vue-i18n'
import downloadBG from '@/assets/img/download-bg.png'
import downloadBGLogo from '@/assets/img/download-bg-logo.png'
import useBodyDisableScroll from '@/hooks/useBodyDisableScroll.ts'
import { versionV1 } from '@/api/home.ts'
import useOSEnv from '@/hooks/useOSEnv.ts'
import { useWindowResize } from '@/hooks/useWindowResize'
import Cascader from './components/cascader.vue'
import bus from '@/utils/event-bus.ts'
import { quotationTabThreeEnum } from '@/enums/quotation-enum'
import Avatar from '@/components/common/avatar.vue'
import dayjs from 'dayjs'
import { defineAsyncComponent } from 'vue'
import { debounce } from 'lodash-es'
import RebateIcon from './svgs/rebate-icon.vue'
import AccountIcon from './svgs/account-icon.vue'
import SettingIcon from './svgs/setting-icon.vue'
import ExitIcon from './svgs/exit-icon.vue'
import NewIcon from './svgs/new-icon.vue'
import FearIcon from './svgs/fear-icon.vue'
import { fieldSort } from '@/utils/futures'
import TestIcon from './svgs/test-icon.vue'
import copyFutureIcon from './svgs/copy-future-icon.vue'
import CopyExploreIcon from './svgs/copy-explore-icon.vue'
import myCopyIcon from './svgs/my-copy-icon.vue'
import learnCopyIcon from './svgs/learn-copy-icon.vue'
import avatar from '@/assets/img/copy-trade/rank-head.svg'
import { formatNum, setClass } from '@/utils/format'
import { useRickAssessment } from '@/store/modules/rick-assessment'
import SymbolIcon from '@/components/common/symbol-icon.vue'
import InsightsIcon from './svgs/insights-icon.vue'
import { talkingPointList } from '@/api/comunity'
import BaseButton from '@/components/base/button/index.vue'
import { fixdRose } from '@/utils/futures'
import { useRegisterStore } from '@/store/modules/user/register.ts'
import { useSearchKeyword } from '@/hooks/useSearchKeyword'
// import TokIndex from '@/components/tok/index.vue'
import { SearchTabsEnum } from '@/enums/index'
import { getHelpLink } from '@/utils/helpCenterLink'
import OutLink from './components/outLink.vue'
import trader_home_icon_dark from '@/assets/img/trader-home-icon-dark.png'
import trader_home_icon_light from '@/assets/img/trader-home-icon-light.png'
import order_spot_icon_light from '@/assets/img/order-spot-icon-light.png'
import order_spot_icon_dark from '@/assets/img/order-spot-icon-dark.png'
import otc_account_icon_dark from '@/assets/img/otc-account-icon-dark.png'
import otc_account_icon_light from '@/assets/img/otc-account-icon-light.png'
import withdrawPopup from '@/views/pay/withdraw/components/withdraw-popup.vue'
const { matchSetKey, mathRoute, searchTabsMatch } = useSearchKeyword()
const theme = useThemeStore()
const registerStore = useRegisterStore()
watch(
	() => registerStore.isKolInvited,
	() => {
		if (registerStore.isKolInvited) {
			theme.setTheme('dark')
		}
	}
)

const rickAssessment = useRickAssessment()
const fearValue = ref(0)
const traders = ref([]) as any
const initFear = () => {
	fearGreedHistory().then((res) => {
		fearValue.value = res.value
	})
	// kolList({
	// 	page: 1,
	// 	pageSize: 10,
	// 	kolType: 1
	// }).then((res) => {
	// 	// console.log(res)
	// 	traders.value = res?.list
	// })
}
initFear()
const SearchResult = defineAsyncComponent(() => import('./components/search-result.vue'))
const QrcodeVue = defineAsyncComponent(() => import('qrcode'))
const notifyStore = useNotifyStore()
const initMessageList = () => {
	if (!notifyStore.messageRecords?.length && userStore?.traderInfo?.id) {
		notifyStore.initNotify()
	}
}
watch(
	() => notifyStore.messageRecords,
	(val) => {
		if (val?.length) {
			state.tradeMessageAlarmList = val
		}
	}
)
const { disableBodyScroll, recoverBodyScroll } = useBodyDisableScroll()
const { locale, t, messages } = useI18n()
const searchStore = useSearchStore()
const marketStore = useMarketStore()
const appStore = useAppStore()
const { mq, isWeb, isMinWeb, isPd, isPh, ios, android, width } = useWindowResize()
const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const { isAndroidEnv } = useOSEnv()
const isTrader = computed(() => (userStore.isLogin ? userStore.isTrader : false))
const toLogin = () => {
	// 去掉到个人中心的跳转
	// const redirect_url = window.btoa('/my/overview')
	// location.href = `/login?redirect_url=${redirect_url}`
	// location.href = '/login'
	router.push('/login')
	state.activeDrawer = false
}
const toRegister = () => {
	const redirect_url = window.btoa('/my/overview')
	// location.href = `/register?redirect_url=${redirect_url}`
	router.push(`/register?redirect_url=${redirect_url}`)
	state.activeDrawer = false
}
const userName = computed(() =>
	userStore?.traderInfo?.nickName
		? userStore?.traderInfo?.nickName
		: userStore?.traderInfo?.userAccount
)
const showAuth = ref(false)
const tabKey = ref(1)
watch(
	//保证每次切换tab时，都会重新渲染让tab
	() => locale.value,
	() => tabKey.value++
)
const showHead = computed(() => !state.activeDrawer && !state.mycenterDrawer)

// 控制标准合约popupmenu隐藏显示
const isSCPopoverVisible = ref(false)
const state = reactive({
	appDownloadUrl: window.location.origin + '/download',
	changeLangShow: false,
	searchPopoverShow: false,
	searchInValue: '',
	isTab: false,
	traderInfoDropdownShow: false,
	traderMessageAlarmShow: false,
	appDownloadShow: false,
	displayMenus: [] as any,
	minDisplayMenus: [] as any,
	traderMenus: [] as any,
	mycenterMenus: [] as any,
	tradeMessageAlarmList: [],
	currentLangIndex: '',
	currencyList: [],
	searchStep: 'before', // before: 搜索前  search: 搜索中 result: 结果 prefix:前缀
	searchResult: {},
	activeDrawer: false,
	changeLangDrawer: false,
	themeBtnaActive: theme.value === 'dark',
	mycenterDrawer: false,
	unreadCount: 0,
	searchDrawer: false,
	searchLang: '',
	searchCurrency: '',
	phLangCurrencyTab: 1
})
const alterWebMenu = computed(() => {
	if (isMinWeb.value) {
		return state.minDisplayMenus
	} else {
		return state.displayMenus
	}
})
const searchData = computed(() => state.searchResult)
const getMobilePageuPath = (menu) => {
	if (menu && menu.path) {
		return menu.path
	} else {
		return ''
	}
}
const handleToMobilePage = (menu) => {
	if (menu.disabled) return
	if (menu && menu.path) {
		location.href = menu.path
	}
}

const handleClose = () => {
	showAuth.value = false
	state.mycenterDrawer = false
}
const getDisplayMenuChildrenPath = (menu) => {
	if (menu.children && menu.children.length) {
		return ''
	} else if (menu && menu.path) {
		return menu.path
	} else {
		return ''
	}
}
const handleDisplayMenuChildren = (menu) => {
	if (menu.children && menu.children.length) {
		menu.mobileDisplay = !menu.mobileDisplay
	} else {
		handleToMobilePage(menu)
	}
}
const handleChangeTheme = () => {
	if (route.path == '/' || route.path === '/download') return
	theme.value === 'dark' ? (theme.value = 'light') : (theme.value = 'dark')
	theme.setNewTheme(theme.value)
}

const currencyList = computed(() => {
	return appStore.publicInfo.market?.rate.map((item: any) => {
		return { ...item, displayText: item.lang_coin + '-' + item.lang_logo }
	})
})
const handleSearchInputFocus = () => {
	if (isWeb.value) state.searchPopoverShow = true
}

const onPrefix = () => {
	state.searchStep = 'result'
}
const handleDisplayChangeLangMenu = () => {
	state.changeLangDrawer = !state.changeLangDrawer
}
const handleCustomer = () => {
	document.getElementById('launcher')?.contentWindow.document.querySelector('button').click()
}
const handleSearchMenu = () => {
	state.searchDrawer = !state.searchDrawer
	if (state.searchDrawer) {
		disableBodyScroll()
	} else {
		recoverBodyScroll()
	}
	cancelSearch()
}

const handlePopupVisible = (val: boolean, menu: any) => {
	isSCPopoverVisible.value = val
	menu.curShow = false
}
const handleDisplayMenu = () => {
	state.activeDrawer = true
	disableBodyScroll()
}

const closePopup = () => {
	if (state.changeLangDrawer) {
		state.changeLangDrawer = !state.changeLangDrawer
	} else {
		state.activeDrawer = false
		state.mycenterDrawer = false
		recoverBodyScroll()
	}
}

const handleDisplayMycenter = () => {
	state.mycenterDrawer = !state.mycenterDrawer
	disableBodyScroll()
}

const handleSwitchChange = (val: boolean) => {
	if (route.path == '/') return
	state.themeBtnaActive = val
	val ? (theme.value = 'dark') : (theme.value = 'light')
}
const modules = import.meta.glob('./svgs/*.vue')
const fetchComponents = (e: string) => {
	const link: any = modules[`./svgs/${e}.vue`]
	return markRaw(defineAsyncComponent(link))
}
const mode = import.meta.env.MODE
const initalMenus = () => {
	// if (!messages.value[locale.value]) return
	state.displayMenus = [
		{
			title: t(`home.text1`),
			curShow: false,
			path: '/buy-coin',
			mobileHidden: false,
			children: [
				{
					path: '/buy-coin/quick/buy',
					title: t(`buycoin.txt1`),
					icon: 'header/otc-b2c',
					svgIcon: fetchComponents('b2c-icon'),
					des: t(`home.text201`)
				},
				{
					path: '/buy-coin/optional',
					title: t(`home.text200`),
					icon: 'header/otc-c2c',
					svgIcon: fetchComponents('c2c-icon'),
					des: t(`home.text202`)
				}
			]
		},
		{
			title: t(`home.text2`),
			curShow: false,
			canMenuClick: true,
			path: '/market',
			mobilePath: '/#/quotation',
			children: [
				{
					path: '/market',
					svgIcon: fetchComponents('overview-icon'),
					name: 'market',
					title: t('market.text8'),
					des: t('other.text1')
				},
				{
					path: '/market?tab=tradeInfo',
					svgIcon: fetchComponents('trade-data-icon'),
					title: t('market.text9'),
					name: 'market-data',
					des: t('other.text2')
				}
				// {
				// 	path: '/articles',
				// 	svgIcon: fetchComponents('blog-icon'),
				// 	isNew: true,
				// 	title: t('other.text13'),
				// 	des: t('other.text14')
				// },
				// {
				// 	title: t(`home.text13`),
				// 	curShow: false,
				// 	svgIcon: fetchComponents('insights-icon'),
				// 	path: '/community',
				// 	des: t(`other.text84`)
				// }
			]
		},
		{
			title: t(`my.text7`),
			curShow: false,
			path: '/trade',
			children: [
				{
					path: '/convert',
					title: t(`convert.text1`),
					icon: 'header/convert',
					svgIcon: fetchComponents('convert-icon'),
					des: t(`convert.text25`)
				},
				{
					title: t(`home.text3`),
					disableTitle: t('my.text410'),
					path: '/spot/BTC-USDT',
					// disabled:
					// 	window.location.hostname === 'deebit.com' || window.location.hostname === 'www.deebit.com',
					icon: 'header/spot',
					svgIcon: fetchComponents('spot-icon'),
					des: t('my.text411')
				}
			]
		},
		{
			path: '/stFuture/:symbol',
			title: t(`home.text5`),
			curShow: false,
			mobilePath: '/#/contract',
			isStandard: true,
			children: [
				{
					path: '/stFuture/:symbol',
					title: t(`home.text42`), // 加密貨幣
					sort: 0,
					des: t('other.text7'),
					value: quotationTabThreeEnum.cryptoCurrency
				},
				{
					path: '/stFuture/:symbol',
					title: t(`home.text41`), // 股票
					sort: 1,
					des: t('other.text8'),
					value: quotationTabThreeEnum.stock
				},
				{
					path: '/stFuture/:symbol',
					title: t(`home.text44`), // 外匯
					sort: 2,
					des: t('other.text9'),
					value: quotationTabThreeEnum.forex
				},
				{
					path: '/stFuture/:symbol',
					title: t(`home.text43`), // 大宗
					sort: 3,
					des: t('other.text10'),
					value: quotationTabThreeEnum.bulk
				},
				{
					path: '/stFuture/:symbol',
					title: t(`home.text46`), // 指數
					sort: 4,
					des: t('other.text11'),
					value: quotationTabThreeEnum.index
				},
				{
					path: '/stFuture/:symbol',
					title: t(`home.text45`), // ETF
					sort: 5,
					des: t('other.text12'),
					value: quotationTabThreeEnum.etf
				}
			]
		},
		{
			path: '/futures/:symbol',
			title: t(`home.text7`),
			curShow: false,
			mobilePath: '/#/contract'
		},
		// {
		// 	title: t(`home.text9`),
		// 	curShow: false,
		// 	path: isTrader.value ? `/trader/${userStore.traderInfo?.id}/overview` : '/copy-trade'
		// 	// children: [
		// 	// 	{
		// 	// 		path: isTrader.value ? `/trader/${userStore.traderInfo?.id}/overview` : '/copy-trade',
		// 	// 		title: t(`home.text9`),
		// 	// 		icon: 'header/copy-trade-icon',
		// 	// 		svgIcon: fetchComponents('copy-icon'),
		// 	// 		des: t(`home.text10`),
		// 	// 		mobilePath: '/#/follow'
		// 	// 	},
		// 	// 	{
		// 	// 		path: '/trader-rank',
		// 	// 		title: t(`home.text11`),
		// 	// 		icon: 'header/copy-trade-rank-icon',
		// 	// 		des: t(`home.text12`),
		// 	// 		svgIcon: fetchComponents('rank-icon'),
		// 	// 		mobilePath: '/#/follow'
		// 	// 	}
		// 	// ]
		// },
		// {
		// 	title: t(`home.text13`),
		// 	curShow: false,
		// 	path: '/community',
		// 	mobilePath: '/#/quotation'
		// },
		{
			title: t(`pay.text34`),
			curShow: false,
			mobileHidden: false,
			path: '/more',
			children: [
				// {
				// 	path: '/vip',
				// 	title: t('other.text15'),
				// 	des: t('other.text16'),
				// 	svgIcon: fetchComponents('vip-icon')
				// },
				// {
				// 	path: '/invite',
				// 	title: t('invite.text307'),
				// 	svgIcon: fetchComponents('invite-icon'),
				// 	des: t('invite.text308'),
				// 	isNew: true
				// },
				// {
				// 	path: '/welfare-center',
				// 	title: t(`welfareCenter.text62`),
				// 	icon: 'header/welfareIcon',
				// 	isHot: true,
				// 	svgIcon: fetchComponents('welfare-icon'),
				// 	des: t('other.text3'),
				// 	hide: userStore.traderInfo.isKolInvited === 'true'
				// },
				{
					path: '/my/rebate',
					title: t(`router.txt38`),
					icon: 'header/rebate',
					svgIcon: fetchComponents('rebate-icon'),
					des: t('my.text222')
				},
				// {
				// 	path: '/apply-trader',
				// 	title: t(`home.text120`),
				// 	disableTitle: t(`home.text120`),
				// 	disabled: isTrader.value,
				// 	hide: isTrader.value,
				// 	icon: 'header/apply_trader',
				// 	svgIcon: fetchComponents('apply-icon'),
				// 	des: t('other.text4')
				// },
				{
					path: '/wiki',
					title: t(`wiki.text6`),
					svgIcon: fetchComponents('wiki'),
					des: t('wiki.text4')
				},
				{
					path: getHelpLink('helpCenter', locale.value),
					title: t('home.text123'),
					svgIcon: fetchComponents('help-center-icon'),
					des: t('other.text5')
				},
				{
					path: '/proof-of-reserve',
					title: t('reserve.text16'),
					svgIcon: fetchComponents('proof-icon'),
					des: t('other.text6')
				},
				{
					path: '/about-us',
					title: t('home.text126'),
					svgIcon: fetchComponents('about-us'),
					des: t('about.text90')
				}
			]
		}
		// {
		// 	title: t(`welfareCenter.text63`),
		// 	curShow: false,
		// 	path: '/welfare-center',
		// 	icon: welfareGifIcon,
		// 	hide: userStore.traderInfo.isKolInvited === 'true'
		// }
	]
	state.minDisplayMenus = [
		{
			title: t(`home.text1`),
			curShow: false,
			path: '/buy-coin',
			mobileHidden: false,
			children: [
				{
					path: '/buy-coin/quick/buy',
					title: t(`buycoin.txt1`),
					icon: 'header/otc-b2c',
					des: t(`home.text201`),
					svgIcon: fetchComponents('b2c-icon')
				},
				{
					path: '/buy-coin/optional',
					title: t(`home.text200`),
					icon: 'header/otc-c2c',
					url: fetchComponents('c2c-icon'),
					des: t(`home.text202`)
				}
			]
		},
		{
			title: t(`home.text2`),
			curShow: false,
			path: '/market',
			canMenuClick: true,
			mobilePath: '/#/quotation',
			children: [
				{
					path: '/market',
					svgIcon: fetchComponents('overview-icon'),
					name: 'market',
					title: t('market.text8'),
					des: t('other.text1')
				},
				{
					path: '/market?tab=tradeInfo',
					svgIcon: fetchComponents('trade-data-icon'),
					title: t('market.text9'),
					name: 'market-data',
					des: t('other.text2')
				}
				// {
				// 	path: '/articles',
				// 	svgIcon: fetchComponents('blog-icon'),
				// 	isNew: true,
				// 	title: t('other.text13'),
				// 	des: t('other.text14')
				// },
				// {
				// 	title: t(`home.text13`),
				// 	curShow: false,
				// 	svgIcon: fetchComponents('insights-icon'),
				// 	path: '/community',
				// 	des: t(`other.text84`)
				// }
			]
		},
		{
			title: t(`my.text7`),
			curShow: false,
			path: '/trade',
			children: [
				{
					path: '/convert',
					title: t(`convert.text1`),
					icon: 'header/convert',
					svgIcon: fetchComponents('convert-icon'),
					des: t(`convert.text25`)
				},
				{
					title: t(`home.text3`),
					disableTitle: t('my.text410'),
					path: '/spot/BTC-USDT',
					// disabled:
					// 	window.location.hostname === 'deebit.com' || window.location.hostname === 'www.deebit.com',
					icon: 'header/spot',
					svgIcon: fetchComponents('spot-icon'),
					des: t('my.text411')
				}
			]
		},
		{
			path: '/stFuture/:symbol',
			title: t(`home.text5`),
			curShow: false,
			mobilePath: '/#/contract',
			isStandard: true,
			children: [
				{
					path: '/stFuture/:symbol',
					title: t(`home.text42`), // 加密貨幣
					sort: 0,
					des: t('other.text7'),
					value: quotationTabThreeEnum.cryptoCurrency
				},
				{
					path: '/stFuture/:symbol',
					title: t(`home.text41`), // 股票
					sort: 1,
					des: t('other.text8'),
					value: quotationTabThreeEnum.stock
				},
				{
					path: '/stFuture/:symbol',
					title: t(`home.text44`), // 外匯
					sort: 2,
					des: t('other.text9'),
					value: quotationTabThreeEnum.forex
				},
				{
					path: '/stFuture/:symbol',
					title: t(`home.text43`), // 大宗
					sort: 3,
					des: t('other.text10'),
					value: quotationTabThreeEnum.bulk
				},
				{
					path: '/stFuture/:symbol',
					title: t(`home.text46`), // 指數
					sort: 4,
					des: t('other.text11'),
					value: quotationTabThreeEnum.index
				},
				{
					path: '/stFuture/:symbol',
					title: t(`home.text45`), // ETF
					sort: 5,
					des: t('other.text12'),
					value: quotationTabThreeEnum.etf
				}
			]
		},
		{
			path: '/futures/:symbol',
			title: t(`home.text7`),
			curShow: false,
			mobilePath: '/#/contract'
		},
		// {
		// 	title: t(`home.text9`),
		// 	curShow: false,
		// 	path: isTrader.value ? `/trader/${userStore.traderInfo?.id}/overview` : '/copy-trade'
		// 	// children: [
		// 	// 	{
		// 	// 		path: isTrader.value ? `/trader/${userStore.traderInfo?.id}/overview` : '/copy-trade',
		// 	// 		title: t(`home.text9`),
		// 	// 		icon: 'header/copy-trade-icon',
		// 	// 		des: t(`home.text10`),
		// 	// 		svgIcon: fetchComponents('copy-icon'),
		// 	// 		mobilePath: '/#/follow'
		// 	// 	},
		// 	// 	{
		// 	// 		path: '/trader-rank',
		// 	// 		title: t(`home.text11`),
		// 	// 		icon: 'header/copy-trade-rank-icon',
		// 	// 		des: t(`home.text12`),
		// 	// 		svgIcon: fetchComponents('rank-icon'),
		// 	// 		mobilePath: '/#/follow'
		// 	// 	}
		// 	// ]
		// },
		// {
		// 	title: t(`home.text13`),
		// 	curShow: false,
		// 	path: '/community',
		// 	mobilePath: '/#/quotation'
		// },
		{
			title: t(`pay.text34`),
			curShow: false,
			mobileHidden: false,
			path: '/more',
			children: [
				// {
				// 	path: '/convert',
				// 	title: t(`convert.text1`),
				// 	icon: 'header/convert',
				// 	svgIcon: fetchComponents('convert-icon'),
				// 	des: t(`convert.text25`)
				// },
				// {
				// 	title: t(`home.text3`),
				// 	disableTitle: t('my.text410'),
				// 	path: '/spot/BTC-USDT',
				// 	// disabled:
				// 	// 	window.location.hostname === 'deebit.com' || window.location.hostname === 'www.deebit.com',
				// 	icon: 'header/spot',
				// 	svgIcon: fetchComponents('spot-icon'),
				// 	des: t('my.text411')
				// },
				// {
				// 	path: '/vip',
				// 	title: t('other.text15'),
				// 	des: t('other.text16'),
				// 	svgIcon: fetchComponents('vip-icon')
				// },
				// {
				// 	path: '/invite',
				// 	title: t('invite.text307'),
				// 	svgIcon: fetchComponents('invite-icon'),
				// 	des: t('invite.text308'),
				// 	isNew: true
				// },
				// {
				// 	path: '/invite',
				// 	title: t('invite.text307'),
				// 	svgIcon: fetchComponents('invite-icon'),
				// 	des: t('invite.text308'),
				// 	isNew: true
				// },
				// {
				// 	path: '/welfare-center',
				// 	title: t(`welfareCenter.text62`),
				// 	icon: 'header/welfareIcon',
				// 	svgIcon: fetchComponents('welfare-icon'),
				// 	isHot: true,
				// 	des: t('other.text3'),
				// 	hide: userStore.traderInfo.isKolInvited === 'true'
				// },
				{
					path: '/my/rebate',
					title: t(`router.txt38`),
					icon: 'header/rebate',
					svgIcon: fetchComponents('rebate-icon'),
					des: t('my.text222')
				},
				// {
				// 	path: '/apply-trader',
				// 	title: t(`home.text120`),
				// 	disableTitle: t(`home.text120`),
				// 	disabled: isTrader.value,
				// 	hide: isTrader.value,
				// 	icon: 'header/apply_trader',
				// 	svgIcon: fetchComponents('apply-icon'),
				// 	des: t('other.text4')
				// },
				{
					path: '/wiki',
					title: t(`wiki.text6`),
					svgIcon: fetchComponents('wiki'),
					des: t('wiki.text4')
				},
				{
					path: getHelpLink('helpCenter', locale.value),
					title: t('home.text123'),
					svgIcon: fetchComponents('help-center-icon'),
					des: t('other.text5')
				},
				{
					path: '/proof-of-reserve',
					title: t('reserve.text16'),
					svgIcon: fetchComponents('proof-icon'),
					des: t('other.text6')
				},
				{
					path: '/about-us',
					title: t('home.text126'),
					svgIcon: fetchComponents('about-us'),
					des: t('about.text90')
				}
			]
		}
		// {
		// 	title: '$5,000+ ' + t(`welfareCenter.text63`),
		// 	curShow: false,
		// 	path: '/welfare-center',
		// 	icon: welfareGifIcon
		// }
	]
	if (userStore.traderInfo.isKolInvited === 'true') {
		state.displayMenus.push({
			title: t('other.text90'),
			curShow: false,
			path: '/kol-activity',
			icon: welfareGifIcon
		})
		state.minDisplayMenus.push({
			title: t('other.text90'),
			curShow: false,
			path: '/kol-activity',
			icon: welfareGifIcon
		})
	}
	state.traderMenus = [
		{
			title: t(`home.text22`),
			icon: 'header/wallet-overview-icon-pure',
			curShow: false,
			children: [
				{
					path: '/my/assets/overview',
					title: t(`home.text23`),
					icon: 'header/wallet-overview-icon'
				},
				// {
				// 	path: '/my/assets/copy-trade-account',
				// 	title: t(`my.text133`),
				// 	icon: 'header/copy-account-icon'
				// },
				{
					path: '/my/assets/futures-account',
					title: t(`home.text25`),
					icon: 'header/futures-account-icon',
					svgIcon: fetchComponents('future-icon')
				},
				{
					path: '/my/assets/spot-account',
					title: t(`my.text331`),
					icon: 'header/spot-account-icon'
				},
				{
					path: '/my/assets/otc-account',
					title: t(`pay.text38`),
					// icon: 'header/otc-account-icon',
					isImg: true
				}
			]
		}
	]
	state.mycenterMenus = [
		{
			title: t(`home.text22`),
			children: [
				{
					path: '/my/assets/overview',
					title: t(`home.text23`),
					icon: 'header/wallet-overview-icon'
				},
				{
					path: '/my/assets/futures-account',
					title: t(`home.text25`),
					icon: 'header/futures-account-icon'
				},
				{
					path: '/my/assets/copy-trade-account',
					title: t(`my.text133`)
				},
				{
					path: '/my/assets/spot-account',
					title: t(`my.text331`)
				},
				{
					path: '/my/assets/otc-account',
					title: t(`home.text24`),
					icon: 'header/spot-account-icon'
				}
			]
		},
		{
			title: t(`home.text17`),
			dividing: true,
			children: [
				// {
				// 	path: '/my/my-order/spot',
				// 	title: t(`home.text18`),
				// 	icon: 'header/order-spot-icon'
				// },
				// {
				// 	path: '/my/my-order/st-futures',
				// 	title: t(`home.text20`),
				// 	icon: 'header/order-spot-icon'
				// },
				{
					path: '/my/my-order/futures',
					title: t(`home.text7`),
					icon: 'header/order-spot-icon'
				},
				{
					path: '/my/my-order/c2c-order',
					title: t(`c2c.text86`),
					icon: 'buy-coin/c2cIcon'
				},
				{
					path: '/my/my-order/b2c-order',
					title: t(`buycoin.txt50`),
					icon: 'buy-coin/b2cIcon'
				},
				{
					path: '/my/my-order/wallet-history-record',
					title: t(`home.text21`),
					icon: 'header/wallet-history-record-icon'
				}
			]
		},
		{
			path: '/my/overview',
			title: t(`home.text26`)
		},
		{
			path: '/my/rebate',
			title: t(`my.text289`)
		},
		{
			path: '/my/coupon',
			title: t(`my.coupon`)
		},
		{
			path: '/my/account/security-settings',
			title: t('login.text57')
		},
		{
			path: '/my/account/authentication',
			title: t('my.text48')
		},
		{
			path: '/my/account/api-manager',
			title: t('my.text293')
		},
		{
			path: '/my/account-settings',
			title: t(`my.text290`)
		},
		{
			id: 'message',
			path: '/message-center',
			dividing: true,
			title: t(`my.text1`)
		}
	]
}
const langList = computed(() => appStore.lanList)
const globalLan = computed(() => appStore.globalLan)
const globalLanName = computed(() => {
	return langList.value.filter((item) => item.langKey === globalLan.value)[0]?.langName
})
watch(
	[() => locale.value, () => messages.value, () => userStore.isTrader],
	() => {
		initalMenus()
	},
	{
		deep: true,
		immediate: true
	}
)
watch(
	() => router.currentRoute.value,
	() => {
		state.searchDrawer = false
		initKolAuth()
	}
)
const handleToMessageCenter = () => {
	router.push('/message-center')
}

const handleToOverview = () => {
	router.push('/my/overview')
}

const handleToAccount = () => {
	router.push('/my/account')
}
const handleToInvit = () => {
	router.push('/my/rebate')
}
const handleToCoupon = () => {
	router.push('/my/coupon')
}
const handleCopyUID = () => {
	copyTextToClipboard(userStore.traderInfo?.id, {
		cb: () => {
			notice.success(t(`home.text134`))
		}
	})
}
const selectLang = ref('')
const handleConfirmChangeLang = async (item: { langKey: string }, reload: boolean = true) => {
	selectLang.value = item.langKey
	await appStore.setGlobalLan(item.langKey, true)
	state.changeLangShow = false
	if (userStore.isLogin) {
		// 设置通知语言才调用通知语言设置
		// try {
		// 	await setNotifyLang({ lang: item.langKey })
		// } catch (error) {}
		if (reload) location.reload()
	}
}

const handleChangeCurrency = (el: { lang_coin: string }) => {
	for (const key in appStore.publicInfo.market.rate) {
		if (Object.prototype.hasOwnProperty.call(appStore.publicInfo.market.rate, key)) {
			const item = appStore.publicInfo.market.rate[key]
			if (item.lang_coin === el.lang_coin) {
				appStore.setGlobalCurrencyInfo(item)
			}
		}
	}
	state.changeLangShow = false
}

const getMenuPath = (menu) => {
	if (menu.canMenuClick) {
		return menu.path
	}
	if (Array.isArray(menu.children) && menu.children.length > 0) {
		// 跳转子菜单
		return ''
	}
	if (menu && menu.path) {
		return menu.path
	}
}
const handleMenuSelect = (item: { path: string; disabled: boolean }) => {
	if (item.disabled) return
	item.show = true
}
const logout = () => {
	state.mycenterDrawer = false
	userStore.logOut()
}
const messageTypes = ref([
	// 公告
	{
		id: 115,
		title: 'router.txt35',
		activateIcon: 'message-center/message-bulletin-icon-activate',
		inactivateIcon: 'message-center/message-bulletin-icon-inactivate'
	},
	// 活动
	{
		id: 116,
		title: 'my.text266',
		activateIcon: 'message-center/message-activity-icon-activate',
		inactivateIcon: 'message-center/message-activity-icon-inactivate'
	},
	// 系统消息
	{
		id: 1,
		title: 'my.text264',
		activateIcon: 'message-center/system-icon',
		inactivateIcon: 'message-center/system-icon'
	},
	// 社区消息
	// {
	// 	id: 100,
	// 	title: 'home.text13',
	// 	activateIcon: 'message-center/community-icon',
	// 	inactivateIcon: 'message-center/community-icon'
	// },
	// 交易消息
	{
		id: 10,
		title: 'my.text7',
		activateIcon: 'message-center/trade-icon',
		inactivateIcon: 'message-center/trade-icon'
	},
	// 钱包消息
	{
		id: 2,
		title: 'my.text163',
		activateIcon: 'message-center/wallet-icon',
		inactivateIcon: 'message-center/wallet-icon'
	},
	// OTC消息
	{
		id: 7,
		title: 'community.text323',
		activateIcon: 'message-center/otc-icon',
		inactivateIcon: 'message-center/otc-icon'
	}
])
const getType = (tid: number) => {
	return messageTypes.value.find((item) => item.id === tid) || { activateIcon: '', title: '' }
}
const fetchUserMessage = async () => {
	messageObtain().then((res) => {
		if (res.records?.length) {
			state.tradeMessageAlarmList = res.records
		}
	})
	// userStore.getMessageAlarmList()
}
const unread = computed(() => {
	return state.tradeMessageAlarmList
		.map((item) => item.unreadCount)
		.reduce((pre, cur) => {
			return pre + cur
		}, 0)
})

const handleMessageDetail = (item: { tid: number; unreadCount: number }) => {
	if (item.tid) {
		if (item.tid === 100 && route.name === 'community-message') {
			return
		}
		router.push(`/message-center?tab=${item.tid}`)
	}
}
const searchText = computed(() => state.searchInValue)
const timer = ref()
const searchInput = (value: string) => {
	// 清空输入框的时候，将搜索tabs置为所有
	searchStore.setActive(SearchTabsEnum.all)
	if (!value) {
		state.searchStep = 'before'
		state.searchInValue = ''
		searchStore.setSearchValue('')
		searchStore.clearResult()
		clearTimeout(timer.value)
		return
	}
	// 延时500查询
	// if (searchInputFlag.value) {
	// 	clearTimeout(timer.value)
	// }
	// searchInputFlag.value = true
	// timer.value = setTimeout(() => {
	// 	state.searchText = value
	// 	onSearch(value)
	// }, 500)
	state.searchStep = 'search'
	onSearchInput()
}
const onSearchInput = debounce(
	() => {
		searchStore.resetPageInfo()
		searchStore.clearResult()
		searchStore.setNoData(false)
		state.searchResult = {}
		searchStore.active = 'all'
		onSearch(state.searchInValue)
	},
	500,
	{
		trailing: true
	}
)
const getResultFlag = ref(false)

const findFunction = computed(() => {
	const functions = mathRoute.value(state.searchInValue)
	return functions
})
const onSearch = async (searchValue: string, isTab = false, type?: any) => {
	if (!searchValue) {
		searchStore.active = 'all'
		if (type === 'enter') {
			const link = matchSetKey()
			const type = searchStore.searchConfig?.keywords?.type
			let toLink = `${link.link}/${link.transValue}`
			if (type !== 6) {
				if (type === 4) {
					toLink += '/overview'
				}
				router.push(toLink)
			} else {
				window.open(link.transValue)
			}
		}

		state.searchInValue = ''
		state.searchStep = 'before'
		return
	}
	state.isTab = isTab
	state.searchInValue = searchValue

	// if (getResultFlag.value) return
	// getResultFlag.value = true
	searchStore.setRefreshing(true)
	searchStore.setLoading(true)
	searchStore.setNoMore(false)
	searchStore.setNoData(false)
	let result: any = await getResult(searchValue)

	result = Object.assign(
		{ ...result },
		{
			functions: {
				count: findFunction.value.length,
				list: findFunction.value
			}
		}
	)
	searchStore.setSearchResult(result)
	searchStore.setSearchValue(searchValue)
	if (findFunction.value.length && !isTab) {
		state.searchStep = 'prefix'
	} else {
		state.searchStep = 'result'
	}

	searchStore.setRefreshing(false)
	searchStore.setLoading(false)
	getResultFlag.value = false
	// navTabs.value.resize()
}
const searchInputPl = computed(() => {
	const keyword = searchStore.searchConfig?.keywords?.keywords || t(`home.text14`)
	return keyword
})
const getResult = async (searchValue: string) => {
	let result = {}
	const params: any = {
		keyword: state.searchInValue,
		...searchStore.pageInfo,
		page: !searchStore.pageInfo.page ? 1 : searchStore.pageInfo.page
	}
	const isNotAll = searchStore.active !== 'all'
	params.tab = searchTabsMatch[searchStore.active]

	// if (isNotAll && !state.isTab) {
	// 	params.tab = searchTabsMatch[searchStore.active]
	// } else {
	// 	params.tab = 0
	// }
	result = await searchAll(params)
	if (searchStore.active == 'all') {
		// 如果是所有数据，则保存菜单
		searchStore.setactiveArr(result)
	}
	if (
		!result?.recharge?.count &&
		!result?.futures?.count &&
		!result?.community?.count &&
		!result?.traders?.count &&
		!result?.notices?.count &&
		!result?.questions?.count &&
		!result?.spot?.count &&
		!findFunction.value.length
	) {
		searchStore.setNoData(true)
	}

	if (
		result?.recharge?.list?.length ||
		result?.futures?.list?.length ||
		result?.community?.list?.length ||
		result?.traders?.list?.length ||
		result?.notices?.list?.length ||
		result?.questions?.list?.length ||
		result?.spot?.list?.length ||
		findFunction.value?.length
	) {
		searchStore.setNoData(false)
		searchStore.setHistorySearch(searchValue)
	}
	const activeTab: any = searchStore.active
	if (isNotAll && searchStore.pageInfo.page !== 0 && !state.isTab) {
		if (!result[activeTab]?.list) {
			searchStore.setNoMore(true)
		}
		if (result[activeTab]?.list?.length >= searchStore.result[activeTab]?.count) {
			searchStore.setNoMore(true)
		}
		const lastResult: any = formatResult(activeTab, result[activeTab])
		return lastResult
	} else {
		return result
	}

	// if (searchStore.active === SearchTabsEnum.all) {
	// 	params.pageSize = 6
	// 	result = await searchAll(params)
	// 	searchStore.setNoMore(true)
	// 	state.searchResult = result
	// 	if (
	// 		!result?.markets.count &&
	// 		!result?.futures.count &&
	// 		!result?.topics.count &&
	// 		!result?.traders.count &&
	// 		!result?.functions.count
	// 	) {
	// 		searchStore.setNoData(true)
	// 	}

	// 	if (
	// 		result?.markets?.list?.length ||
	// 		result?.futures?.list?.length ||
	// 		result?.topics?.list?.length ||
	// 		result?.traders?.list?.length
	// 	) {
	// 		searchStore.setNoData(false)
	// 		searchStore.setHistorySearch(searchValue)
	// 	}
	// 	return result
	// } else if (searchStore.active === SearchTabsEnum.markets) {
	// 	result = await searchMarkets(params)
	// 	if (result?.markets?.list?.length < searchStore.pageInfo.pageSize) {
	// 		searchStore.setNoMore(true)
	// 	}
	// 	state.searchResult.markets = formatResult('markets', result.markets)
	// 	if (!result.markets.count) searchStore.setNoData(true)
	// 	if (result?.markets?.list?.length) searchStore.setHistorySearch(searchValue)
	// 	return state.searchResult
	// } else if (searchStore.active === SearchTabsEnum.futures) {
	// 	result = await searchFutures(params)
	// 	if (result?.futures?.list?.length < searchStore.pageInfo.pageSize) {
	// 		searchStore.setNoMore(true)
	// 	}
	// 	state.searchResult.futures = formatResult('futures', result.futures)
	// 	if (!state.searchResult.futures?.count) searchStore.setNoData(true)
	// 	if (result?.futures?.list?.length) searchStore.setHistorySearch(searchValue)
	// 	return state.searchResult
	// } else if (searchStore.active === SearchTabsEnum.topics) {
	// 	result = await searchTopics(params)
	// 	if (result?.topics?.list?.length < searchStore.pageInfo.pageSize) {
	// 		searchStore.setNoMore(true)
	// 	}
	// 	state.searchResult.topics = formatResult('topics', result.topics)
	// 	if (!state.searchResult.topics?.count) searchStore.setNoData(true)
	// 	if (result?.topics?.list?.length) searchStore.setHistorySearch(searchValue)
	// 	return state.searchResult
	// } else if (searchStore.active === SearchTabsEnum.traders) {
	// 	result = await searchTraders(params)
	// 	if (result?.traders?.list?.length < searchStore.pageInfo.pageSize) {
	// 		searchStore.setNoMore(true)
	// 	}
	// 	state.searchResult.traders = formatResult('traders', result.traders)
	// 	if (!state.searchResult.traders?.count) searchStore.setNoData(true)
	// 	if (result?.traders?.list?.length) searchStore.setHistorySearch(searchValue)
	// 	return state.searchResult
	// } else if (searchStore.active === SearchTabsEnum.functions) {
	// 	result = await searchFunctions(params)
	// 	if (result?.functions?.list?.length < searchStore.pageInfo.pageSize) {
	// 		searchStore.setNoMore(true)
	// 	}
	// 	state.searchResult.functions = formatResult('functions', result.functions)
	// 	if (!state.searchResult.functions?.count) searchStore.setNoData(true)
	// 	if (result?.functions?.list?.length) searchStore.setHistorySearch(searchValue)
	// 	return state.searchResult
	// }
}
const cancelSearch = () => {
	state.searchPopoverShow = false
	state.searchInValue = ''
	state.searchStep = 'before'
	// 点击取消搜索的时候，将搜索tabs置为所有
	searchStore.setActive(SearchTabsEnum.all)
}

const searchOutsideClick = (e) => {
	if (e.target.nodeName === 'INPUT') return
	cancelSearch()
}
const formatResult = (type: string, result: { page: number; count: number; list: any }) => {
	const objectData = JSON.parse(JSON.stringify(searchStore.result))
	result.list = result?.list || []
	if (searchStore.pageInfo.page === 1) {
		objectData[type] = result
	} else {
		objectData[type] = {
			...result,
			list: objectData[type].list.concat(result.list)
		}
	}
	return objectData
}

const getUnreadMessageNum = async () => {
	const res = await getNoReadMessageCount()
	state.unreadCount = res.noReadMsgCount
}

const getUserMessage = () => {
	getUnreadMessageNum()
	fetchUserMessage()
}

watch(
	() => state.mycenterDrawer,
	() => {
		if (state.mycenterDrawer) getUnreadMessageNum()
	}
)

watch(
	[() => searchStore.pageInfo],
	() => {
		onSearch(searchStore.searchValue)
	},
	{
		deep: true,
		immediate: true
	}
)
watch(
	() => searchStore.active,
	() => {
		state.searchResult = {}
		onSearch(searchStore.searchValue, true)
	}
)
watch(
	() => userStore.isLogin,
	async () => {
		if (userStore.isLogin) {
			// 默认获取全部消息
			getUserMessage()

			await userStore.getIsTrader()
		} else {
			// isTrader.value = false
		}
		initalMenus()
	}
)

const fetchDownloadAppConfig = async () => {
	appStore.downloadAppConfig.iosDownloadConfig = await versionV1({ time: Date.now() }, 0)
	appStore.downloadAppConfig.androidDownloadConfig = await versionV1({ time: Date.now() }, 2)
}

const handleDownloadApp = () => {
	if (isAndroidEnv()) {
		appStore.handleToDownloadApp(2)
	} else {
		appStore.handleToDownloadApp(1)
	}
}
const showLangList = ref([])
watch(langList, (val) => {
	if (val?.length) {
		showLangList.value = langList.value
	}
})
watch(currencyList, (val) => {
	if (val?.length) {
		showCurrencyList.value = currencyList.value
	}
})
const searchLangInput = (str) => {
	showLangList.value = langList.value.filter((item) =>
		item.langName.toLocaleLowerCase().includes(str.toLocaleLowerCase())
	)
}
const showCurrencyList = ref([])
const searchCurrencyInput = (str) => {
	showCurrencyList.value = currencyList.value.filter((item) =>
		item.displayText.toLocaleLowerCase().includes(str.toLocaleLowerCase())
	)
}
watch(
	() => state.changeLangShow,
	() => {
		showLangList.value = langList.value
		showCurrencyList.value = currencyList.value
	}
)
watch([() => state.changeLangDrawer, () => state.phLangCurrencyTab], () => {
	state.searchLang = ''
	state.searchCurrency = ''
	showLangList.value = langList.value
	showCurrencyList.value = currencyList.value
})

// 标准合约排序
const sortStandardMenu = (menuList: Array, key: any) => {
	if (!key.isStandard) return menuList
	const standardContractGroupList = marketStore.standardContractGroupList
	if (standardContractGroupList && standardContractGroupList.length > 0) {
		const standardList: any = standardContractGroupList?.map((item: any) => {
			const someName = menuList.find((same) => same.value === item.kind)
			const symbol = item.contractList[0]?.symbol
			return {
				...someName,
				...item,
				path: symbol ? `/stFuture/${symbol}` : someName.path
			}
		})
		return standardList
	}
	return menuList
}

const getIsKol = async () => {
	if (userStore.isLogin) {
		const res = await isKol()
		if (!res) return
		userStore.isTrader = res.count >= 1
		// 如果不是kol
		if (Number(userStore.traderInfo.levelType) !== 4) {
			isTrader.value = res.count >= 1
		}
	}
}
const topics = ref([]) as any
const getTopicList = () => {
	talkingPointList().then((res) => {
		topics.value = res?.talkingPointList || []
	})
}

onBeforeMount(async () => {
	await appStore.getUserIpCountry() // 获取IP所属国家
	const initialLangSet = sessionStorage.getItem('initialLangSetByIp') // 存在sessionStorage，页面关闭再打开会重置该状态
	if (!initialLangSet && appStore.userIpCountry === 'BR') {
		// 根据IP设置语言
		await handleConfirmChangeLang({ langKey: 'pt_BR' }, false)
		sessionStorage.setItem('initialLangSetByIp', 'true') // 标记首次设置完成，不影响后续切换语言
	}
})

onMounted(async () => {
	getTopicList()

	bus.on(IEventBusName.updateNoMessageCount, getUserMessage)
	if (userStore.isLogin) {
		// 默认获取全部消息
		getUserMessage()
		await userStore.getIsTrader()
	}

	//
	initalMenus()
	// initMessageList()  // 暂时屏蔽现货
	await fetchDownloadAppConfig()
	await marketStore.fetchPerpetuaContract()
	// await marketStore.fetchStandardContract()
	bus.on(IEventBusName.closeLayoutSearchDialog, handleSearchMenu)
	if (userStore.isLogin) {
		userStore.updateUserInfo()
	}
})

onBeforeUnmount(() => {
	bus.off(IEventBusName.closeLayoutSearchDialog, handleSearchMenu)
	bus.off(IEventBusName.updateNoMessageCount, getUserMessage)
})

const showRisk = () => {
	if (userStore.isLogin) {
		router.push('/copy-trade').then(() => {
			rickAssessment.rickShow = true
		})
	} else {
		router.push('/login')
	}
}
const navigateWithLogin = (path: string) => {
	if (userStore.isLogin) {
		return path
	} else {
		return '/login'
	}
}
const futureSearchText = ref('')
const searchTabs = computed(() => {
	return [
		{
			label: t('sfutures.text146'),
			id: 1
		},
		{
			label: t('sfutures.text147'),
			id: 2
		}
	]
})
const futureActiveTab = ref(searchTabs.value[1].id)
const changeFutureSearchTab = (id: number) => {
	futureActiveTab.value = id
	if (id === 1) {
		if (userStore.isLogin) {
			marketStore.fetchPerpetualOptContract()
		}
	}
}
const perpContractListCache = ref([])
watch(
	() => marketStore.pertualMarketList,
	(val) => {
		perpContractListCache.value = sortPerpContractList(val)
		// if (!perpContractList.value.length) { //computed 不能赋值
		// 	perpContractList.value = perpContractListCache.value
		// }
	}
)
const perpContractList = computed(() => {
	const val = futureSearchText.value
	if (futureActiveTab.value === 1) {
		const a = marketStore.perpetualOptList || [] //自选
		return marketStore.pertualMarketList
			.filter((item) => {
				return a.findIndex((star) => star === item.id + '') > -1
			})
			.filter((item) => {
				return item.contractOtherName?.toLocaleLowerCase().includes(val.toLocaleLowerCase())
			})
	} else {
		if (val) {
			return perpContractListCache.value.filter((item) => {
				return item.contractOtherName?.toLocaleLowerCase().includes(val.toLocaleLowerCase())
			})
		} else {
			return perpContractListCache.value
		}
	}
})
const sortPerpContractList = (arr) => {
	const fileInfo = {
		sortType: 1, // 排序类型||数字  1 数字 2 字符
		sortName: 'sort',
		upOrDown: 'asc'
	}
	const jsonArr = JSON.parse(JSON.stringify(arr))
	if (futureSearchText.value) {
		const reg = new RegExp(futureSearchText.value, 'gim')
		const exactMatches = jsonArr.filter(
			(item: any) =>
				item?.contractOtherName?.toUpperCase() === futureSearchText.value?.toUpperCase()
		)
		const partialMatches = jsonArr.filter(
			(item: any) =>
				item.contractOtherName?.match(reg) &&
				item?.contractOtherName?.toUpperCase() !== futureSearchText.value?.toUpperCase()
		)
		const filterSort = [...exactMatches, ...fieldSort(partialMatches, fileInfo)]
		return marketStore.filterPannel(filterSort)
	} else {
		return marketStore.filterPannel(fieldSort(jsonArr, fileInfo))
	}
}
const initPertualMarketList = async () => {
	if (!marketStore.pertualMarketList.length) {
		await marketStore.fetchPerpetuaContract()
		marketStore.listenerPerpetuaWebWorker()
	}
}
initPertualMarketList()
const showKolModal = ref(false)
const closeKolAuthModal = () => {
	showKolModal.value = false
	try {
		const kolInfo = localStorage.getItem('kolAuthInfo') || ''
		if (kolInfo) {
			const obj = JSON.parse(kolInfo)
			obj.show = false
			localStorage.setItem('kolAuthInfo', JSON.stringify(obj))
		}
	} catch (error) {
		console.log(error)
	}
}
watch(
	() => userStore.isLogin,
	(val) => {
		initAuth()
	}
)
const initAuth = () => {
	if (userStore.isLogin) {
		userStore.getUserKycInfo().then((res) => {
			initKolAuth()
		})
	}
}
initAuth()
const initKolAuth = () => {
	let flag = false // 默认不显示弹窗
	try {
		const str = localStorage.getItem('kolAuthInfo')
		if (!str) {
			flag = true
		}
		if (str) {
			const obj = JSON.parse(str)
			const timeEnd = new Date().getTime()
			if (timeEnd - obj.timeStart > 24 * 60 * 60 * 1000) {
				flag = true
				obj.timeStart = timeEnd
				localStorage.setItem('kolAuthInfo', JSON.stringify(obj))
			}
		}
	} catch (error) {
		console.warn(error)
	}
	showKolModal.value =
		userStore.isLogin &&
		!userStore.hasKyc &&
		userStore.traderInfo.isKolInvited === 'true' &&
		flag &&
		route.path === '/'
	const info = {
		timeStart: new Date().getTime(),
		show: true
	}
	if (
		!localStorage.getItem('kolAuthInfo') &&
		userStore.kycInfo.authLevel !== undefined &&
		route.path === '/'
	) {
		localStorage.setItem('kolAuthInfo', JSON.stringify(info))
	}
}
const toAuth = () => {
	showKolModal.value = false
	router.push('/my/account/authentication')
}
const getToHomePath = () => {
	if (!registerStore.isKolInvited) {
		return '/'
	} else {
		return route.fullPath
	}
}
let isModel = ref(false)
let withdrawClick = () => {
	state.mycenterDrawer = false
	const { email, mobileNumber, googleStatus } = userStore.traderInfo
	const trueCount = [email, mobileNumber, googleStatus].filter(Boolean).length
	if (trueCount < 2) {
		isModel.value = true
	} else {
		isWeb.value ? router.push('/withdraw') : router.push('/withdraw?key=overview')
	}
}
</script>

<style scoped lang="scss">
.scroll {
	scrollbar-width: thin;
}

.scroll::-webkit-scrollbar {
	width: 4px !important;
}

/* Hide scrollbars but allow scrolling */
.no-scrollbar::-webkit-scrollbar {
	display: none;
	/* Chrome, Safari, Edge */
}

.no-scrollbar {
	-ms-overflow-style: none;
	/* IE and Edge */
	scrollbar-width: none;
	/* Firefox */
}

/* 设置滚动条轨道的样式 */
::-webkit-scrollbar-track {
	background: transparent;
}

.theme_box {
	.theme_icon_hover {
		display: none;
	}

	.theme_icon {
		display: block;
	}

	&:hover {
		.theme_icon_hover {
			display: block;
		}

		.theme_icon {
			display: none;
		}
	}
}

.bg-topic1 {
	background: linear-gradient(90deg, rgba(255, 145, 66, 0.1) 0%, rgba(255, 145, 66, 0) 100%);
}

.bg-topic2 {
	background: linear-gradient(90deg, rgba(234, 173, 54, 0.1) 0%, rgba(234, 173, 54, 0) 100%);
}

.bg-topic3 {
	background: linear-gradient(90deg, rgba(255, 206, 31, 0.1) 0%, rgba(255, 206, 31, 0) 100%);
}

.kol-header {
	background: var(--Background-Top-menu, rgba(0, 0, 0, 0.48));
	backdrop-filter: blur(12px);
}
</style>
