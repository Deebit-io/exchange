<script lang="ts" setup>
import BaseDropdown from '@/components/base/dropdown/index.vue'
import BaseButton from '@/components/base/button/index.vue'
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useThemeStore } from '@/store/modules/theme'
const { t } = useI18n()
const emit = defineEmits(['del'])
const theme = useThemeStore()
const timeShow = ref(false) // 控制投票期限展示
const time = ref({ curTime: 12 }) // 投票期限
// 单位小时
const timeOptions = computed(() => {
	return [
		{ text: t('dateAction.oneHour'), id: 1 },
		{ text: 12 + t('futures.txt250'), id: 12 },
		{ text: 24 + t('futures.txt250'), id: 24 },
		{ text: 72 + t('futures.txt250'), id: 72 },
		{ text: 30 + t('copy.txt163'), id: 30 * 24 },
		{ text: 90 + t('copy.txt163'), id: 90 * 24 }
	]
})
const voteList = ref([{ value: '' }, { value: '' }]) // 投票数组

const handleSelectTime = (item) => {
	time.value.curTime = item.id
}

defineExpose({
	voteList: voteList.value,
	time: time.value
})
// 删除投票选项
const delVoteOptions = (index: number) => {
	if (voteList.value.length > 2) {
		voteList.value.splice(index, 1)
	}
}

// 添加投票选项
const addVoteOptions = () => {
	if (voteList.value.length < 5) {
		voteList.value.push({ value: '' })
	}
}
// 删除投票
const voteChange = () => {
	emit('del', false)
}
const max = ref(50)
</script>
<template>
	<!-- 投票 -->
	<div class="p-2 border border-border-gutter rounded-lg">
		<div
			:class="[max - item.value.length < 0 ? 'border-text-error' : 'border-border-strong']"
			v-for="(item, index) in voteList"
			:key="index"
			class="p-2 border rounded flex items-center mb-2">
			<base-icon
				:class="[voteList.length > 2 ? '!cursor-pointer' : '!cursor-not-allowed']"
				:name="theme.value !== 'dark' ? 'community/close-black' : 'community/close'"
				:size="24"
				@click="delVoteOptions(index)"></base-icon>
			<input
				:maxlength="max + ''"
				class="ml-[6px] flex-1 outline-none bg-transparent"
				v-model="item.value"
				type="text" />
			<div
				class="text-style-small-400 ml-[10px]"
				:class="[max - item.value.length < 0 ? 'text-text-error' : 'text-text-disabled']">
				{{ max - item.value.length }}
			</div>
		</div>
		<!-- 添加选项 -->
		<div class="flex">
			<div
				@click="addVoteOptions"
				:class="[voteList.length < 5 ? 'cursor-pointer' : 'cursor-not-allowed']"
				class="flex items-center text-style-body-400 text-text-primary pl-2">
				<base-icon name="add" :size="24"></base-icon>
				<span class="ml-1">{{ t('community.text27') }}</span>
			</div>
		</div>
		<!-- 投票期限 -->
		<base-dropdown
			v-model:show="timeShow"
			v-model="time.curTime"
			@select="handleSelectTime"
			:options="timeOptions"
			v-slot="{ data }"
			width="180px">
			<div
				:class="{ '!border-border-input': timeShow }"
				class="cursor-pointer px-2 h-8 w-[180px] border border-border-strong mt-4 flex items-center justify-between rounded">
				<div class="text-style-medium-400 text-text-tertiary">{{ t('community.text28') }}</div>
				<div class="flex items-center">
					<span class="text-style-small-400 text-text-primary">{{ data?.text }}</span>
					<base-icon
						class="transform"
						:class="[
							timeShow
								? 'transition-transform duration-300 transform rotate-180'
								: 'transition-transform duration-300'
						]"
						name="down-arrow"
						color="var(--color-text-tertiary)"
						:size="18"></base-icon>
				</div>
			</div>
		</base-dropdown>
		<Base-Button type="sell" size="large" class="mt-2 w-full" @click="voteChange">
			{{ $t('community.text29') }}
		</Base-Button>
	</div>
</template>
