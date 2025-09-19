<template>
	<n-modal v-model:show="isShow" v-if="isWeb">
		<div class="w-[600px] bg-background-primary rounded-[8px] border border-border-strong">
			<div class="flex justify-between items-center px-[24px] pt-[16px] pb-[24px]">
				<h5 class="text-style-h-5-700 text-text-primary">{{ $t('pay.text8') }}</h5>
				<base-icon
					@click="isShow = false"
					class="text-text-tertiary"
					:size="24"
					name="trade/close"></base-icon>
			</div>
			<!-- 搜索 -->
			<div class="px-[24px] pb-[20px]">
				<base-input
					class="w-full"
					width="210"
					:placeholder="$t(`sfutures.text154`)"
					@update:model-value="searchInput"
					v-model="searchText"></base-input>
			</div>
			<!-- 币种列表 -->
			<div class="px-[24px] h-[400px] overflow-y-auto scroll">
				<div
					@click="selectItem(item)"
					v-for="(item, index) in showList"
					:key="index"
					class="flex justify-between items-center h-[60px] py-[10px] cursor-pointer hover:bg-background-secondary">
					<div class="flex items-center">
						<img
							:src="item.icon || getCoin(item.symbol)"
							alt=""
							class="w-[24px] h-[24px] rounded-full mr-[8px]" />
						<span class="text-style-medium-500 text-text-primary">{{ item.symbol }}</span>
					</div>
					<div v-if="item.value" class="text-right">
						<p class="text-style-medium-500 text-text-primary">
							{{ roundToNDecimalPlaces(item.value, item.symbol) }}
						</p>
						<p class="text-style-medium-400 text-text-tertiary">
							≈ {{ fixRateUSDT(item.value, item.symbol, appStore.globalCurrencyInfo) }}
						</p>
					</div>
				</div>
			</div>
		</div>
	</n-modal>
	<n-drawer
		v-if="!isWeb"
		v-model:show="isShow"
		placement="bottom"
		height="calc(100% - 84px)"
		class="border-t border-border-subtle !rounded-t-[8px] bg-background-primary">
		<n-drawer-content>
			<div>
				<div class="flex justify-between items-center p-[16px]">
					<h5 class="text-style-h-5-700 text-text-primary">{{ $t('pay.text8') }}</h5>
					<base-icon
						@click="isShow = false"
						class="text-text-tertiary"
						:size="24"
						name="trade/close"></base-icon>
				</div>
				<!-- 搜索 -->
				<div class="px-[16px] pt-[8px] pb-[20px]">
					<base-input
						class="w-full"
						width="210"
						:placeholder="$t(`sfutures.text154`)"
						@update:model-value="searchInput"
						v-model="searchText"></base-input>
				</div>
				<!-- 币种列表 -->
				<div class="px-[16px] overflow-y-auto scroll">
					<div
						@click="selectItem(item)"
						v-for="(item, index) in showList"
						:key="index"
						class="flex justify-between items-center h-[60px] py-[10px] cursor-pointer hover:bg-background-secondary">
						<div class="flex items-center">
							<img
								:src="item.icon || getCoin(item.symbol)"
								alt=""
								class="w-[24px] h-[24px] rounded-full mr-[8px]" />
							<span class="text-style-medium-500 text-text-primary">{{ item.symbol }}</span>
						</div>
						<div v-if="item.value" class="text-right">
							<p class="text-style-medium-500 text-text-primary">
								{{ roundToNDecimalPlaces(item.value, item.symbol) }}
							</p>
							<p class="text-style-medium-400 text-text-tertiary">
								≈ {{ fixRateUSDT(item.value, item.symbol, appStore.globalCurrencyInfo) }}
							</p>
						</div>
					</div>
				</div>
			</div>
		</n-drawer-content>
	</n-drawer>
</template>

<script setup>
import { ref, watchEffect } from 'vue'
import BaseInput from '@/components/base/input/index.vue'
import { getCoin, fixRateUSDT, roundToNDecimalPlaces } from '@/utils'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const appStore = useAppStore()
const isShow = defineModel('isShow', { type: Boolean, default: false })

const props = defineProps({
	list: {
		type: Array,
		default: () => []
	}
})

const emit = defineEmits(['updateCoin'])

const searchText = ref('')
const initalList = ref([])
const showList = ref([])

const selectItem = (item) => {
	emit('updateCoin', item)
	// 触发父组件校验
	emit('getBaseChange')

	isShow.value = false
}
const searchInput = (value) => {
	if (!value) {
		showList.value = props.list
	} else {
		showList.value = props.list.filter((item) => item.symbol.includes(value.toUpperCase()))
	}
}

watchEffect(() => {
	showList.value = props.list
})
</script>

<style scoped lang="scss">
:deep(.n-drawer-body-content-wrapper) {
	padding: 0 !important;
}
.scroll {
	scrollbar-width: thin;
}
.scroll::-webkit-scrollbar {
	width: 4px !important;
}
</style>
