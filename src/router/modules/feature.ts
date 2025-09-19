export default [
	{
		path: '/invitation-prize',
		name: 'invitationPrize',
		component: () => import('@/views/feature/invitation-prize/index.vue'),
		meta: {
			title: 'router.txt23'
		}
	},
	{
		path: '/join-club',
		name: 'joinClub',
		component: () => import('@/views/feature/join-club/index.vue'),
		meta: {
			title: 'router.txt24'
		}
	},
	{
		path: '/download',
		name: 'download',
		component: () => import('@/views/feature/download/index.vue'),
		meta: {
			title: 'router.txt25'
		}
	}
]
