<script setup lang="ts">
import Button from 'base/button/index.vue'
import { reactive, computed, watch, onMounted } from 'vue'
import { updateNotify, getNotifySets, setNotifyLang } from '@/api/settings'
import notice from '@/components/base/notice'
import BasePopup from '@/components/base/popup/index.vue'
import NoticeLangModal from './notice-lang-modal.vue'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useUserStore } from '@/store/modules/user'
import { useI18n } from 'vue-i18n'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const { t } = useI18n()
const appStore = useAppStore()
const userStore = useUserStore()

interface State {
	notifyPopShow: boolean
	noticeLangShow: boolean
	selectedLang: string
	allNotice: boolean
	selectedArr: string[]
	notifyStr: string[]
}

const state = reactive<State>({
	notifyPopShow: false,
	noticeLangShow: false,
	selectedLang: userStore.traderInfo.lang || 'en_US',
	allNotice: false,
	selectedArr: [],
	notifyStr: []
})

watch(
	() => userStore.traderInfo.lang,
	() => {
		state.selectedLang = userStore.traderInfo.lang || 'en_US'
	}
)

const initPreferencesSet = async () => {
	try {
		const res = await getNotifySets()
		state.selectedArr = res.notifySets ? res.notifySets.split(',') : []
		state.notifyStr = res.notifySets ? res.notifySets.split(',') : []
	} catch (err) {}
}
initPreferencesSet()
const notifyList = computed(() => {
	return [
		{
			label: t(`my.text264`),
			value: '1'
		},
		{
			label: t(`home.text13`),
			value: '100'
		},
		{
			label: t(`my.text7`),
			value: '10'
		},
		{
			label: t(`my.text163`),
			value: '2'
		},
		{
			label: t('community.text323'),
			value: '7'
		}
	]
})
// 监听 notifyStr 的变化
watch(
	() => state.notifyStr,
	(newVal: string[]) => {
		if (newVal.length === 5) {
			state.allNotice = true
		} else {
			state.allNotice = false
		}
	},
	{ deep: true }
)

const allNoticeClick = () => {
	if (state.allNotice) {
		state.notifyStr = ['1', '100', '10', '2', '7']
	} else {
		state.notifyStr = []
	}
}

const cancelSetNotify = () => {
	state.notifyStr = state.selectedArr
}
const setNotify = async () => {
	const params = {
		notifyTypes: state.notifyStr.join(',')
	}
	await updateNotify(params)
	notice.success(t(`my.text267`))
	state.selectedArr = state.notifyStr
	state.notifyPopShow = false
}

const setNoticeLang = async (lang: string) => {
	state.selectedLang = lang
	if (userStore.isLogin) await setNotifyLang({ lang: state.selectedLang })
	notice.success(t(`my.text267`))
}
const langName = computed(() => {
	return appStore.lanList.find((item: any) => item.langKey === state.selectedLang)?.langName
})
const noticeLabel = computed(() => {
	return state.selectedArr
		.map((item: string) => {
			return notifyList.value.find((i: { label: string; value: string }) => i.value === item)?.label
		})
		.join(',')
})
</script>
<template>
	<div class="copy-management mt-[24px]">
		<div class="w-full">
			<div
				class="w-full px-[16px] web:px-[24px] border-0 web:border border-border-gutter web:rounded-2xl">
				<div
					class="text-text-primary py-0 web:py-[24px]"
					:class="[isWeb ? 'text-style-h-4-700' : 'text-style-h-6-700']">
					{{ t(`my.text268`) }}
				</div>
				<div>
					<!-- 通知语言 -->
					<div
						class="flex items-start justify-between py-[24px] web:py-[12px] web:border-0 border-b border-border-gutter">
						<div>
							<base-icon
								:size="24"
								name="my/my-security-email"
								class="!cursor-default text-text-tertiary"></base-icon>
						</div>
						<div class="flex-1 items-center justify-between web:flex ml-[12px]">
							<div>
								<div class="text-style-body-500 text-text-primary">{{ t('my.text441') }}</div>
								<div
									:class="isWeb ? 'text-style-small-400' : 'text-style-medium-400'"
									class="text-text-tertiary mt-1">
									{{ t('my.text442') }}
								</div>
							</div>
							<div
								class="flex items-center web:justify-end ph:justify-between pd:justify-between ph:pt-[16px] pd:pt-[16px]">
								<div class="text-style-medium-400 text-text-primary mr-[32px]">
									{{ langName }}
								</div>
								<Button @click="state.noticeLangShow = true" class="min-w-[96px] web:min-w-[auto]">
									<div class="text-style-medium-500 text-text-primary">{{ t(`utils.txt15`) }}</div>
								</Button>
							</div>
						</div>
					</div>
					<!-- 通知偏好 -->
					<div
						class="w-full flex items-start justify-between py-[24px] web:py-[12px] web:border-0 border-b border-border-gutter">
						<div>
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none">
								<g clip-path="url(#clip0_9664_51139)">
									<path
										d="M8.99939 21H14.9994M5.24939 9.75C5.24939 7.95979 5.96055 6.2429 7.22642 4.97703C8.49229 3.71116 10.2092 3 11.9994 3C13.7896 3 15.5065 3.71116 16.7724 4.97703C18.0382 6.2429 18.7494 7.95979 18.7494 9.75C18.7494 13.1081 19.5275 15.8063 20.1463 16.875C20.212 16.9888 20.2466 17.1179 20.2468 17.2493C20.2469 17.3808 20.2124 17.5099 20.1469 17.6239C20.0814 17.7378 19.9871 17.8325 19.8735 17.8985C19.7598 17.9645 19.6308 17.9995 19.4994 18H4.49939C4.36813 17.9992 4.23936 17.964 4.12598 17.8978C4.01259 17.8317 3.91855 17.7369 3.85326 17.6231C3.78797 17.5092 3.75371 17.3801 3.75391 17.2489C3.75411 17.1176 3.78876 16.9887 3.85439 16.875C4.47221 15.8063 5.24939 13.1072 5.24939 9.75Z"
										stroke="#8E8E92"
										stroke-width="2"
										stroke-linecap="round"
										stroke-linejoin="round" />
								</g>
								<defs>
									<clipPath id="clip0_9664_51139">
										<rect width="24" height="24" fill="white" />
									</clipPath>
								</defs>
							</svg>
						</div>
						<div class="flex-1 items-center justify-between web:flex ml-[12px]">
							<div>
								<div class="text-style-body-500 text-text-primary">{{ t(`my.text269`) }}</div>
								<div
									:class="isWeb ? 'text-style-small-400' : 'text-style-medium-400'"
									class="text-text-tertiary mt-1">
									{{ t(`my.text270`) }}
								</div>
							</div>
							<div
								class="flex items-center web:justify-end ph:justify-between pd:justify-between ph:pt-[16px] pd:pt-[16px]">
								<div
									:class="isWeb ? 'text-right mr-[32px]' : 'mr-4'"
									class="break-words ph:w-[200px] text-style-medium-400 text-text-primary">
									{{ noticeLabel }}
								</div>
								<Button @click="state.notifyPopShow = true" class="min-w-[96px] web:min-w-[auto]">
									<div class="text-style-medium-500 text-text-primary whitespace-nowrap">
										{{ t(`my.text255`) }}
									</div>
								</Button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
	<base-popup
		:title="t(`my.text269`)"
		v-model="state.notifyPopShow"
		:comfirmText="t(`pay.text8`)"
		:left-footer="true"
		@close="cancelSetNotify"
		@comfirm="setNotify"
		comfirmType="secondary">
		<div class="px-6 pb-6">
			<n-checkbox-group v-model:value="state.notifyStr">
				<div v-for="item in notifyList" :key="item.value" class="my-[12px]">
					<n-checkbox :value="item.value" :label="item.label" />
				</div>
			</n-checkbox-group>
			<n-checkbox
				v-model:checked="state.allNotice"
				@click="allNoticeClick"
				:label="t('spot.text40')" />
		</div>
	</base-popup>
	<NoticeLangModal
		v-model:isShow="state.noticeLangShow"
		:lang="state.selectedLang"
		@confirm="setNoticeLang" />
</template>
