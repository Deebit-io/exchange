<template>
	<div class="p-5">
		<h1>Page Table</h1>
		<div>
			<base-table
				:options="tableOptions"
				:data="tableData"
				pagination
				:page="page"
				:page-size="pageSize"
				:total="101"
				@page-change="onPageChange"
				@page-size-change="onPageSizeChange">
				<template #direction="{ data }">
					<div :class="data.direction === 'buy' ? 'text-text-success' : 'text-text-error'">
						{{ (data as any).direction === 'buy' ? '买入' : '卖出' }}
					</div>
				</template>
			</base-table>
		</div>
		<h1>Table</h1>
		<div>
			<base-table :options="tableOptions" :data="tableData">
				<template #direction="{ data }">
					<div :class="data.direction === 'buy' ? 'text-text-success' : 'text-text-error'">
						{{ (data as any).direction === 'buy' ? '买入' : '卖出' }}
					</div>
				</template>
			</base-table>
		</div>
		<h1>Date Picker</h1>
		<div class="flex items-center gap-5">
			<base-date-picker class="w-[300px]" v-model:value="timestamp" type="date" />
			<base-date-picker class="w-[300px]" v-model:value="range" type="daterange" clearable />
			<base-date-picker class="w-[300px]" v-model:value="timestamp" type="date" :border="false" />
		</div>
	</div>
	<div class="p-5">
		<h1>验证码</h1>
		<div class="flex items-center gap-5">
			<base-input-code sendTarget="379w**@qq.com" @complete="onComplete" @resend="onResend" />
			<base-input-code sendTarget="379w**@qq.com" @complete="onComplete" @resend="onResend" error />
		</div>
	</div>
	<div class="p-5">
		<h1>pagination</h1>
		<base-pagination
			:page="page"
			:page-size="pageSize"
			:total="101"
			@page-change="onPageChange"
			@page-size-change="onPageSizeChange" />
	</div>
	<div class="p-5">
		<h1>lever</h1>
		<div class="w-[352px]">
			<nt-lever v-model="leverValue" title="杠杆" :max="125" />
		</div>
	</div>
	<div class="p-5">
		<h1>sort</h1>
		<base-sort v-model="sortValue" title="合约" />
		<span class="ml-4 text-text-primary">{{ sortValue }}</span>
	</div>
	<div class="p-5">
		<h1>steps</h1>
		<base-steps :total="3" :value="2">
			<base-step-item title="第一步" :value="1">
				<base-input v-model="inputModel" size="small" placeholder="搜索1"></base-input>
			</base-step-item>
			<base-step-item title="第二步" :value="2">
				<base-input v-model="inputModel" size="small" placeholder="搜索2"></base-input>
			</base-step-item>
			<base-step-item title="第二步" :value="3">
				<base-input v-model="inputModel" size="small" placeholder="搜索3"></base-input>
			</base-step-item>
		</base-steps>
		<h1>message</h1>
		<div class="flex items-center gap-1">
			<base-button type="success" @click="notice.success('撤单成功')">成功</base-button>
			<base-button type="error" @click="notice.error('撤单失败')">失败</base-button>
		</div>
	</div>
	<div class="p-5">
		<h1>empty & loading</h1>
		<div class="flex items-center gap-1">
			<base-empty />
			<base-loading />
		</div>
	</div>
	<div class="p-5">
		<h1>tabs</h1>
		<div class="flex items-center gap-1">
			<n-tabs type="line" animated size="large">
				<n-tab-pane tab="当前委托" name="a">当前委托</n-tab-pane>
				<n-tab-pane tab="历史委托" name="b">历史委托</n-tab-pane>
				<n-tab-pane tab="成交记录" name="c">成交记录</n-tab-pane>
			</n-tabs>
		</div>
	</div>
	<div class="p-5">
		<h1>input-amount</h1>
		<div class="flex items-center gap-1">
			<base-input-amount
				v-model="amountValue"
				v-model:currency="currencyValue"
				:currencyList="currencyList"
				title="价格"
				disabled
				popoverText="最小下单数量为 130.2 USDT ≈ 0.002BTC" />
			<base-input-amount v-model="amountValue" v-model:currency="currencyValue" title="价格" />
			<base-input-amount
				v-model="amountValue"
				v-model:currency="currencyValue"
				:currencyList="currencyList"
				title="价格" />
			<base-input-amount v-model="amountValue" size="small" text-align="left" />
			<base-input-amount v-model="amountValue" size="small" text-align="left" error="格式错误" />
		</div>
		<h1>popover</h1>
		<div class="flex items-center gap-1">
			<base-popover trigger="hover">
				<template #trigger>
					<div class="text-text-tertiary">最小下单数量</div>
				</template>
				<span>该合约单笔限价订单的最小下单数量。</span>
			</base-popover>
		</div>
		<h1>checkbox & radio & switch</h1>
		<div class="flex items-center gap-1">
			<base-checkbox v-model:checked="checkboxValue" label="隐藏其他合约"></base-checkbox>
			<base-radio :checked="radioValue === 'a'" value="a" name="type" @change="radioValue = 'a'">
				全仓
			</base-radio>
			<base-radio :checked="radioValue === 'b'" value="b" name="type" @change="radioValue = 'b'">
				逐仓
			</base-radio>
			<base-switch v-model:value="checkboxValue"></base-switch>
		</div>
		<h1>dropdown</h1>
		<div class="flex items-center gap-10">
			<base-dropdown
				v-model="dropdownModel"
				:options="dropdownOptions"
				width="150px"
				v-slot="{ data }">
				<div class="flex items-center text-text-primary gap-2">
					{{ data?.text }}
					<base-icon name="down" class="text-text-tertiary"></base-icon>
				</div>
			</base-dropdown>
			<base-dropdown
				v-model="dropdownSearchModel"
				:options="dropdownSearchOptionsComputed"
				width="200px"
				@select="onSelect"
				search
				@search="onSearch">
				<div class="flex items-center text-text-primary gap-2">
					{{ dropdownSearchText }}
					<base-icon name="down" class="text-text-tertiary"></base-icon>
				</div>
			</base-dropdown>
		</div>
		<h1>Select</h1>
		<div class="flex items-center gap-1">
			<base-select
				v-model="dropdownModel"
				:options="dropdownOptions"
				title="仓位类型"
				size="small"></base-select>
			<base-select
				v-model="dropdownModel"
				:options="dropdownOptions"
				title="仓位类型"></base-select>
			<base-select
				width="88px"
				v-model="dropdownModel2"
				:options="dropdownOptions2"
				title="区号"></base-select>
		</div>
		<h1>Input</h1>
		<div class="flex items-center gap-1">
			<base-input
				v-model="inputModel"
				title="用户名"
				size="small"
				placeholder="搜索"
				tip="输入框提示内容"></base-input>
			<base-input
				v-model="inputModel"
				type="password"
				title="密码"
				subtitle="忘记密码？"
				tip="输入框提示内容"></base-input>
			<base-input v-model="inputModel" title="标题" error="输入格式不正确"></base-input>
			<base-input v-model="inputModel" title="搜索" tip="输入框提示内容" search></base-input>
		</div>
		<h1>Icon</h1>
		<div class="flex items-center gap-1">
			<base-icon name="home" color="white" :size="30"></base-icon>
			<base-icon name="home" color="white"></base-icon>
			<base-icon name="home" color="var(--color-primary)"></base-icon>
		</div>
		<h1>Link</h1>
		<div class="flex items-center gap-1">
			<base-link to="/home">home</base-link>
			<base-link to="https://www.baidu.com/">百度</base-link>
		</div>
		<h1>Image</h1>
		<div class="flex items-center gap-1">
			<base-image src="vue.svg"></base-image>
			<base-image
				class="h-10"
				src="https://www.baidu.com/img/flexible/logo/pc/result@2.png"></base-image>
		</div>
		<h1>Button</h1>
		<div class="flex items-center gap-1">
			<base-button type="primary" size="large">填充按钮 1</base-button>
			<base-button type="secondary" size="large">填充按钮 2</base-button>
			<base-button size="large">填充按钮 3</base-button>
			<base-button type="buy" size="large">买入</base-button>
			<base-button type="sell" size="large">卖出</base-button>
		</div>
		<div class="mt-1 flex items-center gap-1">
			<base-button type="primary">填充按钮 1</base-button>
			<base-button type="secondary">填充按钮 2</base-button>
			<base-button>填充按钮 3</base-button>
			<base-button type="buy">买入</base-button>
			<base-button type="sell">卖出</base-button>
		</div>
		<div class="mt-1 flex items-center gap-1">
			<base-button type="primary" size="small">填充按钮 1</base-button>
			<base-button type="secondary" size="small">填充按钮 2</base-button>
			<base-button size="small">填充按钮 3</base-button>
			<base-button type="buy" size="small">买入</base-button>
			<base-button type="sell" size="small">卖出</base-button>
		</div>
		<h1>dialog</h1>
		<div class="mt-1 flex items-center gap-1">
			<base-button type="primary" @click="onConfirm">confirm</base-button>
			<base-button type="buy" @click="onSuccess">success</base-button>
			<base-button type="sell" @click="onError">error</base-button>
		</div>
		<h1>popup</h1>
		<div class="mt-1 flex items-center gap-1">
			<base-button type="primary" @click="popupModel = true">popup</base-button>
		</div>
	</div>
	<base-popup
		title="下单确认"
		comfirmType="buy"
		comfirmText="买入/开多"
		v-model="popupModel"
		comfirmDisabled>
		<div class="p-20">不再提示，您可以在交易设置中重新开启显示。</div>
	</base-popup>
</template>

<script setup lang="ts">
import BaseDropdown from '@/components/base/dropdown/index.vue'
import BaseSelect from '@/components/base/select/index.vue'
import BaseInput from '@/components/base/input/index.vue'
import BaseIcon from '@/components/base/icon/index.vue'
import BaseImage from '@/components/base/image/index.vue'
import BaseLink from '@/components/base/link/index.vue'
import BaseButton from '@/components/base/button/index.vue'
import dialog from '@/components/base/dialog/index'
import BasePopup from '@/components/base/popup/index.vue'
import BasePopover from '@/components/base/popover/index.vue'
import BaseCheckbox from '@/components/base/checkbox/index.vue'
import BaseRadio from '@/components/base/radio/index.vue'
import BaseSwitch from '@/components/base/switch/index.vue'
import BaseInputAmount from '@/components/base/input-amount/index.vue'
import BaseEmpty from '@/components/base/empty/index.vue'
import BaseLoading from '@/components/base/loading/index.vue'
import notice from '@/components/base/notice/index'
import BaseSteps from '@/components/base/steps/index.vue'
import BaseStepItem from '@/components/base/step-item/index.vue'
import BaseSort from '@/components/base/sort/index.vue'
import BasePagination from '@/components/base/pagination/index.vue'
import BaseInputCode from '@/components/base/input-code/index.vue'
import BaseDatePicker from '@/components/base/date-picker/index.vue'
import BaseTable from '@/components/base/table/index.vue'
import NtLever from '@/components/nt/lever/index.vue'
import { ref, computed } from 'vue'
import { DropdownType } from '../../components/base/dropdown/index.vue'

const onConfirm = () => {
	dialog.confirm('您确定要修改邮箱地址吗？', '修改邮箱后48小时内禁止提币')
}

const onSuccess = () => {
	dialog.success('成功')
}

const onError = () => {
	dialog.error('失败')
}

const popupModel = ref(false)

const inputModel = ref('')

const dropdownModel = ref(0)

const dropdownOptions = ref([
	{ id: 0, text: '全仓' },
	{ id: 1, text: '逐仓' }
])

const dropdownSearchModel = ref<number | string>(0)
const dropdownSearchText = ref('USDT')

const onSelect = (data: DropdownType) => {
	dropdownSearchModel.value = data.id
	dropdownSearchText.value = data.text
}

const dropdownSearchOptions = ref([
	{ id: 0, text: 'USDT' },
	{ id: 1, text: 'BTC' }
])

const dropdownSearch = ref('')

const onSearch = (val: string) => (dropdownSearch.value = val)

const dropdownSearchOptionsComputed = computed(() =>
	dropdownSearchOptions.value.filter((item) =>
		item.text.toLowerCase().includes(dropdownSearch.value)
	)
)

const dropdownModel2 = ref('+1784')

const dropdownOptions2 = ref([
	{ id: '+86', text: '+86' },
	{ id: '+1784', text: '+1784' }
])

const checkboxValue = ref(true)

const radioValue = ref('a')

const amountValue = ref('')

const currencyValue = ref('USDT')

const currencyList = ref([
	{ id: 'USDT', text: 'USDT' },
	{ id: 'BTC', text: 'BTC' }
])

const sortValue = ref('')

const leverValue = ref(64)

const page = ref(1)

const pageSize = ref(10)

const onPageChange = (val: number) => (page.value = val)

const onPageSizeChange = (val: number) => (pageSize.value = val)

const onComplete = (val: string) => alert(val)

const onResend = () => alert('Resend')

const timestamp = ref(1183135260000)

const range = ref<[number, number]>([1183135260000, Date.now()])

const tableOptions = [
	{ label: 'ID', prop: 'id', width: '100px' },
	{ label: '时间', prop: 'time' },
	{ label: '类型', prop: 'type' },
	{ label: '方向', slot: 'direction' }
]

const tableData = ref([
	{ id: 1, time: '2024-03-21 13:25:51', type: '资金费率', direction: 'buy' },
	{ id: 2, time: '2024-03-21 13:25:51', type: '已实现盈亏', direction: 'sell' },
	{ id: 3, time: '2024-03-21 13:25:51', type: '已实现盈亏', direction: 'sell' }
])
</script>

<style scoped>
h1 {
	color: rgb(92, 92, 227);
	font-size: 20px;
	line-height: 50px;
}
</style>
