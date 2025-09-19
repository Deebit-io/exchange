import type { App } from 'vue'
import login from './modules/login'
import copyTradeRoutes from './modules/copy-trade'
import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import messageCenter from '@/router/modules/message-center.ts'
import futures from '@/router/modules/futures.ts'
import my from '@/router/modules/my.ts'
import pay from '@/router/modules/pay'
import inviteJob from '@/router/modules/invite-job'
import feature from '@/router/modules/feature'
import buyCoin from '@/router/modules/buy-coin'
// import community from '@/router/modules/community' // 隐藏社区
import trade from '@/router/modules/trade'
import helpCenter from '@/router/modules/help-center'

import { trackPageDuration } from '@/analytics'
import { app } from '@/main.ts'
import { useUserStore } from '@/store/modules/user'
import { useCommunityStore } from '@/store/modules/community'
import { useAppStore } from '@/store/modules/app/myPagesStore'
import { useThemeStore } from '@/store/modules/theme'
import article from './modules/article'
import invite from './modules/invite'
import wiki from './modules/wiki'
import type { RouteLocationNormalized } from 'vue-router'

export const publicRoutes: Array<RouteRecordRaw> = [
	{
		path: '/',
		redirect: ''
	},
	{
		path: '',
		name: 'homeIndex',
		meta: {
			doc_title: 'router.txt39',
			description: 'router.txt58',
			keywords: 'router.txt41'
		},
		component: () => import('@/views/home/index.vue')
	},
	{
		path: '/market',
		name: 'market',
		meta: {
			phHiddenFooter: false,
			title: 'home.text2',
			doc_title: 'router.txt57',
			description: 'router.txt70',
			show: true, // 是否在 header 中显示
			ldjson: {
				'@context': 'https://schema.org',
				'@graph': [
					{
						'@type': 'Organization',
						'@id': 'https://deebit.com/#organization',
						name: 'DeeBit',
						url: 'https://deebit.com/',
						logo: {
							'@type': 'ImageObject',
							url: 'https://deebit.com/assets/logo-black-BWAuUJ7h.svg'
						},
						sameAs: ['https://x.com/DeeBit_Global']
					},

					{
						'@type': 'WebSite',
						'@id': 'https://deebit.com/#website',
						url: 'https://deebit.com/',
						name: 'DeeBit',
						potentialAction: {
							'@type': 'SearchAction',
							target: 'https://deebit.com/search?query={search_term_string}',
							'query-input': 'required name=search_term_string'
						}
					},

					{
						'@type': 'BreadcrumbList',
						'@id': 'https://deebit.com/market#breadcrumb',
						itemListElement: [
							{
								'@type': 'ListItem',
								position: 1,
								name: 'Home',
								item: 'https://deebit.com/'
							},
							{
								'@type': 'ListItem',
								position: 2,
								name: 'Market',
								item: 'https://deebit.com/market'
							}
						]
					},

					{
						'@type': 'WebPage',
						'@id': 'https://deebit.com/market#webpage',
						url: 'https://deebit.com/market',
						inLanguage: 'en-US',
						name: 'Market Overview – DeeBit',
						description:
							'Real-time market overview on DeeBit showing trending trades, trade ranks, bullish ranks, rating scores, and perpetual futures instruments.',
						isPartOf: {
							'@id': 'https://deebit.com/#website'
						},
						breadcrumb: {
							'@id': 'https://deebit.com/market#breadcrumb'
						}
					}
				]
			}
		},
		component: () => import('@/views/market/index.vue')
	},
	{
		path: '/spot/:symbol', // todo 隐藏现货
		name: 'spot',
		meta: {
			phHiddenFooter: true,
			hiddenFooter: true,
			title: 'home.text3',
			show: true,
			doc_title: 'router.txt19',
			description: 'router.txt44',
			keywords: ''
		},
		component: () => import('@/views/spot/index.vue')
	},
	{
		path: '/copy-trade',
		name: 'copy-trade',
		meta: {
			keepAlive: true,
			title: 'home.text9',
			doc_title: 'router.txt54',
			description: 'router.txt67',
			keywords: '',
			show: true,
			ldjson: {
				'@context': 'https://schema.org',
				'@graph': [
					{
						'@type': 'Organization',
						'@id': 'https://deebit.com/#organization',
						name: 'DeeBit',
						url: 'https://deebit.com/',
						logo: {
							'@type': 'ImageObject',
							url: 'https://deebit.com/assets/logo-black-BWAuUJ7h.svg'
						},
						sameAs: ['https://x.com/DeeBit_Global']
					},

					{
						'@type': 'WebSite',
						'@id': 'https://deebit.com/#website',
						url: 'https://deebit.com/',
						name: 'DeeBit',
						potentialAction: {
							'@type': 'SearchAction',
							target: 'https://deebit.com/search?query={search_term_string}',
							'query-input': 'required name=search_term_string'
						}
					},

					{
						'@type': 'BreadcrumbList',
						'@id': 'https://deebit.com/copy-trade#breadcrumb',
						itemListElement: [
							{
								'@type': 'ListItem',
								position: 1,
								name: 'Home',
								item: 'https://deebit.com/'
							},
							{
								'@type': 'ListItem',
								position: 2,
								name: 'Copy Trading',
								item: 'https://deebit.com/copy-trade'
							}
						]
					},

					{
						'@type': 'FAQPage',
						'@id': 'https://deebit.com/copy-trade#faq',
						mainEntity: [
							{
								'@type': 'Question',
								name: 'What is CopyWise trading?',
								acceptedAnswer: {
									'@type': 'Answer',
									text: 'Copy trading helps investors replicate the trades of experienced cryptocurrency investors in real time. When a lead trader makes a trade, the system automatically copies the same trade for the followers.'
								}
							},
							{
								'@type': 'Question',
								name: 'What is DeeBit copy trading?',
								acceptedAnswer: {
									'@type': 'Answer',
									text: 'Copy trading is an investment method that helps investors replicate the trades of experienced traders in real time. When a lead trader makes a trade, the system automatically copies the same trade for the followers.'
								}
							},
							{
								'@type': 'Question',
								name: 'What is the “copy trading spread”?',
								acceptedAnswer: {
									'@type': 'Answer',
									text: 'The copy trading spread is the price difference between the trader’s execution price and the follower’s execution price. Since followers receive the trader’s signals and then place market orders, there can be differences in execution time and order amount, resulting in a copy trading spread.'
								}
							}
						]
					}
				]
			}
		},
		component: () => import('@/views/copy-trade/index.vue')
	},
	...copyTradeRoutes,
	{
		path: '/earn',
		name: 'earn',
		meta: {
			title: 'router.txt21',
			show: true
		},
		component: () => import('@/views/earn/index.vue')
	},
	// ...community,
	{
		path: '/about-us',
		name: 'aboutUs',
		meta: {
			title: 'home.text126',
			doc_title: 'router.txt52',
			description: 'router.txt59',
			ldjson: {
				'@context': 'https://schema.org',
				'@graph': [
					{
						'@type': 'Organization',
						'@id': 'https://deebit.com/#organization',
						name: 'DeeBit',
						url: 'https://deebit.com/',
						logo: {
							'@type': 'ImageObject',
							url: 'https://deebit.com/assets/logo-black-BWAuUJ7h.svg'
						},
						sameAs: ['https://x.com/DeeBit_Global_'],
						foundingDate: '2017',
						contactPoint: [
							{
								'@type': 'ContactPoint',
								contactType: 'customer support',
								telephone: '+44 20 7946 0958',
								areaServed: 'Worldwide'
							}
						],
						additionalProperty: [
							{
								'@type': 'PropertyValue',
								name: 'Financial Products',
								value: '6 000+'
							},
							{
								'@type': 'PropertyValue',
								name: 'Top Traders',
								value: '100 000+'
							},
							{
								'@type': 'PropertyValue',
								name: 'Countries/Regions',
								value: '160+'
							}
						]
					},

					{
						'@type': 'WebSite',
						'@id': 'https://deebit.com/#website',
						url: 'https://deebit.com/',
						name: 'DeeBit',
						potentialAction: {
							'@type': 'SearchAction',
							target: 'https://deebit.com/search?query={search_term_string}',
							'query-input': 'required name=search_term_string'
						}
					},

					{
						'@type': 'LocalBusiness',
						'@id': 'https://deebit.com/about-us/#localbusiness',
						name: 'DeeBit Limited',
						address: {
							'@type': 'PostalAddress',
							streetAddress: 'Orion House London Office 567, Bessemer Road',
							addressLocality: 'Welwyn Garden City',
							postalCode: 'AL7 1HH',
							addressCountry: 'GB'
						},
						telephone: '+44 20 7946 0958',
						url: 'https://deebit.com/',
						aggregateRating: {
							'@type': 'AggregateRating',
							ratingValue: '4.9',
							reviewCount: '1992'
						},
						review: [
							{
								'@type': 'Review',
								author: {
									'@type': 'Person',
									name: 'Alex Johnson'
								},
								datePublished: '2025-05-29',
								reviewBody:
									"I've been trading on DeeBit for three months. The multi-chain support is solid, fees are competitive, and the copy-trading feature helped me learn faster. Highly recommended.",
								reviewRating: {
									'@type': 'Rating',
									ratingValue: '5',
									bestRating: '5',
									worstRating: '1'
								}
							}
						]
					},

					{
						'@type': 'WebPage',
						'@id': 'https://deebit.com/about-us/#webpage',
						url: 'https://deebit.com/about-us',
						inLanguage: 'en-US',
						name: 'About DeeBit',
						description:
							'DeeBit is an AI-native centralized virtual asset exchange platform dedicated to creating an ultra-fast, secure, and efficient asset trading experience for users worldwide. More than just a trading platform, DeeBit is a next-generation AI-powered financial exchange, where artificial intelligence plays a key role in every phase—from market selection and user behavior detection to strategy execution and customer support—redefining what a centralized exchange can be.',
						isPartOf: { '@id': 'https://deebit.com/#website' },
						breadcrumb: {
							'@type': 'BreadcrumbList',
							itemListElement: [
								{
									'@type': 'ListItem',
									position: 1,
									name: 'Home',
									item: 'https://deebit.com/'
								},
								{
									'@type': 'ListItem',
									position: 2,
									name: 'About Us',
									item: 'https://deebit.com/about-us'
								}
							]
						}
					},
					{
						'@type': 'AboutPage',
						'@id': 'https://deebit.com/about-us/#aboutpage',
						url: 'https://deebit.com/about-us',
						name: 'About Us – DeeBit',
						isPartOf: { '@id': 'https://deebit.com/#website' },
						about: { '@id': 'https://deebit.com/#organization' }
					}
				]
			}
		},
		component: () => import('@/views/about-us/index.vue')
	},
	{
		path: '/about-team',
		name: 'aboutTeam',
		meta: {
			title: 'home.text126'
		},
		component: () => import('@/views/about-us/team.vue')
	},
	// {
	// 	path: '/welfare-center',
	// 	name: 'welfareCenter',
	// 	component: () => import('@/views/my/welfare-center/welfare-center.vue'),
	// 	meta: {
	// 		title: 'my.coupon',
	// 		activateIcon: 'my/my-coupon-activate-icon',
	// 		inactivateIcon: 'my/my-coupon-inactivate-icon',
	// 		description:'router.txt74'
	// 	}
	// },
	{
		path: '/newcomer-activities',
		name: 'newcomerActivities',
		component: () => import('@/views/my/newcomer-activities/newcomer-activities.vue'),
		meta: {
			title: ''
		}
	},
	{
		path: '/vip',
		name: 'vip',
		component: () => import('@/views/my/vip/index.vue'),
		meta: {
			title: ''
		}
	},
	{
		path: '/kol-activity',
		name: 'kolActivity',
		component: () => import('@/views/my/kol-activity/index.vue'),
		meta: {
			title: ''
		}
	},
	{
		path: '/proof-of-reserve',
		name: 'proofOFReserve',
		component: () => import('@/views/certification/index.vue'),
		meta: {
			title: 'reserve.text25',
			doc_title: 'router.txt53',
			description: 'router.txt72',
			ldjson: {
				'@context': 'https://schema.org',
				'@graph': [
					{
						'@type': 'Organization',
						'@id': 'https://deebit.com/#organization',
						name: 'DeeBit',
						url: 'https://deebit.com/',
						logo: {
							'@type': 'ImageObject',
							url: 'https://deebit.com/assets/logo-black-BWAuUJ7h.svg'
						},
						sameAs: ['https://x.com/DeeBit_Global']
					},

					{
						'@type': 'WebSite',
						'@id': 'https://deebit.com/#website',
						url: 'https://deebit.com/',
						name: 'DeeBit',
						potentialAction: {
							'@type': 'SearchAction',
							target: 'https://deebit.com/search?query={search_term_string}',
							'query-input': 'required name=search_term_string'
						}
					},

					{
						'@type': 'BreadcrumbList',
						'@id': 'https://deebit.com/proof-of-reserve#breadcrumb',
						itemListElement: [
							{
								'@type': 'ListItem',
								position: 1,
								name: 'Home',
								item: 'https://deebit.com/'
							},
							{
								'@type': 'ListItem',
								position: 2,
								name: 'About Us',
								item: 'https://deebit.com/about-us'
							},
							{
								'@type': 'ListItem',
								position: 3,
								name: 'Proof of Reserves',
								item: 'https://deebit.com/proof-of-reserve'
							}
						]
					},

					{
						'@type': 'WebPage',
						'@id': 'https://deebit.com/proof-of-reserve#webpage',
						url: 'https://deebit.com/proof-of-reserve',
						inLanguage: 'en-US',
						name: 'Proof of Reserves',
						description:
							'DeeBit guarantees 100% holding of user asset reserves, and publishes the Merkle Tree, platform reserves, and platform reserve ratio every month.',
						isPartOf: { '@id': 'https://deebit.com/#website' },
						breadcrumb: { '@id': 'https://deebit.com/proof-of-reserve#breadcrumb' },
						mainEntity: { '@id': 'https://deebit.com/proof-of-reserve#faq' }
					},

					{
						'@type': 'FAQPage',
						'@id': 'https://deebit.com/proof-of-reserve#faq',
						mainEntity: [
							{
								'@type': 'Question',
								name: 'What is Proof of Reserves (PoR)?',
								acceptedAnswer: {
									'@type': 'Answer',
									text: 'At DeeBit, Proof of Reserves (PoR) refers to the platform’s transparent and verifiable proof that all user deposits are fully backed by on-chain reserves. We publish a monthly reserve ratio (total user assets vs. platform-held assets), a Merkle Tree snapshot for audit, and segregate user custodial funds from operating capital to ensure integrity and security.'
								}
							},
							{
								'@type': 'Question',
								name: 'What is a Merkle tree?',
								acceptedAnswer: {
									'@type': 'Answer',
									text: 'A Merkle tree is a cryptographic structure that aggregates data into a unique hash (the Merkle root) to verify integrity and completeness. In our reserve proof, users can validate that their individual account balances are included in the published Merkle root, proving their assets are covered 1:1.'
								}
							}
						]
					}
				]
			}
		}
	},
	...article,
	...futures,
	...login,
	...messageCenter,
	...pay,
	...my,
	...inviteJob,
	...feature,
	...buyCoin,
	...trade,
	...helpCenter,
	...invite,
	...wiki,
	{
		path: '/:pathMatch(.*)*',
		redirect: '/'
		// name: 'NotFound',
		// component: () =>
		//   import(/* webpackChunkName: "not-found" */ '../views/app/error/not-found')
	}
]

if (import.meta.env.DEV) {
	publicRoutes.push({
		path: '/icon',
		name: 'Icon',
		component: () => import('@/views/icon/index.vue')
	})
}

const router = createRouter({
	history: createWebHistory(),
	routes: publicRoutes,
	scrollBehavior() {
		return {
			top: 0,
			left: 0
		}
	}
})
// 用于保存上一个路由
let previousRoute = {} as RouteLocationNormalized

router.beforeEach((to, from, next) => {
	const theme = useThemeStore()

	previousRoute = from // 记录跳转前的路由
	// 判断是否是app跳转
	const isFromApp = to.fullPath.includes('mobile=1') ? 'true' : 'false'
	const jumpFromApp = sessionStorage.getItem('jumpFromApp')
	if (!jumpFromApp && isFromApp === 'true') {
		sessionStorage.setItem('jumpFromApp', isFromApp)
		useAppStore().setIsFromApp(true)
	} else if (jumpFromApp) {
		useAppStore().setIsFromApp(true)
	}
	if (to.query?.theme) {
		if (to.query.theme === '1') {
			theme.setTheme('light')
		} else if (to.query.theme === '2') {
			theme.setTheme('dark')
		}
	}

	const userStore = useUserStore()
	userStore.setRedirectUrl(from.fullPath) //记录重定向地址
	if (userStore.isLogin && (to.path === '/login' || to.path === '/register')) {
		// 如果已登录，跳转到首页
		next('/')
	}

	const t = app.config.globalProperties.$t
	if (to.meta.doc_title) {
		document.title = t(to.meta.doc_title) + ''
	} else {
		document.title = t('router.txt48')
	}
	// const metaDescription: any = document.querySelector('meta[name="description"]')
	const metaKeywords: any = document.querySelector('meta[name="keywords"]')

	// if (to.meta.description) {
	// 	metaDescription.setAttribute('content', `${to.params.symbol} ${t(to.meta.description)}`)
	// } else {
	// 	metaDescription.setAttribute('content', t('router.txt17'))
	// }

	if (to.meta.keywords) {
		metaKeywords.setAttribute('content', t(to.meta.keywords))
	} else {
		metaKeywords.setAttribute('content', '')
	}
	trackPageDuration()
	next()
})
export const updateCanonicalLink = (url) => {
	let link = document.querySelector('link[rel="canonical"]')
	if (!link) {
		link = document.createElement('link')
		link.rel = 'canonical'
		document.head.appendChild(link)
	}
	link.href = url
}
router.afterEach((to, from) => {
	const communityStore = useCommunityStore()
	const theme = useThemeStore()
	const canonicalUrl = `${window.location.origin}${to.path}`
	updateCanonicalLink(canonicalUrl)
	const t = app.config.globalProperties.$t
	if (to.meta.doc_title) {
		document.title = t(to.meta.doc_title) + ''
	} else {
		document.title = t('router.txt48')
	}

	const metaDescription: any = document.querySelector('meta[name="description"]')
	if (to.meta.description) {
		const symbol = to?.params?.symbol || ''
		metaDescription.setAttribute('content', `${symbol} ${t(to.meta.description)}`)
	} else {
		metaDescription.setAttribute('content', '')
	}
	// if (
	// 	(to.name === 'community-message' || to.name === 'trader-detail') &&
	// 	communityStore.state.top
	// ) {
	// 	setTimeout(() => {
	// 		window.scrollTo({
	// 			top: communityStore.state.top
	// 		})
	// 	}, 5)
	// }
	const routerList = ['community-main', 'copy-trade']
	if (
		communityStore.state.top &&
		routerList.includes(String(to.name)) &&
		from.name === 'community-detail'
	) {
		setTimeout(() => {
			document.getElementById('app')?.scrollTo({
				top: communityStore.state.top
			})
		}, 10)
	} else if (
		communityStore.state.top &&
		routerList.includes(String(to.name)) &&
		from.name === 'trader-detail'
	) {
		setTimeout(() => {
			document.getElementById('app')?.scrollTo({
				top: communityStore.state.top
			})
		}, 10)
	} else {
		document.getElementById('app')?.scrollTo({
			top: 0
		})
	}
	// if (
	// 	to.name === 'trader-detail' &&
	// 	from.name !== 'community-detail' &&
	// 	from.name !== 'trader-detail'
	// ) {
	// 	communityStore.state.forceRefresh = false
	// 	setTimeout(() => {
	// 		communityStore.state.forceRefresh = true
	// 	}, 1)
	// }

	let urlTheme = new URLSearchParams(location.search).get('theme') // 暗色是2 , 亮色是1
	if (urlTheme && ['1', '2'].includes(urlTheme)) {
		urlTheme = urlTheme === '1' ? 'light' : 'dark'
	}

	// 需求：首页只有黑色主题，其它页面切换过来是什么颜色切换回去就要变回原来的颜色
	if (to.path == '/') {
		// 前往首页，保存上一个页面的主题
		theme.setNewTheme(theme.value)
		// 为首页设置黑色主题
		theme.setTheme('dark')
	} else if (from.path == '/') {
		// 获取前往首页前保存的主题
		theme.setTheme(urlTheme || theme.newTHEME)
	} else {
		// 保存主题色
		theme.setNewTheme(theme.value)
	}
})

/* 初始化路由表 */
export function resetRouter() {
	router.getRoutes().forEach((route) => {
		const { name } = route
		if (name) {
			router.hasRoute(name) && router.removeRoute(name)
		}
	})
}
// 暴露方法获取前一个路由
export const getPreviousRoute = () => previousRoute
export default {
	install(app: App) {
		app.use(router)
	},
	router
}
