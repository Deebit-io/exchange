<template>
	<span
		class="px-1 text-style-small-400 rounded"
		:class="[
			$attrs.class,
			{
				'text-text-tertiary bg-background-tertiary': type === 'default',
				'text-function-buy bg-function-buy-light-background': type === 'buy',
				'text-function-sell bg-function-sell-light-background': type === 'sell',
				'py-[2px]': size === 'default',
				'rounded-full px-3': !!roundedFull
			}
		]">
		<slot></slot>
	</span>
</template>

<script setup lang="ts">
const props = withDefaults(
	defineProps<{
		type?: 'default' | 'buy' | 'sell'
		roundedFull?: boolean
		size?: 'small' | 'default'
	}>(),
	{
		type: 'default',
		roundedFull: false,
		size: 'small'
	}
)

const { type } = props
</script>
