export type TBlog = {
	id: string
	title: string
	articleTypeId: string
	publisherId: number
	ctime: number
	mtime: number
	lang: string
	fileName: string
	footerFlag: number
	sort: number
	content: string
	articleTypeName: string
	publisher: string
}

export type TTopic = {
	id: string
	title: string
}
