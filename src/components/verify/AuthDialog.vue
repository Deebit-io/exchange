<template>
	<base-popup
		:comfirmText="t(`pay.text8`)"
		:contentHidden="false"
		comfirm-type="primary"
		width="100%"
		class="web:!w-[400px] pd:!w-[400px] pd:mx-auto"
		:showFooter="false"
		v-model="visible">
		<div class="px-[24px] pb-[24px]">
			<div class="flex justify-center">
				<img class="h-[80px] w-[80px]" src="@/assets/img/my/auth_ver1.png" />
			</div>
			<div class="flex justify-center mt-[12px]">
				<span class="text-style-body-700 text-text-primary">{{ t(`my.txt7191`) }}</span>
			</div>
			<div class="flex justify-center mt-[12px]">
				<span class="text-style-medium-400 text-text-primary">{{ t(`my.txt7192`) }}</span>
			</div>
			<div class="flex items-center h-[48px] mt-[12px]">
				<div class="flex-1 flex items-center">
					<base-icon name="my/my-auth-verify" :size="24"></base-icon>
					<span class="text-style-medium-400 text-link-default">{{ t(`my.txt7193`) }}</span>
				</div>
				<div
					@click="toAuth"
					class="text-style-medium-500 text-text-inverse-primary bg-background-inverse-primary py-[6px] px-[10px] rounded-[4px] cursor-pointer">
					{{ t(`my.txt7194`) }}
				</div>
			</div>
		</div>
	</base-popup>
</template>
<script setup lang="ts">
import { ref, defineProps, watch, defineEmits, withDefaults } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import BasePopup from 'base/popup/index.vue'

const { t } = useI18n()
const visible = ref(false)
const router = useRouter()

interface Props {
	modelValue: boolean
}

const props = withDefaults(defineProps<Props>(), {
	modelValue: () => false
})

const emits = defineEmits(['update:modelValue', 'close'])

// 监听 visible 变化
watch(visible, (newVal: boolean, oldVal: boolean) => {
	if (!newVal) {
		emits('update:modelValue', false)
	}
})

watch(
	() => props.modelValue,
	(newVal: boolean, oldVal: boolean) => {
		console.log('vison modelValue:', newVal)
		if (newVal) {
			visible.value = true
		}
	}
)
const toAuth = () => {
	emits('update:modelValue', false)
	visible.value = false
	emits('close')
	router.push({
		path: '/my/account/authentication'
	})
}
</script>
