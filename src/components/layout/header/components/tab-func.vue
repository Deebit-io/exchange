<template>
	<div>
		<functionItem :headerList="rankList" />
	</div>
</template>
<script setup lang="ts">
import functionItem from './functionItem.vue'
import { useSearchStore } from '@/store/modules/public-search/search'
import { computed } from 'vue'
const searchStore = useSearchStore()
const rankList = computed(() => {
	return searchStore.result?.functions?.list
})
</script>
