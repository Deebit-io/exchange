export default [
	{
		path: '/futures/:symbol',
		name: 'futures',
		meta: {
			title: 'home.text4',
			show: true,
			doc_title: 'router.txt26',
			description: 'router.txt68',
			keywords: '',
			hiddenFooter: true,
			phHiddenFooter: true
		},
		component: () => import('@/views/futures/index.vue')
	},
	{
		path: '/open-futures',
		name: 'openFutures',
		meta: {
			title: 'router.txt28',
			doc_title: 'router.txt26',
			description: 'router.txt27',
			keywords: '',
			phHiddenFooter: true
		},
		component: () => import('@/views/futures/open-futures/index.vue')
	},
	{
		path: '/answer-futures',
		name: 'answerFutures',
		meta: {
			title: 'futures.txt222',
			doc_title: 'router.txt26',
			description: 'router.txt27',
			keywords: '',
			phHiddenFooter: true
		},
		component: () => import('@/views/futures/answer-futures/index.vue')
	},
	{
		path: '/stFuture/:symbol',
		name: 'stFuture',
		meta: {
			title: 'home.text5',
			show: true,
			doc_title: 'router.txt26',
			description: 'router.txt27',
			keywords: '',
			hiddenFooter: true,
			phHiddenFooter: true
		},
		component: () => import('@/views/sfutures/index.vue')
	}
]
