<template>
	<div>
		<AccountSetting />
		<!-- <FollowSetting /> -->
		<NoticeSetting />
	</div>
</template>
<script setup lang="ts">
import AccountSetting from './components/account-setting.vue'
// import FollowSetting from '@/views/copy-trade/copy-setting/index.vue'
import NoticeSetting from './components/notice-setting.vue'
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
onMounted(() => {
	if (route.hash === '#followSetting') {
		console.log(document.getElementById('followSetting'))
		setTimeout(() => {
			document.getElementById('followSetting')?.scrollIntoView()
		}, 100)
	}
})
</script>
<style scoped lang="scss"></style>
