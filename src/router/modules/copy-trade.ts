export default [
	{
		path: '/trader-list',
		name: 'trader-list',
		component: () => import('@/views/copy-trade/trader-list/index.vue'),
		meta: {
			title: 'router.txt8',
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	{
		path: '/smart-follow',
		name: 'smart-follow',
		component: () => import('@/views/copy-trade/smart-follow/index.vue'),
		meta: {
			title: 'router.txt9',
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	{
		path: '/follow',
		name: 'follow',
		component: () => import('@/views/copy-trade/follow/index.vue'),
		meta: {
			title: 'router.txt10',
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	{
		path: '/trader-detail/:uid',
		name: 'trader-detail',
		component: () => import('@/views/copy-trade/trader-detail/index.vue'),
		meta: {
			hiddenFooter: true,
			phHiddenFooter: true,
			title: 'router.txt11',
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		},
		children: [
			{
				path: 'insights',
				name: 'trader-detail-insights',
				component: () => import('@/views/copy-trade/trader-detail/insights.vue'),
				meta: {
					hiddenFooter: true,
					phHiddenFooter: true,
					title: 'router.txt11',
					doc_title: 'router.txt14',
					description: 'router.txt15',
					keywords: ''
				}
			},
			{
				path: 'overview',
				name: 'trader-detail-overview1',
				redirect: (to: any) => {
					return {
						name: 'trader-detail-overview',
						params: {
							uid: to.params.uid,
							tab: 'behavior'
						}
					}
				}
			},
			{
				path: ':tab',
				name: 'trader-detail-overview',
				component: () => import('@/views/copy-trade/trader-detail/overview.vue'),
				meta: {
					hiddenFooter: true,
					phHiddenFooter: true,
					title: 'router.txt11',
					doc_title: 'router.txt14',
					description: 'router.txt15',
					keywords: ''
				}
			}
		]
	},
	{
		path: '/trader/:uid/:tab',
		name: 'trader',
		component: () => import('@/views/copy-trade/trader-detail/trader.vue'),
		meta: {
			hiddenFooter: true,
			phHiddenFooter: true,
			title: 'router.txt11',
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	{
		path: '/kol/:uid/:tab',
		name: 'kol',
		component: () => import('@/views/copy-trade/trader-detail/kol.vue'),
		meta: {
			hiddenFooter: true,
			phHiddenFooter: true,
			title: '',
			doc_title: '',
			description: '',
			keywords: ''
		}
	},
	{
		path: '/my-focus',
		name: 'my-focus',
		component: () => import('@/views/copy-trade/my-focus/index.vue'),
		meta: {
			title: 'router.txt12',
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	{
		path: '/focus/:uid/:tab',
		name: 'focus',
		component: () => import('@/views/copy-trade/focus/index.vue'),
		meta: {
			title: 'router.txt12',
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	{
		path: '/my-follow',
		name: 'my-follow',
		component: () => import('@/views/copy-trade/my-follow/index.vue'),
		meta: {
			title: 'router.txt13',
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	// 排行榜
	{
		path: '/trader-rank',
		name: 'trader-rank',
		component: () => import('@/views/copy-trade/trade-rank/index.vue'),
		meta: {
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	// 带单管理
	{
		path: '/copy-setting',
		name: 'copy-setting',
		component: () => import('@/views/copy-trade/copy-setting/index.vue'),
		meta: {
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	// 禁止跟单列表
	{
		path: '/forbid-list',
		name: 'forbid-list',
		component: () => import('@/views/copy-trade/forbid-list/index.vue'),
		meta: {
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	{
		path: '/block-list',
		name: 'block-list',
		component: () => import('@/views/copy-trade/block-list/index.vue'),
		meta: {
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	{
		path: '/apply-list',
		name: 'apply-list',
		component: () => import('@/views/copy-trade/apply-list/index.vue'),
		meta: {
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	{
		path: '/hold-position',
		name: 'hold-position',
		component: () => import('@/views/copy-trade/hold-position/index.vue'),
		meta: {
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	{
		path: '/copy-coins',
		name: 'copy-coins',
		component: () => import('@/views/copy-trade/copy-coins/index.vue'),
		meta: {
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	{
		path: '/recruit-trader',
		name: 'recruit-trader',
		component: () => import('@/views/copy-trade/recruit-trader/index.vue'),
		meta: {
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	{
		path: '/apply-trader',
		name: 'apply-trader',
		component: () => import('@/views/copy-trade/apply-trader/index.vue'),
		meta: {
			doc_title: 'router.txt49',
			keywords: '',
			description: 'router.txt60',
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
						sameAs: [
							'https://www.linkedin.com/company/cexDeeBit/',
							'https://x.com/DeeBitGlobal_',
							'https://youtube.com/@DeeBit_cex',
							'https://t.me/DeeBit_official_community'
						]
					},

					{
						'@type': 'WebSite',
						'@id': 'https://deebit.com/#website',
						url: 'https://deebit.com/',
						name: 'DeeBit Exchange',
						potentialAction: {
							'@type': 'SearchAction',
							target: 'https://deebit.com/search?query={search_term_string}',
							'query-input': 'required name=search_term_string'
						}
					},

					{
						'@type': 'WebPage',
						'@id': 'https://deebit.com/apply-trader/#webpage',
						url: 'https://deebit.com/apply-trader',
						inLanguage: 'en-US',
						name: 'Apply to Become a Super Trader',
						description:
							'Join DeeBit: The World’s First All-in-One Derivative Copy Trading Platform, Uniting Millions of Investors Worldwide! To become a Super Trader, first complete the prerequisites below.',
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
									name: 'Apply to Become a Super Trader',
									item: 'https://deebit.com/apply-trader'
								}
							]
						}
					},

					{
						'@type': 'HowTo',
						'@id': 'https://deebit.com/apply-trader/#howto',
						name: 'Apply to Become a Super Trader',
						description:
							'To become a Super Trader onDeeBit, you must meet all of the prerequisites listed below.',
						step: [
							{
								'@type': 'HowToStep',
								position: 1,
								name: 'KYC completed'
							},
							{
								'@type': 'HowToStep',
								position: 2,
								name: 'Contract account balance ≥ 100 USDT'
							},
							{
								'@type': 'HowToStep',
								position: 3,
								name: 'No current positions or orders'
							}
						]
					}
				]
			}
		}
	},
	{
		path: '/channel',
		name: 'channel',
		component: () => import('@/views/copy-trade/channel/index.vue'),
		meta: {
			doc_title: 'router.txt14',
			description: 'router.txt65',
			keywords: '',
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
						sameAs: [
							'https://www.linkedin.com/company/cexDeeBit/',
							'https://x.com/DeeBitGlobal_',
							'https://youtube.com/@DeeBit_cex',
							'https://t.me/DeeBit_official_community'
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
						'@type': 'BreadcrumbList',
						'@id': 'https://deebit.com/channel#breadcrumb',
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
								name: 'Buy Crypto',
								item: 'https://deebit.com/buy-crypto'
							},
							{
								'@type': 'ListItem',
								position: 3,
								name: 'P2P',
								item: 'https://deebit.com/buy-coin'
							},
							{
								'@type': 'ListItem',
								position: 4,
								name: 'Official Channel Verification',
								item: 'https://deebit.com/channel'
							}
						]
					},

					{
						'@type': 'WebPage',
						'@id': 'https://deebit.com/channel#webpage',
						url: 'https://deebit.com/channel',
						inLanguage: 'en-US',
						name: 'Official Channel Verification',
						description:
							'Protect yourself from fraud. Use this page to verify the authenticity of D e e Bi t’s official channels.',
						isPartOf: { '@id': 'https://deebit.com/#website' },
						breadcrumb: { '@id': 'https://deebit.com/channel#breadcrumb' }
					}
				]
			}
		}
	},
	// 我的分润
	{
		path: '/my-share-profit',
		name: 'my-share-profit',
		component: () => import('@/views/copy-trade/share-profit/index.vue'),
		meta: {
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	// 个人简历
	{
		path: '/my-introduction',
		name: 'my-introduction',
		component: () => import('@/views/copy-trade/trader-detail/components/myIntroduction.vue'),
		meta: {
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	},
	// 机构认证
	{
		path: '/trader-agency',
		name: 'trader-agency',
		component: () => import('@/views/copy-trade/trader-detail/components/agency.vue'),
		meta: {
			doc_title: 'router.txt14',
			description: 'router.txt15',
			keywords: ''
		}
	}
]
