import { nodes, marks } from 'prosemirror-schema-basic'
import { Schema } from 'prosemirror-model'

export const schema = new Schema({
	nodes: Object.assign({}, nodes, {
		topicNode: {
			content: 'inline+', // 内部为1个或者多个行内元素
			group: 'inline', // 分组为行内元素
			selectable: false, // 可否被区域选中
			inline: true, // 是否是行内元素
			defining: true, // 是否可以按格式复制
			atom: true, // 独立单元元素
			draggable: false, // 是否可拖拽
			toDOM: () => {
				return [
					'span',
					{
						class: 'text-style-body-2-700 text-link-default',
						contenteditable: false,
						'user-select': 'none',
						tabindex: -1
					},
					0
				]
			}
		},
		tradeSymbolNode: {
			attrs: {
				contractType: 0,
				id: 0
			},
			content: 'inline+', // 内部为1个或者多个行内元素
			group: 'inline', // 分组为行内元素
			selectable: false, // 可否被区域选中
			inline: true, // 是否是行内元素
			defining: true, // 是否可以按格式复制
			atom: true, // 独立单元元素
			draggable: false, // 是否可拖拽
			toDOM: () => {
				return [
					'span',
					{
						class: 'text-style-body-500 text-link-default',
						contenteditable: false,
						'user-select': 'none',
						tabindex: -1
					},
					0
				]
			}
		},
		mentionNode: {
			attrs: { uid: 0, nickName: '' },
			content: 'inline+', // 内部为1个或者多个行内元素
			group: 'inline', // 分组为行内元素
			selectable: false, // 可否被区域选中
			inline: true, // 是否是行内元素
			defining: true, // 是否可以按格式复制
			atom: true, // 独立单元元素
			draggable: false, // 是否可拖拽
			toDOM: (dom: any) => {
				return [
					'span',
					{
						class: 'text-style-body-2-700 text-link-default',
						contenteditable: false,
						'user-select': 'none',
						tabindex: -1,
						'data-uid': dom.attrs.uid
					},
					0
				]
			}
		}
	}) as any,
	marks: Object.assign({}, marks, {
		topicMark: {
			toDOM() {
				return ['span', { class: 'topic-suggestion' }, 0]
			}
		}
	}) as any
})
