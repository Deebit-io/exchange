<script lang="ts" setup>
import { useWindowResize } from '@/hooks/useWindowResize'
const { isPh } = useWindowResize()
</script>
<template>
	<div class="w-full bg-always-black" v-if="!isPh">
		<div class="flex w-[1200px] mx-auto h-[600px] items-center justify-between">
			<div class="w-[585px]">
				<div
					class="text-style-medium-400 text-function-brand bg-function-brand-light1-background px-4 py-1.5 rounded-2xl inline-block">
					{{ $t(`about.text6`) }}
				</div>
				<h1 class="text-style-large-2-700 mt-6 text-always-white">
					{{ $t(`about.text16`) }}
				</h1>
				<div class="mt-[50px] text-style-body-2-400 text-[#C3C3C7]">
					{{ $t(`about.text18`) }}
				</div>
			</div>
			<img src="@/assets/img/about-us/balance.png" class="w-[592px] h-[356px]" />
		</div>
	</div>
	<div class="w-full bg-always-black px-4 py-[60px]" v-else>
		<div
			class="text-style-medium-400 text-function-brand bg-function-brand-light1-background px-4 py-1.5 rounded-2xl inline-block">
			{{ $t(`about.text6`) }}
		</div>
		<h3 class="text-style-h-3-700 my-4 text-always-white">
			{{ $t(`about.text16`) }}
		</h3>
		<div class="text-style-body-2-400 text-[#C3C3C7]">
			{{ $t(`about.text18`) }}
		</div>
		<img src="@/assets/img/about-us/balance.png" class="w-[100%] h-auto mt-6" />
	</div>
</template>
<style lang="scss" scoped></style>
