import { EditorState, Plugin } from 'prosemirror-state'
import { EditorView } from 'prosemirror-view'
import { schema } from '@/views/community/community-publish/components/prosemirror-editor/schema.ts'
import { DOMParser } from 'prosemirror-model'
import { keymap } from 'prosemirror-keymap'
import { baseKeymap } from 'prosemirror-commands'
import { history, redo, undo } from 'prosemirror-history'
import { createPlaceholderPlugin } from '@/views/community/community-publish/components/prosemirror-editor/plugins/create-placeholder-plugins.ts'
import { createTopicPlugin } from '@/views/community/community-publish/components/prosemirror-editor/plugins/create-topic-plugins.ts'
import { createMentionPlugin } from '@/views/community/community-publish/components/prosemirror-editor/plugins/create-mention-plugins.ts'
import bus from '@/utils/event-bus.ts'
import { IEventBusName } from '@/utils'
import {
	checkoutMaxCount,
	findNodeRanges
} from '@/views/community/community-publish/components/prosemirror-editor/plugins/common.ts'

let editorView: EditorView
let editorState: EditorState
let symbolListPos: any = []
export const initEditor = (config: { el: HTMLElement; placeholder: string }) => {
	const { el, placeholder } = config
	// 初始为空字符串
	const content = new window.DOMParser().parseFromString(``, 'text/html').body
	editorState = EditorState.create({
		doc: DOMParser.fromSchema(schema).parse(content),
		plugins: [
			keymap(baseKeymap),
			history(),
			keymap({ 'Mod-z': undo, 'Mod-y': redo }),
			createPlaceholderPlugin(placeholder),
			createTopicPlugin(),
			createMentionPlugin(),
			(() => {
				// 监听输入数量
				return new Plugin({
					// props: {
					// 	handleKeyDown(view) {
					// 		const listeners = subEventMap.get(EnumEventName.input)
					// 		if (listeners && listeners.length) {
					// 			listeners.forEach((x) => x(view.state.doc.textContent))
					// 		}
					// 	}
					// },
					appendTransaction: (_trans, _oldState, newState) => {
						const listeners = subEventMap.get(EnumEventName.input)
						if (listeners && listeners.length) {
							listeners.forEach((x) => x(newState.doc.textContent))
						}
						bus.emit(IEventBusName.updateEditorContent, newState.doc.textContent)
					}
				})
			})()
		]
	})

	editorView = new EditorView(el, { state: editorState })
}

export const getEditorView = () => {
	return editorView
}

export const emptyEditor = () => {
	if (editorView.pluginViews) {
		editorView.pluginViews.forEach((x) => {
			if (x.container) {
				x.container.remove()
			}
		})
	}

	editorView.dom.remove()
}

export const editorFocus = () => {
	editorView.focus()
}

export const insertTradeSymbolNode = (tradeItem: any) => {
	const { state, dispatch } = editorView
	// 检查是否已经插入了三个交易标的
	if (!checkoutMaxCount(state, 'tradeSymbolNode')) {
		return
	}
	const { selection, tr } = state
	const text = state.schema.text(tradeItem.text + ' ')
	const symbolNode = state.schema.nodes.tradeSymbolNode.create(
		{
			contractType: tradeItem.contractType,
			id: tradeItem.id
		},
		text
	)
	const { from } = selection
	symbolListPos.push({
		symbol: tradeItem.symbol,
		from,
		to: from + symbolNode.nodeSize
	})
	tr.insert(from, symbolNode)
	dispatch(tr)
}

export const insertTalkingPointNode = (talkPoint) => {
	const { state, dispatch } = editorView

	// 检查是否已经插入了三个交易标的
	if (!checkoutMaxCount(state, 'tradeSymbolNode')) {
		return
	}
	const { selection, tr } = state

	const text = state.schema.text(talkPoint)
	const symbolNode = state.schema.nodes.topicNode.create({}, text)
	const { from } = selection
	tr.insert(from, symbolNode)

	dispatch(tr)
}

export const deleteTradeSymbolNode = (id: string) => {
	const { state, dispatch } = editorView
	const { tr } = state

	const nodes = findNodeRanges(state, 'tradeSymbolNode')

	nodes.forEach((node) => {
		if (node.node.attrs.id === id) {
			console.log(node)
			tr.delete(node.from, node.to)
			dispatch(tr)
		}
	})
	symbolListPos = symbolListPos.filter((x) => x.id !== id)
}

export const serializationEditorContent = () => {
	let content = ''
	let specialNode: any
	let specialNodePos = 0

	const initCondition = () => {
		specialNode = null
		specialNodePos = 0
	}

	editorView.state.doc.descendants((node, pos) => {
		if (node.isText) {
			if (specialNode && specialNodePos) {
				// 判断是否在特殊节点内
				if (specialNodePos < pos && node.nodeSize + pos < specialNode.nodeSize + pos) {
					if (specialNode.type.name === 'tradeSymbolNode') {
						content += `[0f250d4882f9ebb9{${specialNode.attrs.contractType}|${specialNode.attrs.id}}]`
					} else if (specialNode.type.name === 'mentionNode') {
						content += `[25738CEBDAC49C49{${specialNode.attrs.nickName}|${specialNode.attrs.uid}}]`
					} else {
						content += `${node.textContent}`
					}
					initCondition()
				}
			} else {
				content += node.textContent
			}
		} else {
			if (
				node.type.name === 'topicNode' ||
				node.type.name === 'mentionNode' ||
				node.type.name === 'tradeSymbolNode'
			) {
				// 话题节点
				specialNode = node
				specialNodePos = pos
			} else {
				initCondition()
			}
		}

		if (node.type.name === 'paragraph' && pos > 0) {
			// 插入一个换行
			content += '\n'
		}
	})

	return content
}

const subEventMap = new Map()

export enum EnumEventName {
	input = 'INPUT'
}

export const subscribeEditorEvent = (name, listener) => {
	const eventMap = subEventMap.get(name)
	if (eventMap) {
		eventMap.push(listener)
	} else {
		subEventMap.set(name, [listener])
	}
}
