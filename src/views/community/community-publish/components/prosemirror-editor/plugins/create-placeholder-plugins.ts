import { Plugin, PluginKey } from 'prosemirror-state'
import { Decoration, DecorationSet } from 'prosemirror-view'
import { EditorState } from 'prosemirror-state'
export const createPlaceholderPlugin = (placeholderText: string) => {
	return new Plugin({
		key: new PluginKey('Placeholder-Plugin'),
		props: {
			decorations: (state: EditorState) => {
				if (state.doc.textContent === '') {
					const decoration = Decoration.widget(0, () => {
						const placeholder = document.createElement('p')
						placeholder.textContent = placeholderText
						placeholder.className = 'text-style-body-400 text-text-tertiary editor-placeholder'
						return placeholder
					})
					return DecorationSet.create(state.doc, [decoration])
				}
				return DecorationSet.empty
			}
		}
	})
}
