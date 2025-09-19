<template>
	<div class="px-4 py-3">
		<div class="grid grid-cols-2 gap-2">
			<div
				v-if="recharge[0]"
				@click="handleGoLink(recharge[0])"
				class="flex items-start justify-start border-border-strong border rounded-lg flex-col p-3 hover:bg-background-tertiary">
				<component :is="rechargeIcon" />
				<p class="text-style-small-500 text-text-primary mt-2 weigh-strong">
					{{ $t('home.text144') }}{{ recharge[0]?.coin }}
				</p>
			</div>
			<div
				v-if="recharge[1]"
				@click="handleGoLink(recharge[1])"
				class="flex items-start justify-start border-border-strong border rounded-lg flex-col p-3 hover:bg-background-tertiary">
				<component :is="C2cIcon" />
				<p class="text-style-small-500 text-text-primary mt-2">
					{{ $t('home.text145', { str: recharge[1]?.coin }) }}
				</p>
			</div>
		</div>
	</div>
</template>
<script setup lang="ts">
import { useSearchStore } from '@/store/modules/public-search/search'
import { onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import rechargeIcon from '@/components/layout/header/svgs/recharge.vue'
import C2cIcon from '@/components/layout/header/svgs/c2c-buy-icon.vue'
const router = useRouter()
defineProps({
	isAll: {
		type: Boolean,
		default: false
	},
	data: {
		type: Object,
		default: () => {}
	}
})

const searchStore = useSearchStore()
const recharge = computed(() => {
	return searchStore.result?.recharge?.list
})

const handleGoLink = (type: any) => {
	router.push({
		path: type.type !== 2 ? '/deposit' : type.type === 2 ? '/buy-coin/quick/buy' : '/deposit',
		query: {
			coinName: type.coin
		}
	})
}
onMounted(() => {
	//
})
</script>
<style scoped lang="scss">
.weigh-strong {
	font-weight: 500;
}
</style>
