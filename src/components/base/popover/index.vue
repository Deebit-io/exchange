<script setup lang="ts">
import { ref } from 'vue'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
import BaseButton from '@/components/base/button/index.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const props = defineProps({
	title: {
		type: String,
		default: ''
	},
	tipShow: {
		type: Boolean,
		default: true
	}
})
const show = ref(false)
</script>
<template>
	<n-popover class="base-popover" v-bind="$attrs" v-if="isWeb">
		<template v-for="k in Object.keys($slots)" #[k] :key="k">
			<slot :name="k"></slot>
		</template>
	</n-popover>
	<div v-else @click="show = true"><slot name="trigger"></slot></div>
	<n-modal v-model:show="show" class="bg-background-primary max-w-[400px]" v-if="props.tipShow">
		<div class="p-4 border border-border-subtle rounded-lg" style="width: calc(100% - 16px)">
			<h6 class="mb-2 text-text-primary text-style-h-6-700" v-if="props.title">
				{{ props.title }}
			</h6>
			<slot></slot>
			<base-button type="secondary" class="w-full mt-4" size="large" @click="show = false">
				{{ t('community.text15') }}
			</base-button>
		</div>
	</n-modal>
</template>
