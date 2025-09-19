import { Plugin, PluginKey } from 'prosemirror-state'
import { EditorView } from 'prosemirror-view'
import { EditorState } from 'prosemirror-state'
import { useCommunityStore } from '@/store/modules/community'
import { app } from '@/main.ts'

const createTopicPluginKey = new PluginKey('Topic-Plugin')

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

	return ranges
}

const triggerFlag = '#'

const genTopicSuggestionContent = (item, i) => {
	return `
				<div data-index="${i}" class="px-4 py-2 flex  hover:bg-background-tertiary items-center justify-between cursor-pointer">
					<div class="text-text-primary text-style-medium-400 flex-1 truncate">${item.name}</div>
					<div class="text-style-small-400 text-text-tertiary">${item.pageViewNum}</div>
					</div>`
}

class topicSuggestionView {
	container: HTMLElement
	view: EditorView
	timer
	constructor(view: EditorView) {
		this.container = document.createElement('div')
		this.container.className =
			'ph:hidden absolute inset-0 m-0 topic-suggestion-container visible w-[340px] h-[400px] left-0 top-0'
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
		const { topicViewDisplay, triggerFlagPos, initState } = createTopicPlugin().getState(state)

		if (topicViewDisplay) {
			const { selection, tr } = view.state
			const topicValue = view.state.doc.textBetween(triggerFlagPos, selection.from)

			let hotTopic = []

			const handleClick = (e) => {
				e.stopPropagation()
				e.preventDefault()
				const currentTarget = e.currentTarget

				const elIndex = Number(currentTarget.dataset.index)
				if (hotTopic.length && elIndex >= 0) {
					let textValue
					if (elIndex === 0) {
						// 点击第一个
						textValue = topicValue + ' '
					} else {
						textValue = '#' + hotTopic[elIndex].name + ' '
					}
					// 获取当前序号
					const ranges = findMarkRanges(extraPluginState.newState, 'topicMark')
					if (ranges.length) {
						const text = state.schema.text(textValue)
						if (!textValue.replace(triggerFlag, '').trim()) return
						const topicNode = state.schema.nodes.topicNode.create({}, text)
						tr.replaceWith(ranges[0]?.from, ranges[0]?.to, topicNode)
						view.dispatch(tr)
						initState()
						this.hiddenContainer()
					}
				}
			}
			const displaySelect = () => {
				const htmlStart =
					'<div class="rounded w-full h-full border suggestion-content-container border-solid bg-background-secondary border-border-strong  overflow-y-auto">'
				let htmlContent = ''
				// 添加第一个元素
				const $t = app.config.globalProperties.$t
				hotTopic.unshift({ name: topicValue, pageViewNum: $t('community.text47') })
				hotTopic.forEach((x, i) => (htmlContent += genTopicSuggestionContent(x, i)))
				const htmlEnd = `</div>`

				this.container.innerHTML = htmlStart + htmlContent + htmlEnd

				// 注册点击事件
				if (this.container.children.length) {
					const contentContainer = document.querySelector('.suggestion-content-container')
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
			if (topicValue.length < 3 && this.demoNum() < 5) {
				hotTopic = JSON.parse(JSON.stringify(communityStore.state.hotTalkingData))
				if (this.timer) {
					clearTimeout(this.timer)
				}
				displaySelect()
			} else {
				// 大于规定长度不识别
				if (topicValue.length >= 20) {
					clearTimeout(this.timer)
					this.hiddenContainer()
				} else if (this.demoNum() > 5) {
					// 如果话题超过5个，不显示话题下拉框
					clearTimeout(this.timer)
					this.hiddenContainer()
				} else {
					// 防抖500ms
					if (this.timer) {
						clearTimeout(this.timer)
					}
					this.timer = setTimeout(async () => {
						const params = topicValue.trim()
						hotTopic = await communityStore.searchTalkingPointData(params)
						displaySelect()
					}, 200)
				}
			}

			this.onClickOutside(this.container, () => {
				this.hiddenContainer()
			})
		} else {
			this.hiddenContainer()
		}
	}
	demoNum() {
		// editorRef
		const deom = document.querySelector('.editor')
		if (deom) {
			// 获取 .ProseMirror 元素
			const proseMirror = deom.querySelector('.ProseMirror')
			if (proseMirror) {
				// 获取所有 <p> 标签
				const pElements = proseMirror.querySelectorAll('p')

				let spanCount = 0

				pElements.forEach((p) => {
					// 获取每个 <p> 中的所有 <span>
					const spans = p.querySelectorAll('span')
					spanCount += spans.length
				})
				return spanCount
			} else {
				return 0
			}
		} else {
			return 0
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

const extraPluginState: { newState: EditorState | null } = {
	newState: null
}

export const createTopicPlugin = () => {
	let checkTopicLock = false // 是否输入过#
	let topicStartPos = 0 // # 开始位置

	const initState = () => {
		checkTopicLock = false
		topicStartPos = 0
	}

	return new Plugin({
		key: createTopicPluginKey,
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
					// 检测到 # 表示用户输入了 #
					topicStartPos = selection.from
					checkTopicLock = true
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
				} else if (event.key === ' ') {
					// 输入空格表示当前话题输入结束
					if (checkTopicLock) {
						const currentText = view.state.doc.textBetween(topicStartPos, selection.from, null)
						if (currentText.replace('#', '').trim() === '') {
							// 额外处理不输入内容然后空格输入内容的情况
							initState()
						} else {
							// 寻找当前 mark 的范围然后做替换
							const ranges = findMarkRanges(extraPluginState.newState, 'topicMark')
							if (ranges.length) {
								const textValue = view.state.doc.textBetween(ranges[0].from, ranges[0].to, null)
								if (!textValue.trim()) return
								const lastIndex = textValue.lastIndexOf(triggerFlag)
								const lastTopicText = textValue.slice(lastIndex)
								const text = state.schema.text(lastTopicText + ' ')
								const topicNode = state.schema.nodes.topicNode.create({}, text)
								tr.replaceWith(ranges[0]?.from + lastIndex, ranges[0]?.to, topicNode)
								initState()
							}
						}
					}
				} else if (event.key === 'Backspace') {
					// 处理删除键
					// 需要获取下一次光标左右的字符
					// 左字符
					const rightValue = view.state.doc.textBetween(selection.from - 1, selection.from)
					if (checkTopicLock && rightValue === triggerFlag) {
						initState()
					}
				} else {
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
					// const { selection } = view.state
					// initState()
					// console.log(selection)
				},
				focus: (view) => {
					// 聚焦 需要处理前面规定范围内是否有 # 触发符
					const {
						selection: { from }
					} = view.state
					console.log(from)
				}
			}
		},
		view: (view) => {
			return new topicSuggestionView(view)
		},
		appendTransaction: (trans, _oldState, newState) => {
			// 使用新状态回复选择对象
			extraPluginState.newState = newState
		}
	})
}
