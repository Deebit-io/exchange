<script lang="ts" setup>
import { useWindowResize } from '@/hooks/useWindowResize'
const { isPh } = useWindowResize()
</script>
<template>
	<div class="w-[1200px] mx-auto" v-if="!isPh">
		<div class="flex items-center my-[120px]">
			<div class="flex-1 mr-6">
				<div
					class="text-style-medium-400 text-function-brand bg-function-brand-light1-background px-4 py-1.5 rounded-2xl inline-block">
					{{ $t(`about.text17`) }}
				</div>
				<h1 class="text-style-large-2-700 text-text-primary mt-6">
					{{ $t(`about.text19`) }}
				</h1>
				<div class="text-style-body-2-400 text-text-secondary mt-10">
					{{ $t(`about.text8`) }}{{ $t(`about.text9`) }}
				</div>
			</div>
			<img src="@/assets/img/about-us/every-one.png" class="w-[585px] h-[585px] rounded-xl" />
		</div>
		<h1 class="text-style-large-700 text-text-primary mt-[120px]" v-html="$t('about.text23')"></h1>
		<h1
			class="text-style-large-700 text-text-primar mt-[32px] mb-[120px]"
			v-html="$t('about.text24')"></h1>
	</div>
	<div class="py-[60px]" v-else>
		<div class="px-4">
			<div
				class="text-style-medium-400 text-function-brand bg-function-brand-light1-background px-4 py-1.5 rounded-2xl inline-block">
				{{ $t(`about.text17`) }}
			</div>
			<h3 class="text-style-h-3-700 text-text-primary my-4">
				{{ $t(`about.text19`) }}
			</h3>
			<div class="text-style-small-400 text-text-secondary">
				{{ $t(`about.text8`) }}{{ $t(`about.text9`) }}
			</div>
		</div>
		<img src="@/assets/img/about-us/every-one.png" class="w-[100%] h-auto mt-6" />
		<h4
			class="text-style-h-4-700 px-4 text-text-primary mt-[60px]"
			v-html="$t('about.text23')"></h4>
		<h4 class="text-style-h-4-700 px-4 text-text-primar mt-[32px]" v-html="$t('about.text24')"></h4>
	</div>
</template>
<style lang="scss" scoped></style>
