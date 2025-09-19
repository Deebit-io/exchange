<script lang="ts" setup>
import HelpProblem from '@/components/common/help-problem/index.vue'
import { ref, onMounted, watch } from 'vue'
import { commonProblemList } from '@/api/home'
import { useThemeStore } from '@/store/modules/theme'
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

const theme = useThemeStore()
const list = ref<Array<any>>([])
const initialList = () => {
	list.value = [
		{
			problem: t(`home.text105`),
			answer: t(`home.text106`)
		},
		{
			problem: t(`home.text107`),
			answer: t(`home.text108`)
		},
		{
			problem: t(`home.text109`),
			answer: t(`home.text110`)
		}
	]
}
watch(
	() => locale.value,
	() => initialList()
)
// 常见问题查询接口
const getCommonProblemList = () => {
	commonProblemList({ status: 1, opt_type: 0, type: 'PC' }).then((res) => {
		if (res && res.commonProblemList && res.commonProblemList.length) {
			list.value = res.commonProblemList
		}
	})
}
onMounted(() => {
	initialList()
	// getCommonProblemList()
})
</script>
<template>
	<div :class="[appStore.mq === 'web' ? 'w-[1000px]' : 'w-[100%] pd:px-8 ph:px-4 ph:mt-[120px]']">
		<h1
			class="text-text-primary"
			:class="[appStore.mq === 'ph' ? 'text-style-h-3-700' : 'text-style-large-700']">
			{{ t(`home.text100`) }}
		</h1>
		<h5 class="text-style-h-5-500 text-text-secondary mt-6 mb-[50px]">
			{{ t(`home.text101`) }}
		</h5>
		<HelpProblem :list="list" v-if="list.length" />
		<div
			class="bg-background-secondary rounded-xl my-[50px] ph:mb-[38px] h-[259px] ph:h-[241px] relative flex overflow-hidden">
			<div class="flex flex-col items-start justify-between h-full p-[32px] flex-1">
				<div>
					<h4 class="text-style-h-4-700 text-text-primary w-[383px] pdph:w-[100%]">
						{{ t(`home.text102`) }}
					</h4>
					<div class="mt-2 text-style-medium-500 text-text-tertiary w-[431px] pdph:w-[100%]">
						{{ t(`home.text103`) }}
					</div>
				</div>
				<h6
					class="cursor-pointer text-style-h-6-700 text-text-brand rounded"
					:class="{ 'bg-text-primary py-2 px-4': theme.value === 'light' }">
					{{ t(`home.text87`) }}
				</h6>
			</div>
			<img
				src="@/assets/img/home/message_dark.png"
				v-if="theme.value === 'dark' && appStore.mq === 'web'" />
			<img
				src="@/assets/img/home/message_light.png"
				v-if="theme.value === 'light' && appStore.mq === 'web'" />
		</div>
	</div>
</template>
