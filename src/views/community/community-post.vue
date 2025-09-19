<script lang="ts" setup>
import BaseButton from '@/components/base/button/index.vue'
import { onMounted, reactive, ref, watch } from 'vue'
import { fileUploadStream } from '@/utils/upload.ts'
import { IPublishPostMediaEnum } from '@/enums'
import {
	communityPostDetail,
	communityPublishPostItemAdd,
	communityPublishPostItemUpdate
} from '@/api/comunity.ts'
import { message } from '@/utils/customNavieComponent.ts'
import BaseIcon from '@/components/base/icon/index.vue'
import { useCommunityStore } from '@/store/modules/community'
import { useUserStore } from '@/store/modules/user'
import UploadLoadingIcon from '@/assets/img/community/uoload-loading-icon.png'
import PlaceholderAvatar from '@/assets/icon/header/trader-placeholder-avatar-icon.svg'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const picUploadRef = ref()
const videoUploadRef = ref()
const communityStore = useCommunityStore()
const userStore = useUserStore()
const state = reactive({
	postInfo: {
		topicContent: '',
		coverInfo: {},
		topicTitle: '',
		videoList: [],
		type: 'PIC'
	},
	originFileList: [] as any,
	selectErrorFlag: false,
	uploadFileList: [],
	hasChangeFileListFlag: false,
	postItemErrorFlag: false,
	postingFlag: false,
	currentRate: 0,
	editPostDetailInfo: {},
	loadingShow: false
})
const imagesTypeArr = ['image/gif', 'image/jpeg', 'image/png', 'image/jpg']

const limitImgSize = 30 * 1024 * 1024 // 图片限制30MB
const limitVideoSize = 100 * 1024 * 1024 // 视频限制100MB

const videoTypesArr = ['video/mp4', 'video/MOV']
let startNum = 1
const postVal = ref('')
const bizType = 'topics'

const emits = defineEmits(['update:postSuccess'])

const handleConfirmSubmit = async () => {
	// const res = await communityPublishPostItemAdd({
	// 	type: 'PIC',
	// 	topicContent: state.topicContent
	// })

	await handlePostItem()
}

const handlePublishPostItem = async (data: any) => {
	// 处理参数
	for (const [key, value] of Object.entries(data)) {
		if (typeof value === 'object') {
			data[key] = JSON.stringify(value)
		}
	}

	if (communityStore.getEditPost()) {
		// 编辑
		await communityPublishPostItemUpdate({
			...data,
			id: state.editPostDetailInfo.id
		})
	} else {
		await communityPublishPostItemAdd(data)
	}

	state.loadingShow = false
	message.success(t(`community.text16`))
	handleClearPublishSuccess()
	emits('update:postSuccess')
}

const handleClearPublishSuccess = () => {
	state.postInfo = {
		topicContent: '',
		topicTitle: '',
		coverInfo: {},
		videoList: [],
		type: 'PIC'
	}
	state.originFileList = []
	state.uploadFileList = []
	picUploadRef.value.value = ''
	videoUploadRef.value.value = ''
}

const handlePostItem = async () => {
	if (state.postInfo.topicTitle.length < 3 || state.postInfo.topicTitle.length > 100) {
		message.error(t(`community.text18`))
		return
	}

	if (state.postInfo.topicContent.length < 10 || state.postInfo.topicContent.length > 4000) {
		message.error(t(`community.text30`))
		return
	}

	state.postingFlag = true
	state.loadingShow = true

	const mediaUrlArr = []
	// 判断是不是修改过文件
	if (state.hasChangeFileListFlag) {
		// 判断是不是单独一个视频
		if (
			state.uploadFileList.length === 1 &&
			videoTypesArr.includes(state.uploadFileList[0]?.file.type)
		) {
			// 先上传封面
			state.postInfo.coverInfo = await handleGenVideoPoster()

			const url = await fileUploadStream(state.uploadFileList[0]?.file, bizType)
			state.postInfo.videoList.push({
				sortNum: 1,
				fileType: IPublishPostMediaEnum.video,
				fileUrl: url,
				width: state.postInfo.coverInfo.width,
				height: state.postInfo.coverInfo.height
			})

			state.postInfo.type = IPublishPostMediaEnum.video
			mediaUrlArr.push(url)
		} else {
			for (const file of state.uploadFileList) {
				if (file.file.size) {
					const url = await fileUploadStream(file.file, bizType)
					mediaUrlArr.push(url)
					state.currentRate = (mediaUrlArr.length / state.uploadFileList.length) * 100
				} else {
					mediaUrlArr.push(file.url)
				}
			}
			state.postInfo.type = IPublishPostMediaEnum.pic
			// 获取每张图片的宽高
			state.postInfo.picList = await Promise.all(
				mediaUrlArr.map((urlStr, i) => {
					return new Promise((res, rej) => {
						const img = new Image()

						img.addEventListener('load', () => {
							res({
								sortNum: i + 1,
								fileType: IPublishPostMediaEnum.pic,
								fileUrl: urlStr,
								width: img.width,
								height: img.height
							})
						})

						img.addEventListener('error', (err) => rej(err))

						img.src = urlStr
					})
				})
			)
		}
	}

	if (state.postingFlag) {
		state.currentRate = 100
		await handlePublishPostItem(state.postInfo)
		state.postingFlag = false
	} else {
		state.currentRate = 0
	}
}

const handleGenVideoPoster = () => {
	return new Promise((res) => {
		const video = document.createElement('video')
		video.style.position = 'absolute'
		video.style.top = '-10000px'
		video.style.left = '-10000px'

		video.addEventListener('loadeddata', function () {
			video.currentTime = 0.1
			video.addEventListener('seeked', function () {
				const canvas = document.createElement('canvas')
				const context: any = canvas.getContext('2d')
				const rect = video.getBoundingClientRect()
				const dpr = window.devicePixelRatio || 1

				const [posterWidth, posterHeight] = [rect.width * dpr, rect.height * dpr]
				canvas.height = posterHeight
				canvas.width = posterWidth
				canvas.style.height = posterHeight + 'px'
				canvas.style.width = posterWidth + 'px'
				context.drawImage(video, 0, 0, rect.width * dpr, rect.height * dpr)
				const fileType = 'image/jpeg'
				const fdf = canvas.toDataURL('image/jpeg')
				canvas.toBlob(async (blob) => {
					if (state.originFileList[0]?.file.name) {
						const nameArr = state.originFileList[0]?.file.name.split('.')
						if (nameArr.length) {
							nameArr.pop()
							const file = new File([fdf], `${nameArr.join('')}.png`, {
								type: fileType,
								lastModified: new Date().getTime()
							})

							URL.createObjectURL(file)

							const fileUrl = await fileUploadStream(file, bizType)

							const coverInfo = {
								fileUrl,
								fileType: IPublishPostMediaEnum.pic,
								width: posterWidth,
								height: posterHeight
							}
							res(coverInfo)
						} else {
							throw new Error('Generate video poster error, Please check video name.')
						}
					}
					document.body.removeChild(video)
				})
			})
		})

		document.body.appendChild(video)
		video.src = state.uploadFileList[0]?.url
		video.load()
	})
}

const genIndexNum = () => {
	return (startNum += 1)
}

const handleUploadErrorFile = () => {
	message.error(t(`community.text19`))
	picUploadRef.value.value = ''
	videoUploadRef.value.value = ''
}

const handleFileSelect = (e: any) => {
	if (state.originFileList.length + e.target.files.length > 9) {
		handleUploadErrorFile()
	} else {
		if (e.target.files.length === 1) {
			// 判断当前有且只有一个视频
			if (
				videoTypesArr.includes(e.target.files[0].type) &&
				e.target.files[0].size <= limitVideoSize &&
				!state.originFileList.length
			) {
				// 判断视频的大小时长
				const video = document.createElement('video')
				video.preload = 'metadata'

				video.src = URL.createObjectURL(e.target.files[0])
				video.onloadedmetadata = () => {
					window.URL.revokeObjectURL(video.src)
					if (video.duration > 310) {
						handleUploadErrorFile()
					} else {
						state.originFileList.push({ idx: genIndexNum(), file: e.target.files[0] })
						state.uploadFileList = state.originFileList.map((x: any) => ({
							...x,
							url: x?.url || URL.createObjectURL(x?.file)
						}))
						handleClearFileInputValue()
					}
				}
				return
			}
			// if (
			// 	videoTypesArr.includes(e.target.files[0].type) &&
			// 	e.target.files[0].size <= limitVideoSize &&
			// 	!state.originFileList.length
			// ) {
			// 	const file = e.target.files[0]
			// 	// if (!videoTypesArr.includes(file.type)) {
			// 	// 	// console.log('不支持的视频格式');
			// 	// 	handleUploadErrorFile()
			// 	// 	return
			// 	// }

			// 	if (file.size > limitVideoSize) {
			// 		// console.log('视频文件大小不能超过100MB')
			// 		handleUploadErrorFile()
			// 		return
			// 	}

			// 	// if (state.originFileList.length) {
			// 	// 	console.log('只能上传一个视频');
			// 	// 	handleUploadErrorFile()
			// 	// 	return
			// 	// }

			// 	// 通过验证，添加文件
			// 	state.originFileList.push({ idx: genIndexNum(), file })
			// 	state.uploadFileList = state.originFileList.map((x: any) => ({
			// 		...x,
			// 		url: x?.url || URL.createObjectURL(x?.file)
			// 	}))
			// 	handleClearFileInputValue()
			// } else {
			// 	handleUploadErrorFile()
			// }
			// 判断是否是选择单独一张图片并且判断小于 30 mb
			if (
				imagesTypeArr.includes(e.target.files[0]?.type) &&
				e.target.files[0]?.size <= limitImgSize
			) {
				state.originFileList.push({ idx: genIndexNum(), file: e.target.files[0] })
				state.uploadFileList = state.originFileList.map((x: any) => ({
					...x,
					url: x?.url || URL.createObjectURL(x?.file)
				}))
				handleClearFileInputValue()
				return
			} else {
				handleUploadErrorFile()
			}
		}

		// 判断此次是否同时选择了视频和图片
		// 判断每一个都是图片类型并且判断小于 30 mb
		const selectFilesArr = [...e.target.files].map((file: any) => ({ idx: genIndexNum(), file }))
		if (
			selectFilesArr.every(
				(x: any) => imagesTypeArr.includes(x?.file.type) && x?.file.size <= limitImgSize
			)
		) {
			state.originFileList = [...state.originFileList, ...selectFilesArr]
			state.uploadFileList = state.originFileList.map((x: any) => ({
				...x,
				url: x?.url || URL.createObjectURL(x?.file)
			}))
			handleClearFileInputValue()
			return
		} else {
			handleUploadErrorFile()
		}
	}

	// 判断是否同时选择了视频和图片
	if (e.target.files.length > 1) {
		// 判断每一个都是图片类型
		if (state.originFileList.every((x: any) => imagesTypeArr.includes(x?.file.type))) {
			state.uploadFileList = state.originFileList.map((x: any) => ({
				...x,
				url: x?.url || URL.createObjectURL(x?.file)
			}))
			handleClearFileInputValue()
		} else {
			handleUploadErrorFile()
		}
	}
}

const handleClearFileInputValue = () => {
	if (picUploadRef.value) {
		state.hasChangeFileListFlag = true
		// 删除后清除已经选择的文件
		picUploadRef.value.value = ''
	}
}

const handleDelPostPic = (e: any) => {
	state.uploadFileList = state.uploadFileList.filter((x: any) => x.idx !== e.idx)
	state.originFileList = state.originFileList.filter((x: any) => x.idx !== e.idx)
	handleClearFileInputValue()
}

const handleEditFileType = (file: any) => {
	const fileUrlSplitArr = file?.fileUrl.split('.')
	const fileSuffix = fileUrlSplitArr[fileUrlSplitArr.length - 1]
	if (file.fileType === IPublishPostMediaEnum.pic) {
		// 图片类型
		return 'image/' + fileSuffix
	} else {
		return 'video/' + fileSuffix
	}
}

const fetchData = async (item) => {
	const body = await communityPostDetail({ topicNo: item.topicNo })
	if (body) {
		// 保留下原始详情
		state.editPostDetailInfo = JSON.parse(JSON.stringify(body))

		state.postInfo = {
			...body
		}
		if (body.picList?.length || body.videoList?.length) {
			if (body.type === IPublishPostMediaEnum.pic) {
				state.uploadFileList = body?.picList?.map((file: any) => ({
					idx: genIndexNum(),
					file: {
						size: 0,
						type: handleEditFileType(file)
					},
					url: file?.fileUrl
				}))
			} else {
				state.uploadFileList = body?.videoList?.map((file: any) => ({
					idx: genIndexNum(),
					file: {
						size: 0,
						type: handleEditFileType(file)
					},
					url: file?.fileUrl
				}))
			}

			state.originFileList = JSON.parse(JSON.stringify(state.uploadFileList))
		}
	}
}

onMounted(() => {
	if (communityStore.getEditPost()) {
		// 编辑功能
		fetchData(communityStore.getEditPost())
	}
})
</script>
<template>
	<div class="px-6 py-4 flex border-x border-border-gutter">
		<div>
			<img
				:src="
					userStore.traderInfo.profilePictureUrl
						? userStore.traderInfo.profilePictureUrl
						: PlaceholderAvatar
				"
				alt=""
				class="h-10 w-10 rounded-[100%]" />
		</div>
		<div class="ml-2 flex-1">
			<!--      本段代码由sager贡献-->
			<div class="w-ull border-0 border-b border-border-gutter pb-2">
				<n-input
					maxlength="100"
					minlength="3"
					:placeholderStyle="{ color: 'pink' }"
					v-model:value="state.postInfo.topicTitle"
					class="w-full post-item-input text-style-h-5-400 text-text-primary !bg-transparent outline-none focus-visible:border-0"
					type="textarea"
					:placeholder="t(`community.text18`)"
					size="small"
					:autosize="{
						minRows: 1
					}" />
			</div>

			<div class="w-ull border-0 border-b border-border-gutter pb-2">
				<n-input
					maxlength="4000"
					v-model:value="state.postInfo.topicContent"
					class="w-full post-item-input placeholder:text-pink-500 !bg-transparent text-style-body-400 text-text-primary outline-none focus-visible:border-0"
					type="textarea"
					:placeholder="t(`community.text20`)"
					size="small"
					show-count
					:autosize="{
						minRows: 3
					}" />
			</div>
			<template v-if="imagesTypeArr.includes(state.originFileList[0]?.file.type)">
				<n-spin
					class="w-full"
					:size="40"
					:show="state.loadingShow"
					v-if="state.uploadFileList.length === 1">
					<template #icon>
						<div>
							<img :src="UploadLoadingIcon" class="w-10 h-10" alt="" />
						</div>
					</template>
					<div class="relative mt-2">
						<img
							class="object-cover rounded-lg h-[248px] border border-background-tertiary"
							:src="state.uploadFileList[0].url"
							alt="" />

						<div
							@click="handleDelPostPic(state.uploadFileList[0])"
							class="absolute p-[5px] top-[12px] right-[13px]">
							<base-icon
								class="text-text-primary"
								name="community/confirm-del-icon"
								:size="20"></base-icon>
						</div>
					</div>
				</n-spin>
				<div class="flex mt-2" v-if="state.uploadFileList.length === 2">
					<n-spin class="flex-1" :size="40" :show="state.loadingShow">
						<template #icon>
							<div>
								<img :src="UploadLoadingIcon" class="w-10 h-10" alt="" />
							</div>
						</template>
						<div
							class="overflow-hidden relative mr-[2px] rounded-lg border border-background-tertiary">
							<img
								class="object-contain w-full h-[248px]"
								:src="state.uploadFileList[0].url"
								alt="" />
							<div
								@click="handleDelPostPic(state.uploadFileList[0])"
								class="absolute p-[5px] top-[12px] right-[13px]">
								<base-icon
									class="text-text-primary"
									name="community/confirm-del-icon"
									:size="20"></base-icon>
							</div>
						</div>
					</n-spin>
					<n-spin class="flex-1" :size="40" :show="state.loadingShow">
						<template #icon>
							<div>
								<img :src="UploadLoadingIcon" class="w-10 h-10" alt="" />
							</div>
						</template>
						<div
							class="overflow-hidden relative mr-[2px] rounded-lg border border-background-tertiary">
							<img
								class="object-contain w-full h-[248px]"
								:src="state.uploadFileList[1].url"
								alt="" />
							<div
								@click="handleDelPostPic(state.uploadFileList[1])"
								class="absolute p-[5px] top-[12px] right-[13px]">
								<base-icon
									class="text-text-primary"
									name="community/confirm-del-icon"
									:size="20"></base-icon>
							</div>
						</div>
					</n-spin>
				</div>
				<div class="flex mt-2" v-if="state.uploadFileList.length === 3">
					<n-spin class="flex-1" :size="40" :show="state.loadingShow">
						<template #icon>
							<div>
								<img :src="UploadLoadingIcon" class="w-10 h-10" alt="" />
							</div>
						</template>
						<div class="mr-[2px] overflow-hidden relative">
							<img
								class="object-contain rounded-lg w-full h-[248px] border border-background-tertiary"
								:src="state.uploadFileList[0].url"
								alt="" />
							<div
								@click="handleDelPostPic(state.uploadFileList[0])"
								class="absolute p-[5px] top-[12px] right-[13px]">
								<base-icon
									class="text-text-primary"
									name="community/confirm-del-icon"
									:size="20"></base-icon>
							</div>
						</div>
					</n-spin>
					<div class="flex-1 h-[248px]">
						<n-spin class="flex-1" :size="40" :show="state.loadingShow">
							<template #icon>
								<div>
									<img :src="UploadLoadingIcon" class="w-10 h-10" alt="" />
								</div>
							</template>
							<div
								class="overflow-hidden relative rounded-lg w-full border border-background-tertiary">
								<img
									class="object-contain h-[123px] w-full"
									:src="state.uploadFileList[1].url"
									alt="" />
								<div
									@click="handleDelPostPic(state.uploadFileList[1])"
									class="absolute p-[5px] top-[12px] right-[13px]">
									<base-icon
										class="text-text-primary"
										name="community/confirm-del-icon"
										:size="20"></base-icon>
								</div>
							</div>
						</n-spin>
						<n-spin class="flex-1" :size="40" :show="state.loadingShow">
							<template #icon>
								<div>
									<img :src="UploadLoadingIcon" class="w-10 h-10" alt="" />
								</div>
							</template>
							<div
								class="mt-[2px] relative overflow-hidden rounded-lg w-full border border-background-tertiary">
								<img
									class="object-contain h-[123px] w-full"
									:src="state.uploadFileList[2].url"
									alt="" />
								<div
									@click="handleDelPostPic(state.uploadFileList[2])"
									class="absolute p-[5px] top-[12px] right-[13px]">
									<base-icon
										class="text-text-primary"
										name="community/confirm-del-icon"
										:size="20"></base-icon>
								</div>
							</div>
						</n-spin>
					</div>
				</div>
				<div class="flex flex-wrap mt-2" v-if="state.uploadFileList.length > 3">
					<div
						class="w-[calc(50%-2px)] mb-[2px] mr-[2px]"
						:key="i"
						v-for="(item, i) in state.uploadFileList">
						<n-spin class="w-full h-full" :size="40" :show="state.loadingShow">
							<template #icon>
								<div>
									<img :src="UploadLoadingIcon" class="w-10 h-10" alt="" />
								</div>
							</template>
							<div
								class="flex-1 relative flex justify-center overflow-hidden w-full rounded-lg border border-background-tertiary">
								<img class="object-contain h-[123px]" :src="item.url" alt="" />
								<div
									@click="handleDelPostPic(item)"
									class="absolute p-[5px] top-[12px] right-[13px]">
									<base-icon
										class="text-text-primary"
										name="community/confirm-del-icon"
										:size="20"></base-icon>
								</div>
							</div>
						</n-spin>
					</div>
				</div>
			</template>
			<template v-else>
				<n-spin
					v-if="state.uploadFileList.length === 1"
					class="w-full"
					:size="40"
					:show="state.loadingShow">
					<div class="relative">
						<video
							muted
							autoplay
							class="w-full object-cover rounded-lg h-[248px] border border-background-tertiary"
							:src="state.uploadFileList[0].url"
							alt="" />
						<div
							@click="handleDelPostPic(state.uploadFileList[0])"
							class="absolute p-[5px] top-[12px] right-[13px]">
							<base-icon
								class="text-text-primary"
								name="community/confirm-del-icon"
								:size="20"></base-icon>
						</div>
					</div>
				</n-spin>
			</template>
			<div class="flex mt-2 justify-between items-center">
				<div class="flex">
					<div class="w-5 h-5 relative">
						<input
							type="file"
							multiple="multiple"
							:accept="imagesTypeArr.join()"
							ref="picUploadRef"
							@input="handleFileSelect"
							:style="{ fontSize: '0px' }"
							class="cursor-pointer opacity-0 w-5 h-5 absolute top-0 left-0" />
						<img
							src="@/assets/img/community/phone.svg"
							alt=""
							class="h-5 w-5 mr-4 cursor-pointer hover:bg-function-brand-light1-background rounded-full" />
					</div>
					<div class="w-5 h-5 relative">
						<input
							:accept="videoTypesArr.join()"
							ref="videoUploadRef"
							@input="handleFileSelect"
							type="file"
							:style="{ fontSize: '0px' }"
							class="opacity-0 w-5 cursor-pointer h-5 absolute top-0 left-0" />
						<img
							src="@/assets/img/community/audio.svg"
							alt=""
							class="h-5 w-5 mr-4 cursor-pointer hover:bg-function-brand-light1-background rounded-full" />
					</div>
					<!--					<img-->
					<!--						src="@/assets/img/community/emotion.svg"-->
					<!--						alt=""-->
					<!--						class="h-5 w-5 mr-4 cursor-pointer hover:bg-function-brand-light1-background rounded-full" />-->
				</div>
				<div>
					<base-button
						@click="handleConfirmSubmit"
						size="small"
						class="w-[60px] h-6 text-style-small-500"
						:class="postVal ? '!bg-function-brand !text-text-inverse-primary' : ''">
						{{ t(`community.text21`) }}
					</base-button>
				</div>
			</div>
			<!--			<div class="flex items-center mt-2" v-if="state.topicContent">-->
			<!--				<img src="@/assets/img/community/post-time.svg" alt="" class="h-4 w-4" />-->
			<!--				<span class="ml-1 text-text-tertiary text-style-small-400">-->
			<!--					将于 2025年4月8日周二 下午6:47 发布-->
			<!--				</span>-->
			<!--			</div>-->
		</div>
	</div>
</template>
<style scoped lang="scss"></style>
