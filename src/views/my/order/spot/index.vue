<script setup lang="ts">
import { NTabs } from 'naive-ui'
import OpenOrders from '@/views/my/order/spot/open-orders/index.vue'
import OpenHistory from '@/views/my/order/spot/open-history/index.vue'
import TradeHistory from '@/views/my/order/spot/trade-history/index.vue'
import { useI18n } from 'vue-i18n'
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb, width } = useWindowResize()
const { t } = useI18n()
const route = useRoute()
const params = ref(route.query.type as string)
</script>

<template>
	<div :class="isWeb ? 'mt-6' : 'h-[calc(100%-80px)]'" class="w-full">
		<n-tabs
			:style="{ width: !isWeb ? width + 'px' : '100%' }"
			:pane-Class="!isWeb ? !'p-0' : ''"
			:tabs-padding="!isWeb ? 16 : 0"
			v-model:value="params"
			type="line"
			animated
			size="large">
			<n-tab-pane :tab="t(`sfutures.text86`)" name="order">
				<open-orders></open-orders>
			</n-tab-pane>
			<n-tab-pane :tab="t(`sfutures.text87`)" name="history">
				<open-history></open-history>
			</n-tab-pane>
			<n-tab-pane :tab="t(`my.text190`)" name="trade">
				<trade-history></trade-history>
			</n-tab-pane>
		</n-tabs>
	</div>
</template>

<style scoped lang="scss"></style>
