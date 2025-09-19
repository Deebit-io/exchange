import { Plugin, PluginKey } from 'prosemirror-state'
import { EditorView } from 'prosemirror-view'
import { EditorState } from 'prosemirror-state'
import { app } from '@/main.ts'
import { useCommunityStore } from '@/store/modules/community'
import { fetchFocusMention } from '@/api/comunity.ts'
import placeholderAvatar from '@/assets/icon/header/trader-placeholder-avatar-icon.svg'

const createMentionPluginKey = new PluginKey('Mention-Plugin')

const findMarkRanges = (state: EditorState, markType: string) => {
	const ranges = []
	let start = -1

	state.doc.descendants((node, pos) => {
		if (node.marks) {
			const hasMark = node.marks.some((mark) => mark.type.name === markType)
			if (hasMark && start === -1) {
				start = pos
			} else if (!hasMark && start !== -1) {
				ranges.push({ from: start, to: pos })
				start = -1
			}
		}
	})

	if (start !== -1) {
		ranges.push({ from: start, to: state.doc.content.size })
	}
	console.log(state)
	return ranges
}

// 确认是不是超过三个提及

const triggerFlag = '@'

const genTopicSuggestionContent = (item, i) => {
	const $t = app.config.globalProperties.$t
	return `
				<div data-index="${i}" data-uid="${item.uid}" class="px-4 py-2 flex hover:bg-background-tertiary items-center justify-between">
					<div class="flex text-text-primary text-style-medium-400">
						<img class="rounded-full w-10 h-10" src="${item.pictureUrl ? item.pictureUrl : placeholderAvatar}" alt="">
						<div class="ml-4 flex items-center flex-1 text-style-medium-700 text-text-primary">${item.nickName}</div>
					</div>
					<div class="text-style-small-400 text-text-tertiary">${item.followStatus ? $t('community.text48') : ''}</div>
					</div>`
}

const extraPluginState: { newState: EditorState | null } = {
	newState: null
}

class topicSuggestionView {
	container: HTMLElement
	view: EditorView
	timer = 0
	constructor(view: EditorView) {
		this.container = document.createElement('div')
		this.container.className =
			'ph:hidden absolute z-10 inset-0 m-0 mention-suggestion-container visible w-[340px] h-[400px] left-0 top-0'
		this.container.style.opacity = '0'
		document.body.appendChild(this.container)
		this.view = view
	}

	onClickOutside(element, callback) {
		document.addEventListener('click', (e) => {
			if (!element.contains(e.target)) {
				callback()
			}
		})
	}

	update(view: EditorView, state: EditorState) {
		const { topicViewDisplay, triggerFlagPos, initState } = createMentionPlugin().getState(state)
		if (topicViewDisplay) {
			const { selection, tr } = view.state
			const topicValue = view.state.doc.textBetween(triggerFlagPos, selection.from)

			// const hotTopic = [{ nickName: '', pictureUrl: '', uid: , followStatus: '' }]
			let hotTopic = []

			const handleClick = (e) => {
				const elIndex = Number(e.currentTarget.dataset.index)
				if (hotTopic.length && elIndex >= 0) {
					const selectItem = hotTopic[elIndex]
					// 获取当前序号
					const ranges = findMarkRanges(extraPluginState.newState, 'topicMark')
					if (ranges.length) {
						const text = state.schema.text(triggerFlag + selectItem.nickName)
						const mentionNode = state.schema.nodes.mentionNode.create(
							{ uid: selectItem.uid, nickName: selectItem.nickName },
							text
						)
						tr.replaceWith(ranges[0].from, ranges[0].to, mentionNode)
						view.dispatch(tr)
						initState()
						this.hiddenContainer()
					}
				}
			}

			const displaySelect = () => {
				const htmlStart =
					'<div class="rounded w-full h-full border border-solid bg-background-secondary mention-suggestion-content-container border-border-strong overflow-y-auto">'
				let htmlContent = ''
				if (!hotTopic.length) {
					const $t = app.config.globalProperties.$t
					// 添加提示语
					htmlContent = `<div class="h-full justify-center w-full flex items-center text-style-medium-700 text-text-primary px-2 text-center">${$t('community.text317')}</div>`
				} else {
					hotTopic.forEach((x, i) => (htmlContent += genTopicSuggestionContent(x, i)))
				}

				const htmlEnd = `</div>`

				this.container.innerHTML = htmlStart + htmlContent + htmlEnd
				// 注册点击事件
				if (this.container.children.length) {
					const contentContainer = document.querySelector('.mention-suggestion-content-container')
					if (contentContainer) {
						;[...contentContainer.children].forEach((el) =>
							el.addEventListener('click', handleClick)
						)
					}
				}

				// 找到 mark 位置，方便定位
				const suggestionMark = document.querySelector('.topic-suggestion')
				if (suggestionMark) {
					const { x, y } = suggestionMark.getBoundingClientRect()
					// 21 是行高
					const container = document.querySelector('.topic-suggestion-container')
					if (container) {
						this.showContainer(x, y)
					}
				}
			}

			const communityStore = useCommunityStore()
			if (topicValue.length <= 2) {
				hotTopic = JSON.parse(JSON.stringify(communityStore.state.mentionList))
				displaySelect()
				clearTimeout(this.timer)
			} else {
				if (topicValue.length > 10) {
					clearTimeout(this.timer)
					this.hiddenContainer()
				} else {
					if (this.timer) {
						clearTimeout(this.timer)
					}
					this.timer = setTimeout(async () => {
						hotTopic = await fetchFocusMention({ keyword: topicValue.replace(triggerFlag, '') })
						displaySelect()
					}, 200)
				}
			}
			this.onClickOutside(this.container, () => {
				this.hiddenContainer()
			})
		} else {
			clearTimeout(this.timer)
			this.hiddenContainer()
		}
	}

	showContainer(x, y) {
		this.container.style.transform = `translate(${x}px, ${y + 21}px)`
		this.container.style.opacity = '1'
	}

	hiddenContainer() {
		this.container.style.transform = `translate(-9999px, -9999px)`
		this.container.style.opacity = `0`
	}

	destroy() {
		this.hiddenContainer()
		this.container.remove()
	}
}

export const createMentionPlugin = () => {
	let checkTopicLock = false // 是否输入过#
	let topicStartPos = 0 // # 开始位置
	// let editorView

	const initState = () => {
		checkTopicLock = false
		topicStartPos = 0
	}

	return new Plugin({
		key: createMentionPluginKey,
		state: {
			init: () => {
				return {
					topicViewDisplay: false,
					triggerFlagPos: 0
				}
			},
			apply() {
				const topicViewDisplay: boolean = checkTopicLock

				const triggerFlagPos = topicStartPos

				return { topicViewDisplay, triggerFlagPos, initState }
			}
		},
		props: {
			handleKeyDown(view, event) {
				const { state, dispatch } = view
				const { tr, selection } = state
				if (event.key === triggerFlag) {
					if (topicStartPos > -1) {
						tr.removeMark(topicStartPos, selection.from - 1, null)
					}
					initState()
					// 检测到 # 表示用户输入了 #
					topicStartPos = selection.from
					checkTopicLock = true
				} else if (event.key === ' ') {
					if (topicStartPos > -1) {
						tr.removeMark(topicStartPos, selection.from, null)
					}
					initState()
				} else if (event.key === 'ArrowLeft') {
					// 需要获取下一次光标左右的字符
					// 左字符
					const rightValue = view.state.doc.textBetween(selection.from - 1, selection.from)

					// 如果右边的字符是 # 表示已经越过标志符需要关闭触发操作
					if (rightValue === triggerFlag) {
						initState()
					}
					// 左箭头 需要减小 mark 范围
					tr.removeMark(selection.from - 1, selection.from, null)
				} else if (event.key === 'ArrowRight') {
					// 需要获取下一次光标左右的字符
					// 右字符
					const rightValue = view.state.doc.textBetween(selection.from - 1, selection.from)

					// 如果左边的字符是 # 表示已经越过标志符需要打开开关
					if (rightValue === triggerFlag) {
						topicStartPos = selection.from
						checkTopicLock = true
					}

					// 右箭头 需要增加 mark 范围
					tr.addMark(selection.from, selection.from + 1, state.schema.marks.topicMark.create())
				} else if (event.key === 'Backspace') {
					// 处理删除键
					// 需要获取下一次光标左右的字符
					// 左字符
					const rightValue = view.state.doc.textBetween(selection.from - 1, selection.from)
					if (checkTopicLock && rightValue === triggerFlag) {
						initState()
					}
				}
				// else if (event.key === ' ') {
				// 	// 输入空格表示当前话题输入结束
				// 	if (checkTopicLock) {
				// 		// 寻找当前 mark 的范围然后做替换
				// 		const ranges = findMarkRanges(state, 'topicMark')
				// 		if (ranges.length) {
				// 			const textValue = view.state.doc.textBetween(ranges[0].from, ranges[0].to, null)
				// 			const text = state.schema.text(textValue)
				// 			const topicNode = state.schema.nodes.topicNode.create({}, text)
				// 			tr.replaceWith(ranges[0].from, ranges[0].to, topicNode)
				// 			initState()
				// 		}
				// 	}
				// }
				else {
					if (checkTopicLock) {
						// 开始给用户输入的内容添加 mark 后续替换成话题元素
						tr.addMark(topicStartPos, selection.from, state.schema.marks.topicMark.create())
					}
				}

				dispatch(tr)

				return false
			},
			handleClick(view, pos) {
				// 点击的时候需要判断是否在当前触发标志之后
				if (checkTopicLock) {
					if (topicStartPos > pos) {
						// 点击位置在位置之前关闭开关
						initState()
					}
				}
			},
			handleDOMEvents: {
				blur: () => {
					// 在这里处理失去焦点的逻辑
					initState()
				},
				focus: () => {
					// 聚焦 需要处理前面规定范围内是否有 # 触发符
					// const {
					// 	selection: { $from, $to }
					// } = view.state
				}
			}
		},
		view: (view) => {
			return new topicSuggestionView(view)
		},
		appendTransaction: (trans, _oldState, newState) => {
			extraPluginState.newState = newState
		}
	})
}
