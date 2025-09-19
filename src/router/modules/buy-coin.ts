export default [
	{
		path: '/buy-coin',
		name: 'buyCoin',
		component: () => import('@/views/buy-coin/index.vue'),
		meta: {
			doc_title: 'router.txt48',
			description: 'router.txt17',
			keywords: 'router.txt18'
		},
		children: [
			{
				path: 'quick',
				name: 'quick',
				component: () => import('@/views/buy-coin/quick/index.vue'),
				children: [
					{
						path: 'buy',
						name: 'buy',
						component: () => import('@/views/buy-coin/quick/components/buy.vue'),
						meta: {
							doc_title: 'router.txt47',
							description: 'router.txt62'
						}
					},
					{
						path: 'sell',
						name: 'sell',
						component: () => import('@/views/buy-coin/quick/components/sell.vue')
					}
				]
			},
			{
				path: 'pix',
				name: 'pix',
				component: () => import('@/views/buy-coin/pix/index.vue'),
				children: [
					{
						path: 'buy',
						name: 'pix-buy',
						component: () => import('@/views/buy-coin/pix/components/buy.vue')
					},
					{
						path: 'sell',
						name: 'pix-sell',
						component: () => import('@/views/buy-coin/pix/components/sell.vue')
					}
				]
			},
			{
				path: 'SUPER_PAY_1',
				name: 'SUPER_PAY_1',
				component: () => import('@/views/buy-coin/SUPER_PAY_1/index.vue'),
				children: [
					{
						path: 'sell',
						name: 'SUPER_PAY_1-sell',
						component: () => import('@/views/buy-coin/SUPER_PAY_1/components/sell.vue')
					}
				]
			},
			{
				path: 'SUPER_PAY_2',
				name: 'SUPER_PAY_2',
				component: () => import('@/views/buy-coin/SUPER_PAY_2/index.vue'),
				children: [
					{
						path: 'sell',
						name: 'SUPER_PAY_2-sell',
						component: () => import('@/views/buy-coin/SUPER_PAY_2/components/sell.vue')
					}
				]
			},
			{
				path: 'SUPER_PAY_3',
				name: 'SUPER_PAY_3',
				component: () => import('@/views/buy-coin/SUPER_PAY_3/index.vue'),
				children: [
					{
						path: 'sell',
						name: 'SUPER_PAY_3-sell',
						component: () => import('@/views/buy-coin/SUPER_PAY_3/components/sell.vue')
					}
				]
			},
			{
				path: 'ONE_PAY_1',
				name: 'ONE_PAY_1',
				component: () => import('@/views/buy-coin/ONE_PAY_1/index.vue'),
				children: [
					{
						path: 'sell',
						name: 'ONE_PAY_1-sell',
						component: () => import('@/views/buy-coin/ONE_PAY_1/components/sell.vue')
					}
				]
			},
			{
				path: 'ACME_PAY_1',
				name: 'ACME_PAY_1',
				component: () => import('@/views/buy-coin/ACME_PAY_1/index.vue'),
				children: [
					{
						path: 'sell',
						name: 'ACME_PAY_1-sell',
						component: () => import('@/views/buy-coin/ACME_PAY_1/components/sell.vue')
					}
				]
			},
			{
				path: 'optional',
				name: 'optional',
				component: () => import('@/views/buy-coin/optional/index.vue'),
				meta: {
					doc_title: 'router.txt56',
					description: 'router.txt61'
				}
			},
			{
				path: 'service',
				name: 'service',
				component: () => import('@/views/buy-coin/service/index.vue'),
				meta: {
					doc_title: 'router.txt45',
					description: 'router.txt64',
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
								'@type': 'WebPage',
								'@id': 'https://deebit.com/buy-coin/service#webpage',
								url: 'https://deebit.com/buy-coin/service',
								inLanguage: 'en-US',
								name: 'Expert Advisor – Become an expert in P2P transactions',
								description:
									'Become a certified merchant now! Explore tiered benefits and follow the application steps to join DeeBit’s P2P platform.',
								isPartOf: { '@id': 'https://deebit.com/#website' },
								breadcrumb: {
									'@type': 'BreadcrumbList',
									itemListElement: [
										{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://deebit.com/' },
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
											name: 'Merchant Service',
											item: 'https://deebit.com/buy-coin/service'
										}
									]
								},
								mainEntity: { '@id': 'https://deebit.com/buy-coin/service#howto' }
							},

							{
								'@type': 'HowTo',
								'@id': 'https://deebit.com/buy-coin/service#howto',
								name: 'How to apply to become a merchant?',
								description:
									'Follow these steps to apply and become a certified P2P merchant on DeeBit.',
								image: {
									'@type': 'ImageObject',
									url: 'https://deebit.com/assets/howto-merchant-service.png'
								},
								mainEntityOfPage: { '@id': 'https://deebit.com/buy-coin/service#webpage' },
								step: [
									{
										'@type': 'HowToSection',
										name: 'Application Pending',
										itemListElement: [
											{
												'@type': 'HowToStep',
												position: 1,
												name: 'Complete the application form',
												text: 'Select your merchant type and fill out the contact details form.'
											},
											{
												'@type': 'HowToStep',
												position: 2,
												name: 'Pay the deposit',
												text: 'Submit the required deposit to activate your merchant application.'
											}
										]
									},
									{
										'@type': 'HowToSection',
										name: 'Audit Information',
										itemListElement: [
											{
												'@type': 'HowToStep',
												position: 3,
												name: 'Customer service review',
												text: 'Our team will review your submitted information within 1–2 days.'
											},
											{
												'@type': 'HowToStep',
												position: 4,
												name: 'Freeze deposit',
												text: 'Your deposit will be held until audit completion.'
											}
										]
									},
									{
										'@type': 'HowToSection',
										name: 'After becoming a merchant',
										itemListElement: [
											{
												'@type': 'HowToStep',
												position: 5,
												name: 'Freeze deposit (recoverable)',
												text: 'Your deposit remains on hold but is fully recoverable.'
											},
											{
												'@type': 'HowToStep',
												position: 6,
												name: 'Post orders',
												text: 'Start posting P2P orders and enjoy your merchant benefits.'
											}
										]
									}
								]
							}
						]
					}
				}
			},
			{
				path: 'order',
				name: 'order',
				component: () => import('@/views/buy-coin/order/index.vue')
			},
			{
				path: 'user-center',
				name: 'user-center',
				component: () => import('@/views/buy-coin/user-center/index.vue')
			},
			{
				path: 'release',
				name: 'release',
				component: () => import('@/views/buy-coin/release/index.vue'),
				meta: {
					doc_title: 'router.txt50',
					description: 'router.txt63',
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
								'@type': 'WebPage',
								'@id': 'https://deebit.com/buy-coin/release#webpage',
								url: 'https://deebit.com/buy-coin/release',
								inLanguage: 'en-US',
								name: 'Apply to Become a Merchant',
								description:
									'Apply to become a merchant on DeeBit’s P2P platform by completing the form below.',
								isPartOf: { '@id': 'https://deebit.com/#website' },
								breadcrumb: {
									'@type': 'BreadcrumbList',
									itemListElement: [
										{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://deebit.com/' },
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
											name: 'Apply to Become a Merchant',
											item: 'https://deebit.com/buy-coin/release'
										}
									]
								},
								mainEntity: { '@id': 'https://deebit.com/buy-coin/release#howto' }
							},

							{
								'@type': 'HowTo',
								'@id': 'https://deebit.com/buy-coin/release#howto',
								name: 'Apply to Become a Merchant',
								description: 'Follow these steps to apply as a P2P merchant on DeeBit.',
								image: {
									'@type': 'ImageObject',
									url: 'https://deebit.com/assets/howto-merchant-application.png'
								},
								mainEntityOfPage: { '@id': 'https://deebit.com/buy-coin/release#webpage' },
								step: [
									{
										'@type': 'HowToStep',
										position: 1,
										name: 'Select merchant account status',
										text: 'Choose whether you have an existing merchant account on other OTC platforms.'
									},
									{
										'@type': 'HowToStep',
										position: 2,
										name: 'Choose application type',
										text: 'Select the type of merchant application (e.g., Silver Merchant).'
									},
									{
										'@type': 'HowToStep',
										position: 3,
										name: 'Enter phone number',
										text: 'Provide a valid phone number for contact and verification.'
									},
									{
										'@type': 'HowToStep',
										position: 4,
										name: 'Enter email address',
										text: 'Provide your email address for correspondence.'
									},
									{
										'@type': 'HowToStep',
										position: 5,
										name: '(Optional) Enter social accounts',
										text: 'Optionally add Telegram, Discord, or Twitter to speed up review.'
									},
									{
										'@type': 'HowToStep',
										position: 6,
										name: 'Submit application',
										text: 'Click the submit button and await a confirmation email.'
									}
								]
							}
						]
					}
				}
			},
			{
				path: 'add-pay-method',
				name: 'add-pay-method',
				component: () => import('@/views/buy-coin/user-center/add-pay-method/index.vue')
			},
			{
				path: 'edit-pay-method',
				name: 'edit-pay-method',
				component: () => import('@/views/buy-coin/user-center/add-pay-method/index.vue')
			},
			{
				path: 'merchant-center',
				name: 'merchant-center',
				component: () => import('@/views/buy-coin/merchant-center/index.vue')
			},
			{
				path: 'order-im',
				name: 'c2cOrderIm',
				component: () => import('@/views/buy-coin/order-im/index.vue'),
				meta: {
					title: 'router.txt23'
				}
			}
		]
	}
]
