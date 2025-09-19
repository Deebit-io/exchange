<script setup lang="ts">
import { message } from '@/utils/customNavieComponent.ts'
import { reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import BaseIcon from 'base/icon/index.vue'
import { VueCropper } from 'vue-cropper'
import { fileUploadStream } from '@/utils/upload.ts'
import UploadLoadingIcon from '@/assets/img/community/uoload-loading-icon.png'
import 'vue-cropper/dist/index.css'
const avatarImgTypes = ['image/jpeg', 'image/png', 'image/jpg']

const { t } = useI18n()
const cropper = ref()
const emits = defineEmits(['update:selectImg'])

const state = reactive({
	selectImgUrl: '',
	scale: 0,
	maxScale: 500,
	minScale: 0,
	uploading: false
})

const option = reactive({
	img: '',
	size: 1,
	full: false,
	outputType: 'png',
	canMove: true,
	fixedBox: false,
	original: false,
	canMoveBox: true,
	autoCrop: true,
	// 只有自动截图开启 宽度高度才生效
	autoCropWidth: 150,
	autoCropHeight: 150,
	centerBox: true,
	high: true,
	fixed: true,
	fixedNumber: [1, 1]
})

const handleFileSelect = (e: InputEvent) => {
	if (e.target) {
		const file = e.target.files[0]
		if (file && avatarImgTypes.includes(file.type)) {
			option.img = URL.createObjectURL(e.target.files[0])
			emits('update:selectImg', option.img)
		} else {
			message.error(t('my.text291'))
		}
	}
}

const realTime = () => {}

const imgLoad = () => {
	console.log(cropper.value.scale)
}

const cropMoving = () => {}

let res = 0
const handleSliderChange = (e: number) => {
	state.scale = e
	cropper.value.changeScale(state.scale - res)
	res = e
}

const handleCutImg = () => {
	state.uploading = true
	return new Promise((res, rej) => {
		cropper.value.getCropBlob(async (data) => {
			const typesArr = data.type.split('/')
			if (typesArr.length > 1) {
				const avatarFile = new File([data], `cut.${typesArr[typesArr.length - 1]}`, {
					type: data.type,
					lastModified: Date.now()
				})

				const url = await fileUploadStream(avatarFile, 'user')
				state.uploading = false
				res(url)
			} else {
				rej('get file type error.')
			}
		})
	})
}

defineExpose({
	handleCutImg,
	option
})
</script>

<template>
	<n-spin class="w-full" :size="40" :show="state.uploading">
		<template #icon>
			<div>
				<img :src="UploadLoadingIcon" class="w-10 h-10" alt="" />
			</div>
		</template>

		<div class="flex-wrap flex">
			<div
				class="relative border overflow-hidden flex-wrap justify-center flex bg-background-secondary border-dashed border-border-strong rounded h-[200px] w-full">
				<template v-if="!option.img">
					<div class="flex w-full h-full flex-col justify-center items-center">
						<div class="w-full flex justify-center">
							<base-icon
								:size="48"
								class="text-text-disabled"
								name="my/upload-avatar-icon"></base-icon>
						</div>
						<div class="text-style-body-500 mt-1 text-text-primary">{{ t('my.text292') }}</div>
						<div class="text-style-small-400 mt-1 px-4 text-text-tertiary">
							{{ t('my.text291') }}
						</div>
					</div>

					<input
						type="file"
						@change="handleFileSelect"
						:accept="avatarImgTypes.join()"
						class="opacity-0 cursor-pointer top-0 left-0 absolute z-10 w-full h-full" />
				</template>
				<template v-else>
					<vue-cropper
						class="custom-avatar-cropper"
						ref="cropper"
						:img="option.img"
						:output-size="option.size"
						:output-type="option.outputType"
						:info="true"
						:full="option.full"
						:fixed="option.fixed"
						:fixed-number="option.fixedNumber"
						:can-move="option.canMove"
						:can-move-box="option.canMoveBox"
						:fixed-box="option.fixedBox"
						:original="option.original"
						:auto-crop="option.autoCrop"
						:auto-crop-width="option.autoCropWidth"
						:auto-crop-height="option.autoCropHeight"
						:center-box="option.centerBox"
						@real-time="realTime"
						:high="option.high"
						@img-load="imgLoad"
						mode="contain"
						:max-img-size="option.max"
						@crop-moving="cropMoving"></vue-cropper>
				</template>
			</div>
			<div class="w-full mt-5" v-if="option.img">
				<n-slider
					:value="state.scale"
					:step="1"
					:min="0"
					:max="state.maxScale"
					:tooltip="false"
					@update:value="handleSliderChange">
					<template #thumb>
						<base-icon name="slider" :size="12"></base-icon>
					</template>
				</n-slider>
			</div>
		</div>
	</n-spin>
</template>

<style scoped lang="scss">
:deep(.custom-avatar-cropper) {
	.cropper-view-box {
		outline-color: var(--color-function-brand) !important;
	}

	.crop-point {
		background-color: var(--color-function-brand) !important;
	}

	.point2 {
		top: -4px !important;
	}
}
</style>
