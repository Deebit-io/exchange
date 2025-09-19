<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import BaseIcon from '@/components/base/icon/index.vue'
const appStore = useAppStore()
const faqs = ref<any>([])

const props = defineProps({
	list: {
		type: Array,
		default: () => []
	},
	index: {
		type: Number,
		default: -1
	},
	expandIndexes: {
		type: Array,
		default: () => []
	},
	iconInLeft: {
		type: Boolean,
		default: false
	}
})
const syncList = () => {
	faqs.value = props.list.map((item: any, index: number) => ({
		...item,
		show: [...props.expandIndexes, props.index].includes(index),
		unfold: [...props.expandIndexes, props.index].includes(index)
	}))
}
watch(
	() => props.list,
	() => {
		// 监听 props.list 的变化，在变化时同步更新本地的 list 变量
		syncList()
	}
)
onMounted(() => {
	// list.value = props.list.map((item: any) => {
	// 	item.show = false
	// 	item.unfold = false
	// 	return item
	// })
	syncList()
})
const rotateAndShowMinus = (item: any) => {
	item.unfold = !item.unfold
}
</script>
<template>
	<div v-bind="$attrs">
		<div v-for="item in faqs" :key="item.id" class="border-b border-border-strong">
			<h3
				@click="rotateAndShowMinus(item)"
				:class="[
					appStore.mq === 'ph' ? 'text-style-body-700 py-[18px]' : 'text-style-h-4-500 py-[27px]',
					props.iconInLeft ? '' : ' justify-between'
				]"
				class="text-text-secondary relative flex items-center cursor-pointer">
				<div v-if="props.iconInLeft" class="flex items-center relative w-6 mr-2">
					<base-icon
						class="absolute left-0"
						name="minus"
						:style="{
							animation: `${!item.unfold ? 'rotate135' : 'rotate0'} .5s forwards`
						}"
						:size="appStore.mq === 'ph' ? 18 : 25"></base-icon>
					<base-icon
						class="absolute left-0"
						name="minus"
						color="var(--color-text-primary)"
						:style="{
							animation: `${!item.unfold ? 'rotate225' : 'rotate180'} .5s forwards`
						}"
						:size="appStore.mq === 'ph' ? 18 : 25"></base-icon>
				</div>
				{{ item.problem }}
				<base-icon
					v-if="!props.iconInLeft"
					class="absolute right-0"
					name="minus"
					:style="{
						animation: `${!item.unfold ? 'rotate135' : 'rotate0'} .5s forwards`
					}"
					:size="appStore.mq === 'ph' ? 18 : 25"></base-icon>
				<base-icon
					v-if="!props.iconInLeft"
					class="absolute right-0"
					name="minus"
					color="var(--color-text-primary)"
					:style="{
						animation: `${!item.unfold ? 'rotate225' : 'rotate180'} .5s forwards`
					}"
					:size="appStore.mq === 'ph' ? 18 : 25"></base-icon>
			</h3>
			<n-collapse-transition :show="item.unfold">
				<template v-if="item?.answers?.length">
					<div class="pb-[27px]">
						<div
							class="text-text-primary flex text-style-medium-400"
							:key="i"
							v-for="(content, i) in item?.answers">
							<div>{{ i + 1 }}.</div>
							<div class="pl-1">{{ content }}</div>
						</div>
					</div>
				</template>
				<template v-else>
					<div
						v-if="Array.isArray(item.answer)"
						class="pb-[27px] text-text-primary text-style-medium-400">
						<div v-for="(item, i) in item.answer" :key="i" class="mt-[8px]">
							{{ i + 1 }}.
							<span v-html="item"></span>
						</div>
					</div>
					<div
						v-else
						class="pb-[27px] text-text-primary text-style-medium-400"
						v-html="item.answer"></div>
				</template>
			</n-collapse-transition>
		</div>
	</div>
</template>
<style lang="scss">
@keyframes rotate {
	from {
		transform: rotate(0deg);
	}
	to {
		transform: rotate(360deg);
	}
}
.active {
	animation: rotate 0.3s linear forwards;
}

@keyframes rotate135 {
	0% {
		color: var(--color-function-brand);
		transform: rotateZ(0);
	}

	50% {
		transform: rotateZ(135deg);
	}

	100% {
		color: var(--color-text-disabled);
		transform: rotateZ(90deg);
	}
}

@keyframes rotate225 {
	0% {
		color: var(--color-function-brand);
		transform: rotateZ(0);
	}

	50% {
		transform: rotateZ(225deg);
	}

	100% {
		color: var(--color-text-disabled);
		transform: rotateZ(180deg);
	}
}

@keyframes rotate0 {
	0% {
		color: var(--color-text-disabled);
		transform: rotateZ(90deg);
	}

	50% {
		transform: rotateZ(135deg);
	}

	100% {
		color: var(--color-function-brand);
		transform: rotateZ(0deg);
	}
}

@keyframes rotate180 {
	0% {
		color: var(--color-text-disabled);
		transform: rotateZ(180deg);
	}

	50% {
		transform: rotateZ(225deg);
	}

	100% {
		color: var(--color-function-brand);
		transform: rotateZ(0deg);
	}
}
</style>
