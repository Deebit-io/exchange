export default [
	{
		path: '/articles',
		name: 'articles',
		component: () => import('@/views/articles/index.vue')
	},
	{
		path: `/articles/:id`,
		name: 'articleDetail',
		props: (route: any) => ({ id: route.params.id }),
		component: () => import('@/views/articles/detail.vue')
	}
]
