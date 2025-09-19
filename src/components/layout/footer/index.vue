<script setup lang="ts">
import Icon from 'base/icon/index.vue'
import LogoWhite from '@/assets/logo-white.svg'
import LogoBlack from '@/assets/logo-black.svg'
import { useThemeStore } from '@/store/modules/theme'
import { ref, computed, defineAsyncComponent, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/store/modules/app/myPagesStore.ts'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useRoute } from 'vue-router'
import { getArticleType } from '@/api/home'
import { useUserStore } from '@/store/modules/user/index'
import { getHelpLink } from '@/utils/helpCenterLink'
const userStore = useUserStore()
const QrcodeVue = defineAsyncComponent(() => import('qrcode'))
const { isWeb } = useWindowResize()
const { t, locale } = useI18n()
const route = useRoute()
interface Link {
	name: string
	link?: string
	option?: string
	externalLink?: string
}

const indroduction = computed(() => {
	return t('home.text132')
})

const appStore = useAppStore()
const appDownloadUrl = ref(window.location.origin + '/download')
const theme = useThemeStore()
const mode = import.meta.env.MODE
// const links = computed(() => {
// 	return [
// 		{
// 			title: t('home.text112'),
// 			children: [
// 				{
// 					name: t('home.text5'),
// 					link: '',
// 					externalLink: `${location.origin}/stFuture/BTC-USDT`
// 				},
// 				{
// 					name: t('my.text5'),
// 					link: '',
// 					externalLink: `${location.origin}/futures/BTC-USDT`
// 				},
// 				{
// 					hide: !(mode === 'test' || mode === 'pre'),
// 					name: t('home.text3'), // todo 隐藏现货
// 					link: '',
// 					externalLink: 'https://www.Deebit.com/spot?name=BTC_USDT'
// 				},
// 				{
// 					name: t('home.text117'),
// 					link: '',
// 					externalLink: `${location.origin}/copy-trade`
// 				}
// 			]
// 		},
// 		{
// 			title: t('home.text118'),
// 			children: [
// 				{
// 					name: t('home.text119'),
// 					link: '',
// 					option: 'feedback',
// 					externalLink: ''
// 				},
// 				{
// 					name: t('home.text120'),
// 					link: '',
// 					externalLink: `${location.origin}/apply-trader`
// 				},
// 				{
// 					name: t('home.text121'),
// 					link: '',
// 					externalLink:
// 						'https://docs.google.com/forms/d/1PfP7C_krzaABZct-OmcKsBm0rEs2f08VPX7_AslP8CI/viewform?edit_requested=true'
// 				},
// 				{
// 					name: t('home.text203'),
// 					link: '',
// 					externalLink:
// 						'https://Deebit.zendesk.com/hc/en-us/articles/20066851847826-Platform-Fee-Rates'
// 				},
// 				{
// 					name: 'APIs',
// 					link: '',
// 					externalLink: 'https://Deebit.zendesk.com/hc/en-us/categories/21665773501842-API-DOC'
// 				}
// 			]
// 		},
// 		{
// 			title: t('home.text122'),
// 			children: [
// 				{
// 					name: t('home.text123'),
// 					link: `${location.origin}/help-center`
// 					// externalLink: 'https://Deebit.zendesk.com/hc/zh-tw'
// 				},
// 				{
// 					name: t('home.text124'),
// 					link: notifyUrl.value
// 					// externalLink:
// 					// 	'https://Deebit.zendesk.com/hc/zh-tw/categories/18427967966866-%E5%85%AC%E5%91%8A'
// 				},
// 				{
// 					name: t('home.text125'),
// 					link: '',
// 					externalLink: `${location.origin}/my/rebate`
// 				},
// 				{
// 					name: t('welfareCenter.text62'),
// 					link: '',
// 					externalLink: `${location.origin}/welfare-center`
// 				}
// 			]
// 		},
// 		{
// 			title: t('home.text126'),
// 			children: [
// 				// {
// 				// 	name: t('home.text127'),
// 				// 	link: `${location.origin}/about-us`,
// 				// 	externalLink: ''
// 				// },
// 				{
// 					name: t('blog.text13'),
// 					link: `${location.origin}/articles`,
// 					externalLink: ''
// 				},
// 				{
// 					name: t('home.text129'),
// 					link: riskUrl.value
// 					// externalLink:
// 					// 	'https://Deebit.zendesk.com/hc/zh-tw/articles/19158319460626-%E9%A2%A8%E6%8E%A7%E5%8D%94%E8%AD%B0'
// 				},
// 				{
// 					name: t('home.text130'),
// 					link: privacyUrl.value
// 					// externalLink:
// 					// 	'https://Deebit.zendesk.com/hc/zh-tw/articles/19158359794194-%E9%9A%B1%E7%A7%81%E6%AC%8A%E6%94%BF%E7%AD%96'
// 				},
// 				{
// 					name: t('home.text131'),
// 					link: protocolUrl.value
// 					// externalLink:
// 					// 	'https://Deebit.zendesk.com/hc/zh-tw/articles/19158411627794-%E7%94%A8%E6%88%B6%E5%8D%94%E8%AD%B0'
// 				}
// 			]
// 		}
// 	]
// })
const links = computed(() => {
	return [
		// 产品
		{
			title: t('home.text112'),
			children: [
				{
					name: t('home.text7'),
					externalLink: `${location.origin}/futures/BTC-USDT`
				},
				// 智能跟单
				// {
				// 	name: t('home.text117'),
				// 	externalLink: `${location.origin}/copy-trade`
				// },
				// 快速买币
				{
					name: t('other.text26'),
					externalLink: `${location.origin}/buy-coin/quick/buy`
				},
				// 闪兑
				{
					name: t('convert.text1'),
					externalLink: `${location.origin}/convert`
				},
				// c2c交易
				{
					name: t('other.text27'),
					externalLink: `${location.origin}/buy-coin/optional`
				},
				// 标准合约
				// {
				// 	name: t('home.text5'),
				// 	externalLink: `${location.origin}/stFuture/BTC-USDT`
				// },
				// 永续合约
				// 现货
				{
					name: t('home.text3'),
					// disabled: !(mode === 'test' || mode === 'pre'),
					// disabled: true,
					// disabledName: t('my.text410'),
					externalLink: `${location.origin}/spot/BTC-USDT`
				}
			]
		},
		// 支持
		{
			title: t('home.text118'),
			children: [
				{
					name: t('home.text119'),
					link: '',
					option: 'feedback',
					externalLink: ''
				},
				// {
				// 	name: t('home.text120'),
				// 	link: '',
				// 	externalLink: `${location.origin}/apply-trader`
				// },
				{
					name: t('home.text121'),
					link: '',
					externalLink:
						'https://docs.google.com/forms/d/1VXQh9dqokYz76eSz0FOs5O1mgNraukuB2GjoC_r8hMQ/edit'
				},
				{
					name: t('channel.text1'),
					link: '',
					externalLink: `${location.origin}/channel`
				},
				// 费率
				{
					name: t('home.text203'),
					link: '',
					externalLink: getHelpLink('rate', locale.value)
				},
				{
					name: 'APIs',
					link: '',
					externalLink: '/my/account/api-manager'
				}
			]
		},
		// 服务
		{
			title: t('home.text122'),
			children: [
				// 帮助中心
				{
					name: t('home.text123'),
					externalLink: getHelpLink('helpCenter', locale.value)
				},
				// 福利中心
				{
					name: t('welfareCenter.text62'),
					externalLink: `${location.origin}/welfare-center`
				},
				// 邀请好友
				{
					name: t('home.text125'),
					externalLink: userStore.isLogin ? `${location.origin}/my/rebate` : '/login'
				},
				// C2C认证商家申请
				{
					name: t('other.text81'),
					externalLink: `${location.origin}/buy-coin/service`
				}
			]
		},
		// 关于Deebit
		{
			title: t('home.text126'),
			children: [
				// 关于我们
				{
					name: t('home.text127'),
					externalLink: `${location.origin}/about-us`
				},
				// 储备金证明
				{
					name: t('reserve.text16'),
					externalLink: `${location.origin}/proof-of-reserve`
				},
				// 风险提示
				{
					name: t('home.text129'),
					externalLink: getHelpLink('risk', locale.value)
				},
				// 隐私条款
				{
					name: t('home.text130'),
					externalLink: getHelpLink('privacyPolicy', locale.value)
				},
				// 用户协议
				{
					name: t('login.text33'),
					externalLink: getHelpLink('userAgreement', locale.value)
				},
				// 免责声明
				{
					name: t('other.text32'),
					externalLink: getHelpLink('disclaimers', locale.value)
				}
				// 交易员协议
				// {
				// 	name: t('other.text34'),
				// 	externalLink: getHelpLink('copyTradeTraderAgreement', locale.value)
				// }
			]
		},
		// 交易
		{
			title: t('my.text7'),
			children: [
				// {
				// 	name: t('my.text7') + ' ' + 'TOK',
				// 	externalLink: `https://swap.tokchain.org/#/swap`
				// },
				{
					name: t('my.text7') + ' ' + 'BTC',
					externalLink: `${location.origin}/futures/BTC-USDT`
				},
				{
					name: t('my.text7') + ' ' + 'ETH',
					externalLink: `${location.origin}/futures/ETH-USDT`
				},
				{
					name: t('my.text7') + ' ' + 'DOGE',
					externalLink: `${location.origin}/futures/DOGE-USDT`
				},
				{
					name: t('my.text7') + ' ' + 'XRP',
					externalLink: `${location.origin}/futures/XRP-USDT`
				},
				{
					name: t('my.text7') + ' ' + 'SOL',
					externalLink: `${location.origin}/futures/SOL-USDT`
				},
				{
					name: t('my.text7') + ' ' + 'SHIB',
					externalLink: `${location.origin}/futures/1000SHIB-USDT`
				}
			]
		},
		// 法律与风险披露
		{
			title: t('other.text31'),
			children: [
				// 合规拍照
				{
					name: t('other.text33'),
					externalLink: ``
				},
				// OTC 上诉程序
				{
					name: t('other.text82'),
					externalLink: ``
				},
				// Deebit博客
				{
					name: t('other.text80'),
					externalLink: `${location.origin}/articles`
				},
				// 招贤纳士
				{
					name: t('home.text128'),
					externalLink: `${location.origin}/invite-job-home`
				},
				// 公告中心
				{
					name: t('home.text124'),
					externalLink: `https://www.Deebit.com/help-list/121`
				},
				// 活动
				{
					name: t('my.text266'),
					externalLink: `https://www.Deebit.com/help-list/121?typeName=%E5%85%AC%E5%91%8A%E4%B8%AD%E5%BF%83`
				},
				{
					name: t('home.text13'),
					externalLink: `${location.origin}/community/index`
				}
			]
		},
		// 跟单
		// {
		// 	title: t('home.text9'),
		// 	children: [
		// 		// 合约跟单
		// 		{
		// 			name: t('other.text29'),
		// 			externalLink: `${location.origin}/copy-trade?tab=futures`
		// 		},
		// 		// 什么是Deebit跟单交易
		// 		{
		// 			name: t('other.text30'),
		// 			externalLink: ``
		// 		}
		// 	]
		// },
		// 教程
		{
			title: t('other.text35'),
			children: [
				// 加入社区
				{
					name: t('other.text36'),
					externalLink: ``
				},
				// C2C交易规则
				{
					name: t('other.text37'),
					externalLink: ``
				},
				// 如何充值
				{
					name: t('other.text38'),
					externalLink: ``
				},
				// 止盈止损说明
				{
					name: t('other.text39'),
					externalLink: ``
				}
			]
		}
	]
})
const linkItemStatu = ref([
	{ isShow: false },
	{ isShow: false },
	{ isShow: false },
	{ isShow: false },
	{ isShow: false },
	{ isShow: false },
	{ isShow: false },
	{ isShow: false }
])
const medias = computed(() => [
	{
		icon: 'footer/n_twitter',
		externalLink: appStore?.links?.abountUs?.twitter
	},
	// {
	// 	icon: 'footer/discord',
	// 	externalLink: 'https://discord.gg/B7ejPXsZ'
	// },
	{
		icon: 'footer/telegram',
		externalLink: appStore?.links?.abountUs?.telegram
	},
	{
		icon: 'footer/youtube',
		externalLink: appStore?.links?.abountUs?.youtube
	},
	{
		icon: 'footer/medium',
		externalLink: appStore?.links?.abountUs?.medium
	}
	// {
	// 	icon: 'footer/linkedin',
	// 	externalLink: 'https://www.linkedin.com/company/Deebit-global/mycompany/'
	// }
])
// const indroductionEn = `
//   <div class="mb-[10px]">You should seek advice from a professionally authorized independent financial advisor in advance to engaging in any trading, it's essential to evaluate your own risk tolerance, relevant experience, and knowledge.</div>
//   <div class="mb-[10px]">Despite Deebit's efforts to offer user-friendly trading tools, trading itself requires specialized activity. Whether you are trading spot or leveraged derivative products, or purchasing financial products, there exists a considerable risk of swift and substantial loss, including the potential loss of your entire capital. You should fully understand the main functions of the products offered by Deebit and the main risks involved, and always carefully evaluate whether the relevant risks match your own risk tolerance. If necessary, seek guidance from qualified professionals before proceeding with investments. By using Deebit's services, you acknowledge having read, understood, and accepted all its terms.</div>
//   <div class="mb-[10px]">Engaging in social trading, such as following or copying others' trades, carries exceptionally high risks, regardless of the expertise level of the traders being followed. Past performance of Deebit community members doesn't guarantee future results. Content shared on the Deebit platform originates from its community members and shouldn't be construed as advice or recommendations from Deebit itself.</div>
//   <div>Copyright © 2024 Deebit</div>
// `
const handleClick = (item: Link) => {
	// 直接拉起zendesk
	if (item.option === 'feedback') {
		document.getElementById('launcher')?.contentWindow.document.querySelector('button').click()
	}
}

// const handleToDownload = (type: number) => {
// 	appStore.handleToDownloadApp(type)
// }
const getLinkPath = (link: Link) => {
	if (link.externalLink || link.link) {
		return link.externalLink || link.link || ''
	} else {
		return ''
	}
}
const handleDisplayLinkChildren = (link: any) => {
	link.isShow = !link.isShow
}
// H5 是否显示footer 交易页不显示footer【现货、永续合约、标准合约】
const isShowFooter = computed(() => {
	if (isWeb.value) return true
	const name: any = route.name
	if (name && ['futures', 'stFuture', 'spot', 'community'].includes(name)) {
		return false
	}
	return true
})
const allTypeList = ref()
const buildTree = (data: any[], parentId?: number = 0) => {
	return data
		.filter((item) => item.parentId === parentId)
		.map((item: any) => {
			const children = buildTree(data, item.id)
			return {
				...item,
				children: children.length ? children : null
			}
		})
}
const getTypeList = async () => {
	const params = {
		// langTypeId: 1,
		currentPage: 1,
		pageSize: 100
	}
	const list = await getArticleType(params)
	const newList = buildTree(list?.cmsArticleTypeList)
	allTypeList.value = newList.filter((item: any) => item.articleTypeEnName === 'Help center')
}
// 公告链接
const notifyUrl = computed(() => {
	const item =
		allTypeList.value && allTypeList.value[0]?.children?.find((k) => k.typeName === '公告中心')
	return '/help-list/' + item?.id
})
// 凰險提示
const riskUrl = computed(() => {
	const item =
		allTypeList.value && allTypeList.value[0]?.children?.find((k) => k.typeName === '风险提示')
	return '/help-list/' + item?.id
})
// 隱私條款
const privacyUrl = computed(() => {
	const item =
		allTypeList.value && allTypeList.value[0]?.children?.find((k) => k.typeName === '隐私条款')
	return '/help-list/' + item?.id
})
// 交易員協議
const protocolUrl = computed(() => {
	const item =
		allTypeList.value && allTypeList.value[0]?.children?.find((k) => k.typeName === '交易员协议')
	return '/help-list/' + item?.id
})
onMounted(() => {
	getTypeList()
})
</script>
<template>
	<div id="footer" class="footer bg-background-primary" v-if="isShowFooter">
		<div class="ph:hidden pd:hidden web:w-[1414px] mx-auto">
			<div
				class="flex justify-between pb-[40px] pt-[64px]"
				:class="isWeb ? 'pb-[40px] pt-[64px]' : ''">
				<div>
					<img :src="theme.value === 'dark' ? LogoWhite : LogoBlack" alt="" class="mb-6" />
					<div class="flex items-center mb-6">
						<div v-for="(item, index) in medias" :key="index" class="w-[16px] mr-6">
							<a
								:href="item.externalLink"
								:class="'text-text-primary hover:text-link-default'"
								target="_blank">
								<Icon :name="item.icon" :size="16" />
							</a>
						</div>
					</div>
					<div class="flex items-center">
						<div
							@click="appStore.handleToDownloadApp(1, 1)"
							class="flex items-center justify-between bg-background-inverse-primary text-text-inverse-primary py-[4px] px-[10px] rounded-[6px]">
							<svg
								class="fill-text-inverse-primary"
								width="26"
								height="26"
								viewBox="0 0 24 20"
								xmlns="http://www.w3.org/2000/svg">
								<g id="icon/apple">
									<g id="Vector">
										<path
											d="M10.7408 2.28577C10.2586 2.96849 9.99738 3.78521 9.96322 4.71502C10.1193 4.69765 10.2749 4.6769 10.43 4.65273C10.6044 4.62485 10.7488 4.5939 10.8542 4.56244C11.1732 4.45285 11.5342 4.21044 11.9244 3.84427C12.3416 3.42872 12.6558 2.96827 12.8568 2.47905C13.0486 1.97378 13.1457 1.51442 13.1457 1.11382V0.93715C13.1378 0.903492 13.1303 0.869704 13.123 0.835938C12.0264 1.11214 11.2253 1.59958 10.7408 2.28577Z" />
										<path
											d="M3.91534 5.44993C4.85394 4.53126 5.99824 4.16602 6.82579 4.16602C7.64292 4.16602 8.32238 4.52305 8.81007 4.77932L8.8665 4.80895C9.41669 5.09729 9.76361 5.26143 10.1462 5.26143C10.5409 5.26143 10.9177 5.08972 11.5341 4.79516L11.5459 4.78955C12.1033 4.52316 12.8506 4.16602 13.7501 4.16602C14.9944 4.16602 16.0296 4.79637 16.8443 5.85612C17.109 6.20047 17.0649 6.6904 16.7428 6.98187C15.8541 7.78622 15.4178 8.77224 15.4178 9.99935C15.4178 11.6989 16.6154 12.4493 17.1919 12.7925C17.5329 12.9955 17.6835 13.4109 17.5517 13.7853C17.3439 14.3756 16.9621 15.1165 16.5773 15.7645C16.1986 16.4024 15.7621 17.0431 15.4184 17.3982L15.4008 17.4164C15.1492 17.6764 14.8615 17.9738 14.5107 18.1865C14.112 18.4284 13.6756 18.5408 13.1458 18.5408C12.8345 18.5408 12.5233 18.4734 12.2553 18.3997C12.0119 18.3327 11.7565 18.2463 11.5233 18.1676L11.4448 18.141C10.8887 17.9535 10.4718 17.8286 10.1462 17.8286C9.83465 17.8286 9.48755 17.9446 8.98225 18.1325L8.90718 18.1605C8.47716 18.3212 7.88952 18.5408 7.296 18.5408C6.0383 18.5408 5.23357 17.5646 4.9844 17.2624C4.96653 17.2407 4.95153 17.2225 4.93941 17.2083L4.91714 17.1825C4.55795 16.7665 2.25366 14.0978 2.25366 9.99935C2.25366 7.86697 2.95281 6.39202 3.91534 5.44993Z" />
									</g>
								</g>
							</svg>
							<a class="text-text-inverse-primary hover:text-text-inverse-primary">
								<div class="text-xs">{{ t('home.text114', { str: 'IOS' }) }}</div>
								<div class="text-[8px]">
									{{
										t('home.text115', {
											str: `${appStore.downloadAppConfig.iosDownloadConfig.version || 'v1.0.0'}`
										})
									}}
								</div>
							</a>
						</div>
						<div
							@click="appStore.handleToDownloadApp(2, 1)"
							class="flex mx-[8px] items-center justify-between bg-background-inverse-primary text-text-inverse-primary py-[4px] px-[10px] rounded-[6px]">
							<svg
								class="fill-text-inverse-primary"
								xmlns="http://www.w3.org/2000/svg"
								width="26"
								height="26"
								viewBox="0 0 24 20"
								fill="none">
								<g clip-path="url(#clip0_9097_29670)">
									<path
										d="M17.5266 10.2478H0.000244141V9.77407C0.000244141 7.00728 1.39562 4.5664 3.52104 3.11676L2.13183 0.710605C2.00103 0.484046 2.07865 0.194345 2.30521 0.0635408C2.53178 -0.0672635 2.82148 0.0103614 2.95228 0.236921L4.33384 2.62983C5.44633 2.04952 6.71131 1.72144 8.05292 1.72144H9.47398C10.8495 1.72144 12.1446 2.06634 13.2773 2.67439L14.6845 0.236921C14.8153 0.0103614 15.105 -0.0672635 15.3316 0.0635408C15.5582 0.194345 15.6358 0.484046 15.505 0.710605L14.0844 3.17104C16.1656 4.62687 17.5266 7.04152 17.5266 9.77407V10.2478ZM17.5266 10.7214V16.4056C17.5266 17.1905 16.8904 17.8267 16.1056 17.8267H1.4213C0.636474 17.8267 0.000244141 17.1905 0.000244141 16.4056V10.7214H17.5266ZM4.97395 7.87933C5.62798 7.87933 6.15817 7.34914 6.15817 6.69512C6.15817 6.0411 5.62798 5.51091 4.97395 5.51091C4.31993 5.51091 3.78974 6.0411 3.78974 6.69512C3.78974 7.34914 4.31993 7.87933 4.97395 7.87933ZM12.5529 7.87933C13.207 7.87933 13.7372 7.34914 13.7372 6.69512C13.7372 6.0411 13.207 5.51091 12.5529 5.51091C11.8989 5.51091 11.3687 6.0411 11.3687 6.69512C11.3687 7.34914 11.8989 7.87933 12.5529 7.87933Z" />
								</g>
								<defs>
									<clipPath id="clip0_9097_29670">
										<rect width="17.5264" height="30" />
									</clipPath>
								</defs>
							</svg>
							<a class="text-text-inverse-primary hover:text-text-inverse-primary">
								<div class="text-xs">{{ t('home.text114', { str: 'Android' }) }}</div>
								<div class="text-[8px]">
									{{
										t('home.text115', {
											str: `${appStore.downloadAppConfig.androidDownloadConfig.version || 'v1.0.0'}`
										})
									}}
								</div>
							</a>
						</div>
						<div v-if="false" class="bg-background-inverse-primary rounded-[6px]">
							<svg
								width="41"
								height="41"
								viewBox="0 0 36 36"
								fill="none"
								xmlns="http://www.w3.org/2000/svg">
								<rect width="36" height="36" rx="8" fill="white" />
								<path
									fill-rule="evenodd"
									clip-rule="evenodd"
									d="M20.5001 10.5003C20.5001 10.0401 20.8732 9.66699 21.3334 9.66699H25.5001C25.9603 9.66699 26.3334 10.0401 26.3334 10.5003V14.667C26.3334 15.1272 25.9603 15.5003 25.5001 15.5003H21.3334C20.8732 15.5003 20.5001 15.1272 20.5001 14.667V10.5003ZM22.1667 11.3337V13.8337H24.6667V11.3337H22.1667Z"
									fill="#0C0D0F" />
								<path
									fill-rule="evenodd"
									clip-rule="evenodd"
									d="M20.5001 21.3337C20.5001 20.8734 20.8732 20.5003 21.3334 20.5003H25.5001C25.9603 20.5003 26.3334 20.8734 26.3334 21.3337V25.5003C26.3334 25.9606 25.9603 26.3337 25.5001 26.3337H21.3334C20.8732 26.3337 20.5001 25.9606 20.5001 25.5003V21.3337ZM24.6667 22.167H22.1667V24.667H24.6667V22.167Z"
									fill="#0C0D0F" />
								<path
									fill-rule="evenodd"
									clip-rule="evenodd"
									d="M10.5001 20.5003C10.0398 20.5003 9.66675 20.8734 9.66675 21.3337V25.5003C9.66675 25.9606 10.0398 26.3337 10.5001 26.3337H14.6667C15.127 26.3337 15.5001 25.9606 15.5001 25.5003V21.3337C15.5001 20.8734 15.127 20.5003 14.6667 20.5003H10.5001ZM11.3334 24.667V22.167H13.8334V24.667H11.3334Z"
									fill="#0C0D0F" />
								<path
									fill-rule="evenodd"
									clip-rule="evenodd"
									d="M9.66675 10.5003C9.66675 10.0401 10.0398 9.66699 10.5001 9.66699H14.6667C15.127 9.66699 15.5001 10.0401 15.5001 10.5003V14.667C15.5001 15.1272 15.127 15.5003 14.6667 15.5003H10.5001C10.0398 15.5003 9.66675 15.1272 9.66675 14.667V10.5003ZM11.3334 11.3337V13.8337H13.8334V11.3337H11.3334Z"
									fill="#0C0D0F" />
								<path
									d="M11.3334 17.167C10.8732 17.167 10.5001 17.5401 10.5001 18.0003C10.5001 18.4606 10.8732 18.8337 11.3334 18.8337H17.1667V20.917C17.1667 21.3772 17.5398 21.7503 18.0001 21.7503C18.4603 21.7503 18.8334 21.3772 18.8334 20.917V18.8337H20.5001C20.9603 18.8337 21.3334 18.4606 21.3334 18.0003C21.3334 17.5401 20.9603 17.167 20.5001 17.167H18.8334V15.0837C18.8334 14.6234 18.4603 14.2503 18.0001 14.2503C17.5398 14.2503 17.1667 14.6234 17.1667 15.0837V17.167H11.3334Z"
									fill="#0C0D0F" />
								<path
									d="M23.0001 18.0003C23.0001 17.5401 23.3732 17.167 23.8334 17.167H24.6667C25.127 17.167 25.5001 17.5401 25.5001 18.0003C25.5001 18.4606 25.127 18.8337 24.6667 18.8337H23.8334C23.3732 18.8337 23.0001 18.4606 23.0001 18.0003Z"
									fill="#0C0D0F" />
								<path
									d="M18.8334 23.417C18.8334 22.9568 18.4603 22.5837 18.0001 22.5837C17.5398 22.5837 17.1667 22.9568 17.1667 23.417V24.2503C17.1667 24.7106 17.5398 25.0837 18.0001 25.0837C18.4603 25.0837 18.8334 24.7106 18.8334 24.2503V23.417Z"
									fill="#0C0D0F" />
								<path
									d="M18.8334 11.3337C18.8334 10.8734 18.4603 10.5003 18.0001 10.5003C17.5398 10.5003 17.1667 10.8734 17.1667 11.3337V12.167C17.1667 12.6272 17.5398 13.0003 18.0001 13.0003C18.4603 13.0003 18.8334 12.6272 18.8334 12.167V11.3337Z"
									fill="#0C0D0F" />
							</svg>
						</div>
						<n-popover
							placement="bottom"
							trigger="hover"
							class="!rounded-b-2xl !bg-background-secondary !p-0 !mt-0"
							arrow-wrapper-class="hidden">
							<template #trigger>
								<div class="bg-background-inverse-primary text-text-inverse-primary rounded-[8px]">
									<svg
										width="41"
										height="41"
										viewBox="0 0 36 36"
										fill="none"
										xmlns="http://www.w3.org/2000/svg">
										<rect width="36" height="36" rx="8" fill="bg-background-inverse-primary" />
										<path
											fill-rule="evenodd"
											clip-rule="evenodd"
											d="M20.5001 10.5003C20.5001 10.0401 20.8732 9.66699 21.3334 9.66699H25.5001C25.9603 9.66699 26.3334 10.0401 26.3334 10.5003V14.667C26.3334 15.1272 25.9603 15.5003 25.5001 15.5003H21.3334C20.8732 15.5003 20.5001 15.1272 20.5001 14.667V10.5003ZM22.1667 11.3337V13.8337H24.6667V11.3337H22.1667Z"
											fill="currentColor" />
										<path
											fill-rule="evenodd"
											clip-rule="evenodd"
											d="M20.5001 21.3337C20.5001 20.8734 20.8732 20.5003 21.3334 20.5003H25.5001C25.9603 20.5003 26.3334 20.8734 26.3334 21.3337V25.5003C26.3334 25.9606 25.9603 26.3337 25.5001 26.3337H21.3334C20.8732 26.3337 20.5001 25.9606 20.5001 25.5003V21.3337ZM24.6667 22.167H22.1667V24.667H24.6667V22.167Z"
											fill="currentColor" />
										<path
											fill-rule="evenodd"
											clip-rule="evenodd"
											d="M10.5001 20.5003C10.0398 20.5003 9.66675 20.8734 9.66675 21.3337V25.5003C9.66675 25.9606 10.0398 26.3337 10.5001 26.3337H14.6667C15.127 26.3337 15.5001 25.9606 15.5001 25.5003V21.3337C15.5001 20.8734 15.127 20.5003 14.6667 20.5003H10.5001ZM11.3334 24.667V22.167H13.8334V24.667H11.3334Z"
											fill="currentColor" />
										<path
											fill-rule="evenodd"
											clip-rule="evenodd"
											d="M9.66675 10.5003C9.66675 10.0401 10.0398 9.66699 10.5001 9.66699H14.6667C15.127 9.66699 15.5001 10.0401 15.5001 10.5003V14.667C15.5001 15.1272 15.127 15.5003 14.6667 15.5003H10.5001C10.0398 15.5003 9.66675 15.1272 9.66675 14.667V10.5003ZM11.3334 11.3337V13.8337H13.8334V11.3337H11.3334Z"
											fill="currentColor" />
										<path
											d="M11.3334 17.167C10.8732 17.167 10.5001 17.5401 10.5001 18.0003C10.5001 18.4606 10.8732 18.8337 11.3334 18.8337H17.1667V20.917C17.1667 21.3772 17.5398 21.7503 18.0001 21.7503C18.4603 21.7503 18.8334 21.3772 18.8334 20.917V18.8337H20.5001C20.9603 18.8337 21.3334 18.4606 21.3334 18.0003C21.3334 17.5401 20.9603 17.167 20.5001 17.167H18.8334V15.0837C18.8334 14.6234 18.4603 14.2503 18.0001 14.2503C17.5398 14.2503 17.1667 14.6234 17.1667 15.0837V17.167H11.3334Z"
											fill="currentColor" />
										<path
											d="M23.0001 18.0003C23.0001 17.5401 23.3732 17.167 23.8334 17.167H24.6667C25.127 17.167 25.5001 17.5401 25.5001 18.0003C25.5001 18.4606 25.127 18.8337 24.6667 18.8337H23.8334C23.3732 18.8337 23.0001 18.4606 23.0001 18.0003Z"
											fill="currentColor" />
										<path
											d="M18.8334 23.417C18.8334 22.9568 18.4603 22.5837 18.0001 22.5837C17.5398 22.5837 17.1667 22.9568 17.1667 23.417V24.2503C17.1667 24.7106 17.5398 25.0837 18.0001 25.0837C18.4603 25.0837 18.8334 24.7106 18.8334 24.2503V23.417Z"
											fill="currentColor" />
										<path
											d="M18.8334 11.3337C18.8334 10.8734 18.4603 10.5003 18.0001 10.5003C17.5398 10.5003 17.1667 10.8734 17.1667 11.3337V12.167C17.1667 12.6272 17.5398 13.0003 18.0001 13.0003C18.4603 13.0003 18.8334 12.6272 18.8334 12.167V11.3337Z"
											fill="currentColor" />
									</svg>
								</div>
							</template>
							<div class="cursor-pointer p-4 w-200">
								<div class="text-text-primary text-style-medium-500 text-center">
									{{ t('home.text31') }}
								</div>
								<div
									class="mt-3 rounded-[8px] p-[11px] flex items-center justify-center"
									:style="{ background: '#fff' }">
									<qrcode-vue :value="appDownloadUrl" :size="140" level="H" />
								</div>
							</div>
						</n-popover>
					</div>
				</div>
				<div class="flex-1 ml-[80px] flex items-start">
					<div class="w-1/5">
						<ul :key="i" v-for="(item, i) in links.slice(0, 1)" class="mb-10">
							<div class="text-style-body-700 pb-4 text-text-primary">{{ item.title }}</div>
							<li :key="j" v-for="(linkItem, j) in item.children">
								<div class="mb-[14px]" v-if="!linkItem.hide">
									<a
										v-if="linkItem.disabled"
										:href="'javascript:void(0);'"
										@click="handleClick(linkItem)"
										class="text-style-small-400 text-text-primary hover:text-text-primary opacity-30 py-[8px]">
										{{ linkItem.disabledName }}
									</a>
									<a
										v-else
										:target="linkItem.externalLink ? '_blank' : ''"
										:href="
											linkItem.externalLink
												? linkItem.externalLink
												: linkItem.link
													? linkItem.link
													: 'javascript:void(0);'
										"
										@click="handleClick(linkItem)"
										class="inline-flex items-center text-style-small-400 text-text-secondary hover:text-text-primary py-[8px] links-item">
										<span class="leading-none">{{ linkItem.name }}</span>
										<Icon
											class="ml-[6px] links-item-icon"
											name="buy-coin/arrowRight"
											:size="12"></Icon>
									</a>
								</div>
							</li>
						</ul>
					</div>
					<div class="w-1/5">
						<ul :key="i" v-for="(item, i) in links.slice(1, 2)" class="mb-10">
							<div class="text-style-body-700 pb-4 text-text-primary">{{ item.title }}</div>
							<li :key="j" v-for="(linkItem, j) in item.children">
								<div class="mb-[14px]" v-if="!linkItem.hide">
									<a
										:target="linkItem.externalLink ? '_blank' : ''"
										:href="
											linkItem.externalLink
												? linkItem.externalLink
												: linkItem.link
													? linkItem.link
													: 'javascript:void(0);'
										"
										@click="handleClick(linkItem)"
										class="inline-flex items-center text-style-small-400 text-text-secondary hover:text-text-primary py-[8px] links-item">
										<span class="leading-none">{{ linkItem.name }}</span>
										<Icon
											class="ml-[6px] links-item-icon"
											name="buy-coin/arrowRight"
											:size="12"></Icon>
									</a>
								</div>
							</li>
						</ul>
					</div>
					<div class="w-1/5">
						<ul :key="i" v-for="(item, i) in links.slice(2, 3)">
							<div class="text-style-body-700 pb-4 text-text-primary">{{ item.title }}</div>
							<li :key="j" v-for="(linkItem, j) in item.children">
								<div class="mb-[14px]" v-if="!linkItem.hide">
									<a
										:target="linkItem.externalLink ? '_blank' : ''"
										:href="
											linkItem.externalLink
												? linkItem.externalLink
												: linkItem.link
													? linkItem.link
													: 'javascript:void(0);'
										"
										@click="handleClick(linkItem)"
										class="inline-flex items-center text-style-small-400 text-text-secondary hover:text-text-primary py-[8px] links-item">
										<span class="leading-none">{{ linkItem.name }}</span>
										<Icon
											class="ml-[6px] links-item-icon"
											name="buy-coin/arrowRight"
											:size="12"></Icon>
									</a>
								</div>
							</li>
						</ul>
					</div>
					<div class="w-1/5">
						<ul :key="i" v-for="(item, i) in links.slice(3, 4)" class="mb-10">
							<div class="text-style-body-700 pb-4 text-text-primary">{{ item.title }}</div>
							<li :key="j" v-for="(linkItem, j) in item.children">
								<div class="mb-[14px]" v-if="!linkItem.hide">
									<a
										:target="linkItem.externalLink ? '_blank' : ''"
										:href="
											linkItem.externalLink
												? linkItem.externalLink
												: linkItem.link
													? linkItem.link
													: 'javascript:void(0);'
										"
										@click="handleClick(linkItem)"
										class="inline-flex items-center text-style-small-400 text-text-secondary hover:text-text-primary py-[8px] links-item">
										<span class="leading-none">{{ linkItem.name }}</span>
										<Icon
											class="ml-[6px] links-item-icon"
											name="buy-coin/arrowRight"
											:size="12"></Icon>
									</a>
								</div>
							</li>
						</ul>
					</div>
					<div class="w-1/5">
						<ul :key="i" v-for="(item, i) in links.slice(4, 5)">
							<div class="text-style-body-700 pb-4 text-text-primary">{{ item.title }}</div>
							<li :key="j" v-for="(linkItem, j) in item.children">
								<div class="mb-[14px]" v-if="!linkItem.hide">
									<a
										:target="linkItem.externalLink ? '_blank' : ''"
										:href="
											linkItem.externalLink
												? linkItem.externalLink
												: linkItem.link
													? linkItem.link
													: 'javascript:void(0);'
										"
										@click="handleClick(linkItem)"
										class="inline-flex items-center text-style-small-400 text-text-secondary hover:text-text-primary py-[8px] links-item">
										<span class="leading-none">{{ linkItem.name }}</span>
										<Icon
											class="ml-[6px] links-item-icon"
											name="buy-coin/arrowRight"
											:size="12"></Icon>
									</a>
								</div>
							</li>
						</ul>
					</div>
				</div>
			</div>
			<div class="indro pb-[48px] text-style-small-400 text-text-tips">
				<div v-html="indroduction"></div>
				<!--				<div class="flex mt-10">-->
				<!--					<Icon class="text-text-tips mr-1" :size="16" name="footer/phone" />-->
				<!--					+971 45768661-->
				<!--				</div>-->
				<!--				<div class="mt-2 flex">-->
				<!--					<Icon class="text-text-tips mr-1" :size="16" name="footer/location" />-->
				<!--					office 501, Sobha Sapphire Building, Al Khaleej Al Tejari 2 St - Business Bay - Dubai-->
				<!--				</div>-->
			</div>
		</div>
		<div class="ph:flex flex-wrap web:hidden px-4 pt-[64px]">
			<div>
				<img :src="theme.value === 'dark' ? LogoWhite : LogoBlack" alt="" class="mb-6" />
				<!-- <div class="flex items-center">
					<div
						@click="handleToDownload(1)"
						class="flex items-center justify-between bg-background-inverse-primary text-text-inverse-primary py-[4px] px-[10px] rounded-[6px]">
						<svg
							class="fill-text-inverse-primary"
							width="26"
							height="26"
							viewBox="0 0 24 20"
							xmlns="http://www.w3.org/2000/svg">
							<g id="icon/apple">
								<g id="Vector">
									<path
										d="M10.7408 2.28577C10.2586 2.96849 9.99738 3.78521 9.96322 4.71502C10.1193 4.69765 10.2749 4.6769 10.43 4.65273C10.6044 4.62485 10.7488 4.5939 10.8542 4.56244C11.1732 4.45285 11.5342 4.21044 11.9244 3.84427C12.3416 3.42872 12.6558 2.96827 12.8568 2.47905C13.0486 1.97378 13.1457 1.51442 13.1457 1.11382V0.93715C13.1378 0.903492 13.1303 0.869704 13.123 0.835938C12.0264 1.11214 11.2253 1.59958 10.7408 2.28577Z" />
									<path
										d="M3.91534 5.44993C4.85394 4.53126 5.99824 4.16602 6.82579 4.16602C7.64292 4.16602 8.32238 4.52305 8.81007 4.77932L8.8665 4.80895C9.41669 5.09729 9.76361 5.26143 10.1462 5.26143C10.5409 5.26143 10.9177 5.08972 11.5341 4.79516L11.5459 4.78955C12.1033 4.52316 12.8506 4.16602 13.7501 4.16602C14.9944 4.16602 16.0296 4.79637 16.8443 5.85612C17.109 6.20047 17.0649 6.6904 16.7428 6.98187C15.8541 7.78622 15.4178 8.77224 15.4178 9.99935C15.4178 11.6989 16.6154 12.4493 17.1919 12.7925C17.5329 12.9955 17.6835 13.4109 17.5517 13.7853C17.3439 14.3756 16.9621 15.1165 16.5773 15.7645C16.1986 16.4024 15.7621 17.0431 15.4184 17.3982L15.4008 17.4164C15.1492 17.6764 14.8615 17.9738 14.5107 18.1865C14.112 18.4284 13.6756 18.5408 13.1458 18.5408C12.8345 18.5408 12.5233 18.4734 12.2553 18.3997C12.0119 18.3327 11.7565 18.2463 11.5233 18.1676L11.4448 18.141C10.8887 17.9535 10.4718 17.8286 10.1462 17.8286C9.83465 17.8286 9.48755 17.9446 8.98225 18.1325L8.90718 18.1605C8.47716 18.3212 7.88952 18.5408 7.296 18.5408C6.0383 18.5408 5.23357 17.5646 4.9844 17.2624C4.96653 17.2407 4.95153 17.2225 4.93941 17.2083L4.91714 17.1825C4.55795 16.7665 2.25366 14.0978 2.25366 9.99935C2.25366 7.86697 2.95281 6.39202 3.91534 5.44993Z" />
								</g>
							</g>
						</svg>
						<div>
							<div class="text-xs">{{ t(`home.text114`, { str: 'IOS' }) }}</div>
							<div class="text-[10px]">
								{{
									t(`home.text115`, {
										str: `${appStore.downloadAppConfig.iosDownloadConfig.version || 'v1.0.0'}`
									})
								}}
							</div>
						</div>
					</div>
					<div
						@click="handleToDownload(2)"
						class="flex mx-[8px] items-center justify-between bg-background-inverse-primary text-text-inverse-primary py-[4px] px-[10px] rounded-[6px]">
						<svg
							class="fill-text-inverse-primary"
							xmlns="http://www.w3.org/2000/svg"
							width="26"
							height="26"
							viewBox="0 0 24 20"
							fill="none">
							<g clip-path="url(#clip0_9097_29670)">
								<path
									d="M17.5266 10.2478H0.000244141V9.77407C0.000244141 7.00728 1.39562 4.5664 3.52104 3.11676L2.13183 0.710605C2.00103 0.484046 2.07865 0.194345 2.30521 0.0635408C2.53178 -0.0672635 2.82148 0.0103614 2.95228 0.236921L4.33384 2.62983C5.44633 2.04952 6.71131 1.72144 8.05292 1.72144H9.47398C10.8495 1.72144 12.1446 2.06634 13.2773 2.67439L14.6845 0.236921C14.8153 0.0103614 15.105 -0.0672635 15.3316 0.0635408C15.5582 0.194345 15.6358 0.484046 15.505 0.710605L14.0844 3.17104C16.1656 4.62687 17.5266 7.04152 17.5266 9.77407V10.2478ZM17.5266 10.7214V16.4056C17.5266 17.1905 16.8904 17.8267 16.1056 17.8267H1.4213C0.636474 17.8267 0.000244141 17.1905 0.000244141 16.4056V10.7214H17.5266ZM4.97395 7.87933C5.62798 7.87933 6.15817 7.34914 6.15817 6.69512C6.15817 6.0411 5.62798 5.51091 4.97395 5.51091C4.31993 5.51091 3.78974 6.0411 3.78974 6.69512C3.78974 7.34914 4.31993 7.87933 4.97395 7.87933ZM12.5529 7.87933C13.207 7.87933 13.7372 7.34914 13.7372 6.69512C13.7372 6.0411 13.207 5.51091 12.5529 5.51091C11.8989 5.51091 11.3687 6.0411 11.3687 6.69512C11.3687 7.34914 11.8989 7.87933 12.5529 7.87933Z" />
							</g>
							<defs>
								<clipPath id="clip0_9097_29670">
									<rect width="17.5264" height="30" />
								</clipPath>
							</defs>
						</svg>
						<div>
							<div class="text-xs">{{ t(`home.text114`, { str: 'Android' }) }}</div>
							<div class="text-[10px]">
								{{
									t(`home.text115`, {
										str: `${appStore.downloadAppConfig.androidDownloadConfig.version || 'v1.0.0'}`
									})
								}}
							</div>
						</div>
					</div>
					<div v-if="false" class="bg-background-inverse-primary rounded-[6px]">
						<svg
							width="41"
							height="41"
							viewBox="0 0 36 36"
							fill="none"
							xmlns="http://www.w3.org/2000/svg">
							<rect width="36" height="36" rx="8" fill="white" />
							<path
								fill-rule="evenodd"
								clip-rule="evenodd"
								d="M20.5001 10.5003C20.5001 10.0401 20.8732 9.66699 21.3334 9.66699H25.5001C25.9603 9.66699 26.3334 10.0401 26.3334 10.5003V14.667C26.3334 15.1272 25.9603 15.5003 25.5001 15.5003H21.3334C20.8732 15.5003 20.5001 15.1272 20.5001 14.667V10.5003ZM22.1667 11.3337V13.8337H24.6667V11.3337H22.1667Z"
								fill="#0C0D0F" />
							<path
								fill-rule="evenodd"
								clip-rule="evenodd"
								d="M20.5001 21.3337C20.5001 20.8734 20.8732 20.5003 21.3334 20.5003H25.5001C25.9603 20.5003 26.3334 20.8734 26.3334 21.3337V25.5003C26.3334 25.9606 25.9603 26.3337 25.5001 26.3337H21.3334C20.8732 26.3337 20.5001 25.9606 20.5001 25.5003V21.3337ZM24.6667 22.167H22.1667V24.667H24.6667V22.167Z"
								fill="#0C0D0F" />
							<path
								fill-rule="evenodd"
								clip-rule="evenodd"
								d="M10.5001 20.5003C10.0398 20.5003 9.66675 20.8734 9.66675 21.3337V25.5003C9.66675 25.9606 10.0398 26.3337 10.5001 26.3337H14.6667C15.127 26.3337 15.5001 25.9606 15.5001 25.5003V21.3337C15.5001 20.8734 15.127 20.5003 14.6667 20.5003H10.5001ZM11.3334 24.667V22.167H13.8334V24.667H11.3334Z"
								fill="#0C0D0F" />
							<path
								fill-rule="evenodd"
								clip-rule="evenodd"
								d="M9.66675 10.5003C9.66675 10.0401 10.0398 9.66699 10.5001 9.66699H14.6667C15.127 9.66699 15.5001 10.0401 15.5001 10.5003V14.667C15.5001 15.1272 15.127 15.5003 14.6667 15.5003H10.5001C10.0398 15.5003 9.66675 15.1272 9.66675 14.667V10.5003ZM11.3334 11.3337V13.8337H13.8334V11.3337H11.3334Z"
								fill="#0C0D0F" />
							<path
								d="M11.3334 17.167C10.8732 17.167 10.5001 17.5401 10.5001 18.0003C10.5001 18.4606 10.8732 18.8337 11.3334 18.8337H17.1667V20.917C17.1667 21.3772 17.5398 21.7503 18.0001 21.7503C18.4603 21.7503 18.8334 21.3772 18.8334 20.917V18.8337H20.5001C20.9603 18.8337 21.3334 18.4606 21.3334 18.0003C21.3334 17.5401 20.9603 17.167 20.5001 17.167H18.8334V15.0837C18.8334 14.6234 18.4603 14.2503 18.0001 14.2503C17.5398 14.2503 17.1667 14.6234 17.1667 15.0837V17.167H11.3334Z"
								fill="#0C0D0F" />
							<path
								d="M23.0001 18.0003C23.0001 17.5401 23.3732 17.167 23.8334 17.167H24.6667C25.127 17.167 25.5001 17.5401 25.5001 18.0003C25.5001 18.4606 25.127 18.8337 24.6667 18.8337H23.8334C23.3732 18.8337 23.0001 18.4606 23.0001 18.0003Z"
								fill="#0C0D0F" />
							<path
								d="M18.8334 23.417C18.8334 22.9568 18.4603 22.5837 18.0001 22.5837C17.5398 22.5837 17.1667 22.9568 17.1667 23.417V24.2503C17.1667 24.7106 17.5398 25.0837 18.0001 25.0837C18.4603 25.0837 18.8334 24.7106 18.8334 24.2503V23.417Z"
								fill="#0C0D0F" />
							<path
								d="M18.8334 11.3337C18.8334 10.8734 18.4603 10.5003 18.0001 10.5003C17.5398 10.5003 17.1667 10.8734 17.1667 11.3337V12.167C17.1667 12.6272 17.5398 13.0003 18.0001 13.0003C18.4603 13.0003 18.8334 12.6272 18.8334 12.167V11.3337Z"
								fill="#0C0D0F" />
						</svg>
					</div>
					<n-popover
						placement="bottom"
						trigger="hover"
						class="!rounded-b-2xl !bg-background-secondary !p-0 !mt-0"
						arrow-wrapper-class="hidden">
						<template #trigger>
							<div class="bg-background-inverse-primary rounded-[6px]">
								<svg
									width="41"
									height="41"
									viewBox="0 0 36 36"
									fill="none"
									xmlns="http://www.w3.org/2000/svg">
									<rect width="36" height="36" rx="8" fill="white" />
									<path
										fill-rule="evenodd"
										clip-rule="evenodd"
										d="M20.5001 10.5003C20.5001 10.0401 20.8732 9.66699 21.3334 9.66699H25.5001C25.9603 9.66699 26.3334 10.0401 26.3334 10.5003V14.667C26.3334 15.1272 25.9603 15.5003 25.5001 15.5003H21.3334C20.8732 15.5003 20.5001 15.1272 20.5001 14.667V10.5003ZM22.1667 11.3337V13.8337H24.6667V11.3337H22.1667Z"
										fill="#0C0D0F" />
									<path
										fill-rule="evenodd"
										clip-rule="evenodd"
										d="M20.5001 21.3337C20.5001 20.8734 20.8732 20.5003 21.3334 20.5003H25.5001C25.9603 20.5003 26.3334 20.8734 26.3334 21.3337V25.5003C26.3334 25.9606 25.9603 26.3337 25.5001 26.3337H21.3334C20.8732 26.3337 20.5001 25.9606 20.5001 25.5003V21.3337ZM24.6667 22.167H22.1667V24.667H24.6667V22.167Z"
										fill="#0C0D0F" />
									<path
										fill-rule="evenodd"
										clip-rule="evenodd"
										d="M10.5001 20.5003C10.0398 20.5003 9.66675 20.8734 9.66675 21.3337V25.5003C9.66675 25.9606 10.0398 26.3337 10.5001 26.3337H14.6667C15.127 26.3337 15.5001 25.9606 15.5001 25.5003V21.3337C15.5001 20.8734 15.127 20.5003 14.6667 20.5003H10.5001ZM11.3334 24.667V22.167H13.8334V24.667H11.3334Z"
										fill="#0C0D0F" />
									<path
										fill-rule="evenodd"
										clip-rule="evenodd"
										d="M9.66675 10.5003C9.66675 10.0401 10.0398 9.66699 10.5001 9.66699H14.6667C15.127 9.66699 15.5001 10.0401 15.5001 10.5003V14.667C15.5001 15.1272 15.127 15.5003 14.6667 15.5003H10.5001C10.0398 15.5003 9.66675 15.1272 9.66675 14.667V10.5003ZM11.3334 11.3337V13.8337H13.8334V11.3337H11.3334Z"
										fill="#0C0D0F" />
									<path
										d="M11.3334 17.167C10.8732 17.167 10.5001 17.5401 10.5001 18.0003C10.5001 18.4606 10.8732 18.8337 11.3334 18.8337H17.1667V20.917C17.1667 21.3772 17.5398 21.7503 18.0001 21.7503C18.4603 21.7503 18.8334 21.3772 18.8334 20.917V18.8337H20.5001C20.9603 18.8337 21.3334 18.4606 21.3334 18.0003C21.3334 17.5401 20.9603 17.167 20.5001 17.167H18.8334V15.0837C18.8334 14.6234 18.4603 14.2503 18.0001 14.2503C17.5398 14.2503 17.1667 14.6234 17.1667 15.0837V17.167H11.3334Z"
										fill="#0C0D0F" />
									<path
										d="M23.0001 18.0003C23.0001 17.5401 23.3732 17.167 23.8334 17.167H24.6667C25.127 17.167 25.5001 17.5401 25.5001 18.0003C25.5001 18.4606 25.127 18.8337 24.6667 18.8337H23.8334C23.3732 18.8337 23.0001 18.4606 23.0001 18.0003Z"
										fill="#0C0D0F" />
									<path
										d="M18.8334 23.417C18.8334 22.9568 18.4603 22.5837 18.0001 22.5837C17.5398 22.5837 17.1667 22.9568 17.1667 23.417V24.2503C17.1667 24.7106 17.5398 25.0837 18.0001 25.0837C18.4603 25.0837 18.8334 24.7106 18.8334 24.2503V23.417Z"
										fill="#0C0D0F" />
									<path
										d="M18.8334 11.3337C18.8334 10.8734 18.4603 10.5003 18.0001 10.5003C17.5398 10.5003 17.1667 10.8734 17.1667 11.3337V12.167C17.1667 12.6272 17.5398 13.0003 18.0001 13.0003C18.4603 13.0003 18.8334 12.6272 18.8334 12.167V11.3337Z"
										fill="#0C0D0F" />
								</svg>
							</div>
						</template>
						<div class="cursor-pointer p-4 w-200">
							<div class="text-text-primary text-style-medium-500 text-center">
								{{ t('home.text31') }}
							</div>
							<div class="mt-3 rounded-[8px] p-[11px]" :style="{ background: '#fff' }">
								<qrcode-vue :value="appDownloadUrl" :size="140" level="H" />
							</div>
						</div>
					</n-popover>
				</div> -->
			</div>
			<div v-for="(item, i) in links.slice(0, 5)" class="w-full text-text-primary" :key="i">
				<h6
					class="flex justify-between items-center h-[52px] py-[14px] text-style-h-6-500"
					@click="handleDisplayLinkChildren(linkItemStatu[i])">
					<div>{{ item.title }}</div>
					<Icon
						class="text-text-tertiary"
						:size="16"
						:name="linkItemStatu[i]?.isShow ? 'header/arrow-up-icon' : 'header/arrow-down-icon'" />
				</h6>
				<div class="overflow-hidden pl-[12px] pr-[24px]" v-show="linkItemStatu[i]?.isShow">
					<a
						:href="getLinkPath(linkItem)"
						:key="j"
						@click="handleClick(linkItem)"
						v-for="(linkItem, j) in item.children">
						<div
							v-show="!linkItem.hide"
							class="flex items-center h-[44px] py-[12px] text-text-secondary text-style-medium-400">
							{{ linkItem.name }}
						</div>
					</a>
				</div>
			</div>
			<div class="flex my-[24px]">
				<div class="mr-[24px]" v-for="(item, index) in medias" :key="index">
					<a :href="item.externalLink" :class="'text-t-1 hover:text-text-primary'" target="_blank">
						<Icon :size="24" :name="item.icon" class="text-text-primary" />
					</a>
				</div>
			</div>
			<div class="w-full">
				<div class="indro pb-[48px] text-style-small-400 text-text-tips">
					<div v-html="indroduction"></div>
				</div>
			</div>
		</div>
	</div>
</template>
<style lang="scss" scoped>
.links-item {
	&:hover {
		// color: var(--Text-primary, #f7f7fa);
		.links-item-icon {
			opacity: 1;
			transform: translateX(0);
		}
	}
	.links-item-icon {
		opacity: 0;
		transform: translateX(-100%);
		transition: all 0.3s;
	}
}
</style>
