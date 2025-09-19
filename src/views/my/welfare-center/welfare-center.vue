<script setup lang="ts">
import { reactive, ref, nextTick, watch, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import BaseIcon from 'base/icon/index.vue'

import welfareLight from '@/assets/img/welfare-center/welfareLight.svg'
import welfareDark from '@/assets/img/welfare-center/welfareDark.svg'
import GiftActivateBGImg from '@/assets/img/welfare-center/gift-activate-bg.png'
import TaskBottomTriangleWhiteIcon from '@/assets/img/welfare-center/task-bottom-triangle-icon-white.svg'
import TaskBottomTriangleBlackIcon from '@/assets/img/welfare-center/task-bottom-triangle-icon-black.svg'
import TaskBGBorderImg from '@/assets/img/welfare-center/welfare-task-bg-black.png'
import TaskBGWhiteBorderImg from '@/assets/img/welfare-center/welfare-task-bg-white.png'
import TaskProCoverTriangle from '@/assets/img/welfare-center/task-bottom-cover-triangle-icon-black.svg'
import TaskProCoverTriangleWhite from '@/assets/img/welfare-center/task-bottom-cover-triangle-icon-white.svg'
import { useWindowResize } from '@/hooks/useWindowResize'
import helpProblem from '@/components/common/help-problem/index.vue'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/store/modules/theme.ts'
import { DEFAULT_THEME } from '@/constants'
import { useUserStore } from '@/store/modules/user'
import { useConnectAppStore } from '@/store/modules/connect-app/connect-app-store.ts'
import { IdentityAuditStatus_Enum } from '@/enums/setting'
import {
	getRewardsUserList,
	postNewbieTaskList,
	postRechargeTaskList,
	postReceiveCoupon
} from '@/api/welfare-center.ts'
import lottie from 'lottie-web'
import getTaskRewardsModalBg from '@/assets/img/welfare-center/get-task-rewards-modal-bg.png'
import getRewardsAniJsonData from '@/assets/lottie/welfare-center-get-rewards.json'

const { isWeb } = useWindowResize()
const proTaskContainer = ref()
const proTasksContainer = ref()
const themeStore = useThemeStore()
const userStore = useUserStore()
const connectAppStore = useConnectAppStore()
const { t, locale } = useI18n()
const lottieAniContainerRef = ref()
const allTaskRewards = computed(() => {
	return state.taskList.map((x) => +x.tokenNum).reduce((pre, next) => (pre += next), 0)
})

const state = reactive<any>({
	names: [],
	lock: false,
	selectedTaskIndex: -1,
	purchaseModalVisible: false,
	purchaseDrawerVisible: false,
	taskList: [],
	proTaskList: [],
	selectedProTaskIndex: 0,
	// 170 is task container width
	selectedBGLeft: 0,
	ruleModalVisible: false,
	ruleDrawerVisible: false,
	totalRecharge: 0,
	totalAward: 0,
	getRewardsModal: false,
	getRewardsTask: null,
	getRewardsTaskAniItem: null
})

const rulesList = [
	{
		requirePurchase: '100',
		rewards: 10,
		ruleDesNum: '20,000'
	},
	{
		requirePurchase: '500',
		rewards: 20,
		ruleDesNum: '40,000'
	},
	{
		requirePurchase: '1000',
		rewards: 50,
		ruleDesNum: '100,000'
	},
	{
		requirePurchase: '3000',
		rewards: 120,
		ruleDesNum: '240,000'
	},
	{
		requirePurchase: '5000',
		rewards: 200,
		ruleDesNum: '400,000'
	},
	{
		requirePurchase: '10000',
		rewards: 500,
		ruleDesNum: '1,000,000'
	},
	{
		requirePurchase: '25000',
		rewards: 800,
		ruleDesNum: '1,600,000'
	},
	{
		requirePurchase: '50000',
		rewards: 2000,
		ruleDesNum: '5,000,000'
	},
	{
		requirePurchase: '100000',
		rewards: 5000,
		ruleDesNum: '10,000,000'
	}
]

const faqs = computed(() => {
	return [
		{
			problem: t('welfareCenter.text43'),
			answers: [
				t('welfareCenter.text44'),
				t('welfareCenter.text45'),
				t('welfareCenter.text46'),
				t('welfareCenter.text47'),
				t('welfareCenter.text48')
			]
		},
		// {
		// 	problem: t('welfareCenter.text49'),
		// 	answers: [t('welfareCenter.text50'), t('welfareCenter.text51')]
		// },
		{
			problem: t('welfareCenter.text52'),
			answers: [
				t('welfareCenter.text53'),
				t('welfareCenter.text54'),
				t('welfareCenter.text55'),
				t('welfareCenter.text56'),
				t('welfareCenter.text57')
			]
		}
	]
})

const scrollContainer = ref()
let curLeft = 0
let maxScrollWidth = 0
const router = useRouter()

const handleScroll = () => {
	if (scrollContainer.value) {
		if (!state.lock) {
			scrollContainer.value.style.transform = `translateX(${(curLeft -= 0.4)}px)`
			if (Math.abs(curLeft) >= maxScrollWidth) {
				curLeft = 0
			}
		}
	}
	requestAnimationFrame(handleScroll)
}
const getCouponPath = () => {
	if (connectAppStore.isPlatformApp) {
		return ''
	} else {
		return '/my/coupon'
	}
}
const handleToCoupon = () => {
	if (connectAppStore.isPlatformApp) {
		connectAppStore.postMessage({ type: 6, data: {} })
	}
}

const handleMouseEnter = () => {
	state.lock = !state.lock
}

const handleSelectTask = (i: number) => {
	state.selectedProTaskIndex = i
	const containerRefs = document.querySelectorAll('.pro-tasks-container')
	let containerRef
	if (containerRefs.length) {
		if (isWeb.value) {
			containerRef = containerRefs[0]
		} else {
			containerRef = containerRefs[1]
		}

		const maxLeft = containerRef.getBoundingClientRect().width - 133
		const calcLeft = i * 133 - proTaskContainer.value.scrollLeft
		if (calcLeft > maxLeft) {
			state.selectedBGLeft = calcLeft

			setTimeout(() => {
				state.selectedBGLeft = maxLeft
			}, 200)
			return
		}

		if (calcLeft < 0) {
			state.selectedBGLeft = calcLeft

			setTimeout(() => {
				state.selectedBGLeft = 0
			}, 200)
			return
		}

		// 170 is task container width and minus scrollLeft
		state.selectedBGLeft = calcLeft
	}
}
const getStartTaskPath = (item: { status: number; id: number }) => {
	if (item.status === 1 && item.id === 1 && !connectAppStore.isPlatformApp) {
		if (userStore.isLogin) {
			return '/download'
			// return '/copy-trade?test=1'
		} else {
			return '/login'
		}
	} else if (item.status === 1 && item.id === 3 && !connectAppStore.isPlatformApp) {
		return '/futures/BTC-USDT'
	} else if (item.status === 1 && item.id === 4 && !connectAppStore.isPlatformApp) {
		return '/my/account/authentication'
	} else if (item.status === 1 && item.id === 5 && !connectAppStore.isPlatformApp) {
		return '/my/rebate'
	} else {
		return ''
	}
}
const handleClickStartTask = (item: { status: number; id: number }) => {
	if (item.status === 1) {
		switch (item.id) {
			case 1:
				if (userStore.isLogin) {
					console.log(123)

					if (connectAppStore.isPlatformApp) {
						connectAppStore.postMessage({ type: 7, data: {} })
					}
				} else {
					if (connectAppStore.isPlatformApp) {
						connectAppStore.postMessage({ type: 1, data: {} })
					}
				}
				break
			case 2:
				// show purchase modal
				if (isWeb.value) {
					state.purchaseModalVisible = true
				} else {
					state.purchaseDrawerVisible = true
				}

				break
			case 3:
				if (connectAppStore.isPlatformApp) {
					connectAppStore.postMessage({ type: 2, data: {} })
				}
				break
			case 4:
				if (connectAppStore.isPlatformApp) {
					if (userStore.traderInfo?.authStatus === IdentityAuditStatus_Enum.UNSUBMITTED) {
						connectAppStore.postMessage({ type: 8, data: {} })
					} else {
						connectAppStore.postMessage({ type: 3, data: {} })
					}
				}
				break
		}
	} else if (item.status === 2) {
		// get rewards
		fetchReceiveCoupon(item, 0)
	}
}

const fetchReceiveCoupon = async (item, type) => {
	if (item.status === 2) {
		await postReceiveCoupon({
			id: item.id,
			type
		})

		if (type) {
			fetchRechargeTaskList()
		} else {
			fetchNewbieTaskList()
		}

		state.getRewardsTask = item

		state.getRewardsModal = true
	}
}

const handleSelectFreshTask = (i: number) => {
	state.selectedTaskIndex = i
}

const handleTaskIcon = (item: { id: number }) => {
	switch (item.id) {
		case 1:
			// return themeStore.value === 'dark'
			// 	? 'welfare-center/register-icon-dark'
			// 	: 'welfare-center/register-icon'
			return themeStore.value === 'dark'
				? 'welfare-center/phone-download-dark'
				: 'welfare-center/phone-download'
		case 2:
			return themeStore.value === 'dark'
				? 'welfare-center/first-purchase-icon-dark'
				: 'welfare-center/first-purchase-icon'
		case 3:
			return 'welfare-center/first-trade-icon'
		case 4:
			return 'welfare-center/complete-kyc-icon'
		case 5:
			return themeStore.value === 'dark'
				? 'welfare-center/invite-icon-dark'
				: 'welfare-center/invite-icon-light'
		default:
			return 'welfare-center/complete-kyc-icon'
	}
}
const getPurchasePath = (method: number) => {
	if (!userStore.isLogin && !connectAppStore.isPlatformApp) {
		return '/login'
	} else if (method === 1 && !connectAppStore.isPlatformApp) {
		return '/deposit'
	} else if (method === 2 && !connectAppStore.isPlatformApp) {
		return '/buy-coin/optional'
	} else {
		return ''
	}
}
const handleToPurchase = (method: number) => {
	if (!userStore.isLogin) {
		if (connectAppStore.isPlatformApp) {
			connectAppStore.postMessage({ type: 1, data: {} })
		}
		return
	}
	if (method === 1) {
		// to purchase
		if (connectAppStore.isPlatformApp) {
			connectAppStore.postMessage({ type: 4, data: {} })
		}
	} else if (method === 2) {
		if (connectAppStore.isPlatformApp) {
			connectAppStore.postMessage({ type: 5, data: {} })
		}
	}
}

const handleBtnStatus = (item: { status: number; id: number }) => {
	let btnText = ''
	switch (item.status) {
		case 0:
			return t('welfareCenter.text36')
		case 1:
			if (item.id === 1) {
				if (userStore.isLogin) {
					btnText = t('newcomer.text7')
				} else {
					btnText = t('newcomer.text7')
				}
			} else if (item.id === 2) {
				btnText = t('welfareCenter.text38')
			} else if (item.id === 3) {
				btnText = t('welfareCenter.text39')
			} else if (item.id === 4) {
				btnText = t('welfareCenter.text40')
			} else if (item.id === 5) {
				btnText = t('newcomer.text7')
			}
			return btnText
		case 2:
			return t('welfareCenter.text41')
		case 3:
			return t('welfareCenter.text42')
	}
}

const handleRuleShow = () => {
	if (isWeb.value) {
		state.ruleModalVisible = true
	} else {
		state.ruleDrawerVisible = true
	}
}

const handleScrollProTask = () => {
	if (isWeb.value) {
		document.getElementById('app')?.scrollTo({ left: 0, top: 864, behavior: 'smooth' })
	} else {
		document.getElementById('app')?.scrollTo({ left: 0, top: 1348, behavior: 'smooth' })
	}
}

const fetchData = () => {
	fetchRewardsUserList()
	fetchNewbieTaskList()
	fetchRechargeTaskList()
}

watch(
	() => locale.value,
	() => {
		fetchData()
	}
)

const handleToTrade = () => {
	if (connectAppStore.isPlatformApp) {
		connectAppStore.postMessage({ type: 2, data: {} })
	}
}

const fetchRewardsUserList = async () => {
	const namesRes = await getRewardsUserList()
	if (namesRes && namesRes.list) {
		state.names = namesRes.list

		nextTick(() => {
			handleScrollNameBanner()
		})
	}
}

const handleProTaskRecharge = () => {
	if (isWeb.value) {
		state.purchaseModalVisible = true
	} else {
		state.purchaseDrawerVisible = true
	}
}

const fetchNewbieTaskList = async () => {
	const res = await postNewbieTaskList()
	if (res && Array.isArray(res.list)) {
		// special process task id is 1 and status is 0 then change 0 to 1
		res.list.forEach((task) => {
			if (task.id === 1 && !task.status) {
				task.status = 1
			}
		})
		state.taskList = res.list
	}
}

const fetchRechargeTaskList = async () => {
	const res = await postRechargeTaskList()
	if (res && Array.isArray(res.list)) {
		state.proTaskList = res.list
		state.totalRecharge = res.totalRecharge
		state.totalAward = res.totalAward
	}
}

const handleScrollNameBanner = () => {
	const { width } = scrollContainer.value.getBoundingClientRect()
	if (width) {
		maxScrollWidth = width / 2
		requestAnimationFrame(() => {
			handleScroll()
		})
	}
}

const handleProTaskBtn = (item: { status: number }) => {
	switch (item?.status) {
		case 2:
			return t('welfareCenter.text41')
		case 3:
			return t('welfareCenter.text42')
		default:
			return t('welfareCenter.text19')
	}
}

watch(
	() => state.getRewardsModal,
	() => {
		nextTick(() => {
			if (state.getRewardsModal && lottieAniContainerRef.value) {
				state.getRewardsTaskAniItem = lottie.loadAnimation({
					container: lottieAniContainerRef.value, // the dom element that will contain the animation
					renderer: 'svg',
					animationData: getRewardsAniJsonData,
					autoplay: true,
					loop: false
				})
			}
		})
	}
)
const init = () => {
	if (connectAppStore.isPlatformApp) {
		console.log('检测到app')
		addEventListener('deebit-app-loaded', () => {
			console.log('app 执行')
			fetchData()
		})
		connectAppStore.injectWindowFn()
	} else {
		fetchData()
	}
}
init()
let timer = null as any
onMounted(() => {
	if (connectAppStore.isPlatformApp && connectAppStore.appParams?.['exchange-token']) {
		fetchData()
	}
	if (!state.taskList?.length) {
		timer = setInterval(() => {
			if (state.taskList?.length) {
				if (timer) {
					clearInterval(timer)
				}
			} else {
				if (connectAppStore.isPlatformApp && connectAppStore.appParams?.['exchange-token']) {
					fetchData()
				}
				if (connectAppStore.isPlatformApp && !connectAppStore.appParams?.['exchange-token']) {
					connectAppStore.postMessage({ type: 9, data: {} })
				}
			}
		}, 500)
	}
})
onUnmounted(() => {
	if (timer) {
		clearInterval(timer)
	}
})
</script>

<template>
	<div
		:class="themeStore.value === 'dark' ? 'bg-link-default' : 'bg-background-secondary'"
		class="h-10 py-2.5 flex w-full overflow-hidden">
		<div
			ref="scrollContainer"
			class="flex"
			@mouseenter="handleMouseEnter"
			@mouseleave="handleMouseEnter">
			<div
				:key="i"
				v-for="(item, i) in state.names"
				class="flex min-w-fit items-center text-center text-text-primary cursor-pointer">
				<div class="px-6">
					<base-icon
						name="logo-icon"
						:class="themeStore.value === 'dark' ? 'text-always-white' : 'text-always-black'"
						:size="30" />
				</div>
				<div
					class="name-container transition-all"
					:class="themeStore.value === 'dark' ? 'text-always-white' : 'text-always-black'">
					{{ $t('welfareCenter.text58', { ...item }) }}
				</div>
			</div>
			<div
				:key="i"
				v-for="(item, i) in state.names"
				class="flex min-w-fit items-center text-center text-text-primary cursor-pointer">
				<div class="px-6">
					<base-icon name="logo-icon" class="text-text-primary" :size="30" />
				</div>
				<span class="name-container transition-all text-always-black">
					{{ $t('welfareCenter.text58', { ...item }) }}
				</span>
			</div>
		</div>
	</div>
	<div class="">
		<div class="web-container web:block ph:hidden pd:hidden mt-[40px] mb-[48px]">
			<div class="flex justify-between">
				<div class="text-style-h-2-700 text-text-primary">
					<div class="flex justify-between">
						<h3 class="text-style-h-3-700 text-text-primary new-fish-area">
							{{ $t('welfareCenter.text1') }}
						</h3>
					</div>
					<div class="mt-[16px]">{{ $t('welfareCenter.text3') }}</div>
					<div class="mt-[4px]">
						{{ $t('welfareCenter.text4') }}
						<span class="text-text-brand">{{ $t('welfareCenter.text59') }}</span>
					</div>
					<div class="my-[26px]">
						<img
							class="w-[380px] h-[380px]"
							:src="themeStore.value === DEFAULT_THEME ? welfareDark : welfareLight"
							alt="" />
					</div>
					<div class="">
						<router-link
							:to="getCouponPath()"
							v-if="userStore.isLogin"
							@click="handleToCoupon"
							class="myTicket rounded-full cursor-pointer bg-background-tertiary flex items-center text-style-medium-500 text-text-primary">
							{{ $t('welfareCenter.text2') }}
						</router-link>
					</div>
				</div>
				<div class="relative">
					<template v-if="!state.taskList.length">
						<n-skeleton :width="550" :height="120" :sharp="false" size="large" />
						<n-skeleton :width="550" class="mt-5" :height="120" :sharp="false" size="large" />
						<n-skeleton :width="550" class="mt-5" :height="120" :sharp="false" size="large" />
						<n-skeleton :width="550" class="mt-5" :height="120" :sharp="false" size="large" />
					</template>
					<template :key="item.id" v-for="(item, i) in state.taskList">
						<div
							@click="handleSelectFreshTask(i)"
							v-if="item.status"
							:class="state.selectedTaskIndex === i && '!border-border-input'"
							class="px-[24px] py-[16px] mb-[16px] flex rounded-xl bg-background-secondary border-solid hover:border-border-input border-transparent border-[2px]">
							<base-icon
								class="hover:scale-110 transition-all"
								:name="handleTaskIcon(item)"
								:size="80"></base-icon>
							<div class="flex justify-between w-[100%]">
								<div class="pl-6 pr-10">
									<h5 class="text-style-h-5-700 flex items-center">
										{{ item.content.title2 }}
										<n-popover
											class="bg-background-tooltip"
											v-if="[2, 3].includes(item.id)"
											trigger="hover">
											<template #trigger>
												<base-icon
													name="welfare-center/task-qes-icon"
													class="text-text-tertiary ml-1"
													:size="24"></base-icon>
											</template>
											<div class="text-style-small-400 text-text-primary">
												{{ item.id === 2 ? $t('welfareCenter.text5') : $t('welfareCenter.text6') }}
											</div>
										</n-popover>
									</h5>
									<div
										:class="item.status > 1 ? 'bg-text-primary' : 'bg-border-strong'"
										class="rounded my-2 w-[328px] h-[6px]"></div>
									<div>
										<span class="text-style-small-400">
											{{ item.status > 1 ? item.tokenNum : 0 }}
										</span>
										<span class="text-text-tips text-style-small-400">
											/{{ item.tokenNum }} USDT {{ $t('welfareCenter.text7') }}
										</span>
									</div>
								</div>
								<div class="flex h-auto items-center">
									<router-link
										:to="getStartTaskPath(item)"
										@click="handleClickStartTask(item)"
										:class="
											[2, 1].includes(item.status) &&
											'!bg-background-inverse-primary !text-text-inverse-primary'
										"
										class="w-[120px] cursor-pointer text-center text-style-medium-500 text-text-disabled h-10 flex justify-center rounded-full items-center bg-background-disabled">
										{{ handleBtnStatus(item) }}
									</router-link>
								</div>
							</div>
						</div>
						<div
							@click="handleSelectFreshTask(i)"
							v-else
							:class="state.selectedTaskIndex === i && '!border-border-input'"
							class="min-w-[592px] p-6 box-content border-solid hover:border-border-input border-transparent border-[2px] mb-6 flex rounded-xl justify-between bg-background-secondary">
							<h5 class="text-text-primary text-style-h-5-700 flex items-center">
								{{ item.content.title1 }}
							</h5>
							<div class="flex h-auto items-center">
								<div
									class="w-[120px] cursor-not-allowed text-center text-style-medium-500 text-text-disabled h-10 flex justify-center rounded-full items-center bg-background-disabled">
									{{ handleBtnStatus(item) }}
								</div>
							</div>
						</div>
					</template>
					<div
						v-if="state.taskList.length && state.taskList.every((x) => x.status === 3)"
						class="absolute top-0 flex flex-col items-center justify-center left-0 w-full h-full bg-background-mask rounded-xl">
						<base-icon name="welfare-center/complete-whole-task-icon" :size="96"></base-icon>
						<h3 class="text-center text-style-h-3-700 mt-8 text-always-white">
							<div>{{ $t('welfareCenter.text8') }}</div>
							{{ $t('welfareCenter.text9') }}
							<span class="text-text-brand">${{ allTaskRewards }}</span>
						</h3>
						<div class="text-style-medium-500 mt-3 text-always-white">
							{{ $t('welfareCenter.text10') }}
						</div>
						<div
							@click="handleScrollProTask"
							class="mt-8 cursor-pointer text-text-brand text-style-medium-500 flex items-center">
							{{ $t('welfareCenter.text11') }}
							<base-icon class="ml-1" name="welfare-center/to-pro-task-icon" :size="16"></base-icon>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="web:hidden ph:block pd:block px-4 py-6">
			<div class="flex justify-between">
				<h6 class="text-style-h-6-700 text-text-primary new-fish-area">
					{{ $t('welfareCenter.text1') }}
				</h6>
			</div>
			<div class="w-full flex flex-wrap justify-center py-6">
				<h5 class="w-full text-center text-style-h-5-700">{{ $t('welfareCenter.text3') }}</h5>
				<h5 class="w-full text-center text-style-h-5-700 mt-2">
					{{ $t('welfareCenter.text4') }}
					<span class="text-text-brand">5,000+ USDT</span>
				</h5>
				<div class="flex w-full justify-center">
					<router-link
						:to="getCouponPath()"
						v-if="userStore.isLogin"
						@click="handleToCoupon"
						class="mt-6 cursor-pointer bg-background-tertiary py-[6px] flex items-center px-2.5 text-style-medium-500 text-text-primary ph:w-[120px] justify-center rounded-[32px]">
						{{ $t('welfareCenter.text2') }}
					</router-link>
				</div>
				<div class="mt-6 w-full flex justify-center">
					<img
						class="w-[185px] h-[185px]"
						:src="themeStore.value === DEFAULT_THEME ? welfareDark : welfareLight"
						alt="" />
				</div>
			</div>
			<div class="relative">
				<template :key="item.id" v-for="(item, i) in state.taskList">
					<div
						@click="handleSelectFreshTask(i)"
						v-if="item.status"
						:class="state.selectedTaskIndex === i && '!border-border-input'"
						class="p-2 mb-6 flex flex-wrap rounded-xl bg-background-secondary border-solid hover:border-border-input border-transparent border-[2px]">
						<div class="w-full">
							<div class="text-style-medium-700 flex items-center">
								<base-icon
									class="hover:scale-125 transition-all pr-2"
									:name="handleTaskIcon(item)"
									:size="32"></base-icon>
								{{ item.content.title2 }}
								<n-popover
									class="bg-background-tooltip"
									v-if="[2, 3].includes(item.id)"
									trigger="hover">
									<template #trigger>
										<base-icon
											name="welfare-center/task-qes-icon"
											class="text-text-tertiary ml-1"
											:size="24"></base-icon>
									</template>
									<div class="text-style-small-400 text-text-primary">
										{{ item.id === 2 ? $t('welfareCenter.text5') : $t('welfareCenter.text6') }}
									</div>
								</n-popover>
							</div>
							<div
								:class="item.status > 1 ? 'bg-text-primary' : 'bg-border-strong'"
								class="rounded my-2 w-full h-[6px]"></div>
							<div>
								<span class="text-style-small-400">{{ item.status > 1 ? item.tokenNum : 0 }}</span>
								<span class="text-text-tips text-style-small-400">
									/{{ item.tokenNum }} USDT {{ $t('welfareCenter.text7') }}
								</span>
							</div>
						</div>
						<div class="flex mt-2 w-full h-auto justify-end">
							<router-link
								:to="getStartTaskPath(item)"
								@click="handleClickStartTask(item)"
								:class="
									[2, 1].includes(item.status) &&
									'!bg-background-inverse-primary !text-text-inverse-primary'
								"
								class="w-[120px] cursor-pointer text-center text-style-medium-500 text-text-disabled h-10 flex justify-center rounded-full items-center bg-background-disabled">
								{{ handleBtnStatus(item) }}
							</router-link>
						</div>
					</div>
					<div
						@click="handleSelectFreshTask(i)"
						v-else
						:class="state.selectedTaskIndex === i && '!border-border-input'"
						class="w-full box-border p-2 border-solid hover:border-border-input border-transparent border-[2px] mb-6 flex rounded-xl justify-between bg-background-secondary">
						<h5 class="text-text-primary text-style-h-5-700 flex items-center">
							{{ item.content.title1 }}
						</h5>
						<div class="flex h-auto items-center">
							<div
								class="w-[120px] text-center cursor-pointer text-style-medium-500 text-text-disabled h-10 flex justify-center rounded-full items-center bg-background-disabled">
								{{ handleBtnStatus(item) }}
							</div>
						</div>
					</div>
				</template>
				<div
					v-if="state.taskList.length && state.taskList.every((x) => x.status === 3)"
					class="absolute ph:left-[-16px] pd:left-[-16px] ph:w-[calc(100%+32px)] pd:w-[calc(100%+32px)] ph:rounded-[0px] pd:rounded-[0px] top-0 flex flex-col items-center justify-center left-0 w-full h-full bg-background-mask rounded-xl">
					<base-icon name="welfare-center/complete-whole-task-icon" :size="96"></base-icon>
					<h3 class="text-center text-style-h-3-700 mt-8 text-always-white">
						<div>{{ $t('welfareCenter.text8') }}</div>
						{{ $t('welfareCenter.text9') }}
						<span class="text-text-brand">${{ allTaskRewards }}</span>
					</h3>
					<div class="text-style-medium-500 mt-3 text-always-white">
						{{ $t('welfareCenter.text10') }}
					</div>
					<div
						@click="handleScrollProTask"
						class="mt-8 cursor-pointer text-text-brand text-style-medium-500 flex items-center">
						{{ $t('welfareCenter.text11') }}
						<base-icon class="ml-1" name="welfare-center/to-pro-task-icon" :size="16"></base-icon>
					</div>
				</div>
			</div>
		</div>
	</div>
	<div ref="proTasksContainer" class="p-10 ph:px-4 ph:py-6 pd:px-4 pd:py-6 bg-background-secondary">
		<div class="web-container web:block ph:hidden pd:hidden">
			<div class="w-fit">
				<h3 class="text-style-h-3-700 text-text-primary new-fish-area">
					{{ $t('welfareCenter.text11') }}
				</h3>
			</div>
			<div class="pt-5">
				<h2 class="text-style-h-2-700 text-text-primary">{{ $t('welfareCenter.text12') }}</h2>
				<div class="mt-1 text-style-body-500 text-text-tertiary">
					{{ $t('welfareCenter.text13') }}
				</div>
			</div>
			<div class="pt-6 flex">
				<div class="w-[320px] mr-6">
					<div class="text-style-body-500 text-text-tertiary">{{ $t('welfareCenter.text14') }}</div>
					<h4 class="text-style-h-4-700 mt-1">{{ state.totalRecharge }}</h4>
				</div>
				<div class="w-[320px]">
					<div class="text-style-body-500 text-text-tertiary">{{ $t('welfareCenter.text15') }}</div>
					<h4 class="text-style-h-4-700 mt-1">{{ state.totalAward }}</h4>
				</div>
			</div>
			<div class="relative">
				<div
					ref="proTaskContainer"
					class="mt-10 h-[188px] relative box-content overflow-x-auto pro-tasks-container rounded-3xl bg-background-primary flex">
					<div
						:key="item.id"
						@click="handleSelectTask(i)"
						v-for="(item, i) in state.proTaskList"
						:style="{
							left: `${i * 133}px`
						}"
						class="w-[133px] h-[188px] rounded-2xl absolute rounded-b-[40px] task-container pt-[46px] pb-[36px] top-[-20px] flex justify-center flex-wrap"
						style="cursor: pointer">
						<div
							class="flex gift-container bg-cover w-20 h-20 bg-background-primary justify-center items-center"
							:style="{
								backgroundImage: `url(${item.status === 2 && GiftActivateBGImg})`
							}">
							<base-icon
								v-if="[0, 1].includes(item.status)"
								name="welfare-center/gift-inacitvate-lock-icon-"
								:size="40"></base-icon>
							<base-icon
								v-if="item.status === 2"
								name="welfare-center/gift-acitvate-icon"
								:size="40"></base-icon>
							<base-icon
								v-if="item.status === 3"
								name="welfare-center/gift-acitvate-icon2"
								:size="40"></base-icon>
						</div>
						<h6 class="text-text-tips text-style-h-6-700 w-full text-center">
							{{ item.tokenNum }} USDT
						</h6>
						<div class="text-text-tips text-style-medium-400 text-center">
							{{ $t('welfareCenter.text16') }}
						</div>
						<!--						<div class="absolute bottom-[2px]" v-if="i === state.selectedProTaskIndex">-->
						<!--							<img :src="TaskBottomTriangleWhiteIcon" alt="" />-->
						<!--						</div>-->
					</div>
				</div>
				<div class="mt-10 rounded-3xl flex justify-center bg-background-primary">
					<div class="flex w-full flex-wrap items-center p-6">
						<div class="flex-1">
							<h6 class="w-full text-style-h-6-700 text-text-primary">
								{{ $t('welfareCenter.text17') }} ≥
								{{
									state.proTaskList.length &&
									state.proTaskList[state.selectedProTaskIndex].condition
								}}USDT
							</h6>
							<div class="w-full mt-4 h-[6px] bg-border-strong rounded relative overflow-hidden">
								<div
									v-if="state.totalRecharge && state.proTaskList[state.selectedProTaskIndex]"
									:style="{
										width: `${(state.totalRecharge / state.proTaskList[state.selectedProTaskIndex].condition) * 100}%`
									}"
									class="absolute h-full top-0 left-0 bg-text-primary rounded-[2px]"></div>
							</div>
							<div class="mt-[6px] w-full">
								<span class="text-style-small-400">{{ state.totalRecharge }}</span>
								<span class="text-text-tips text-style-small-400">
									/{{
										state.proTaskList.length &&
										state.proTaskList[state.selectedProTaskIndex].condition
									}}
								</span>
							</div>
						</div>
						<div class="pl-6 h-full flex items-center">
							<div
								@click="handleProTaskRecharge"
								class="px-4 py-2.5 cursor-pointer rounded-full bg-background-inverse-primary text-style-medium-500 text-text-inverse-primary">
								{{ $t('welfareCenter.text18') }}
							</div>
						</div>
					</div>
					<div
						class="border-l-[1px] relative min-w-[400px] items-center h-30 flex border-solid border-border-gutter">
						<div
							@click="fetchReceiveCoupon(state.proTaskList[state.selectedProTaskIndex], 1)"
							:class="
								state.proTaskList[state.selectedProTaskIndex]?.status === 2
									? 'bg-background-inverse-primary text-text-inverse-primary'
									: 'bg-background-disabled'
							"
							class="px-4 cursor-pointer py-2.5 rounded-full w-[180px] text-style-medium-500 text-text-disabled box-content flex justify-center items-center h-5 ml-[60px]">
							{{ handleProTaskBtn(state.proTaskList[state.selectedProTaskIndex]) }}
						</div>
						<div
							@click="handleRuleShow"
							class="cursor-pointer flex absolute text-style-medium-400-underline text-text-primary right-4 bottom-4">
							{{ $t('welfareCenter.text20') }}
							<base-icon name="arrow" class="text-text-primary ml-1" :size="20"></base-icon>
						</div>
					</div>
				</div>
				<div
					class="w-[133px] h-[240px] pointer-events-none absolute top-[-24px] transition-all flex flex-wrap justify-center border-img-container"
					:style="{ left: state.selectedBGLeft + 'px' }">
					<img
						:src="themeStore.value === DEFAULT_THEME ? TaskBGWhiteBorderImg : TaskBGBorderImg"
						alt="" />
					<div class="w-full flex justify-center absolute bottom-0.5">
						<img
							:src="
								themeStore.value !== DEFAULT_THEME
									? TaskBottomTriangleWhiteIcon
									: TaskBottomTriangleBlackIcon
							"
							class="w-[80px] h-[14px]"
							alt="" />
					</div>
					<div class="w-full flex justify-center absolute bottom-[-26px]">
						<img
							:src="
								themeStore.value !== DEFAULT_THEME
									? TaskProCoverTriangle
									: TaskProCoverTriangleWhite
							"
							class="w-[80px] h-[14px]"
							alt="" />
					</div>
				</div>
			</div>
		</div>
		<div class="w-full web:hidden ph:block pd:block">
			<div class="w-fit">
				<h6 class="text-style-h-6-700 text-text-primary new-fish-area">
					{{ $t('welfareCenter.text11') }}
				</h6>
			</div>
			<div class="pt-6">
				<h5 class="text-style-h-5-700 text-center text-text-primary">
					{{ $t('welfareCenter.text12') }}
				</h5>
				<div class="mt-1 text-style-small-400 text-center text-text-tertiary">
					{{ $t('welfareCenter.text13') }}
				</div>
			</div>
			<div class="pt-6 flex">
				<div class="w-[320px] mr-6">
					<div class="text-style-small-400 text-text-tertiary">
						{{ $t('welfareCenter.text14') }}
					</div>
					<div class="text-style-body-700">{{ state.totalRecharge }}</div>
				</div>
				<div class="w-[320px]">
					<div class="text-style-small-400 text-text-tertiary">
						{{ $t('welfareCenter.text15') }}
					</div>
					<div class="text-style-body-700">{{ state.totalAward }}</div>
				</div>
			</div>
			<div class="relative">
				<div
					ref="proTaskContainer"
					class="py-9 mt-10 h-[118px] relative box-content overflow-x-auto pro-tasks-container rounded-3xl bg-background-primary flex">
					<div
						:key="item.id"
						@click="handleSelectTask(i)"
						v-for="(item, i) in state.proTaskList"
						:style="{
							left: `${i * 133}px`
						}"
						class="w-[133px] rounded-2xl absolute rounded-b-[40px] task-container pt-[50px] top-[-20px] flex justify-center flex-wrap">
						<div
							class="flex gift-container bg-cover w-20 h-20 bg-background-primary justify-center items-center"
							:style="{
								backgroundImage: `url(${item.status === 2 && GiftActivateBGImg})`
							}">
							<base-icon
								v-if="[0, 1].includes(item.status)"
								name="welfare-center/gift-inacitvate-lock-icon-"
								:size="40"></base-icon>
							<base-icon
								v-if="item.status === 2"
								name="welfare-center/gift-acitvate-icon"
								:size="40"></base-icon>
							<base-icon
								v-if="item.status === 3"
								name="welfare-center/gift-inacitvate-icon"
								:size="40"></base-icon>
						</div>
						<h6 class="text-text-tips text-style-h-6-700 w-full text-center">
							{{ item.tokenNum }} USDT
						</h6>
						<div class="text-text-tips text-style-medium-400 text-center">
							{{ $t('welfareCenter.text16') }}
						</div>
						<!--						<div class="absolute bottom-[2px]" v-if="i === state.selectedProTaskIndex">-->
						<!--							<img :src="TaskBottomTriangleWhiteIcon" alt="" />-->
						<!--						</div>-->
					</div>
				</div>
				<div class="mt-10 rounded-3xl flex flex-wrap justify-center bg-background-primary">
					<div class="flex w-full flex-wrap items-center pt-4 px-2 pb-2">
						<div class="flex-1">
							<div class="w-full flex justify-between">
								<div class="text-style-medium-700 text-text-primary">
									{{ $t('welfareCenter.text17') }} ≥
									{{
										state.proTaskList.length &&
										state.proTaskList[state.selectedProTaskIndex].condition
									}}USDT
								</div>
								<div class="h-full flex items-center">
									<div
										@click="handleProTaskRecharge"
										class="px-2.5 cursor-pointer py-[6px] rounded-full bg-background-inverse-primary text-style-medium-500 text-text-inverse-primary">
										{{ $t('welfareCenter.text18') }}
									</div>
								</div>
							</div>
							<div class="w-full mt-4 h-[6px] bg-border-strong rounded relative overflow-hidden">
								<div
									v-if="state.totalRecharge && state.proTaskList[state.selectedProTaskIndex]"
									:style="{
										width: `${(state.totalRecharge / state.proTaskList[state.selectedProTaskIndex].condition) * 100}%`
									}"
									class="absolute h-full top-0 left-0 bg-text-primary rounded-[2px]"></div>
							</div>
							<div class="mt-[6px] w-full">
								<span class="text-style-small-400">{{ state.totalRecharge }}</span>
								<span class="text-text-tips text-style-small-400">
									/
									{{
										state.proTaskList.length &&
										state.proTaskList[state.selectedProTaskIndex].condition
									}}
								</span>
							</div>
						</div>
					</div>
					<div
						class="border-t-[1px] w-full flex-wrap p-4 relative items-center h-30 flex border-solid border-border-gutter">
						<div
							:class="
								state.proTaskList[state.selectedProTaskIndex]?.status === 2
									? 'bg-background-inverse-primary text-text-inverse-primary'
									: 'bg-background-disabled'
							"
							@click="fetchReceiveCoupon(state.proTaskList[state.selectedProTaskIndex], 1)"
							class="px-4 cursor-pointer py-2.5 rounded-full w-full text-style-medium-500 text-text-disabled box-content flex justify-center items-center h-5">
							{{ handleProTaskBtn(state.proTaskList[state.selectedProTaskIndex]) }}
						</div>
						<div
							@click="handleRuleShow"
							class="cursor-pointer w-full flex text-style-medium-400-underline justify-end text-text-primary mt-4">
							{{ $t('welfareCenter.text20') }}
							<base-icon name="arrow" class="text-text-primary ml-1" :size="20"></base-icon>
						</div>
					</div>
				</div>
				<div
					class="w-[133px] h-[240px] pointer-events-none absolute top-[-22px] transition-all flex flex-wrap justify-center border-img-container"
					:style="{ left: state.selectedBGLeft + 'px' }">
					<img
						:src="themeStore.value === DEFAULT_THEME ? TaskBGWhiteBorderImg : TaskBGBorderImg"
						alt="" />
					<div class="w-full flex justify-center absolute bottom-0.5">
						<img
							:src="
								themeStore.value !== DEFAULT_THEME
									? TaskBottomTriangleWhiteIcon
									: TaskBottomTriangleBlackIcon
							"
							class="w-[80px] h-[14px]"
							alt="" />
					</div>
					<div class="w-full flex justify-center absolute bottom-[-26px]">
						<img
							:src="
								themeStore.value !== DEFAULT_THEME
									? TaskProCoverTriangle
									: TaskProCoverTriangleWhite
							"
							class="w-[80px] h-[14px]"
							alt="" />
					</div>
				</div>
			</div>
		</div>
	</div>
	<div class="web-container py-20 ph:px-[16px] pd:px-[16px]">
		<div class="">
			<h1 :class="[isWeb ? 'text-style-large-700 pb-[40px]' : 'text-style-h-3-700 pb-[24px]']">
				{{ 'FAQ' || $t(`copy.txt29`) }}
			</h1>
			<div :class="[isWeb ? '' : '']">
				<helpProblem :list="faqs" :index="0" />
			</div>
		</div>
	</div>
	<n-modal
		:style="{
			'--n-padding-left': '24px',
			'--n-padding-bottom': '24px',
			'--n-border-radius': '8px'
		}"
		:show="state.purchaseModalVisible">
		<n-card style="width: fit-content" size="huge" :bordered="false">
			<div class="min-w-[326px]">
				<div class="flex justify-between">
					<h6 class="text-style-h-6-700 text-text-primary">{{ $t('welfareCenter.text21') }}</h6>
					<base-icon
						@click="state.purchaseModalVisible = false"
						name="close"
						:size="24"></base-icon>
				</div>
				<div class="bg-background-tertiary rounded-lg mt-4">
					<router-link
						:to="getPurchasePath(1)"
						class="p-3 cursor-pointer flex"
						@click="handleToPurchase(1)">
						<base-icon name="welfare-center/btc-task-icon" :size="20"></base-icon>
						<div class="pl-2 flex-1">
							<div class="text-text-primary text-style-medium-400 flex justify-between">
								{{ $t('welfareCenter.text22') }}
								<base-icon name="arrow" class="text-text-tips" :size="20"></base-icon>
							</div>
							<div class="text-text-tips text-style-small-400">
								{{ $t('welfareCenter.text23') }}
							</div>
						</div>
					</router-link>
				</div>
				<div class="bg-background-tertiary rounded-lg mt-4">
					<router-link
						:to="getPurchasePath(2)"
						class="p-3 cursor-pointer flex"
						@click="handleToPurchase(2)">
						<base-icon name="welfare-center/dollor-task-icon" :size="20"></base-icon>
						<div class="pl-2 flex-1">
							<div class="text-text-primary text-style-medium-400 flex justify-between">
								{{ $t('welfareCenter.text24') }}
								<base-icon name="arrow" class="text-text-tips" :size="20"></base-icon>
							</div>
							<div class="text-text-tips text-style-small-400">
								{{ $t('welfareCenter.text25') }}
							</div>
						</div>
					</router-link>
				</div>
			</div>
		</n-card>
	</n-modal>
	<n-modal
		:style="{
			'--n-padding-left': '24px',
			'--n-padding-bottom': '24px',
			'--n-border-radius': '8px'
		}"
		@mask-click="state.ruleModalVisible = false"
		:show="state.ruleModalVisible">
		<n-card style="width: fit-content" size="huge" :bordered="false">
			<div class="flex justify-between">
				<h6 class="text-style-h-6-700 text-text-primary">{{ $t('welfareCenter.text20') }}</h6>
				<base-icon @click="state.ruleModalVisible = false" name="close" :size="24"></base-icon>
			</div>
			<div class="text-text-primary text-style-medium-400 mt-6">
				<p>1. {{ $t('welfareCenter.text26') }}</p>
				<p>2. {{ $t('welfareCenter.text27') }}</p>
				<p>3. {{ $t('welfareCenter.text28') }}</p>
				<p>4. {{ $t('welfareCenter.text29') }}</p>
			</div>
			<div class="mt-2">
				<table class="border-collapse border-[1px] border-solid border-border-strong">
					<thead>
						<tr>
							<th
								class="w-[317px] text-left pl-2 bg-border-gutter h-[56px] leading-[56px] border-[1px] border-solid border-border-strong"
								scope="col">
								{{ $t('welfareCenter.text30') }}
							</th>
							<th
								class="w-[317px] text-left pl-2 bg-border-gutter h-[56px] leading-[56px] border-[1px] border-solid border-border-strong"
								scope="col">
								{{ $t('welfareCenter.text31') }}
							</th>
							<th
								class="w-[317px] text-left pl-2 bg-border-gutter h-[56px] leading-[56px] border-[1px] border-solid border-border-strong"
								scope="col">
								{{ $t('welfareCenter.text32') }}
							</th>
						</tr>
					</thead>
					<tbody>
						<tr :key="i" v-for="(item, i) in rulesList">
							<th
								class="border-[1px] pl-2 text-left text-style-medium-400 border-solid border-border-strong"
								scope="row">
								{{ $t('welfareCenter.text33') }} ≥ {{ item.requirePurchase }} USDT
							</th>
							<th
								class="border-[1px] pl-2 text-left text-style-medium-400 border-solid border-border-strong"
								scope="row">
								{{ item.rewards }} USDT
							</th>
							<th
								class="border-[1px] pl-2 text-left text-style-medium-400 border-solid border-border-strong"
								scope="row">
								{{ $t('welfareCenter.text34') }}：{{ item.ruleDesNum }} USDT{{
									$t('welfareCenter.text35')
								}}
							</th>
						</tr>
					</tbody>
				</table>
			</div>
		</n-card>
	</n-modal>
	<n-drawer default-height="92%" v-model:show="state.ruleDrawerVisible" :placement="'bottom'">
		<n-drawer-content :style="{ '--n-body-padding': '0' }">
			<div
				class="flex justify-between px-4 pt-4 rounded-tl-[8px] rounded-tr-[8px] border-t border-border-subtle">
				<h5 class="text-style-h-5-700 text-text-primary">{{ $t('welfareCenter.text20') }}</h5>
				<base-icon @click="state.ruleDrawerVisible = false" name="close" :size="24"></base-icon>
			</div>
			<div class="text-text-primary text-style-medium-400 mt-4 px-4">
				<p>1. {{ $t('welfareCenter.text26') }}</p>
				<p>2. {{ $t('welfareCenter.text27') }}</p>
				<p>3. {{ $t('welfareCenter.text28') }}</p>
				<p>4. {{ $t('welfareCenter.text29') }}</p>
			</div>
			<div
				class="p-4 border-b border-[1px border-border-gutter"
				:key="i"
				v-for="(item, i) in rulesList">
				<div class="text-style-medium-700">
					{{ $t('welfareCenter.text33') }} ≥ {{ item.requirePurchase }} USDT
				</div>
				<div class="flex w-full mt-3 justify-between text-style-small-400">
					<div class="text-text-tertiary">{{ $t('welfareCenter.text31') }}</div>
					<div class="text-text-primary">{{ item.rewards }} USDT</div>
				</div>
				<div class="flex justify-between text-style-small-400 mt-2">
					<div class="text-text-tertiary">{{ $t('welfareCenter.text32') }}</div>
					<div class="text-text-primary text-right">
						<div>{{ $t('welfareCenter.text34') }}：{{ item.ruleDesNum }} USDT</div>
						<div>{{ $t('welfareCenter.text35') }}</div>
					</div>
				</div>
			</div>
		</n-drawer-content>
	</n-drawer>
	<n-drawer default-height="60%" v-model:show="state.purchaseDrawerVisible" :placement="'bottom'">
		<n-drawer-content :style="{ '--n-body-padding': '16px 0' }">
			<div
				class="web:min-w-[360px] border-t border-border-subtle rounded-tl-[8px] rounded-tr-[8px] pt-4 px-4">
				<div class="flex justify-between">
					<h6 class="text-style-h-6-700 text-text-primary">{{ $t('welfareCenter.text21') }}</h6>
					<base-icon
						@click="state.purchaseDrawerVisible = false"
						name="close"
						:size="24"></base-icon>
				</div>
				<div class="bg-background-tertiary rounded-[8px] mt-4">
					<router-link
						:to="getPurchasePath(1)"
						class="p-3 cursor-pointer flex"
						@click="handleToPurchase(1)">
						<base-icon name="welfare-center/btc-task-icon" :size="20"></base-icon>
						<div class="pl-2 flex-1">
							<div class="text-text-primary text-style-medium-400 flex justify-between">
								{{ $t('welfareCenter.text22') }}
								<base-icon name="arrow" class="text-text-tips" :size="20"></base-icon>
							</div>
							<div class="text-text-tips text-style-small-400">
								{{ $t('welfareCenter.text23') }}
							</div>
						</div>
					</router-link>
				</div>
				<div class="bg-background-tertiary rounded-lg mt-4">
					<router-link
						:to="getPurchasePath(2)"
						class="p-3 cursor-pointer flex"
						@click="handleToPurchase(2)">
						<base-icon name="welfare-center/dollor-task-icon" :size="20"></base-icon>
						<div class="pl-2 flex-1">
							<div class="text-text-primary text-style-medium-400 flex justify-between">
								{{ $t('welfareCenter.text24') }}
								<base-icon name="arrow" class="text-text-tips" :size="20"></base-icon>
							</div>
							<div class="text-text-tips text-style-small-400">
								{{ $t('welfareCenter.text25') }}
							</div>
						</div>
					</router-link>
				</div>
			</div>
		</n-drawer-content>
	</n-drawer>
	<n-modal
		:style="{
			'--n-padding-left': '0',
			'--n-padding-bottom': '0',
			'--n-border-radius': '8px'
		}"
		:show="state.getRewardsModal">
		<n-card
			style="width: fit-content"
			content-class="relative web:w-[352px] pd:w-[352px] ph:w-[352px] overflow-hidden"
			size="huge"
			:bordered="false">
			<div
				ref="lottieAniContainerRef"
				class="web:w-[352px] pd:w-[352px] ph:w-[352px] web:h-[352px] pd:h-[352px] ph:h-[352px] absolute top-[-120px]"></div>
			<div class="flex justify-between absolute top-6 right-6">
				<h6 class="text-style-h-6-700 text-text-primary"></h6>
				<base-icon
					class="cursor-pointer"
					@click="state.getRewardsModal = false"
					name="close"
					:size="24"></base-icon>
			</div>
			<div class="px-6 pt-6 pb-10">
				<div class="flex justify-center items-center w-full">
					<img class="w-[250px] h-[180px]" :src="getTaskRewardsModalBg" alt="" />
				</div>
				<h4 class="py-3 text-style-h-4-700 text-text-primary flex justify-center">
					${{ state.getRewardsTask?.tokenNum }}
				</h4>
				<div class="text-style-medium-400 text-text-primary flex justify-center">
					{{ $t('welfareCenter.text60') }}
				</div>
			</div>
			<div class="border-t-[1px] flex border-solid border-border-subtle px-4 py-3">
				<div
					@click="state.getRewardsModal = false"
					class="border-[1px] mr-3 h-10 rounded-full justify-center items-center flex text-text-primary text-style-medium-500 border-solid flex-1 border-border-strong cursor-pointer">
					{{ $t('my.text61') }}
				</div>
				<router-link
					to="/futures/BTC-USDT"
					@click="handleToTrade"
					class="border-[1px] h-10 bg-background-inverse-primary rounded-full justify-center items-center flex text-text-inverse-primary text-style-medium-500 border-solid flex-1 border-border-strong cursor-pointer">
					{{ $t('welfareCenter.text61') }}
				</router-link>
			</div>
		</n-card>
	</n-modal>
</template>

<style scoped lang="scss">
.myTicket {
	display: flex;
	width: 320px;
	padding: 16px 24px;
	justify-content: center;
	align-items: center;
	gap: 10px;
	border-radius: 999px;
	background: var(--color-background-tertiary);

	// color: var(--color-text-primary);
	text-align: center;

	font-family: 'HarmonyOS Sans SC';
	font-size: 16px;
	font-style: normal;
	font-weight: 700;
	line-height: 24px;
}
.new-fish-area {
	position: relative;
}
.new-fish-area::before {
	position: absolute;
	content: '';
	width: 100%;
	height: 4px;
	bottom: -4px;
	background: linear-gradient(90deg, var(--color-text-brand) 0%, rgba(255, 206, 31, 0) 100%);
}

.name-container:hover {
	transform: translateY(-2px);
}

.border-img-container::before {
	position: absolute;
	content: '';
	top: 0;
	width: calc(100% - 4px);
	margin: 2px 2px 0 2px;
	border-radius: 13px 13px 0 0;
	height: 26px;
	background: var(--color-background-primary);
}

.border-img-container::after {
	position: absolute;
	content: '';
	bottom: 16px;
	width: calc(100% - 4px);
	margin: 2px 2px 0 2px;
	border-radius: 0 0 13px 13px;
	height: 26px;
	background: var(--color-background-primary);
}
</style>
