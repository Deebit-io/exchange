import { app } from '@/main.ts'
import { customMessage } from '@/utils/setupNavieUi.ts'

export const message = app?.config?.globalProperties[customMessage]
