export default [
	{
		path: '/community',
		name: 'community',
		meta: {
			title: 'home.text13',
			doc_title: 'home.text166',
			show: true,
			hiddenFooter: true,
			phHiddenFooter: true
		},
		component: () => import('@/views/community/index.vue'),
		redirect: '/community/index',
		// todo 后面修改 title
		children: [
			{
				path: '/community/index',
				name: 'community-main',
				meta: {
					title: 'router.txt22',
					show: true,
					keepAlive: true,
					hiddenFooter: 1,
					phHiddenFooter: true
				},
				components: {
					default: () => import('@/views/community/community-main.vue'),
					right: () => import('@/views/community/community-right.vue')
				}
			},
			// 帖子详情
			{
				path: '/community/detail/:topicNo',
				name: 'community-detail',
				meta: {
					title: 'router.txt22',
					show: true
				},
				components: {
					default: () => import('@/views/community/community-detail.vue'),
					right: () => import('@/views/community/community-moreTopic.vue')
				}
			},
			// 话题列表
			{
				path: '/community/topics',
				name: 'community-topics',
				meta: {
					title: 'router.txt22',
					show: true
				},
				components: {
					default: () => import('@/views/community/community-hot.vue'),
					right: () => import('@/views/community/community-right.vue')
				}
			},
			// 话题详情页
			{
				path: '/community/topic-detail/:topicNo',
				name: 'community-topic-detail',
				meta: {
					title: 'router.txt22',
					show: true
				},
				components: {
					default: () => import('@/views/community/community-hot-detail.vue'),
					right: () => import('@/views/community/community-right.vue')
				}
			},
			// 点赞与收藏
			{
				path: '/community/collect',
				name: 'community-collect',
				meta: {
					title: 'router.txt22',
					show: true
				},
				components: {
					default: () => import('@/views/community/community-like.vue'),
					right: () => import('@/views/community/community-right.vue')
				}
			},
			// 通知
			{
				path: '/community/message',
				name: 'community-message',
				meta: {
					title: 'community.text34',
					show: true
				},
				components: {
					default: () => import('@/views/community/community-notify.vue'),
					right: () => import('@/views/community/community-right.vue')
				}
			}
		]
	},
	{
		path: '/community-detail/:topicNo',
		name: 'communityDetail',
		meta: {
			title: 'router.txt22',
			show: true
		},
		component: () => import('@/views/community/community-detail.vue')
	}
]
