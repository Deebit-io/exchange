<script lang="ts" setup>
import { ref, watch, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useVirtualList } from '@vueuse/core'
import BaseInput from '@/components/base/input/index.vue'
import BaseIcon from '@/components/base/icon/index.vue'
import BaseSort from '@/components/base/sort/index.vue'
import BaseImage from '@/components/base/image/index.vue'
import SymbolIcon from '@/components/common/symbol-icon.vue'
import Empty from '@/components/common/empty.vue'
import notice from '@/components/base/notice/index'
import { fixdRose, fixdRoseTxtColor } from '@/utils'
import { useFuturesStore } from '@/store/modules/futures'
import { useUserStore } from '@/store/modules/user'
import { useThemeStore } from '@/store/modules/theme'
import Recommend from './recommend.vue'
const theme = useThemeStore()
import { fixD, thousandsComma } from '@/utils/MathUtils'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const router = useRouter()
const futureStore = useFuturesStore()
const userStore = useUserStore()
const tab = ref(1)
const tabList = computed(() => {
	return [t('sfutures.text146'), t('sfutures.text147')]
})
const inputModel = ref('') // 搜索框数据
const sortName = ref(futureStore.sortName)
const sortPrice = ref(futureStore.sortPrice)
const sortUp = ref(futureStore.sortUp)
const isUnfold = ref(true)
const props = defineProps({
	show: {
		type: Boolean,
		default: true
	},
	isPop: {
		type: Boolean,
		default: true
	}
})
// 添加自选和删除自选
const focusHandleContract = async (item: any) => {
	if (!userStore.isLogin) {
		router.push('/login')
		return
	} else {
		let arr = JSON.parse(JSON.stringify(futureStore.contractOptList))
		if (item.collect) {
			arr = arr.filter((i: any) => i !== item.id + '')
		} else {
			arr.push(item.id + '')
		}
		// 请求更新收藏接口
		await futureStore.fetchSetOptContract(arr.join(','))
		notice.success(item.collect ? t('sfutures.text152') : t('sfutures.text153'))
		// 请求收藏列表接口
		futureStore.fetchOptContract()
	}
}

const fixPrice = (value: any, fix?: any) => {
	return thousandsComma(fixD(value, fix))
}
// 名称排序
watch(sortName, (val) => {
	if (val) {
		sortPrice.value = ''
		sortUp.value = ''
	}
	futureStore.SORT_NAME(val)
})
// 价格排序
watch(sortPrice, (val) => {
	if (val) {
		sortName.value = ''
		sortUp.value = ''
	}
	futureStore.SORT_PRICE(val)
})
// 涨跌幅排序
watch(sortUp, (val) => {
	if (val) {
		sortName.value = ''
		sortPrice.value = ''
	}
	futureStore.SORT_UP(val)
})
const list = computed(() => {
	if (!futureStore.marketList) {
		return []
	} else {
		let arr = []
		if (tab.value === 1) {
			arr = futureStore.marketList
		} else {
			arr = futureStore.marketList.filter((item: any) => {
				return item.collect
			})
		}

		if (inputModel.value) {
			const reg = new RegExp(inputModel.value, 'gim')
			const exactMatches = arr.filter(
				(item: any) => item?.contractOtherName?.toUpperCase() === inputModel.value?.toUpperCase()
			)
			const partialMatches = arr.filter(
				(item: any) =>
					item.contractOtherName.match(reg) &&
					item?.contractOtherName?.toUpperCase() !== inputModel.value?.toUpperCase()
			)
			return futureStore.filterPannel([...exactMatches, ...partialMatches])
		} else {
			return futureStore.filterPannel(arr)
		}
	}
})
const emits = defineEmits(['close'])
const onClose = () => {
	emits('close', false)
}
const showDrawer = computed({
	get() {
		return props.show
	},
	set() {
		onClose()
	}
})

const {
	list: virtualList,
	containerProps,
	wrapperProps,
	scrollTo
} = useVirtualList(list, {
	itemHeight: isWeb.value && !props.isPop ? 60 : isWeb.value && props.isPop ? 56 : 56,
	overscan: 5
})
watch([() => tab.value], () => {
	scrollTo(0)
})
</script>
<template>
	<div v-if="false" class="border border-r-0 border-border-subtle">
		<div class="p-[10px]" v-if="!isUnfold">
			<base-icon
				:size="20"
				name="trade/unfold"
				@click="(isUnfold = true), (inputModel = '')"></base-icon>
		</div>
		<div class="w-[300px]" v-else>
			<!-- 搜索 -->
			<div class="px-4 py-1 flex items-center justify-between">
				<base-input
					size="small"
					v-model="inputModel"
					inputClass="!w-[200px]"
					:placeholder="t('sfutures.text154')"></base-input>
				<base-icon :size="20" name="trade/packup" @click="isUnfold = false"></base-icon>
			</div>
			<!-- 导航栏 -->
			<div class="flex px-4 h-[43px] border-b border-border-subtle text-style-medium-500">
				<div
					class="py-2 mr-3 cursor-pointer"
					v-for="(item, index) in tabList"
					:key="index"
					:class="
						tab === index
							? 'text-text-primary border-b-2 border-text-primary'
							: 'text-text-tertiary'
					"
					@click="tab = index">
					{{ item }}
				</div>
			</div>

			<!-- 数据 -->
			<div class="overflow-y-auto h-[515px]" v-bind="containerProps">
				<div v-bind="wrapperProps" v-if="list.length">
					<router-link
						:to="{ path: `/futures/${item.symbol}` }"
						v-for="{ data: item } in virtualList"
						:key="item.id"
						class="flex py-[14px] px-4 items-center cursor-pointer hover:bg-background-tertiary">
						<div class="flex-1 flex items-center">
							<base-icon
								@click.prevent="focusHandleContract(item)"
								:name="
									!item.collect
										? `market-symbol-start-icon-${theme.value}`
										: `market-symbol-started-icon-${theme.value}`
								"
								:size="16"></base-icon>
							<SymbolIcon :symbol="item.symbol.split('-')[0]" class="mx-1" />
							<span class="text-style-small-500 text-text-primary">
								{{ item.contractOtherName }}
							</span>
							<div
								class="text-style-small-400 ml-1 text-secondary px-0.5 py-[1px] bg-secondary rounded-0.5 text-style-small-400">
								{{ t('sfutures.text31') }}
							</div>
						</div>
						<div class="text-right text-style-small-400">
							<!-- 最新价 -->
							<div class="text-text-primary">{{ fixPrice(item?.close) }}</div>
							<!-- 24h涨跌     -->
							<div :class="fixdRoseTxtColor(item?.rose)">{{ fixdRose(item?.rose) }}%</div>
						</div>
					</router-link>
				</div>
				<template v-else-if="tab === 0 && !list.length && !futureStore.contractOptList.length">
					<Recommend />
				</template>
				<Empty :iconType="8" :text="t('home.text241')" v-else />
			</div>
		</div>
	</div>
	<div
		v-if="isWeb && props.isPop"
		@mouseover.stop
		@mouseout.stop
		@mouseleave.stop
		style="box-shadow: 0px 3px 6px 0px rgba(24, 26, 32, 0.08)"
		class="border rounded-tr-lg rounded-br-lg border-border-subtle w-[480px] bg-background-primary absolute top-[64px] left-0 z-200">
		<div class="p-4 pb-1.5">
			<base-input
				v-model="inputModel"
				class="!w-full"
				:placeholder="t('sfutures.text154')"></base-input>
		</div>
		<!-- 导航栏 -->
		<div class="flex px-4 h-10 border-b border-border-subtle text-style-medium-500">
			<div
				class="py-2.5 mr-4 cursor-pointer"
				v-for="(item, index) in tabList"
				:key="index"
				:class="
					tab === index ? 'text-text-primary border-b-2 border-text-primary' : 'text-text-tertiary'
				"
				@click="tab = index">
				{{ item }}
			</div>
		</div>
		<!-- 币种板块 -->
		<div
			class="flex items-center scrollHidden overflow-x-auto gap-2 w-full min-w-0 rounded-lg mt-4 mx-4"
			style="max-width: 100vw"
			v-if="futureStore.symbolBlocks.length">
			<div
				v-for="item in futureStore.symbolBlocks"
				:key="item.id"
				@click="futureStore.handleSymbolBlock(item)"
				class="flex items-center text-style-small-500 text-text-tertiary py-[6px] px-[10px] rounded-full cursor-pointer web:hover:bg-background-disabled whitespace-nowrap"
				:class="item.code === futureStore.pannelActice ? 'bg-background-disabled ' : ''">
				<base-icon v-if="item.isHot" name="common/hot" :size="16" class="mr-1"></base-icon>
				{{ {{item.code === 'All' ? t('spot.text40') : item.code }} item.name }}
			</div>
		</div>
		<!-- 表头 -->
		<div class="flex w-full p-4 pb-0 text-text-tertiary text-style-small-400">
			<div class="flex-1"><base-sort v-model="sortName" :title="t('sfutures.text155')" /></div>
			<div class="w-24 text-right">
				<base-sort v-model="sortPrice" :title="t('sfutures.text156')" />
			</div>
			<div class="w-24 text-right">
				<base-sort v-model="sortUp" :title="t('sfutures.text157')" />
			</div>
		</div>
		<!-- 数据 -->
		<div
			class="h-[448px] overflow-y-auto pb-4 text-style-medium-500 text-text-primary"
			v-bind="containerProps">
			<div v-bind="wrapperProps" v-if="list.length">
				<router-link
					:to="{ path: `/futures/${item.symbol}` }"
					v-for="{ data: item } in virtualList"
					:key="item.id"
					class="flex h-14 px-4 items-center cursor-pointer hover:bg-background-tertiary"
					@click="onClose()">
					<div class="flex-1 flex items-center">
						<base-icon
							@click.stop.prevent="focusHandleContract(item)"
							:name="
								!item.collect
									? `market-symbol-start-icon-${theme.value}`
									: `market-symbol-started-icon-${theme.value}`
							"
							:size="16"></base-icon>
						<SymbolIcon :symbol="item.symbol.split('-')[0]" class="mx-1" />
						<span class="text-text-primary">{{ item.contractOtherName }}</span>
						<div
							class="text-style-small-400 ml-1 text-secondary px-0.5 py-[1px] bg-secondary rounded-0.5">
							{{ t('sfutures.text31') }}
						</div>
					</div>
					<!-- 最新价 -->
					<div class="w-24 text-right text-text-primary">{{ fixPrice(item?.close) }}</div>
					<!-- 24h涨跌 -->
					<div class="w-24 text-right" :class="fixdRoseTxtColor(item?.rose)">
						{{ fixdRose(item?.rose) }}%
					</div>
				</router-link>
			</div>
			<template v-else-if="tab === 0 && !list.length && !futureStore.contractOptList.length">
				<Recommend />
			</template>
			<Empty :iconType="8" :text="t('home.text241')" v-else />
		</div>
	</div>
	<n-drawer
		v-if="!isWeb"
		v-model:show="showDrawer"
		height="calc(100% - 88px)"
		placement="bottom"
		class="!rounded-t-[16px] bg-background-primary border-t border-border-subtle">
		<n-drawer-content header-class="!p-0 !border-0" body-content-class="!p-0">
			<template #header>
				<!-- header  搜索 取消 -->
				<div class="flex justify-between items-center px-4 pt-4">
					<base-input
						inputClass="pdph:!mt-0 pdph:!mb-2"
						class="!flex-1"
						v-model="inputModel"
						:placeholder="t('sfutures.text154')"></base-input>
					<div class="ml-4 text-text-primary text-style-medium-400 cursor-pointer" @click="onClose">
						{{ t('pay.text7') }}
					</div>
				</div>
				<!-- 导航栏 -->
				<div class="flex px-4 h-10 mt-2 border-b border-border-subtle text-style-medium-500">
					<div
						class="py-2.5 mr-4 cursor-pointer"
						v-for="(item, index) in tabList"
						:key="index"
						:class="
							tab === index
								? 'text-text-primary border-b-2 border-text-primary'
								: 'text-text-tertiary'
						"
						@click="tab = index">
						{{ item }}
					</div>
				</div>
				<!-- 币种板块 -->
				<div
					class="flex items-center scrollHidden overflow-x-auto gap-2 w-full min-w-0 rounded-lg mt-4"
					style="max-width: 100vw"
					v-if="futureStore.symbolBlocks.length">
					<div
						v-for="item in futureStore.symbolBlocks"
						:key="item.id"
						@click="futureStore.handleSymbolBlock(item)"
						class="flex items-center text-style-small-500 text-text-tertiary py-[6px] px-[10px] rounded-full cursor-pointer web:hover:bg-background-disabled whitespace-nowrap"
						:class="item.code === futureStore.pannelActice ? 'bg-background-disabled ' : ''">
						<base-icon v-if="item.isHot" name="common/hot" :size="16" class="mr-1"></base-icon>
						{{ {{item.code === 'All' ? t('spot.text40') : item.code }} item.name }}
					</div>
				</div>
				<!-- 表头 -->
				<div class="flex w-full px-4 pt-2 text-text-tertiary text-style-small-400">
					<div class="flex-1"><base-sort v-model="sortName" :title="t('sfutures.text155')" /></div>
					<div class="flex-1 justify-end flex">
						<base-sort v-model="sortPrice" :title="t('sfutures.text156')" />
						<div class="mx-1">/</div>
						<base-sort v-model="sortUp" :title="t('sfutures.text157')" />
					</div>
				</div>
			</template>
			<!-- 数据 -->
			<div
				class="overflow-y-auto pb-4 text-style-medium-500 text-text-primary h-[100%]"
				v-bind="containerProps">
				<div v-bind="wrapperProps" v-if="list.length">
					<router-link
						:to="{ path: `/futures/${item.symbol}` }"
						v-for="{ data: item } in virtualList"
						:key="item.id"
						class="flex h-14 px-4 items-center cursor-pointer hover:bg-background-tertiary"
						@click="onClose()">
						<div class="flex-1 flex items-center">
							<base-icon
								@click.stop.prevent="focusHandleContract(item)"
								:name="
									!item.collect
										? `market-symbol-start-icon-${theme.value}`
										: `market-symbol-started-icon-${theme.value}`
								"
								:size="16"></base-icon>
							<SymbolIcon :symbol="item.symbol.split('-')[0]" class="mx-1" />
							<span class="text-text-primary">{{ item.contractOtherName }}</span>
							<div
								class="text-style-small-400 ml-1 pdph:ml-0.5 text-secondary px-0.5 py-[1px] bg-secondary rounded-0.5">
								{{ t('sfutures.text31') }}
							</div>
						</div>
						<div class="text-right">
							<!-- 最新价 -->
							<div class="text-text-primary">{{ fixPrice(item?.close) }}</div>
							<!-- 24h涨跌     -->
							<div :class="fixdRoseTxtColor(item?.rose)">{{ fixdRose(item?.rose) }}%</div>
						</div>
					</router-link>
				</div>
				<template v-else-if="tab === 0 && !list.length && !futureStore.contractOptList.length">
					<Recommend />
				</template>
				<Empty :iconType="8" :text="t('home.text241')" v-else />
			</div>
		</n-drawer-content>
	</n-drawer>
</template>
<style lang="scss" scoped>
:deep(.n-drawer-body-content-wrapper) {
	padding: 0px !important;
	background: var(--color-background-primary);
}
:deep(.n-drawer-header__main) {
	width: 100%;
}
/* 设置滚动条轨道的样式 */
::-webkit-scrollbar-track {
	background: transparent !important;
}
</style>
