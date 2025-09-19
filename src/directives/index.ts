import { App } from 'vue'
import permission from './permission'
import todo from './todo'
import lazy from './lazy'
import highlight from './highlight'
import focus from './focus'

export default {
	install(app: App) {
		app.directive('perm', permission)
		app.directive('todo', todo)
		app.directive('lazy', lazy)
		app.directive('highlight', highlight)
		app.directive('focus', focus)
	}
}
