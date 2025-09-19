export default [
	{
		path: '/my',
		name: 'my',
		meta: {
			title: 'router.txt36',
			hideFooter: true
		},
		redirect: '/my/overview',
		component: () => import('@/views/my/index.vue'),
		children: [
			{
				path: 'overview',
				name: 'overview',
				component: () => import('@/views/my/overview/index.vue'),
				meta: {
					phHiddenFooter: false,
					title: 'my.text287',
					activateIcon: 'my/my-overview-activate-icon',
					inactivateIcon: 'my/my-overview-inactivate-icon'
				}
			},
			{
				path: 'assets',
				name: 'assets',
				meta: {
					title: 'home.text22',
					activateIcon: 'my/my-assets-activate-icon',
					inactivateIcon: 'my/my-assets-inactivate-icon',
					isExpand: false,
					phHiddenFooter: true
				},
				children: [
					{
						path: 'overview',
						name: 'assetsWalletOverview',
						meta: {
							title: 'my.text288',
							phHiddenFooter: false
						},
						component: () => import('@/views/my/assets/wallet-overview/index.vue')
					},
					{
						path: 'futures-account',
						name: 'assetsFuturesAccount',
						meta: {
							title: 'home.text25',
							phHiddenFooter: true
						},
						component: () => import('@/views/my/assets/futures-account/index.vue')
					},
					// {
					// 	path: 'copy-trade-account',
					// 	name: 'copyTradeAccount',
					// 	meta: {
					// 		title: 'my.text133',
					// 		phHiddenFooter: true,
					// 		isTrader: false
					// 	},
					// 	component: () => import('@/views/my/assets/copy-trade-account/index.vue')
					// },
					{
						path: 'spot-account',
						name: 'assetsSpotAccount',
						meta: {
							title: 'my.text331',
							phHiddenFooter: true,
							isTrader: false
						},
						component: () => import('@/views/my/assets/spot-account/index.vue')
					},
					{
						path: 'otc-account',
						name: 'otcAccount',
						meta: {
							title: 'pay.text38',
							isTrader: false
						},
						component: () => import('@/views/my/assets/otc-account/index.vue')
					}
				]
			},
			{
				path: 'my-order',
				name: 'myOrder',
				meta: {
					title: 'home.text17',
					activateIcon: 'my/my-orders-activate-icon',
					inactivateIcon: 'my/my-orders-inactivate-icon',
					isExpand: false
				},
				children: [
					{
						path: 'spot', // todo 隐藏现货
						name: 'orderSpot',
						meta: {
							title: 'home.text18'
						},
						component: () => import('@/views/my/order/spot/index.vue')
					},
					{
						path: 'futures',
						name: 'orderFutures',
						meta: {
							phHiddenFooter: true,
							title: 'home.text19'
						},
						component: () => import('@/views/my/order/futures/index.vue')
					},
					{
						path: 'st-futures',
						name: 'orderStFutures',
						meta: {
							phHiddenFooter: true,
							title: 'home.text20'
						},
						component: () => import('@/views/my/order/stFutures/index.vue')
					},
					{
						path: 'c2c-order',
						name: 'c2cOrder',
						meta: {
							title: 'c2c.text86'
						},
						component: () => import('@/views/buy-coin/order/c2cOrder/index.vue')
					},
					{
						path: 'wallet-history-record',
						name: 'orderWalletHistoryRecord',
						meta: {
							phHiddenFooter: true,
							title: 'home.text21'
						},
						component: () => import('@/views/my/order/wallet-history-record/index.vue')
					},
					{
						path: 'b2c-order',
						name: 'b2cOrder',
						meta: {
							title: 'buycoin.txt50'
						},
						component: () => import('@/views/buy-coin/order/index.vue')
					}
				]
			},
			{
				path: 'rebate',
				name: 'rebate',
				component: () => import('@/views/my/rebate/index.vue'),
				meta: {
					title: 'my.text289',
					activateIcon: 'my/my-rebate-activate-icon',
					inactivateIcon: 'my/my-rebate-inactivate-icon',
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
								'@id': 'https://deebit.com/my/rebate#breadcrumb',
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
										name: 'Account',
										item: 'https://deebit.com/my/account'
									},
									{
										'@type': 'ListItem',
										position: 3,
										name: 'Referral',
										item: 'https://deebit.com/my/rebate'
									}
								]
							},

							{
								'@type': 'WebPage',
								'@id': 'https://deebit.com/my/rebate#webpage',
								url: 'https://deebit.com/my/rebate',
								inLanguage: 'en-US',
								name: 'Invite Friends & Earn Commissions — Up to 30%',
								description:
									'Invite your friends to DeeBit and earn up to 30% commissions on all trades involving futures and copy trading.',
								isPartOf: { '@id': 'https://deebit.com/#website' },
								breadcrumb: { '@id': 'https://deebit.com/my/rebate#breadcrumb' }
							}
						]
					}
				}
			},
			{
				path: 'coupon',
				name: 'coupon',
				component: () => import('@/views/my/coupon/index.vue'),
				meta: {
					title: 'my.coupon',
					activateIcon: 'my/my-coupon-activate-icon',
					inactivateIcon: 'my/my-coupon-inactivate-icon'
				}
			},
			{
				path: 'account',
				name: 'account',
				meta: {
					title: 'home.text27',
					activateIcon: 'my/my-account-activate-icon',
					inactivateIcon: 'my/my-account-inactivate-icon',
					isExpand: false
				},
				redirect: '/my/account/security-settings',
				children: [
					{
						path: 'security-settings',
						name: 'securitySettings',
						component: () => import('@/views/my/account/security-settings/index.vue'),
						meta: {
							title: 'login.text57',
							phHiddenFooter: true
						}
					},
					{
						path: 'authentication',
						name: 'authentication',
						component: () => import('@/views/my/account/authentication/index.vue'),
						meta: {
							title: 'my.text48'
						}
					},
					{
						path: 'api-manager',
						name: 'apiManager',
						component: () => import('@/views/my/account/api-manager/index.vue'),
						meta: {
							title: 'my.text293',
							phHiddenFooter: true,
							doc_title: 'router.txt50',
							description: 'router.txt71',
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
										'@id': 'https://deebit.com/my/account/api-manager#breadcrumb',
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
												name: 'Account',
												item: 'https://deebit.com/my/account'
											},
											{
												'@type': 'ListItem',
												position: 3,
												name: 'API Management',
												item: 'https://deebit.com/my/account/api-manager'
											}
										]
									},

									{
										'@type': 'WebPage',
										'@id': 'https://deebit.com/my/account/api-manager#webpage',
										url: 'https://deebit.com/my/account/api-manager',
										inLanguage: 'en-US',
										name: 'API Management',
										description:
											'Create and manage your API keys, and explore our Market API and Trading API endpoints.',
										isPartOf: { '@id': 'https://deebit.com/#website' },
										breadcrumb: {
											'@id': 'https://Dde e bi t.com/my/account/api-manager#breadcrumb'
										},
										potentialAction: {
											'@type': 'ReadAction',
											target: 'https://deebit.com/docs/api'
										}
									}
								]
							}
						}
					}
				]
			},
			{
				path: 'account-settings',
				name: 'accountSettings',
				component: () => import('@/views/my/settings/index.vue'),
				meta: {
					title: 'my.text290',
					activateIcon: 'my/my-settings-activate-icon',
					inactivateIcon: 'my/my-settings-inactivate-icon'
				}
			}
		]
	}
]
