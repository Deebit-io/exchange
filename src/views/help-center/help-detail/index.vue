<template>
	<div class="web:w-[1200px] pdph:w-full web:mx-auto pdph:px-4">
		<div class="web:my-[32px] pdph:my-[24px]">
			<n-breadcrumb>
				<n-breadcrumb-item href="/help-center">
					<p
						class="text-style-body-400 text-text-tertiary"
						:class="!isWeb ? 'truncate max-w-[100px]' : ''">
						{{ t('helpCenter.text001') }}
					</p>
					<template #separator>
						<base-icon name="arrow" :size="16"></base-icon>
					</template>
				</n-breadcrumb-item>
				<n-breadcrumb-item
					:href="
						isHot === 'hot'
							? '/help-list-hot/' + issue.hotArticleTypeId
							: '/help-list/' + issue.publisherId
					">
					<p
						class="text-style-body-400 text-text-tertiary"
						:class="!isWeb ? 'truncate max-w-[100px]' : ''">
						{{ isHot === 'hot' ? t('helpCenter.text004') : t('helpCenter.text005') }}
					</p>
					<template #separator>
						<base-icon name="arrow" :size="16"></base-icon>
					</template>
				</n-breadcrumb-item>
				<n-breadcrumb-item>
					<p
						class="text-style-body-400 text-text-tertiary"
						:class="!isWeb ? 'truncate max-w-[100px]' : ' truncate max-w-[400px]'">
						{{ issue?.title }}
					</p>
					<template #separator>
						<base-icon name="arrow" :size="16"></base-icon>
					</template>
				</n-breadcrumb-item>
			</n-breadcrumb>
		</div>
		<div class="web:w-[960px] mx-auto pb-[200px] min-h-[80vh]">
			<h1 class="text-text-primary" :class="isWeb ? 'text-style-h-1-700' : 'text-style-h-4-700'">
				{{ issue?.title }}
			</h1>
			<div
				class="text-text-secondary py-6 flex items-center"
				:class="isWeb ? 'text-style-medium-400 ' : 'text-style-small-400 '">
				{{ t('helpCenter.text006') }}{{ dateTimeFormat(issue?.ctime) }}
				<div class="w-[1px] h-[16px] bg-border-strong mx-[12px]"></div>
				{{ t('helpCenter.text007') }}{{ dateTimeFormat(issue?.mtime) }}
			</div>
			<div v-html="content" class="help-detail"></div>
		</div>
	</div>
</template>
<script lang="ts" setup>
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import OriginList from '../content/zh-zh.json'
import { useWindowResize } from '@/hooks/useWindowResize'
import { getArticleDetail } from '@/api/home'
import { useI18n } from 'vue-i18n'
import { dateTimeFormat } from '@/utils/date'
import { useAppStore } from '@/store/modules/app/myPagesStore'
const { isWeb } = useWindowResize()
const appStore = useAppStore()
const route = useRoute()
const { t } = useI18n()
const qaId = ref(route.params.id as string)
const typeName = ref(route.query.typeName as string)
const isHot = ref(route.query.type as string)
const issue = ref({})
const qa = ref({})
// const content = computed(() => {
// 	let str = ''
// 	const regex = /helpCenter\.text(\d+)/g
// 	OriginList.forEach((item) => {
// 		item.types[0].questions.forEach((l) => {
// 			if (l.qaId === Number(qaId.value)) {
// 				issue.value = item
// 				qa.value = l
// 				l.contents.forEach((k) => {
// 					str += k.content.replaceAll(regex, (match, number) => {
// 						console.log(number)
// 						return t(match)
// 					})
// 				})
// 			}
// 		})
// 	})
// 	return str
// })
const content = ref()
const getDetailContent = async () => {
	const data = await getArticleDetail({ id: route.params.id, typeName: typeName.value })
	issue.value = data
	content.value = data.content
}
watch([() => appStore.globalLan, () => route.params.id], () => {
	getDetailContent()
})
getDetailContent()
</script>
<style lang="scss" scoped>
@use '@/styles/index';
:deep(.help-detail) {
	ul {
		list-style: disc;
		margin-left: 20px;
		padding: 5px 0;
		li {
			@extend .text-style-medium-400;
			color: var(--color-text-primary);
		}
	}
	ol {
		list-style: decimal;
		margin-left: 20px;
		padding: 5px 0;
		li {
			@extend .text-style-medium-400;
			color: var(--color-text-primary);
		}
	}
	strong {
		@extend .text-style-medium-700;
		color: var(--color-text-primary);
	}
	h1 {
		@extend .text-style-h-4-700;
		color: var(--color-text-primary);
		padding: 12px 0;
		strong {
			@extend .text-style-h-4-700;
		}
	}
	h2 {
		@extend .text-style-h-5-700;
		color: var(--color-text-primary);
		padding: 12px 0;
		strong {
			@extend .text-style-h-5-700;
		}
	}
	h3 {
		@extend .text-style-h-6-700;
		color: var(--color-text-primary);
		padding: 12px 0;
		strong {
			@extend .text-style-h-6-700;
		}
	}
	p {
		@extend .text-style-medium-400;
		color: var(--color-text-primary);
		// 强行让文字变色
		span {
			color: var(--color-text-primary) !important;
		}
		padding: 8px 0;
		span {
			color: var(--color-text-primary) !important;
		}
		strong {
			@extend .text-style-medium-700;
		}
	}
	em {
		font-style: italic !important;
	}
	img {
		border: 1px solid var(--color-border-strong);
		border-radius: 12px;
		margin: 12px 0;
	}
	a {
		color: var(--color-link-default);
	}
	table,
	th,
	td {
		border: 1px solid var(--color-border-strong);
		padding: 4px;
		@extend .text-style-medium-500;
	}
	table {
		border-radius: 4px;
	}
}
:deep(.n-breadcrumb-item__separator) {
	margin: 0 2px !important;
}
</style>
