<template>
	<n-date-picker class="base-date-picker text-style-medium-500" v-bind="$attrs">
		<template v-for="k in Object.keys($slots)" #[k] :key="k">
			<slot :name="k"></slot>
		</template>
		<template v-if="showNow" #now="{ onNow, text }">
			<base-button
				size="large"
				@click="
					() => {
						onNowCallback()
						onNow()
					}
				">
				{{ t('trader.text145') }}
				<!-- {{ '至今' }} -->
			</base-button>
		</template>
	</n-date-picker>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const props = defineProps({
	border: {
		type: Boolean,
		default: true
	},
	showNow: {
		type: Boolean,
		default: false
	}
})

const emits = defineEmits(['onNow'])

const onNowCallback = () => {
	emits('onNow')
}

const borderColor = computed(() => (props.border ? '1px solid var(--color-border-strong)' : 'none'))
</script>

<style lang="scss" scoped>
.base-date-picker {
	:deep(.n-input) {
		height: 40px;
		border: v-bind(borderColor);
		border-radius: 9999px;
		background: transparent !important;
		input {
			height: 40px;
		}
	}
}
</style>
<style lang="scss" scoped>
.n-date-panel {
	border: 1px solid var(--color-border-strong) !important;
	.n-button {
		color: var(--color-text-primary) !important;
		background-color: transparent !important;
		box-shadow: none !important;
		--n-border: 1px solid var(--color-border-strong) !important;
		--n-border-hover: 1px solid var(--color-border-input) !important;
	}
}
</style>
