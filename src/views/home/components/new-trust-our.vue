<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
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
import { useWindowResize } from '@/hooks/useWindowResize'
import { useIntersectionObserver } from '@vueuse/core'
const { isWeb, isPd, isPh } = useWindowResize()
const appStore = useAppStore()
const theme = useThemeStore()
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const router = useRouter()
const scrollConRef = ref(null)
const classOptions = computed(() => {
	return isWeb.value
		? {
				limitMoveNum: 2,
				direction: 2,
				step: 0.5
			}
		: {
				limitMoveNum: 2,
				direction: 2,
				step: 1
			}
})
const isEnglish = computed(() => {
	return appStore.globalLan == 'en_US'
})
const getTopTxtClass = () => {
	if (isWeb.value && isEnglish.value) {
		return 'top-mona'
	} else if (isWeb.value && !isEnglish.value) {
		return 'text-style-large-2-700'
	} else if (!isWeb.value && isEnglish.value) {
		return 'mobile-top-mona px-4'
	} else if (!isWeb.value && !isEnglish.value) {
		return 'text-style-h-3-700 px-4'
	}
}
const goAboutUs = () => {
	// router.push({ path: '/about-us' })
}
const list = ref([
	{
		star: 3.5,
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
		star: 4,
		img: head3,
		title: '"Mi piace la comunità Deebit"',
		desc: 'Mi aiuta a comprendere meglio le dinamiche di mercato e ad imparare strategie di investimento, rendendo le mie operazioni più razionali e accurate.',
		name: 'Giorgia',
		info: 'From Italy'
	},
	{
		star: 4.5,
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
onMounted(() => {
	useIntersectionObserver(scrollConRef.value, ([{ isIntersecting }]) => {
		if (isIntersecting) {
			scrollConRef.value.startMove()
		} else {
			scrollConRef.value.stopMove()
		}
	})
})
</script>
<template>
	<div
		:class="isWeb ? 'pt-[30px] pb-[130px]' : 'py-[60px]'"
		class="w-full text-center bg-background-primary-m">
		<h3 class="text-text-primary" :class="getTopTxtClass()">
			{{ t(`home.text94`) }}
		</h3>
		<div
			:class="isWeb ? 'text-style-h-6-400 w-[900px]' : 'text-style-medium-400'"
			class="mt-6 text-text-secondary mx-auto px-4">
			{{ t(`home.text95`) }}
		</div>
		<!-- 轮播 -->
		<vue3ScrollSeamless
			class="overflow-hidden"
			:class="isWeb ? 'mt-[60px]' : 'mt-[40px]'"
			:classOptions="classOptions"
			:dataList="list"
			ref="scrollConRef">
			<div class="flex">
				<div
					v-for="(item, index) in list"
					:key="index"
					:style="{
						background:
							theme.value === 'dark'
								? 'linear-gradient(180deg,rgba(255, 255, 255, 0.15) 0%,rgba(255, 255, 255, 0.05) 100%)'
								: 'linear-gradient(180deg, rgba(0, 0, 0, 0.10) 0%, rgba(0, 0, 0, 0.05) 100%)'
					}"
					class="web:w-[510px] web:h-[320px] ph:w-[358px] ph:h-[350px] pd:w-[358px] pd:h-[350px] web:mr-6 ph:mr-4 pd:mr-4 p-8 rounded-[24px] flex flex-col justify-between">
					<div>
						<div class="flex">
							<img
								src="@/assets/img/home/star.svg"
								class="ml-1.5"
								v-for="i in parseInt(Math.floor(item.star))"
								:key="i" />
							<img
								src="@/assets/img/home/star-half.svg"
								class="ml-1.5"
								v-if="`${item.star}`.split('.')?.length === 2" />
						</div>
						<div
							:class="isWeb ? 'text-style-body-400' : 'text-style-medium-400'"
							class="text-text-secondary my-6 text-left ellipsis-4">
							{{ item.desc }}
						</div>
					</div>
					<div class="flex items-center">
						<img :src="item.img" class="w-[50px] h-[50px] rounded-full" />
						<div class="ml-3 text-left">
							<h6 class="text-style-h-6-500 text-text-primary mb-[2px]">{{ item.name }}</h6>
							<div class="text-style-medium-400 text-text-tertiary">{{ item.info }}</div>
						</div>
					</div>
				</div>
			</div>
		</vue3ScrollSeamless>
	</div>
</template>
<style lang="scss" scoped>
.top-mona {
	font-family: 'MonaSans-ExtraBold';
	font-size: 56px;
	font-style: normal;
	font-weight: 700;
	line-height: 64px;
}
.mobile-top-mona {
	font-family: 'MonaSans-ExtraBold';
	font-size: 32px;
	font-style: normal;
	font-weight: 700;
	line-height: 40px;
}
.trust-our-dark {
	background: url('@/assets/img/home/trust-our_dark.png');
	background-size: 100% 100%;
}
.trust-our-light {
	background: url('@/assets/img/home/trust-our_light.png');
	background-size: 100% 100%;
}
</style>
