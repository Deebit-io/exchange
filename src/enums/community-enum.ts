/**
 * @description 社区头部header tab
 */
export enum CommunityHeadTabEnum {
	comment = 'comment',
	collect = 'collect',
	follow = 'follow',
	like = 'like',
	hot = 'hot',
	new = 'new',
	no = 'no'
}

export enum CommunityDetailDisplayMode {
	list = 'LIST',
	detail = 'Detail'
}

/**
 * @description 当前中间操作响
 */
export enum CommunityAction {
	publish = 'publish',
	detail = 'detail',
	topic = 'topic',
	talk = 'talk',
	notify = 'notify',
	person = 'person',
	like = 'like',
	hotDetail = 'hotDetail'
}

// 社区正文中操作元素类型
export enum ICommunityContentSpanType {
	talkingPoint = '1',
	mention = '2',
	tradeSymbol = '3'
}
