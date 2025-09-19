<template>
	<base-popup
		v-if="isWeb"
		:title="$t('my.text441')"
		v-model="isShow"
		:comfirmText="$t(`pay.text8`)"
		:left-footer="true"
		@comfirm="setNotifyLang"
		comfirmType="secondary">
		<div class="px-6 pb-6 h-[240px] overflow-y-auto">
			<div
				class="flex items-center mb-3 cursor-pointer"
				v-for="(item, index) in langList"
				:key="index"
				@click="selectedLang = item.langKey">
				<div class="mr-1">
					<base-icon
						v-if="item.langKey === selectedLang"
						:size="16"
						name="my/checked"
						fill-class="text-text-primary"></base-icon>
					<base-icon v-else :size="16" name="my/uncheck" class="text-text-secondary"></base-icon>
				</div>
				<span class="text-style-medium-400 text-text-primary">{{ item.langName }}</span>
			</div>
		</div>
	</base-popup>
	<n-drawer
		v-else
		v-model:show="isShow"
		width="100%"
		placement="bottom"
		height="506px"
		class="border-t border-border-subtle !rounded-t-[8px] bg-background-primary">
		<n-drawer-content class="!py-0 !px-0" body-content-class="scrollHidden">
			<div>
				<div class="flex justify-between items-center p-4">
					<h5 class="text-style-h-5-700 text-text-primary">
						{{ $t('my.text441') }}
					</h5>
					<base-icon
						@click="isShow = false"
						class="text-text-tertiary"
						:size="24"
						name="header/close-drawer-icon"></base-icon>
				</div>
				<div class="h-[370px] overflow-y-auto mb-4 px-4">
					<div
						class="flex items-center mb-3 cursor-pointer"
						v-for="(item, index) in langList"
						:key="index"
						@click="selectedLang = item.langKey">
						<div class="mr-1">
							<base-icon
								v-if="item.langKey === selectedLang"
								:size="16"
								name="my/checked"
								fill-class="text-text-primary"></base-icon>
							<base-icon
								v-else
								:size="16"
								name="my/uncheck"
								class="text-text-secondary"></base-icon>
						</div>
						<span class="text-style-medium-400 text-text-primary">{{ item.langName }}</span>
					</div>
				</div>
				<div
					class="w-full h-[64px] border-t border-border-gutter flex justify-between items-center px-4 py-3">
					<div
						@click="isShow = false"
						class="flex-1 h-10 text-style-medium-500 text-text-primary border border-border-strong rounded-full py-2.5 text-center mr-3">
						{{ $t('pay.text7') }}
					</div>
					<div
						@click="setNotifyLang"
						class="flex-1 h-10 text-style-medium-500 rounded-full py-2.5 text-center text-text-inverse-primary bg-background-inverse-primary">
						{{ $t('pay.text8') }}
					</div>
				</div>
			</div>
		</n-drawer-content>
	</n-drawer>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import BasePopup from '@/components/base/popup/index.vue'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const appStore = useAppStore()

const isShow = defineModel('isShow', { type: Boolean, default: false })
const emits = defineEmits(['confirm'])
const props = defineProps({
	lang: {
		type: String,
		default: ''
	}
})

const langList = computed(() => appStore.lanList)
const selectedLang = ref()

const setNotifyLang = () => {
	emits('confirm', selectedLang.value)
	isShow.value = false
}

watch(
	() => isShow.value,
	(val) => {
		if (val) {
			selectedLang.value = props.lang
		}
	}
)
</script>

<style lang="scss" scoped>
:deep(.n-drawer-body-content-wrapper) {
	padding: 0 0 !important;
}
</style>
