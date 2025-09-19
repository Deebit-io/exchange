export default [
	// 12.5号 alex要求打开这个页面
	{
		path: '/invite-job-home',
		name: 'inviteJobHome',
		component: () => import('@/views/invite-job/home/index.vue'),
		meta: {
			title: 'router.txt29'
		}
	},
	{
		path: '/invite-job-list',
		name: 'inviteJobList',
		component: () => import('@/views/invite-job/list/index.vue'),
		meta: {
			title: 'router.txt30'
		}
	},
	{
		path: '/invite-job-details',
		name: 'inviteJobDetails',
		component: () => import('@/views/invite-job/details/index.vue'),
		meta: {
			title: 'router.txt31'
		}
	},
	{
		path: '/invite-job-apply',
		name: 'inviteJobApply',
		component: () => import('@/views/invite-job/apply/index.vue'),
		meta: {
			title: 'router.txt32'
		}
	}
]
