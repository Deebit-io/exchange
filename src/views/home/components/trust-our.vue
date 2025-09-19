<script lang="ts" setup>
import { ref } from 'vue'
// import { vue3ScrollSeamless } from 'vue3-scroll-seamless'
import { vue3ScrollSeamless } from '@/components/vue3-scroll-seamless.js'
import head1 from '@/assets/img/home/head1.png'
import head2 from '@/assets/img/home/head2.png'
import head3 from '@/assets/img/home/head3.png'
import head4 from '@/assets/img/home/head4.png'
import head5 from '@/assets/img/home/head5.png'
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/store/modules/theme'
import { useAppStore } from '@/store/modules/app/myPagesStore'
const appStore = useAppStore()
const theme = useThemeStore()
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const router = useRouter()
const classOptions = {
	limitMoveNum: 2,
	direction: 2,
	step: 0.5
}
const goAboutUs = () => {
	// router.push({ path: '/about-us' })
}
const list = ref([
	{
		star: 5,
		img: head1,
		title: '"The main reason I chose Deebit is security"',
		desc: 'A strict risk control system and multi-factor authentication allow me to trade and store assets with peace of mind.',
		name: 'John Smith',
		info: 'From UK'
	},
	{
		star: 5,
		img: head2,
		title: '"Deebitの顧客サービスは優れています"',
		desc: '問題が発生した際、Deebitのカスタマーサポートチームは常に迅速に対応し、有効な助けを提供してくれるので、私はいつも大切にされ、サポートされていると感じます。',
		name: 'たけし',
		info: 'From Japan'
	},
	{
		star: 5,
		img: head3,
		title: '"Mi piace la comunità Deebit"',
		desc: 'Mi aiuta a comprendere meglio le dinamiche di mercato e ad imparare strategie di investimento, rendendo le mie operazioni più razionali e accurate.',
		name: 'Giorgia',
		info: 'From Italy'
	},
	{
		star: 5,
		img: head4,
		title: '"Tính năng của Deebit rất rộng lớn"',
		desc: 'Không chỉ bao gồm tiền điện tử mà còn có các tài sản truyền thống như cổ phiếu, chứng khoán, v.v., tôi có thể quản lý danh mục đầu tư đa dạng trên một ứng dụng rất tiện lợi.',
		name: 'Trần ',
		info: 'From Vietnam'
	},
	{
		star: 5,
		img: head5,
		title: '"Использование Deebit приносит отличный опыт."',
		desc: 'Быстрое исполнение сделок, понятный интерфейс делают его идеальным для новичков, а также удовлетворяют потребности опытных трейдеров.',
		name: 'Юрий',
		info: 'From Russia'
	}
])
</script>
<template>
	<div
		class="w-full web:my-[100px] ph:mt-[84px] pt-[80px] text-center"
		:class="[
			theme.value === 'dark' ? 'trust-our-dark' : 'trust-our-light',
			appStore.mq === 'web' ? 'rounded-t-[48px]' : 'rounded-t-3xl'
		]">
		<h1
			class="text-[#523B00]"
			:class="[appStore.mq === 'ph' ? 'text-style-h-3-700' : 'text-style-large-700']">
			{{ t(`home.text94`) }}
		</h1>
		<h6
			class="mt-6 text-[#523B00] mx-auto"
			:class="[
				appStore.mq === 'ph' ? 'text-style-medium-500 px-4' : 'text-style-h-6-400 w-[600px]'
			]">
			{{ t(`home.text95`) }}
		</h6>
		<div class="flex justify-center">
			<div
				@click="goAboutUs"
				class="px-6 py-[14px] mt-6 min-w-[192px] rounded-full home_button bg-always-black opacity-30 text-style-medium-500 text-always-white">
				{{ t(`home.text87`) }}
			</div>
		</div>
		<!-- 轮播 -->
		<vue3ScrollSeamless
			class="overflow-hidden mt-20 ph:mt-[60px]"
			:classOptions="classOptions"
			:dataList="list">
			<div class="flex">
				<div
					v-for="(item, index) in list"
					:key="index"
					style="
						border: 1px solid rgba(255, 255, 255, 0.09);
						background: rgba(255, 255, 255, 0.2);
						box-shadow: 0px 10px 20px 0px rgba(0, 0, 0, 0.08);
					"
					class="w-[405px] ph:w-[280px] mb-[20px] h-[336px] mr-6 ph:mr-4 p-8 ph:px-4 rounded-3xl flex flex-col justify-between">
					<div>
						<div class="flex">
							<img
								src="@/assets/img/home/star.svg"
								class="ml-1.5"
								v-for="i in item.star"
								:key="i" />
						</div>
						<h4
							class="text-text-primary mt-5 text-left ellipsis-2"
							:class="[appStore.mq === 'ph' ? 'text-style-h-5-700' : 'text-style-h-4-700']">
							{{ item.title }}
						</h4>
						<div
							class="text-style-body-2-500 text-text-secondary mt-3 ph:mt-5 text-left ellipsis-4">
							{{ item.desc }}
						</div>
					</div>
					<div class="flex items-center">
						<img :src="item.img" class="w-[42px] h-[42px]" />
						<div class="ml-3 text-left">
							<div class="text-style-body-2-500 text-text-primary">{{ item.name }}</div>
							<div class="text-style-Small-400 text-text-tertiary">{{ item.info }}</div>
						</div>
					</div>
				</div>
			</div>
		</vue3ScrollSeamless>
	</div>
</template>
<style lang="scss" scoped>
.trust-our-dark {
	background: url('@/assets/img/home/trust-our_dark.png');
	background-size: 100% 100%;
}
.trust-our-light {
	background: url('@/assets/img/home/trust-our_light.png');
	background-size: 100% 100%;
}
</style>
