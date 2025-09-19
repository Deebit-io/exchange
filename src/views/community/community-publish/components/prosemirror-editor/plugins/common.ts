import { EditorState } from 'prosemirror-state'

export const checkoutMaxCount = (state: EditorState, nodeName) => {
	let count = 0
	state.doc.descendants((node) => {
		console.log(node.type.name)
		if (node.type.name === nodeName) {
			count += 1
		}
	})

	// 不超过三个
	return count <= 3
}

export const findNodeRanges = (state: EditorState, name: string) => {
	const ranges = []

	state.doc.descendants((node, pos) => {
		if (node.type.name === name) {
			ranges.push({ from: pos, to: pos + node.nodeSize, node })
		}
	})
	return ranges
}
