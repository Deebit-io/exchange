<script setup lang="ts">
import { NTabs } from 'naive-ui'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { fixRateUSDT } from '@/utils/index'
import { h, reactive, watch, onMounted, ref, VNode, computed } from 'vue'
import { fieldSort, fixPrice } from '@/utils/futures'
import SymbolIcon from '@/components/common/symbol-icon.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { homeTradeEnum } from '@/enums/quotation-enum'
import { useMarketStore } from '@/store/modules/market'
import { thousandsComma } from '@/utils/MathUtils'
import { routeTo } from '@/utils/routeTo'
import { fixdRose, fixdRoseTxtColor, formatNumUnit } from '@/utils'
const appStore = useAppStore()
const { isWeb } = useWindowResize()
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()
const marketStore = useMarketStore()
const tabsActive = ref(homeTradeEnum.Popular)
// 切换
const changeTab = (row: any) => {
	tabsActive.value = row
}
const getToTradePath = (params: object) => {
	return `/futures/${params.cusymbol ? params.cusymbol : params.base + '-' + params.quote}`
}
// 定义类型
interface Column {
	title: string | (() => VNodeChild)
	render: (rowData: any) => VNode
	titleAlign?: string
	align?: string
}
// 表头数据
const hotColumns = computed<Column[]>(() => [
	{
		title: () =>
			h(
				'div',
				{
					style: {}
				},
				isWeb.value ? t(`sfutures.text155`) : ''
			),
		width: isWeb.value ? '308px' : 'auto',
		render: (rowData: { isStar }) => {
			return h('div', [
				h('div', { class: 'flex items-center' }, [
					h(
						SymbolIcon,
						{
							symbol: rowData.base,
							imgClass: 'w-[36px] h-[36px] rounded-full mr-[8px]'
						},
						''
					),
					h('div', {}, [
						h('div', { class: 'flex items-center' }, [
							h(
								'div',
								{ class: 'text-style-medium-500 text-text-primary mr-0.5' },
								h(
									'a',
									{
										href: getToTradePath(rowData)
									},
									rowData.name
								)
							),
							h('div', { class: 'text-style-small-400 text-text-tertiary' }, t(`sfutures.text31`))
						]),
						h('div', {}, [
							h('div', { class: 'text-style-small-300 text-text-tertiary' }, rowData.coinAlias)
						])
					])
				])
			])
		}
	},
	{
		title: () => h('div', {}, isWeb.value ? t(`sfutures.text156`) : ''),
		width: isWeb.value ? '235px' : '',
		render: (rowData) => {
			// const closePrice = fixPrice(rowData.close, rowData.priceFix)
			const item = state.perFuturesCachData?.find((k) => k.contractName === rowData.contractName)
			const upOrDown = rowData?.close < item?.close
			const closePriceTate =
				rowData.close && fixRateUSDT(rowData.close, 'USDT', appStore.globalCurrencyInfo, true, 2)
			return h(
				'div',
				{
					class: `text-style-body-600`
				},
				[
					h(
						'div',
						{
							class: `text-style-body-600`
						},
						closePriceTate
					),
					// 如果是H5页面则显示站跌幅
					isWeb.value
						? ''
						: h(
								'div',
								{
									class: `${fixdRoseTxtColor(rowData.rose)} text-style-medium-400`
								},
								[`${fixdRose(rowData.rose) + '%'}`]
							)
				]
			)
		}
	},
	{
		width: isWeb.value ? '235px' : '',
		title: t(`sfutures.text157`),
		render: (rowData) => {
			return h(
				'div',
				{
					class: `${fixdRoseTxtColor(rowData.rose)} text-style-body-600 flex`
				},
				[`${fixdRose(rowData.rose) + '%'}`]
			)
		}
	},
	{
		title: t(`spot.text14`),
		width: isWeb.value ? '235px' : '',
		render: (rowData) => {
			const item = state.perFuturesCachData?.find((k) => k.contractName === rowData.contractName)
			const upOrDown = rowData?.close < item?.close
			return h(
				'div',
				{
					class: ``
					// class: `${upOrDown ? 'text-function-sell' : 'text-function-buy'} text-style-medium-500`
				},
				[
					h(
						'div',
						{
							class: `text-style-body-600`
							// class: `${fixdRoseTxtColor(rowData.rose)} text-style-h-6-700`
						},
						formatNumUnit(rowData.market, '', true)
					)
				]
			)
		}
	},
	{
		width: isWeb.value ? '187px' : '',
		align: 'center',
		title: t(`my.text151`),
		render: (rowData) => {
			return h(
				'div',
				{
					// class: `text-text-primary text-style-body-600 hover:text`,
					class: `text-text-primary text-style-body-600 cursor-pointer  hover:underline`,
					style: 'color: var(--color-text-brand)',
					onClick: (rowData) => {
						rowProps(rowData)
					}
				},
				t(`my.text7`)
			)
		}
	}
])
// 类型
interface stateType {
	hotColumn: Column[]
	popularData: []
	gainersData: []
}
const state: stateType = reactive({
	// 如果是PC则展示表头，H5则不展示
	hotColumn: isWeb.value ? hotColumns.value.slice() : [hotColumns.value[0], hotColumns.value[1]],
	popularData: [],
	gainersData: []
})

watch(
	() => isWeb.value,
	(newVal) => {
		state.hotColumn = newVal ? hotColumns.value.slice() : [hotColumns.value[0], hotColumns.value[1]]
	},
	{ immediate: true }
)
// 监听i18n变化更新表头
watch(
	() => locale.value,
	() => {
		state.hotColumn = isWeb.value
			? hotColumns.value.slice()
			: [hotColumns.value[0], hotColumns.value[1]]
	}
)
const rowProps = (row: any) => {
	return {
		style: 'cursor: pointer',
		onClick: (event) => {
			if (event.target.nodeName == 'use') {
				return
			}
			event.stopPropagation()
			event.preventDefault()
			routeTo(getToTradePath(row))
		}
	}
}
// 合约
watch(
	[() => marketStore.pertualMarketList],
	(newData, oldData) => {
		const findArr: any = []
		marketStore.perpetualHomeHotList.map((x, idx) => {
			const findHotObj = marketStore.pertualMarketList.find((y) => y.id === x.id)
			if (findHotObj?.id) {
				findArr.push({
					...findHotObj,
					...x
				})
			}
		})

		state.popularData = fieldSort(findArr, {
			sortType: 1, // 排序类型||数字  1 数字 2 字符
			sortName: 'hotIndex',
			upOrDown: 'asc'
		})
		const fileInfo = {
			sortType: 1, // 排序类型||数字  1 数字 2 字符
			sortName: 'rose',
			upOrDown: 'desc'
		}
		const filterZero = marketStore.pertualMarketList.filter(
			(item) => item.market && item.market !== '0'
		)
		state.gainersData = fieldSort(filterZero, fileInfo).splice(0, 5)
		state.perFuturesCachData = oldData
	},
	{
		immediate: true
	}
)
</script>
<template>
	<div class="bg">
		<div
			class="web:w-[1200px] pdph:w-full web:mx-auto pdph:px-4 bg-background-primar"
			:style="{ paddingTop: isWeb ? '80px' : '32px' }">
			<div class="flex justify-center items-center">
				<n-tabs
					ref="tabs"
					size="large"
					pane-class="!pt-0"
					justify-content="center"
					:default-value="homeTradeEnum.Popular"
					:tabs-padding="isWeb ? 0 : 16"
					tab-class="tabsClass text-style-h-3-700"
					:bar-width="!isWeb ? 56 : 70"
					class="custom-tabs"
					:tab-style="isWeb ? 'font-size:32px;margin:0 40px;' : 'font-size:16px;margin:0 16px;'"
					@update:value="changeTab">
					<n-tab-pane :tab="t(`home.text136`)" :name="homeTradeEnum.Popular">
						<n-data-table
							class="custom-data-table-class mt-[40px] market-custom-data-table-class custom-data-table-class-px-0 home-hot-table"
							:bordered="!isWeb"
							:columns="state.hotColumn"
							:data="state.popularData"
							:row-class-name="'home-table-row'"
							:row-props="rowProps"
							empty=""
							:header-height="0">
							<template #empty>
								<Empty
									v-if="state.popularData"
									:text="`${t('futures.txt136')}`"
									class="!pt-[80px] !pb-[24px]" />
								<LottieIcon v-else class="mt-[60px]"></LottieIcon>
							</template>
						</n-data-table>
					</n-tab-pane>
					<n-tab-pane :tab="t(`home.text47`)" :name="homeTradeEnum.Gainers">
						<n-data-table
							class="custom-data-table-class mt-[40px] market-custom-data-table-class custom-data-table-class-px-0 home-hot-table"
							:bordered="!isWeb"
							:columns="state.hotColumn"
							:data="state.gainersData"
							:row-class-name="'home-table-row'"
							:row-props="rowProps"
							empty=""
							:header-height="0">
							<template #empty>
								<Empty
									v-if="state.gainersData"
									:text="`${t('futures.txt136')}`"
									class="!pt-[80px] !pb-[24px]" />
								<LottieIcon v-else class="mt-[60px]"></LottieIcon>
							</template>
						</n-data-table>
					</n-tab-pane>
				</n-tabs>
			</div>
			<div class="flex justify-center items-center mt-6">
				<h6
					@click="routeTo('/market')"
					class="web:w-[270px] ph:w-[274px] ph:mb-[64px] ph:text-base h-[60px] cursor-pointer flex justify-center items-center px-4 rounded-full text-style-h-6-400 text-always-white bg-function-brand hover:bg-function-brand-hover">
					{{ $t('my.text466') }}
				</h6>
			</div>
		</div>
	</div>
</template>

<style scoped lang="scss">
// 背景颜色
.bg {
	background: var(--color-background-primary-m);
}
// hover字体
.custom-tabs :deep(.n-tabs-tab:hover) {
	color: inherit;
}
// 文字距离下划线
.custom-tabs :deep(.n-tabs-tab-wrapper) {
	padding-bottom: 12px;
}
// tabs下划线
.custom-tabs :deep(.n-tabs-bar) {
	background-color: var(--color-link-default);
	height: 4px;
}
// tabs未选中字体样式
.custom-tabs :deep(.n-tabs-tab) {
	color: var(--color-text-tertiary);
}

// tabs选中样式
.custom-tabs :deep(.n-tabs-tab.n-tabs-tab--active) {
	color: var(--color-always-white);
}
</style>
