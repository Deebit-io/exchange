import mitt from 'mitt'
import { IEventBusName } from '@/utils/index.ts'

// 初始化一个 mitt 实例
const emitter = mitt()

// 定义一个空对象用来承载我们的自定义方法
export const bus: IBusInterface = {
	on: emitter.on,
	off: emitter.off,
	emit: emitter.emit
}

// 把你要用到的方法添加到 bus 对象上

export interface IBusInterface {
	on: (name: IEventBusName, listener: () => void) => void
	off: (name: IEventBusName, listener: () => void) => void
	emit: (name: IEventBusName, data?: unknown) => void
}

// 最终是暴露自己定义的 bus
export default bus
