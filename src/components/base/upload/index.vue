<template>
	<div class="flex items-center justify-start">
		<n-upload
			:class="`w-[${width}px]`"
			ref="uploadRef"
			accept=".jpg, .jpeg, .png"
			:action="props.action"
			:default-upload="props.defaultUpload"
			:multiple="props.multiple"
			:show-remove-button="props.showRemove"
			:disabled="props.disabled"
			:directory-dnd="props.directoryDnd"
			:max="props.max"
			:show-file-list="false"
			:show-preview-button="false"
			v-bind="$attrs"
			@change="handleChange"
			@error="handleError"
			@finish="handleFinish"
			@remove="handleRemove">
			<div class="flex items-center justify-center relative" v-if="!customLayout">
				<n-spin :show="loading">
					<div
						class="w-[240px] h-[160px] px-14 gap-[10px] rounded-lg bg-background-secondary border-[1px] border-dashed border-border-strong">
						<div v-if="!maskImg" class="w-full h-full flex flex-col items-center justify-center">
							<base-icon
								v-if="theme.value === 'dark'"
								:size="48"
								name="my/my-identity-upload-icon"></base-icon>
							<base-icon v-else :size="48" name="my/my-identity-upload-icon-light"></base-icon>
							<div v-if="props.title" class="text-center text-style-small-400 text-link-default">
								{{ props.title }}
							</div>
						</div>
					</div>
					<img
						v-if="maskImg"
						:src="maskImg"
						alt=""
						class="h-[160px] absolute top-0 left-0 z-10 object-contain"
						:class="`w-[${width}px]`" />
				</n-spin>
				<base-icon
					v-if="showRemove && maskImg"
					class="rounded-full absolute top-[8px] right-[8px] cursor-pointer z-[999]"
					name="cross"
					:siez="30"
					@click.stop="removeImg"></base-icon>
			</div>
			<slot v-if="customLayout" name="customLayout"></slot>
		</n-upload>
		<slot></slot>
	</div>
</template>
<script setup lang="ts">
import BaseIcon from '../icon/index.vue'
import { UploadFileInfo, fileUpload } from '@/utils/upload'
import notice from '@/components/base/notice'
import { ref, inject, watch } from 'vue'
import { useThemeStore } from '@/store/modules/theme'
const theme = useThemeStore()
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const props = defineProps({
	title: {
		type: String,
		default: ''
	},
	data: {
		type: Object,
		default: {} as any
	},
	action: {
		type: String,
		default: ''
	},
	defaultUpload: {
		type: Boolean,
		default: false
	},
	multiple: {
		type: Boolean,
		default: false
	},
	showRemove: {
		type: Boolean,
		default: true
	},
	disabled: {
		type: Boolean,
		default: false
	},
	directoryDnd: {
		type: Boolean,
		default: false
	},
	max: {
		type: Number,
		default: 6
	},
	clear: {
		type: Boolean,
		default: false
	},
	customLayout: {
		type: Boolean,
		default: false
	},
	width: {
		type: Number,
		default: 240
	}
})
const maskImg = ref('')
const loading = ref(false)
const uploadRef = ref()
const emits = defineEmits(['change', 'error', 'finish', 'beforeUpload', 'remove'])
const handleChange = async (file: UploadFileInfo) => {
	loading.value = true
	if (file.file.file.size > 1024 * 1024 * 8) {
		notice.error(t('utils.txt13'))
		loading.value = false
		return false
	}
	try {
		maskImg.value = URL.createObjectURL(file.file.file)
		const uploadInfo = await fileUpload(file.file)
		loading.value = false
		emits('change', uploadInfo)
	} catch (error) {
		handleError(file)
		maskImg.value = ''
		notice.error(t('copy.txt475'))
	} finally {
		loading.value = false
	}
}
watch(
	() => props.clear,
	() => {
		maskImg.value = ''
		uploadRef.value.clear()
		// uploadRef.value.openOpenFileDialog()
		emits('change', {})
	}
)
const handleError = (file: UploadFileInfo, event?: ProgressEvent) => {
	emits('error', {
		file: file,
		el: event
	})
}
const handleFinish = (file: UploadFileInfo, event?: ProgressEvent) => {
	emits('finish', {
		file: file,
		el: event
	})
}
const handleRemove = (file: UploadFileInfo, fileList: Array<UploadFileInfo>) => {
	emits('finish', {
		file: file,
		fileList: fileList
	})
}
const removeImg = () => {
	maskImg.value = ''
	uploadRef.value.clear()
	// uploadRef.value.openOpenFileDialog()
	emits('change', {})
}
</script>
