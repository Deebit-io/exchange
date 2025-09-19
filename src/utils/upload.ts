import { uploadImg } from '@/api/settings'
import type { AxiosProgressEvent } from 'axios'
import { uploadFileInfo } from '@/api/common.ts'

export enum IFileUploadTypeEnum {
	Avatar, // 头像
	IDInformation, // 身份信息
	FeedBack // 身份信息
}

export interface IFileUploadConfig {
	type: IFileUploadTypeEnum
	mediaType?: string
	fileExtension?: string
	processFn?: (processEvent: AxiosProgressEvent) => null
	contentType?: string
}
export interface UploadFileInfo {
	id: string // 文件 id，需要唯一。请注意不要修改它，如果你需要保存一些对应的数据，可以建立一个 Map 对象来保存
	name: string // 文件名
	status: 'pending' | 'uploading' | 'error' | 'finished' | 'removed' // 上传的状态
	batchId?: string | null // 上传批次的 id，在同一次上传被选择的文件会拥有一样的 batchId
	file?: File | null // 文件对应的浏览器 File 对象
	fullPath?: string | null // 上传文件的相对路径
	percentage?: number | null // 文件上传进度百分比，在 uploading 状态下生效
	thumbnailUrl?: string | null // 缩略图 URL
	type?: string | null // MIME 类型
	url?: string | null // 文件下载 URL
}
export interface UploadFileResult {
	base_image_url: string
	filename: string
	filenameStr: string
}
// export const fileUpload = async (file: File, config: IFileUploadConfig): Promise<string> => {
//   if (Object.prototype.toString.call(file) !== '[object File]') {
//     throw new Error('file type error')
//   }
//   const { type, mediaType = '', fileExtension = '', contentType = '' } = config
//   // 获取上传地址
//   const fileOssUrlRes = await getFileOssUrl({ type, mediaType, fileExtension })
//   let fileOssUrl = ''
//   if (fileOssUrlRes.url) {
//     // 使用上传地址 强制指定内容类型
//     await putFileToOssUrl(fileOssUrlRes.url, file, {
//       headers: { 'Content-Type': contentType || 'image/jpeg', 'Upload-Request': '1' },
//       onUploadProgress: (progressEvent) => {
//         config.processFn && config.processFn(progressEvent)
//       }
//     })
//     // 获取 oss 文件地址
//     fileOssUrl = fileOssUrlRes.url.split('?')[0]
//   }

//   return fileOssUrl
// }
export const fileToBase64 = (file: File) => {
	return new Promise((resolve, reject) => {
		const reader = new FileReader()
		reader.readAsDataURL(file)
		reader.onload = () => {
			const base64String = reader.result.split(',')[1]
			resolve(base64String)
		}
		reader.onerror = (error) => reject(error)
	})
}
export const fileUpload = async (file: object): Promise<string> => {
	// if (Object.prototype.toString.call(file) !== '[object File]') {
	//   throw new Error('file type error')
	// }
	try {
		const fileBase64 = await fileToBase64(file.file)
		const result = await uploadImg({ imageData: fileBase64 })
		if (result) {
			return result
		} else {
			throw new Error('上传失败')
		}
	} catch (error) {
		console.error('文件上传出错:', error)
		throw error
	}
}

/**
 *
 * topics：社区
 * user：头像
 * realName：实名认证
 * feedback：问题反馈
 * */

export const fileUploadStream = async (file: File, bizType: string) => {
	const formData = new FormData()
	formData.append('file', file)
	formData.append('bizType', bizType)
	const res = await uploadFileInfo(formData)
	return res.base_image_url + res.filenameStr
}
