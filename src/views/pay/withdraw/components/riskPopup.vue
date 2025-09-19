<template>
	<n-modal v-model:show="isShow" v-if="isWeb">
		<div
			class="relative w-[600px] border border-border-subtle pt-10 rounded-lg bg-background-primary">
			<div class="absolute top-6 right-6 flex justify-end">
				<base-icon @click="closePopup" name="close" class="text-text-tertiary" :size="24" />
			</div>
			<div class="px-6">
				<div class="flex flex-col items-center justify-center">
					<base-icon
						name="my/my-delete-account-warning"
						:size="80"
						class="!cursor-default"></base-icon>
					<h4 class="text-style-h-4-700 text-text-primary my-3">{{ t('my.text422') }}</h4>
				</div>
				<p class="text-style-medium-400 text-text-description">{{ t('my.text423') }}</p>
				<div class="w-full flex items-start bg-background-secondary my-6 p-4 rounded-lg">
					<base-icon
						name="pay/riskwarm"
						:size="24"
						class="text-text-primary mr-[10px] !cursor-default"></base-icon>
					<div>
						<div class="text-style-body-700 text-text-primary mb-3">{{ t('my.text424') }}</div>
						<div class="text-style-body-400 text-text-description">{{ t('my.text425') }}</div>
					</div>
				</div>
				<div class="flex items-center cursor-pointer mb-6 w-fit">
					<n-checkbox v-model:checked="isChecked" class="custom-checkbox mr-1"></n-checkbox>
					<div
						@click="isChecked = !isChecked"
						class="ml-1 text-style-medium-400 text-text-description">
						{{ t('my.text426') }}
					</div>
				</div>
			</div>
			<div class="px-6 w-full border-t border-border-gutter py-3">
				<div
					:class="
						isChecked
							? 'bg-background-inverse-primary text-text-inverse-primary cursor-pointer'
							: 'bg-background-disabled text-disabled cursor-not-allowed'
					"
					class="w-full h-10 flex items-center justify-center rounded-full text-style-medium-500"
					@click="toContinue">
					{{ t('pay.text41') }}
				</div>
			</div>
		</div>
	</n-modal>
	<n-drawer
		v-if="!isWeb"
		v-model:show="isShow"
		placement="bottom"
		height="546px"
		class="border-t border-border-subtle !rounded-t-[8px] bg-background-primary">
		<n-drawer-content>
			<div class="w-full h-full">
				<div class="p-4">
					<div class="flex justify-end">
						<base-icon @click="closePopup" name="close" class="text-text-tertiary" :size="24" />
					</div>
					<div class="flex flex-col items-center justify-center">
						<base-icon
							name="my/my-delete-account-warning"
							:size="80"
							class="!cursor-default"></base-icon>
						<h4 class="text-style-h-4-700 text-text-primary my-3">{{ t('my.text422') }}</h4>
					</div>
					<p class="text-style-medium-400 text-text-description">{{ t('my.text423') }}</p>
					<div class="w-full flex items-start bg-background-secondary my-4 p-4 rounded-lg">
						<base-icon
							name="pay/riskwarm"
							:size="24"
							class="text-text-primary mr-[10px] !cursor-default"></base-icon>
						<div>
							<div class="text-style-body-700 text-text-primary mb-3">{{ t('my.text424') }}</div>
							<div class="text-style-body-400 text-text-description">{{ t('my.text425') }}</div>
						</div>
					</div>
					<div class="flex items-center cursor-pointer w-fit">
						<n-checkbox v-model:checked="isChecked" class="custom-checkbox mr-1"></n-checkbox>
						<div
							@click="isChecked = !isChecked"
							class="ml-1 text-style-medium-400 text-text-description">
							{{ t('my.text426') }}
						</div>
					</div>
				</div>
				<div class="px-4 w-full border-t border-border-gutter py-6">
					<div
						:class="
							isChecked
								? 'bg-background-inverse-primary text-text-inverse-primary cursor-pointer'
								: 'bg-background-disabled text-disabled cursor-not-allowed'
						"
						class="w-full h-10 flex items-center justify-center rounded-full text-style-medium-500"
						@click="toContinue">
						{{ t('pay.text41') }}
					</div>
				</div>
			</div>
		</n-drawer-content>
	</n-drawer>
</template>

<script setup>
import BaseIcon from '@/components/base/icon/index.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
const { t } = useI18n()
const { isWeb } = useWindowResize()
const router = useRouter()

const isChecked = ref(false)
const isShow = defineModel('isShow', { type: Boolean, default: false })

const emits = defineEmits(['confirm'])
const toContinue = () => {
	if (!isChecked.value) return
	isShow.value = false
	isChecked.value = false
	emits('confirm')
}
const closePopup = () => {
	isShow.value = false
	isChecked.value = false
}
</script>

<style lang="scss" scoped>
:deep(.n-drawer-body-content-wrapper) {
	padding: 0 !important;
}
</style>
