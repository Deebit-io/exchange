import { h, render } from 'vue'
import confirmComponent from './index.vue'

import { app } from '@/main.ts'
const t = app.config.globalProperties.$t

// 模块级别变量，用于存储 close 方法
let closeDialogFunction: () => void

/**
 *
 * @param {*} title 标题
 * @param {*} content 文本
 * @param {*} cancelText 取消按钮文本
 * @param {*} confirmText 确定按钮文本
 * @returns
 */
const _dialog = (
	title: string,
	content: string = '',
	cancelText = t('pay.text7'),
	confirmText = t('copy.txt135'),
	image: string = 'info'
) => {
	return new Promise((resolve, reject) => {
		// 关闭弹层事件
		const close = () => {
			render(null, document.body)
		}

		// 存储 close 方法
		closeDialogFunction = close

		// 取消按钮事件
		const cancelHandler = () => {
			reject(new Error(t('router.txt37')))
		}

		// 确定按钮事件
		const confirmHandler = () => {
			resolve(true)
		}

		// 1. vnode
		const vnode = h(confirmComponent, {
			title,
			content,
			cancelText,
			confirmText,
			image,
			confirmHandler,
			cancelHandler,
			close
		})
		// 2. render
		render(vnode, document.body)
	})
}

const confirm = (
	title: string,
	content: string = '',
	cancelText?: string,
	confirmText?: string
) => {
	return _dialog(title, content, cancelText, confirmText)
}

const success = (
	title: string,
	content: string = '',
	cancelText: string = '',
	confirmText: string = t('community.text15')
) => {
	return _dialog(title, content, cancelText, confirmText, 'success')
}

const error = (title: string, content: string = '') => {
	return _dialog(title, content, '', t('community.text15'), 'error')
}

const dialog = { confirm, success, error }

// 提供一个函数来调用存储的 close 方法
export const closeDialog = () => {
	if (closeDialogFunction) {
		closeDialogFunction()
	}
}

export default dialog
