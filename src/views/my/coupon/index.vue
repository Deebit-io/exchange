<script setup lang="ts">
import BaseIcon from '@/components/base/icon/index.vue'
import { useI18n } from 'vue-i18n'
import titleUrl from '@/assets/img/my/my-coupon-title.svg'
import CouponItem from './component/couponItem.vue'
import darkBgUrl from '@/assets/img/my/my-coupon-dark-bg.svg'
import lightBgUrl from '@/assets/img/my/my-coupon-light-bg.svg'
import { getCouponList } from '@/api/user'
import { useThemeStore } from '@/store/modules/theme'
import { onMounted, reactive, ref } from 'vue'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import BaseButton from '@/components/base/button/index.vue'
import LottieIcon from '@/components/common/lottie-icon.vue'
import Empty from '@/components/common/empty.vue'
import { useWindowResize } from '@/hooks/useWindowResize'

const { isPh } = useWindowResize()

const appStore = useAppStore()
const themeStore = useThemeStore()
const { t, locale } = useI18n()
const state = reactive({
	active: 'a',
	couponList: [],
	unCouponList: []
})
const getFlagA = ref(false)
const getFlagB = ref(false)
const getFlagC = ref(false)
const onChangeActive = (active: string) => {
	state.active = active
	getList()
}
const loading = ref(false)
let unclaimed = ref(0) // 待领取数量
const getList = async () => {
	const params = {
		status: state.active === 'a' ? 1 : state.active === 'b' ? 2 : 3
	}
	loading.value = true
	try {
		if (state.active === 'a') {
			if (getFlagA.value) return
			getFlagA.value = true
			const result = await getCouponList(params)
			state.couponList = result.cardList
			unclaimed.value = result.cardList.length
			getFlagA.value = false
		} else if (state.active === 'b') {
			if (getFlagB.value) return
			getFlagB.value = true
			const result = await getCouponList(params)
			state.couponList = result.cardList
			getFlagB.value = false
		} else if (state.active === 'c') {
			if (getFlagC.value) return
			getFlagC.value = true
			const result = await getCouponList(params)
			state.unCouponList = result.cardList
			getFlagC.value = false
		}
	} catch (err) {
		console.log(err)
	}
	loading.value = false
}

const showModal = ref(false)
const contractName = ref('')
const handleShowModal = (str: string) => {
	contractName.value = str
	showModal.value = !showModal.value
}
const goRuleLink = () => {
	const link = appStore.links.couponRules?.[locale.value] || appStore.links.couponRules?.['en_US']
	if (link) {
		window.open(link)
	}
}
onMounted(() => {
	getList()
})
</script>

<template>
	<div class="web:w-full web:mt-6 ph:mt-3 ph:px-4 pd:px-4 pd:mt-3">
		<div class="flex items-center justify-between">
			<h4 class="ph:hidden text-style-h-4-700 text-text-primary">{{ t('coupon.text1') }}</h4>
			<div class="web:hidden pd:hidden flex flex-col justify-between h-[90px]">
				<h4 class="text-style-h-4-500 text-text-primary">{{ t('coupon.text1') }}</h4>
				<div class="flex items-center cursor-pointer" @click="goRuleLink">
					<base-icon
						:name="
							themeStore.value === 'dark' ? 'my/my-coupon-dark-tips' : 'my/my-coupon-light-tips'
						"
						:fillClass="'text-link-default'"
						:size="16"></base-icon>
					<p class="text-style-medium-400 text-link-default ml-[4px]">{{ t('coupon.text2') }}</p>
				</div>
			</div>
			<img :src="titleUrl" class="ph:w-[110px] ph:h-[90px] pd:w-[110px] pd:h-[90px]" alt="" />
		</div>
		<div class="flex items-center ph:hidden">
			<div class="flex items-center cursor-pointer" @click="goRuleLink">
				<base-icon
					:name="themeStore.value === 'dark' ? 'my/my-coupon-dark-tips' : 'my/my-coupon-light-tips'"
					:fillClass="'text-link-default'"
					:size="16"></base-icon>
				<p class="text-style-medium-400 text-link-default ml-[4px]">{{ t('coupon.text2') }}</p>
			</div>
		</div>
		<div class="mt-3">
			<n-tabs
				type="line"
				animated
				size="large"
				v-model:value="state.active"
				@update:value="onChangeActive">
				<n-tab-pane :tab="t('trial.text2') + `(${unclaimed})`" name="a">
					<div v-if="loading" class="flex justify-center pt-[80px]"><LottieIcon /></div>
					<div v-else>
						<div
							v-if="state.couponList.length"
							:class="!isPh ? 'flex items-center flex-wrap' : ''"
							class="w-full">
							<CouponItem
								:data="state.couponList"
								class="ph:m-auto ph:mb-6 web:mr-6 pd:mr-6"
								@showModal="handleShowModal"
								:bg="themeStore.value === 'dark' ? darkBgUrl : lightBgUrl" />
						</div>
						<div v-else class="flex justify-center pt-[80px]"><Empty /></div>
					</div>
				</n-tab-pane>
				<n-tab-pane :tab="t(`trial.text15`)" name="b">
					<div v-if="loading" class="flex justify-center pt-[80px]"><LottieIcon /></div>
					<div v-else>
						<div
							v-if="state.couponList.length"
							:class="!isPh ? 'flex items-center flex-wrap' : ''"
							class="w-full">
							<CouponItem
								:data="state.couponList"
								class="ph:m-auto ph:mb-6 web:mr-6 pd:mr-6"
								@showModal="handleShowModal"
								:bg="themeStore.value === 'dark' ? darkBgUrl : lightBgUrl" />
						</div>
						<div v-else class="flex justify-center pt-[80px]"><Empty /></div>
					</div>
				</n-tab-pane>
				<n-tab-pane :tab="t(`coupon.text4`)" name="c">
					<div v-if="loading" class="flex justify-center pt-[80px]"><LottieIcon /></div>
					<div v-else>
						<div
							v-if="state.unCouponList.length"
							:class="!isPh ? 'flex items-center flex-wrap' : ''"
							class="w-full">
							<CouponItem
								:data="state.unCouponList"
								class="ph:m-auto ph:mb-6 web:mr-6 pd:mr-6"
								@showModal="handleShowModal"
								:bg="themeStore.value === 'dark' ? darkBgUrl : lightBgUrl" />
						</div>
						<div v-else class="flex justify-center pt-[80px]"><Empty /></div>
					</div>
				</n-tab-pane>
			</n-tabs>
			<n-modal v-model:show="showModal" z-index="9999">
				<div class="w-[374px] p-4 bg-background-primary m-auto rounded">
					<p
						v-if="contractName !== 'isTrial'"
						class="text-style-small-400 text-text-primary p-[10px]">
						{{ t('coupon.text11') }} {{ contractName || 'ALL' }}
					</p>
					<div v-else class="text-style-small-400 text-text-primary">
						<p>{{ t('trial.text5') }}:</p>
						<p>{{ t('trial.text6') }}</p>
						<p>{{ t('trial.text7') }}</p>
						<p>{{ t('trial.text8') }}</p>
						<p>{{ t('trial.text9') }}</p>
						<p>{{ t('trial.text10') }}</p>
					</div>
					<base-button type="secondary" class="w-full mt-4" size="large" @click="showModal = false">
						{{ t('community.text15') }}
					</base-button>
				</div>
			</n-modal>
		</div>
	</div>
</template>

<style scoped lang="scss">
.n-modal-mask {
	background-color: rgba(0, 0, 0, 0.8);
}
</style>
