<template>
	<div
		@click="handleChecked"
		:class="`flex-1 cursor-pointer flex flex-col items-center justify-center bg-[${isChecked ? '#FFB9041A' : '#F7F7FA'}] h-[160px] p-[12px] pt-[24px] mt-[12px] rounded-[12px]`">
		<div class="usd-bg text-style-h-4-700">{{ usdNum }} USDT</div>
		<div class="text-style-small-400 text-[#57585C] my-[12px]">{{ title }}</div>
		<template v-if="status === -2 && !hasReceive">
			<base-icon v-if="isChecked" name="kol-activity/checked" :size="24" />
			<base-icon v-else name="kol-activity/disable-checked" :size="24" />
		</template>
	</div>
</template>
<script setup lang="ts">
import { defineProps, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const emit = defineEmits(['onUnchecked', 'onChecked'])
const props = defineProps({
	usdNum: {
		type: Number,
		default: 0
	},
	// 券的状态，当为-2的时候可领
	status: {
		type: Number,
		default: 0
	},
	// 0永续合约1标准合约2跟单
	cardType: {
		type: Number,
		default: 0
	},
	// 0赠金 1体验金 2 现货
	type: {
		type: Number,
		default: 0
	},
	cardSn: {
		type: String,
		default: ''
	},
	isChecked: {
		type: Boolean,
		default: false
	},
	hasReceive: {
		type: Boolean,
		default: false
	}
})

const title = computed(() => {
	if (props.type === 0) {
		return t('kolActivity.text88')
	}
	if (props.type === 2) {
		return t('kolActivity.text96')
	}
	if (props.type === 1 && props.cardType === 0) {
		return t('kolActivity.text97')
	}
	if (props.type === 1 && props.cardType === 1) {
		return t('kolActivity.text87')
	}
	if (props.type === 1 && props.cardType === 2) {
		// 跟单，暂时给空，没有这个类型
		return '跟单'
	}
	return ''
})

const handleChecked = () => {
	if (props.status !== -2) {
		return
	}
	emit('onChecked', props.cardSn)
}
</script>
<style scoped lang="scss">
.usd-bg {
	width: 132px;
	height: 60px;
	background-image: url('@/assets/img/kol-activity/usd-bg.png');
	color: #ffffff;
	display: flex;
	justify-content: center;
	align-items: center;
	text-stroke: 1 px #7c5021;
	-webkit-text-stroke: 1px #7c5021;
}
</style>
