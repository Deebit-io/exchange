<script setup lang="ts">
import { vue3ScrollSeamless } from 'vue3-scroll-seamless'
import { useWindowResize } from '@/hooks/useWindowResize'
import { computed, ref, shallowRef } from 'vue'
import avator1 from '@/assets/img/invite/avator1.png'
import avator2 from '@/assets/img/invite/avator2.png'
import avator3 from '@/assets/img/invite/avator3.png'
import avator4 from '@/assets/img/invite/avator4.png'
import avator5 from '@/assets/img/invite/avator5.png'
import avator6 from '@/assets/img/invite/avator6.png'
import avator7 from '@/assets/img/invite/avator7.png'
import avator8 from '@/assets/img/invite/avator8.png'
import avator9 from '@/assets/img/invite/avator9.png'
import avator10 from '@/assets/img/invite/avator10.png'
import avator11 from '@/assets/img/invite/avator11.png'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const classOptions = {
	limitMoveNum: 2,
	direction: 2,
	step: 1,
	isWatch: true
}
const list = computed(() => [
	{
		name: 'Bru****0U',
		avator: avator1,
		action: t('invite.212')
	},
	{
		name: 'Ang****re',
		avator: avator2,
		action: t('invite.213', [100])
	},
	{
		name: 'Qui****is',
		avator: avator3,
		action: t('invite.212')
	},
	{
		name: 'Yus****mz',
		avator: avator4,
		action: t('invite.214', [10])
	},
	{
		name: 'SUN****ev',
		avator: avator5,
		action: t('invite.213', [100])
	},
	{
		name: 'raj****86',
		avator: avator6,
		action: t('invite.212')
	},
	{
		name: 'sha****ws',
		avator: avator7,
		action: t('invite.214', [10])
	},
	{
		name: 'pan****rs',
		avator: avator8,
		action: t('invite.213', [100])
	},
	{
		name: 'ash****ez',
		avator: avator9,
		action: t('invite.214', [10])
	},
	{
		name: 'fas****ew',
		avator: avator10,
		action: t('invite.213', [100])
	},
	{
		name: 'Be6****00',
		avator: avator11,
		action: t('invite.213', [100])
	}
])
</script>
<template>
	<div class="h-20 bg-background-tertiary">
		<vue3ScrollSeamless
			class="overflow-hidden h-20"
			v-if="list.length"
			:classOptions="classOptions"
			:dataList="list">
			<div class="flex items-center">
				<div v-for="(item, index) in list" :key="index" class="py-4 mr-[56px]">
					<div class="flex">
						<img :src="item.avator" class="w-12 h-12 rounded-[8px] border-border-strong" />
						<div class="ml-4">
							<div class="text-text-primary text-style-medium-700">{{ item.name }}</div>
							<div class="text-text-primary text-style-medium-400">{{ item.action }}</div>
						</div>
					</div>
				</div>
			</div>
		</vue3ScrollSeamless>
	</div>
</template>
