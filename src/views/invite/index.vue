<script setup lang="ts">
import inviteHead from './components/invite-head.vue'
import scroll from './components/scroll.vue'
import ways from './components/ways.vue'
import tops from './components/tops.vue'
import inviteFriend from './components/invite-friend.vue'
import rules from './components/rules.vue'
import faq from './components/faq.vue'
import ruleDetail from './components/rule-detail.vue'
import myProfit from './components/my-profit.vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { onMounted, ref } from 'vue'
import * as inviteApi from '@/api/invite'
import dayjs from 'dayjs'
const { isWeb } = useWindowResize()
const info = ref<any>({
	startTime: 0,
	endTime: 0,
	id: null
})
const getInviteInfo = () => {
	inviteApi.inviteInfo().then((res) => {
		for (const prop in res) {
			info.value[prop] = res[prop]
		}
	})
}
const init = () => {
	getInviteInfo()
}
onMounted(() => {
	init()
})
</script>
<template>
	<div>
		<invite-head />
		<scroll />
		<my-profit :id="info.id" />
		<ways />
		<tops :id="info.id" />
		<invite-friend />
		<rules />
		<faq />
		<rule-detail :info="info" />
	</div>
</template>
