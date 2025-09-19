export default [
	{
		path: '/message-center',
		name: 'messageCenter',
		component: () => import('@/views/message-center/index.vue'),
		meta: {
			title: 'home.text29',
			phHiddenFooter: true
		},
		children: [
			{
				path: 'bulletin',
				name: 'messageBulletin',
				component: () => import('@/views/message-center/message-bulletin/index.vue'),
				meta: {
					title: 'router.txt35',
					activateIcon: 'message-center/message-bulletin-icon-activate',
					inactivateIcon: 'message-center/message-bulletin-icon-inactivate',
					phHiddenFooter: true
				}
			},
			{
				path: 'system-message',
				name: 'messageSystemMessage',
				component: () => import('@/views/message-center/system-message/index.vue'),
				meta: {
					title: 'my.text264',
					activateIcon: 'message-center/system-message-icon-activate',
					inactivateIcon: 'message-center/system-message-icon-inactivate',
					phHiddenFooter: true
				}
			},
			{
				path: 'activity',
				name: 'messageActivity',
				component: () => import('@/views/message-center/message-activity/index.vue'),
				meta: {
					title: 'my.text266',
					activateIcon: 'message-center/message-activity-icon-activate',
					inactivateIcon: 'message-center/message-activity-icon-inactivate',
					phHiddenFooter: true
				}
			}
		]
	}
]
