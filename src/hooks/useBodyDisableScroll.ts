export default function useBodyDisableScroll() {
	const bodyConfig = {
		width: 0,
		height: 0
	}

	const getBodyScrollConfig = () => {
		const { width, height } = document.body.getBoundingClientRect()
		bodyConfig.width = width
		bodyConfig.height = height
		console.log(bodyConfig)
	}

	const disableBodyScroll = () => {
		getBodyScrollConfig()
		document.body.style.height = '100vh'
		document.body.style.width = '100vw'
		document.body.style.overflow = 'hidden'
	}

	const recoverBodyScroll = () => {
		document.body.style.height = `${bodyConfig.height}px`
		document.body.style.height = `${bodyConfig.width}px`
		document.body.style.overflow = 'auto'
	}

	return { disableBodyScroll, recoverBodyScroll }
}
