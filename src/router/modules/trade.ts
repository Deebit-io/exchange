// 交易
export default [
	{
		path: '/convert',
		name: 'convert',
		component: () => import('@/views/trade/convert/index.vue'),
		meta: {
			title: 'convert.text1',
			phHiddenFooter: false,
			doc_title: 'router.txt46',
			description: 'router.txt66',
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
						'@id': 'https://deebit.com/convert#webpage',
						url: 'https://deebit.com/convert',
						inLanguage: 'en-US',
						name: 'deebit Ultra-Fast Exchange, Enjoy Free Conversion of Digital Assets!',
						description:
							"deebit's Flash Exchange simplifies cryptocurrency trading, reducing the steps required for frequent asset transfers between platforms. Enjoy a more efficient and convenient way to exchange your digital assets!",
						isPartOf: { '@id': 'https://deebit.com/#website' },
						breadcrumb: { '@id': 'https://deebit.com/convert#breadcrumb' },
						mainEntity: { '@id': 'https://deebit.com/convert#faq' }
					},

					{
						'@type': 'BreadcrumbList',
						'@id': 'https://deebit.com/convert#breadcrumb',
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
								name: 'Converter',
								item: 'https://deebit.com/convert'
							}
						]
					},

					{
						'@type': 'FAQPage',
						'@id': 'https://deebit.com/convert#faq',
						mainEntity: [
							{
								'@type': 'Question',
								name: 'How to use deebit convert?',
								acceptedAnswer: {
									'@type': 'Answer',
									text: 'deebit Conversion is a simple and efficient way to convert crypto with zero transaction fees. All you need to do is select the coin pair and enter the amount you want to exchange. deebit will offer you the best possible exchange rate. If you are satisfied with the previewed exchange rate, select Confirm and the exchanged crypto will be deposited into your spot account. Make sure you have sufficient balance in your account before attempting conversion. Please contact our customer support team if you have any questions.'
								}
							},
							{
								'@type': 'Question',
								name: 'What is the difference between deebit convert and spot trading?',
								acceptedAnswer: {
									'@type': 'Answer',
									text: 'Different from the order matching model, convert uses the quotation model, which does not generate any transaction fees and does not have slippage. Therefore, there is a certain price difference between the convert price and the spot price. First, the user asks the system for a price, and the system will provide a competitive price based on the current market situation. If the user accepts the system quotation, click to confirm and the transaction can be completed quickly. Before trading, please make sure that your account balance is sufficient.'
								}
							},
							{
								'@type': 'Question',
								name: 'What coins are available for conversion on deebit?',
								acceptedAnswer: {
									'@type': 'Answer',
									text: 'You can exchange most cryptocurrencies on the deebit platform. The deebit convert function is very convenient and flexible. Whether you want to exchange BTC to USDT, ETH or other cryptocurrencies, or exchange other cryptocurrencies with each other, you only need to select the corresponding cryptocurrency in the currency drop-down bar, and the system will provide you with the exchange rate of the corresponding currency pair.'
								}
							}
						]
					}
				]
			}
		}
	}
]
