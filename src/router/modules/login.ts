export default [
	{
		path: '/login',
		name: 'loginIndex',
		component: () => import('@/views/login/index.vue'),
		meta: {
			title: 'router.txt33',
			hiddenFooter: 1,
			phHiddenFooter: true,
			doc_title: 'router.txt55',
			description: 'router.txt69',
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
						'@id': 'https://deebit.com/login#breadcrumb',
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
								name: 'Log In',
								item: 'https://deebit.com/login'
							}
						]
					},

					{
						'@type': 'WebPage',
						'@id': 'https://deebit.com/login#webpage',
						url: 'https://deebit.com/login',
						inLanguage: 'en-US',
						name: 'Log In',
						description:
							'Log in to your DeeBit account to access trading, balances, and your dashboard.',
						isPartOf: { '@id': 'https://deebit.com/#website' },
						breadcrumb: { '@id': 'https://deebit.com/login#breadcrumb' },
						potentialAction: {
							'@type': 'LoginAction',
							target: {
								'@type': 'EntryPoint',
								urlTemplate: 'https://deebit.com/login'
							},
							name: 'Log in'
						}
					}
				]
			}
		}
	},
	{
		path: '/register',
		name: 'registerIndex',
		component: () => import('@/views/register/index.vue'),
		meta: {
			title: 'router.txt34',
			hiddenFooter: 1,
			phHiddenFooter: true,
			description: 'router.txt73'
		}
	},
	{
		path: '/register/:inviteCode',
		name: 'registerInviteCode',
		component: () => import('@/views/register/index.vue'),
		meta: {
			title: 'router.txt34',
			hiddenFooter: 1,
			phHiddenFooter: true
		}
	}
]
