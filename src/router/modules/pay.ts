export default [
	{
		path: '/pay',
		name: 'pay',
		meta: {
			title: 'home.text144',
			hideFooter: true
		},
		redirect: '/deposit',
		component: () => import('@/views/pay/index.vue'),
		children: [
			{
				path: '/deposit',
				name: 'deposit',
				component: () => import('@/views/pay/deposit/index.vue'),
				meta: {
					title: 'home.text144',
					phHiddenFooter: true,
					activateIcon: 'pay/arrow_down',
					inactivateIcon: 'pay/arrow_down'
				}
			},
			{
				path: '/withdraw',
				name: 'withdraw',
				component: () => import('@/views/pay/withdraw/index.vue'),
				meta: {
					title: 'pay.text12',
					phHiddenFooter: true,
					activateIcon: 'pay/arrow_up',
					inactivateIcon: 'pay/arrow_up'
				}
			},
			{
				path: '/buy-coin/quick/buy',
				name: 'buy',
				component: () => import('@/views/buy-coin/quick/components/buy.vue'),
				meta: {
					title: 'my.text421',
					phHiddenFooter: true,
					activateIcon: 'header/otc-b2c',
					inactivateIcon: 'header/otc-b2c',
					ldjson: {
						'@context': 'https://schema.org',
						'@graph': [
							{
								'@type': 'Organization',
								'@id': 'https://deebit.com/#organization',
								name: 'deebit Exchange',
								url: 'https://deebit.com/',
								logo: {
									'@type': 'ImageObject',
									url: 'https://deebit.com/assets/logo-black-BWAuUJ7h.svg'
								},
								sameAs: [
									'https://www.linkedin.com/company/cexdeebit/',
									'https://x.com/deebitGlobal_',
									'https://youtube.com/@deebit_cex',
									'https://t.me/deebit_official_community'
								]
							},

							{
								'@type': 'WebSite',
								'@id': 'https://deebit.com/#website',
								url: 'https://deebit.com/',
								name: 'deebit Exchange',
								potentialAction: {
									'@type': 'SearchAction',
									target: 'https://deebit.com/search?query={search_term_string}',
									'query-input': 'required name=search_term_string'
								}
							},

							{
								'@type': 'WebPage',
								'@id': 'https://deebit.com/buy-coin/quick/buy#webpage',
								url: 'https://deebit.com/buy-coin/quick/buy',
								inLanguage: 'en-US',
								name: 'Purchase USDT effortlessly in just a few simple steps',
								description:
									'We support major currencies like USD and EUR. Follow the four simple steps below to buy coins on deebit Exchange.',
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
											name: 'Buy Crypto',
											item: 'https://deebit.com/buy-crypto'
										},
										{
											'@type': 'ListItem',
											position: 3,
											name: 'Quick Buy',
											item: 'https://deebit.com/buy-coin/quick/buy'
										}
									]
								}
							},

							{
								'@type': 'HowTo',
								'@id': 'https://deebit.com/buy-coin/quick/buy#howto',
								name: '4 Steps To Buy Coins',
								description: 'Step-by-step instructions to purchase USDT on deebit Exchange.',
								image: {
									'@type': 'ImageObject',
									url: 'https://deebit.com/assets/howto-buy-usdt.png'
								},
								step: [
									{
										'@type': 'HowToStep',
										position: 1,
										name: 'Login to your account'
									},
									{
										'@type': 'HowToStep',
										position: 2,
										name: 'Bind your payment information'
									},
									{
										'@type': 'HowToStep',
										position: 3,
										name: 'Pay and verify your transaction'
									},
									{
										'@type': 'HowToStep',
										position: 4,
										name: 'Complete your purchase'
									}
								]
							},

							{
								'@type': 'FAQPage',
								'@id': 'https://deebit.com/buy-coin/quick/buy#faq',
								mainEntity: [
									{
										'@type': 'Question',
										name: 'What is USDT?',
										acceptedAnswer: {
											'@type': 'Answer',
											text: 'USDT is a USD-pegged stablecoin you can use across major blockchains like Ethereum, Solana, and BNB Chain.'
										}
									},
									{
										'@type': 'Question',
										name: 'When will I receive my cryptocurrency?',
										acceptedAnswer: {
											'@type': 'Answer',
											text: 'Processing times vary by payment method: credit/debit card and PayPal usually minutes; bank transfers 1–5 business days.'
										}
									},
									{
										'@type': 'Question',
										name: 'Troubleshooting: unable to bind credit/debit card',
										acceptedAnswer: {
											'@type': 'Answer',
											text: 'Each account can add only one card. If binding fails, remove your existing card or try a different bank card.'
										}
									},
									{
										'@type': 'Question',
										name: 'Troubleshooting: Payment Failed',
										acceptedAnswer: {
											'@type': 'Answer',
											text: 'Payment networks and times vary by region. If failure persists, try an alternate payment method or contact support.'
										}
									}
								]
							}
						]
					}
				}
			}
		]
	}
]
