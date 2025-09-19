export default [
	{
		path: '/help-center',
		name: 'helpCenter',
		meta: {
			title: 'helpCenter'
		},
		component: () => import('@/views/help-center/index.vue')
	},
	{
		path: '/help-list/:id?',
		name: 'helpList',
		meta: {
			title: 'helpList'
		},
		component: () => import('@/views/help-center/help-list/index.vue')
	},
	{
		path: '/help-list-hot/:id?',
		name: 'helpListHot',
		meta: {
			title: 'helpList'
		},
		component: () => import('@/views/help-center/help-list-hot/index.vue')
	},
	{
		path: '/help-detail/:id?',
		name: 'helpDetail',
		meta: {
			title: 'helpDetail'
		},
		component: () => import('@/views/help-center/help-detail/index.vue')
	}
]
