<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import TraderAccount from '@/views/my/assets/copy-trade-account/trader-account/index.vue'
import UserAccount from '@/views/my/assets/copy-trade-account/user-account/index.vue'
import BaseCheckbox from '@/components/base/checkbox/index.vue'
import { useAssetsStore } from '@/store/modules/assets'
import notice from '@/components/base/notice'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const assetsStore = useAssetsStore()

const isTrader = computed(() => assetsStore.isTrader)
const isAgree = ref(false)
const isOpenContract = computed(() => assetsStore.isOpenContract)
// 弹出协议
const openTerm = () => {
	//
}
watch(
	() => isOpenContract.value,
	(flag) => {
		if (flag) {
			assetsStore.GetIsTrader()
		}
	}
)
const openContract = async () => {
	await assetsStore.UpdateAccountContract()
	notice.success(t(`my.text132`))
}
onMounted(async () => {
	await assetsStore.GetIsTrader()
})
</script>

<template>
	<div v-if="isOpenContract">
		<trader-account v-if="isTrader"></trader-account>
		<user-account v-else></user-account>
	</div>
	<div v-else class="w-full pt-[50px] flex items-center justify-center">
		<div class="w-[420px] h-[300px] rounded px-[40px] py-[32px]">
			<h4 class="text-style-h-4-700 text-text-primary">{{ t(`sfutures.text45`) }}</h4>
			<p class="my-[24px] text-style-medium-400 text-text-secondary">
				{{ t(`sfutures.text46`) }}
			</p>
			<p>
				<base-checkbox v-model:checked="isAgree" class="text-style-small-400">
					{{ t(`sfutures.text47`) }}
					<span class="text-link-default" @click="openTerm">{{ t(`sfutures.text48`) }}</span>
				</base-checkbox>
			</p>
			<Button
				class="w-[240px] bg-function-brand mt-[12px]"
				:disabled="!isAgree"
				@click="openContract">
				<div class="text-style-medium-400 text-always-black">{{ t(`my.text115`) }}</div>
			</Button>
		</div>
	</div>
</template>

<style scoped lang="scss"></style>
