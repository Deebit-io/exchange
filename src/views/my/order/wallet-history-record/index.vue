<script setup lang="ts">
import { NTabs } from 'naive-ui'
import coins from '@/views/my/order/wallet-history-record/coins/index.vue'
import transfer from '@/views/my/order/wallet-history-record/transfer/index.vue'
import coupon from './coupon/index.vue'
import Convert from './convert/index.vue'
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
	<div
		class="overflow-y-scroll web:mt-6 ph:h-[calc(100%-80px)] ph:overflow-hidden pd:overflow-x-hidden">
		<n-tabs
			:tabs-padding="isWeb ? 0 : 16"
			:style="{ width: !isWeb ? width + 'px' : '100%' }"
			v-model:value="params"
			type="line"
			animated
			size="large"
			pane-class="ph:!pt-0 pd:!pt-0">
			<n-tab-pane :tab="t(`my.text197`)" name="coin">
				<coins></coins>
			</n-tab-pane>
			<n-tab-pane :tab="t(`pay.text1`)" name="transfer">
				<transfer></transfer>
			</n-tab-pane>
			<n-tab-pane :tab="t(`coupon.text5`)" name="coupon">
				<coupon></coupon>
			</n-tab-pane>
			<n-tab-pane :tab="t(`convert.text1`)" name="convert">
				<Convert></Convert>
			</n-tab-pane>
		</n-tabs>
	</div>
</template>

<style scoped lang="scss"></style>
