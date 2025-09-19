<script setup lang="ts">
import { onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import {
	editorFocus,
	getEditorView,
	initEditor,
	insertTradeSymbolNode,
	serializationEditorContent,
	emptyEditor,
	insertTalkingPointNode,
	subscribeEditorEvent,
	EnumEventName
} from '@/views/community/community-publish/components/prosemirror-editor/editor.ts'
import bus from '@/utils/event-bus.ts'
import { IEventBusName } from '@/utils'
import { useCommunityStore } from '@/store/modules/community'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/store/modules/app/myPagesStore.ts'

const { t } = useI18n()

const editorRef = ref()
const communityStore = useCommunityStore()
const appStore = useAppStore()
const emits = defineEmits(['update:input'])

const emptyProsemirrorEditor = () => {
	state.currentContentLength = 0
	emptyEditor()
	initEditor({
		el: editorRef.value,
		placeholder: t('community.text40')
	})
}

const state = reactive({
	editorView: {},
	currentContentLength: 0,
	maxLength: 4000
})

defineExpose({
	insertTradeSymbolNode,
	getEditorView,
	serializationEditorContent,
	emptyProsemirrorEditor,
	insertTalkingPointNode
})

watch(
	() => appStore.globalLan,
	() => {
		emptyProsemirrorEditor()
	}
)

onMounted(() => {
	bus.on(IEventBusName.loadedI18NLang, () => {})

	communityStore.initEditorPluginData()

	setTimeout(() => {
		initEditor({
			el: editorRef.value,
			placeholder: t('community.text40')
		})
		subscribeEditorEvent(EnumEventName.input, (text) => {
			const inputTxt = text.slice(0, state.maxLength - 1)
			emits('update:input', inputTxt)
		})
	}, 200)

	bus.on(IEventBusName.updateEditorContent, (content) => {
		if (content.length >= state.maxLength) {
			state.currentContentLength = state.maxLength
		} else {
			state.currentContentLength = content.length
		}
	})
})

const handleFocusEditor = () => {
	editorFocus()
}

onUnmounted(() => {
	emptyProsemirrorEditor()
})
</script>

<template>
	<div
		class="min-h-[100px] max-w-[470px] w-full text-style-body-2-400 text-text-primary editor"
		@click="handleFocusEditor"
		ref="editorRef"></div>
	<div class="text-right text-text-tertiary text-style-medium-400">
		<span :class="state.currentContentLength > state.maxLength && 'p-1 text-text-error'">
			<template v-if="state.currentContentLength > state.maxLength">
				-{{ state.currentContentLength - state.maxLength }}
			</template>
			<template v-else>{{ state.currentContentLength }}</template>
		</span>
		/(10-4000)
	</div>
</template>

<style lang="scss">
.ProseMirror {
	width: 100%;
	border: none;
	outline: none;
	position: relative;

	img {
		display: inline !important;
		border: none !important;
		margin: 0 !important;
		max-width: 100%;
		height: 100%;
	}

	.editor-placeholder {
		position: absolute;
		top: 0;
		left: 0;
	}
}
</style>
