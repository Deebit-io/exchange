<script lang="ts" setup>
import { onClickOutside } from '@vueuse/core'
import PlaceholderAvatar from '@/assets/icon/header/trader-placeholder-avatar-icon.svg'
import UploadLoadingIcon from '@/assets/img/community/uoload-loading-icon.png'
import BaseIcon from '@/components/base/icon/index.vue'
import BaseButton from '@/components/base/button/index.vue'
import BaseDropdown from '@/components/base/dropdown/index.vue'
import BaseEmpty from '@/components/base/empty/index.vue'
import CommunityVote from './components/community-vote.vue'
import CommunityTendency from './components/community-tendency.vue'
import { message } from '@/utils/customNavieComponent.ts'
import { formatDate } from '@/utils/index'
import { standardShowSymbol } from '@/utils/futures'
import Avatar from '@/components/common/avatar.vue'
import { useUserStore } from '@/store/modules/user'
import {
	communityPublishPostItemAdd,
	communityPublishPostItemByScheduledTime,
	focusList
} from '@/api/comunity.ts'
import { useMarketStore } from '@/store/modules/market'
import { ref, watch, computed, onMounted, reactive } from 'vue'
import { useWindowResize } from '@/hooks/useWindowResize'
import { useI18n } from 'vue-i18n'
import ProsemirrorEditor from '@/views/community/community-publish/components/prosemirror-editor/prosemirror-editor.vue'
import { deleteTradeSymbolNode } from '@/views/community/community-publish/components/prosemirror-editor/editor.ts'
import { IPublishPostMediaEnum } from '@/enums'
import { fileUploadStream } from '@/utils/upload.ts'
import CommunityQuote from '@/views/community/community-publish/components/community-quote.vue'
import { useCommunityStore } from '@/store/modules/community'
import signSuccess from './signSuccess.vue'
import bus from '@/utils/event-bus.ts'

const userStore = useUserStore()
const marketStore = useMarketStore()
const communityStore = useCommunityStore()
const { isWeb, isPh, isPd } = useWindowResize()
const { t } = useI18n()
const imagesTypeArr = ['image/gif', 'image/jpeg', 'image/png', 'image/jpg']

const limitImgSize = 30 * 1024 * 1024 // 图片限制30MB
const limitVideoSize = 100 * 1024 * 1024 // 视频限制100MB

const videoTypesArr = ['video/mp4', 'video/MOV']
const picUploadRef = ref()
const communityPublish = ref(HTMLElement)
const videoUploadRef = ref()
let startNum = 1
const state = reactive({
	postInfo: {
		topicContent: '',
		coverInfo: {},
		topicTitle: '',
		videoList: [],
		type: IPublishPostMediaEnum.pic,
		picList: []
	},
	originFileList: [] as any,
	selectErrorFlag: false,
	uploadFileList: [],
	hasChangeFileListFlag: false,
	postItemErrorFlag: false,
	postingFlag: false,
	currentRate: 0,
	editPostDetailInfo: {},
	loadingShow: false,
	bg: 'bg-function-brand',
	pression: 0
})
const searchValue = ref('')
const symbol = ref('')
const userFocusShow = ref(false)
const userFocusTarget = ref(null)
const focusTop = ref(0)
const focusLeft = ref(0)
const userFocusList = ref([])
const content = ref('') // 内容
const contentHtml = ref('') // 渲染的内容
const direction = ref('') // 方向
const vote = ref(false) // 是否开启投票
const communityVoteRef = ref()
const symbolShow = ref(false)
const symbolList = ref<any>([])
const timestamp = ref()
const showPopover = ref(false)
const prosemirrorEditorRef = ref()
const bizType = 'topics'
const props = defineProps({
	bodyCss: {
		type: String,
		default: ''
	},
	isPhDrawer: {
		type: Boolean,
		default: false
	},
	isModal: {
		type: Boolean,
		default: false
	},
	topic: {
		type: String,
		default: ''
	},
	editEmpty: {
		type: Boolean,
		default: false
	},
	isImmediately: {
		type: Boolean, // 是否立即更新
		default: false
	}
})
const emits = defineEmits(['loadingStart', 'loadingError', 'loadingFinish', 'close'])
function smoothIncrease(n, m, t, callback) {
	const increment = (m - n) / (t / 16) // 每帧增加的量
	const startTime = performance.now()

	function update() {
		const elapsedTime = performance.now() - startTime
		const currentValue = Math.min(m, n + increment * (elapsedTime / 16)) // 计算当前值

		if (callback) {
			callback(currentValue) // 返回更新后的值
		}

		if (currentValue < m) {
			requestAnimationFrame(update) // 下一帧继续更新
		}
	}

	requestAnimationFrame(update)
}
const loadingStart = () => {
	smoothIncrease(state.pression, 70, 500, (n) => {
		state.pression = n
	})
}
const loadingFinish = () => {
	smoothIncrease(state.pression, 100, 1000, (n) => {
		state.pression = n
	})
}
const loadingError = () => {
	state.bg = 'bg-function-sell'
	smoothIncrease(state.pression, 100, 1000, (n) => {
		state.pression = n
	})
}
const symbolOptions = computed(() => {
	let arr = <any>[]
	marketStore.perpetualContractList.forEach((item: any) => {
		if (!symbolList.value.map((x) => x.symbol).includes(item.symbol)) {
			arr.push({
				id: item.id,
				text: standardShowSymbol(item),
				remark: 'USDT-M',
				symbol: item.symbol,
				contractType: item.contractType
			})
		}
	})
	if (searchValue.value) {
		const reg = new RegExp(searchValue.value, 'gim')
		arr = arr.filter((item: any) => item.text.match(reg))
	}
	arr = arr.length > 15 ? arr.slice(0, 15) : arr

	return arr
})
watch(
	() => content.value,
	(val) => {
		if (val) {
			const newChar = val[val.length - 1]
			if (newChar === '@') {
				userFocusShow.value = true
			}
		}
		processCommentContent()
	}
)
// 修改趋势
const directionChange = (data: string) => {
	direction.value = direction.value === data ? '' : data
}
// 修改是否投票
const voteChange = (data: boolean) => {
	vote.value = data
}
const onSearch = (value: any) => {
	searchValue.value = value
}
const onSelect = (value: any) => {
	if (symbolList.value.length < 3) {
		symbolList.value.push(value)
	}
	symbol.value = ''
	// 暂时去掉symbol
	if (value.symbol) {
		console.log(value, '-----value')
		prosemirrorEditorRef.value.insertTradeSymbolNode(value)
	}
}
// 删除趋势图
const delTendencyItem = (symbol: string) => {
	symbolList.value.forEach((item: any, index: number) => {
		if (item.symbol === symbol) {
			symbolList.value.splice(index, 1)
			deleteTradeSymbolNode(item.id)
		}
	})
}
const timestampConfirm = (data: any) => {
	timestamp.value = data
	showPopover.value = false
}
const defaultTime = computed(() => {
	const date = new Date(new Date().getTime() + 30 * 60000)
	return date.getHours() + ':' + date.getMinutes() + ':' + date.getSeconds()
})
// watch(showPopover, (val) => {
// 	if (val) {
// 		timestamp.value = new Date(new Date().getTime() + 30 * 60000)
// 	}
// })
const dateDisabled = (date: any) => {
	const currentDate = new Date()
	// 计算半小时后的时间
	const halfHourLater = new Date(currentDate.getTime() + 30 * 60000 - 24 * 60 * 60000)
	// 计算七天后的时间
	const sevenDaysLater = new Date(currentDate.getTime() + 7 * 24 * 60 * 60000)
	return date < halfHourLater || date > sevenDaysLater
}
const timeDisabled = (date: any) => {
	const currentDate = new Date().getTime() + 30 * 60000
	return {
		isHourDisabled: (hour: number) => {
			const currentHour = new Date(currentDate).getHours()
			return date <= currentDate && hour < currentHour
		},
		isMinuteDisabled: (min: number) => {
			const currentMin = new Date(currentDate).getMinutes()
			return date <= currentDate && min < currentMin
		},
		isSecondDisabled: (sec: number) => {
			const currentSec = new Date(currentDate).getSeconds() - 10
			return date <= currentDate && sec < currentSec
		}
	}
}
const handleFileSelect = (e: any) => {
	if (
		imagesTypeArr.includes(e.target.files[0]?.type) &&
		videoTypesArr.includes(state.originFileList?.[0]?.file?.type)
	) {
		handleUploadErrorFile()
		return
	}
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
					console.log(video.duration)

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
			// 		console.log(123);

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
const handleDelPostPic = (e: any) => {
	state.uploadFileList = state.uploadFileList.filter((x: any) => x.idx !== e.idx)
	state.originFileList = state.originFileList.filter((x: any) => x.idx !== e.idx)
	handleClearFileInputValue()
}
const handleUploadErrorFile = () => {
	message.error(t(`community.text19`))
	picUploadRef.value.value = ''
	videoUploadRef.value.value = ''
}
const handleClearFileInputValue = () => {
	if (picUploadRef.value) {
		state.hasChangeFileListFlag = true
		// 删除后清除已经选择的文件
		picUploadRef.value.value = ''
	}
}
const genIndexNum = () => {
	return (startNum += 1)
}
onClickOutside(userFocusTarget, () => {
	userFocusShow.value = false
})
// 选择@人
const userFocusChoose = (item: any) => {
	console.log(item)
	content.value += `[${item.nickName}|${item.uid}]`
	userFocusShow.value = false
}
// 获取关注的人列表
const getFocusList = async () => {
	console.log(userStore.traderInfo?.id, 'userStore.traderInfo?.id')
	if (!userStore.traderInfo?.id) return
	const res = await focusList({ uid: userStore.traderInfo?.id, isKol: '' })
	userFocusList.value = res
}
onMounted(async () => {
	userStore.isLogin && getFocusList()
})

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
				canvas.toBlob(async (blob) => {
					if (state.originFileList[0]?.file.name) {
						const nameArr = state.originFileList[0]?.file.name.split('.')
						if (nameArr.length) {
							nameArr.pop()
							const file = new File([blob], `${nameArr.join('')}.png`, {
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

const processCommentContent = () => {
	const contentList = []
	const data = content.value
	// 用于匹配 [@ 和 ] 之间的内容
	// [@frank | 1] 你好啊实际 [@edward | 1] 你好你好[@peyton | 1]
	// [@asdasd | 888888]
	const urlRegex = /(?<=\[).+?(?=\])/g
	const listString = data.split(urlRegex)
	console.log(listString, 'listString')
	const listUrl = []
	const matches = data.matchAll(urlRegex)
	for (const match of matches) {
		console.log(match, match[0])
		listUrl.push(match[0])
	}
	for (let i = 0; i < listString.length; i++) {
		contentList.push({ name: listString[i], id: '' })
		if (i !== listString.length - 1) {
			const [name, id] = listUrl[i].split('|')
			contentList.push({ name, id })
		}
	}
	let text = ''
	console.log(contentList)
	for (let i = 0; i < contentList.length; i++) {
		console.log(i % 2 === 1, contentList[i])
		text += contentList[i].name
		text = text.replace(
			`@[${contentList[i].name}`,
			`<a href="/trader-detail/${contentList[i].id}/overview" style="color:var(--color-link-default)">@${contentList[i].name}</a>`
		)
		text = text.replace('</a>]', '</a>')
	}
	contentHtml.value = text
}

// title
const title = computed(() => state.postInfo.topicTitle)
const topicContent = computed(() => state.postInfo.topicContent)

// 监听内容输入
const handleContentInput = (value: string) => {
	state.postInfo.topicContent = value
}

// 发帖按钮限制
const postDisabled = computed(() => {
	if (
		title.value.length < 3 ||
		title.value.length > 100 ||
		topicContent.value.length < 10 ||
		topicContent.value.length > 4000
	) {
		return true
	}
	return false
})

const postLoading = ref(false)

const handlePostItem = async () => {
	if (postLoading.value) {
		return
	}
	postLoading.value = true
	loadingStart()
	try {
		let params = {
			type: state.postInfo.type,
			topicTitle: state.postInfo.topicTitle,
			topicContent: prosemirrorEditorRef.value.serializationEditorContent()
		}

		// 判断是不是有视频
		state.uploadFileList.forEach((file) => {
			if (videoTypesArr.includes(file.file.type)) {
				params.type = IPublishPostMediaEnum.video
			}
		})
		const mediaUrlArr = []
		if (state.uploadFileList.length) {
			if (params.type === IPublishPostMediaEnum.pic) {
				// 上传图片
				for (const file of state.uploadFileList) {
					if (file.file.size) {
						const url = await fileUploadStream(file.file, bizType)
						mediaUrlArr.push(url)
						state.currentRate = (mediaUrlArr.length / state.uploadFileList.length) * 100
					} else {
						mediaUrlArr.push(file.url)
					}
				}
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

				params.picList = JSON.stringify(state.postInfo.picList)
			} else {
				// 处理视频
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

				mediaUrlArr.push(url)

				params.coverInfo = JSON.stringify(state.postInfo.coverInfo)
				params.videoList = JSON.stringify(state.postInfo.videoList)
			}
		}

		// 看涨跌
		if (direction.value) {
			if (direction.value === 'up') {
				params.trendDirection = 'BULLISH'
			} else {
				params.trendDirection = 'BEARISH'
			}
		}

		// 投票期限
		if (communityVoteRef.value) {
			params.votingOptionList = communityVoteRef.value.voteList.map((x) => x.value)
			params.votingDeadline = communityVoteRef.value.time.curTime
		}

		// 币种列表
		if (symbolList.value.length) {
			params.symbolList = symbolList.value.map((x) => x.symbol)
		}

		// 引用帖子

		if (communityStore.state.quoteTopic.topicNo) {
			params.quoteTopicId = communityStore.state.quoteTopic.id
		}
		if (timestamp.value && new Date().getTime() > new Date(timestamp.value).getTime()) {
			// 定时发布
			message.error(t('community.text318'))
			return
		}
		let res = {}
		// 定时发布时间
		if (timestamp.value && new Date().getTime() <= new Date(timestamp.value).getTime()) {
			// 定时发布
			res = await communityPublishPostItemByScheduledTime({
				...params,
				postTime: formatDate(timestamp.value, 'YYYY-MM-DD HH:mm:ss', true)
			})
		} else {
			if (props.isImmediately) {
				communityStore.state.forceRefresh = false
			}
			res = await communityPublishPostItemAdd(params)
		}
		communityStore.setQuoteTopic({})
		initPublishState()
		message.success(t('community.text16'))
		setTimeout(() => {
			bus.emit('refreshUserData')
		}, 1000)
		emits('close')
		postLoading.value = false
		loadingFinish()
		communityStore.state.forceRefresh = true
	} catch (error) {
		if (error.code !== '0') {
			message.error(error.msg)
		}
		postLoading.value = false
		loadingError()
	}
}
const closeModal = () => {
	initPublishState()
	emits('close')
}
const initPublishState = () => {
	state.postInfo.topicTitle = ''
	state.postInfo.topicContent = ''
	state.uploadFileList = []
	state.originFileList = []
	symbolList.value = []
	direction.value = ''
	timestamp.value = ''
	vote.value = false
	prosemirrorEditorRef.value.emptyProsemirrorEditor()
}

// 标题输入框
const topicTitleRef = ref()
watch(
	() => communityStore.state.titleFocus,
	() => {
		if (communityStore.state.titleFocus) {
			topicTitleRef.value.focus()
		}
	}
)

const drawerChange = () => {
	emits('close')
}
</script>
<template>
	<div ref="communityPublish" class="w-full relative" id="custom-container">
		<!-- <LoadingBar ref="loadingBar"></LoadingBar> -->
		<div v-if="state.pression !== 100" class="absolute top-0 w-full h-[2px]">
			<div class="h-full" :class="[state.bg]" :style="{ width: state.pression + '%' }"></div>
		</div>
		<div class="px-6 py-4">
			<!-- 手机版的顶部 取消和发布 -->
			<div v-if="isPhDrawer" class="flex justify-between items-center">
				<div @click="drawerChange" class="text-style-medium-400 text-text-primary">
					{{ t(`pay.text7`) }}
				</div>
				<base-button type="primary" @click="handlePostItem" :disabled="postDisabled" class="ml-6">
					{{ t('community.text21') }}
				</base-button>
			</div>
			<div class="flex items-start">
				<Avatar
					v-if="!isPhDrawer"
					:avatar="userStore.traderInfo.profilePictureUrl || PlaceholderAvatar"
					:avatar-size="40"
					:level-type="userStore.traderInfo?.levelType"
					:level-size="18"></Avatar>
				<div class="flex-1 ml-2">
					<div :class="[props.bodyCss]">
						<n-input
							ref="topicTitleRef"
							style="--n-border: none; --n-padding-left: 0; --n-padding-right: 0"
							maxlength="100"
							minlength="3"
							@blur="() => communityStore.setTitleFocus(false)"
							v-model:value="state.postInfo.topicTitle"
							class="text-style-h-5-400 text-text-primary !bg-transparent outline-none"
							type="textarea"
							:placeholder="t(`community.text18`)"
							size="small"
							:autosize="{
								minRows: 1
							}" />
						<div class="h-[1px] w-full bg-border-gutter my-2"></div>
						<div class="relative">
							<ProsemirrorEditor ref="prosemirrorEditorRef" @update:input="handleContentInput" />
							<div
								ref="userFocusTarget"
								v-show="userFocusShow && isWeb"
								class="fixed h-[280px] w-[340px] z-10 overflow-y-auto border border-border-strong bg-background-secondary rounded"
								:style="{ top: `${focusTop}px`, left: `${focusLeft}px` }">
								<div v-if="userFocusList.length">
									<div
										@click="userFocusChoose(item)"
										class="flex px-4 py-2 items-center cursor-pointer hover:bg-background-tertiary"
										v-for="(item, index) in userFocusList"
										:key="index">
										<img :src="item.pictureUrl" class="w-10 h-10 rounded-full mr-4" />
										<div class="text-style-medium-700 text-text-primary">{{ item.nickName }}</div>
									</div>
								</div>
								<BaseEmpty class="h-[200px]" v-else />
							</div>
						</div>
						<!-- 投票 -->
						<CommunityVote ref="communityVoteRef" v-if="vote" @del="voteChange" />

						<!-- 图片和视频 -->
						<template v-if="imagesTypeArr.includes(state.originFileList[0]?.file.type)">
							<div class="flex flex-wrap justify-between mt-2">
								<div
									class="w-[calc(50%-4px)] mx-[2px] mb-[2px]"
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
												class="absolute p-[5px] bg-background-secondary rounded-full cursor-pointer top-[12px] right-[13px]">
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
								<div class="relative mt-2">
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
						<!-- 币对趋势 -->
						<CommunityTendency
							v-for="item in symbolList"
							:key="item.id"
							:can-route="false"
							:item="item.symbol"
							@delItem="delTendencyItem" />
						<CommunityQuote
							:can-route="false"
							v-if="isModal && communityStore.state.quoteTopic?.topicNo"
							:topic-no="communityStore.state.quoteTopic?.topicNo"
							@close="closeModal" />
						<div class="h-[1px] w-full bg-border-gutter my-2"></div>
						<!-- 功能区域 -->
						<div class="flex justify-between items-center">
							<div class="flex">
								<div class="p-1 mr-4 rounded-full hover:bg-background-secondary relative">
									<base-icon
										:class="vote ? '!cursor-not-allowed' : 'cursor-pointer'"
										name="community/picture"
										:size="20"></base-icon>
									<input
										v-if="!vote"
										type="file"
										multiple="multiple"
										:accept="imagesTypeArr.join()"
										ref="picUploadRef"
										@input="handleFileSelect"
										:style="{ fontSize: '0px' }"
										class="cursor-pointer opacity-0 w-7 h-7 absolute top-0 left-0" />
								</div>
								<div class="p-1 mr-4 rounded-full hover:bg-background-secondary relative">
									<base-icon
										:class="vote ? '!cursor-not-allowed' : 'cursor-pointer'"
										name="community/video"
										:size="20"></base-icon>
									<input
										v-if="!vote"
										:accept="videoTypesArr.join()"
										ref="videoUploadRef"
										@input="handleFileSelect"
										type="file"
										:style="{ fontSize: '0px' }"
										class="opacity-0 w-7 cursor-pointer h-7 absolute top-0 left-0" />
								</div>
								<!-- 预定发布时间 -->
								<n-popover
									trigger="click"
									raw
									:to="false"
									:show-arrow="false"
									:show="showPopover"
									@clickoutside="showPopover = false">
									<template #trigger>
										<div
											class="p-1 cursor-pointer mr-4 rounded-full hover:bg-background-secondary"
											@click="showPopover = !showPopover">
											<base-icon name="community/time" :size="20"></base-icon>
										</div>
									</template>
									<n-date-picker
										v-model:value="timestamp"
										:is-date-disabled="dateDisabled"
										:is-time-disabled="timeDisabled"
										:default-time="defaultTime"
										@confirm="timestampConfirm"
										:actions="['clear', 'confirm']"
										panel
										type="datetime"
										clearable />
								</n-popover>
								<!-- 投票 -->
								<div
									class="p-1 cursor-pointer mr-4 rounded-full hover:bg-background-secondary"
									@click="voteChange(!state.uploadFileList.length)">
									<base-icon
										:class="state.uploadFileList.length ? '!cursor-not-allowed' : ''"
										name="community/vote"
										:size="20"></base-icon>
								</div>
								<base-dropdown
									:search="true"
									@search="onSearch"
									@select="onSelect"
									v-model="symbol"
									v-model:show="symbolShow"
									:options="symbolOptions"
									:disabled="symbolList.length === 3"
									width="260px">
									<div
										class="rounded-full p-1 hover:bg-background-secondary"
										:class="[
											symbolShow ? 'bg-background-secondary' : '',
											symbolList.length !== 3 ? 'cursor-pointer' : 'cursor-not-allowed'
										]">
										<base-icon
											name="community/trend"
											:size="20"
											:class="
												symbolList.length !== 3 ? 'cursor-pointer' : '!cursor-not-allowed'
											"></base-icon>
									</div>
								</base-dropdown>
							</div>
							<div class="flex items-center">
								<!-- 涨跌 -->
								<div
									@click="directionChange('up')"
									:class="[
										direction === 'up'
											? 'bg-function-buy-light-background text-function-buy'
											: 'bg-border-gutter'
									]"
									class="p-1 rounded cursor-pointer mr-1 flex items-center">
									<base-icon
										name="community/up-light"
										:size="16"
										v-if="direction === 'up'"></base-icon>
									<base-icon name="community/up" :size="16" v-else></base-icon>
									<span class="ml-0.5 text-style-small-400" v-if="direction === 'up'">
										{{ t('community.text25') }}
									</span>
								</div>
								<div
									@click="directionChange('down')"
									:class="[
										direction === 'down'
											? 'bg-function-sell-light-background text-function-sell'
											: 'bg-border-gutter'
									]"
									class="p-1 rounded bg-border-gutter cursor-pointer flex items-center">
									<base-icon
										name="community/down-light"
										:size="16"
										v-if="direction === 'down'"></base-icon>
									<base-icon name="community/down" :size="16" v-else></base-icon>
									<span class="ml-0.5 text-style-small-400" v-if="direction === 'down'">
										{{ t('community.text26') }}
									</span>
								</div>
								<base-button
									v-if="!isPhDrawer"
									type="primary"
									@click="handlePostItem"
									:disabled="postDisabled || postLoading"
									class="ml-6 w-[60px] p-[10px]">
									{{ t('community.text21') }}
								</base-button>
							</div>
						</div>
					</div>
				</div>
			</div>
			<!-- 预定发布时间 -->
			<div class="flex mt-2 items-center" v-if="timestamp">
				<base-icon name="community/time" :size="16" class="!cursor-default"></base-icon>
				<div class="text-style-small-400 text-text-secondary ml-1">
					{{ t('community.text30') }} {{ formatDate(timestamp, 'YYYY-MM-DD HH:mm') }}
				</div>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
::placeholder {
	color: var(--color-text-tertiary) !important;
}
:deep(.ql-container.ql-snow) {
	border: none !important;
	min-height: 96px;
	height: auto;
}
:depp(.n-date-panel-actions) {
	display: none !important;
}
</style>
