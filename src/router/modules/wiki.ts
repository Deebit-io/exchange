export default [
	{
		path: '/wiki',
		name: 'wiki',
		component: () => import('@/views/wiki/index.vue')
	},
	{
		path: '/wiki-detail/:id',
		name: 'wiki-detail',
		component: () => import('@/views/wiki/detail.vue')
	}
]
