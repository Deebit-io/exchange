<template>
	<n-modal v-model:show="isShow">
		<div
			:class="isWeb ? 'w-[400px]' : 'w-full mx-[8px]'"
			class="border-[1px] border-solid border-border-subtle rounded-[8px] bg-background-primary">
			<div
				:class="isWeb ? 'px-[24px] py-[40px]' : 'px-[16px] py-[24px] '"
				class="flex flex-col items-center justify-center">
				<base-icon name="my/my-delete-account-warning" :size="80" class="mb-[12px]"></base-icon>
				<p class="text-style-body-700 text-text-primary">{{ $t('convert.text2') }}</p>
				<p class="text-style-body-700 text-text-primary">{{ $t('convert.text3') }}</p>
			</div>
			<div
				:class="isWeb ? 'px-[24px]' : 'px-[16px]'"
				class="border-t border-border-gutter flex items-center justify-between py-[12px]">
				<div
					@click="closeWarningPopup"
					class="px-[16px] py-[10px] w-[170px] text-center cursor-pointer text-style-medium-500 text-text-primary rounded-[999px] bg-background-primary border border-border-strong">
					{{ $t(`pay.text7`) }}
				</div>
				<div
					@click="goToLogin"
					class="px-[16px] py-[10px] w-[170px] text-center cursor-pointer text-style-medium-500 text-text-inverse-primary rounded-[999px] bg-background-inverse-primary">
					{{ $t(`home.text15`) }}
				</div>
			</div>
		</div>
	</n-modal>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const router = useRouter()

const isShow = ref(false)
const closeWarningPopup = () => {
	isShow.value = false
}
const goToLogin = () => {
	router.push('/login')
}

defineExpose({
	isShow,
	closeWarningPopup
})
</script>

<style scoped></style>
