<script setup lang="ts">
import close from '@/assets/images/login/x_icon.svg'
import { useI18n } from 'vue-i18n'
import { listSystemTag, listDefineTag, createTag, submitLabel } from '@/api/settings'
import { onMounted, computed, reactive, onUnmounted } from 'vue'
import Button from 'base/button/index.vue'
import { useUserStore } from '@/store/modules/user'
import BaseInput from '@/components/base/input/index.vue'
import BasePopup from '@/components/base/popup/index.vue'
import notice from '@/components/base/notice'
const userStore = useUserStore()
const { t } = useI18n()
const state = reactive({
	add: [],
	hot: [],
	define: [],
	isShowAdd: false,
	textValue: ''
})
const isGray = computed(() => {
	const list = state.add
	return (item: any) => {
		return !!list.find((add) => add === item)
	}
})
const listSystemTagFn = async () => {
	const body = await listSystemTag()
	if (body.hot?.length) {
		state.hot = body.hot
	} else {
		state.hot = []
	}
}
const listDefineTagFn = async () => {
	const body = await listDefineTag()
	if (body) {
		state.define = body.split(',')
	} else {
		state.define = []
	}
}
const createTagFn = async (item: any) => {
	if (isGray.value(item)) return
	await createTag({ defineTags: item })
	listDefineTag()
}
const deleteTag = async (item: any) => {
	state.add.splice(
		state.add.findIndex((child: any) => item === child),
		1
	)
}
const closeHandle = () => {
	state.isShowAdd = false
	state.textValue = ''
}
const createTagClick = async () => {
	await createTagFn(state.textValue)
	listDefineTag()
	state.isShowAdd = false
	state.textValue = ''
}
const selectTag = (item: string) => {
	if (!isGray.value(item)) {
		state.add.push(item)
	}
}
const submitLabelFn = async () => {
	//
	const labelStr = state.add.join(',')
	await submitLabel({ personLogoData: labelStr })
	notice.success(t(`my.text272`))
}
onMounted(() => {
	listSystemTagFn()
	listDefineTagFn()
	state.add = userStore.traderInfo.logoInfo?.split(',')
})
onUnmounted(() => {
	userStore.updateUserInfo()
})
</script>

<template>
	<div class="">
		<div class="">
			<div class="text-style-medium-400 text-text-primary mb-[8px]">
				{{ t(`my.text273`) }}
				<span>{{ state.add?.length }}/3</span>
			</div>
			<div class="flex items-center" v-if="state.add?.length">
				<div
					class="flex items-center flex-wrap rounded bg-background-tertiary px-[8px] py-[4px] mr-[8px] mb-[8px] cursor-pointer"
					v-for="(item, index) in state.add"
					:key="index">
					<span class="text-style-medium-400 text-text-primary">{{ item }}</span>
					<base-icon
						:size="16"
						name="my/my-setting-label-close"
						class="ml-[4px]"
						@click="deleteTag(item)"></base-icon>
				</div>
			</div>
		</div>
		<div class="">
			<div class="text-style-medium-400 text-text-primary mb-[8px] mt-[24px]">
				{{ t(`my.text274`) }}
			</div>
			<div class="flex items-center" v-if="state.hot.length">
				<div
					class="flex items-center rounded bg-background-tertiary px-[8px] py-[4px] mr-[8px] mb-[8px] cursor-pointer"
					:class="
						isGray(item)
							? ' bg-background-tertiary text-style-medium-400 text-text-primary'
							: ' outline-1 outline  outline-greyDC text-black4D '
					"
					v-for="(item, index) in state.hot"
					:key="index"
					@click.stop="selectTag(item)">
					{{ item }}
				</div>
			</div>
		</div>
		<div>
			<div class="text-style-medium-400 text-text-primary flex items-center mb-[8px] mt-[24px]">
				{{ t(`my.text275`) }}
			</div>
			<div class="flex flex-wrap" v-if="state.define.length">
				<div
					class="flex items-center rounded bg-background-inverse-primary px-[8px] py-[4px] mr-[8px] mb-[8px] cursor-pointer"
					@click.stop="state.isShowAdd = true">
					<span class="text-style-small-500 text-text-inverse-primary">{{ t(`my.text276`) }}</span>
					<base-icon :size="16" name="my/my-setting-label-add" class="ml-[4px]"></base-icon>
				</div>
				<div
					class="flex items-center rounded bg-background-tertiary px-[8px] py-[4px] mr-[8px] mb-[8px] cursor-pointer"
					:class="
						isGray(item)
							? ' bg-background-tertiary text-style-medium-400 text-text-disabled'
							: ' text-text-primary'
					"
					v-for="(item, index) in state.define"
					:key="index"
					@click.stop="selectTag(item)">
					{{ item }}
				</div>
			</div>
		</div>
	</div>
	<base-popup
		:title="t(`my.text276`)"
		v-model="state.isShowAdd"
		:comfirmDisabled="!state.textValue"
		:comfirmText="t(`pay.text8`)"
		:left-footer="true"
		@comfirm="createTagClick"
		comfirmType="secondary">
		<div class="px-6 pb-6">
			<base-input
				v-model="state.textValue"
				type="text"
				:clearable="false"
				:style="{ width: '100%' }"
				:title="t(`my.text275`)"
				:search="false"
				title-class="text-style-medium-400"
				subtitle=""
				maxlength="10"
				show-count
				:tip="t(`my.text277`)"></base-input>
		</div>
	</base-popup>
</template>
