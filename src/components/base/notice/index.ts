import { h, render } from 'vue'
import noticeComponent from './index.vue'

const _notice = (title: string, type: string) => {
	// 1. vnode
	const vnode = h(noticeComponent, {
		title,
		image: type,
		close
	})
	// 2. render
	render(vnode, document.body)
}

const close = () => {
	render(null, document.body)
}

const success = (title: string) => {
	return _notice(title, 'success')
}

const error = (title: string) => {
	return _notice(title, 'error')
}

const info = (title: string) => {
	return _notice(title, 'info')
}

const warning = (title: string) => {
	return _notice(title, 'warning')
}

const notice = { info, success, error, warning }

export default notice
