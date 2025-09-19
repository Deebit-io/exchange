<script lang="ts" setup>
import { useWindowResize } from '@/hooks/useWindowResize'
const { isPh } = useWindowResize()
import { useRouter } from 'vue-router'
const router = useRouter()
</script>
<template>
	<div class="join_bg w-[100%] h-[589px] flex flex-col justify-center" v-if="!isPh">
		<div class="w-[1200px] mx-auto">
			<h2 class="text-style-large-700 text-always-white">{{ $t('invite.text48') }}</h2>
			<div class="text-style-body-400 my-6 text-[#C3C3C7] min-h-[116px]">
				{{ $t('about.text25') }}
			</div>
			<div
				@click="router.push('/invite-job-home')"
				class="w-[248px] h-16 flex cursor-pointer justify-center items-center px-[16px] py-[15px] rounded-lg bg-always-white text-style-body-700 text-[#0C0D0F]">
				{{ $t('about.text26') }}
			</div>
		</div>
	</div>
	<div class="join_bg w-[100%] py-[60px] px-4" v-else>
		<h3 class="text-style-h-3-700 text-always-white">{{ $t('invite.text48') }}</h3>
		<div class="text-style-body-400 text-[#C3C3C7] my-6">
			{{ $t('about.text25') }}
		</div>
		<div
			@click="router.push('/invite-job-home')"
			class="w-[100%] h-16 flex cursor-pointer justify-center items-center px-[16px] py-[15px] rounded-lg bg-always-white text-style-body-700 text-[#0C0D0F]">
			{{ $t('about.text26') }}
		</div>
	</div>
</template>
<style lang="scss" scoped>
.join_bg {
	background: url('@/assets/img/about-us/join-us.jpg');
	background-position: center;
	background-repeat: no-repeat;
}
</style>
