<script lang="ts" setup>
import { getBlog } from '@/api'
import { useI18n } from 'vue-i18n'
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { useWindowResize } from '@/hooks/useWindowResize'
const { isWeb } = useWindowResize()
const route = useRoute()
const { t } = useI18n()
const detail = ref<any>({})
const getBlogDetail = async () => {
	const id = route.params.id
	if (!id) return
	detail.value.enTitle = route.query.enTitle
	const res = await getBlog({ id })
	detail.value = {
		...res,
		...detail.value
	}
}
getBlogDetail()
</script>
<template>
	<div :class="isWeb ? 'web-container' : 'px-4'">
		<div class="pt-6">
			<n-breadcrumb>
				<n-breadcrumb-item :href="`/wiki?initial=${route.query?.initial}`">
					<p class="text-style-medium-400 text-text-tertiary">
						{{ t('wiki.text5') }}
					</p>
					<!-- <template #separator>
						<base-icon name="arrow" :size="16"></base-icon>
					</template> -->
				</n-breadcrumb-item>
				<n-breadcrumb-item>
					<p
						class="text-style-medium-400 text-text-primary truncate"
						:class="isWeb ? 'max-w-[250px]' : 'max-w-[150px] '">
						{{ detail.enTitle }}
					</p>
				</n-breadcrumb-item>
			</n-breadcrumb>
		</div>
		<div :class="isWeb ? 'py-10' : 'py-6'">
			<div :class="isWeb ? 'text-style-large-2-700' : 'text-style-h-4-700'">
				{{ detail.enTitle }}({{ detail.title || '--' }})
			</div>
		</div>
		<div class="mb-20 dynamic-content">
			<div class="text-style-body-400" v-html="detail.content"></div>
		</div>
	</div>
</template>
<style scoped lang="scss">
.dynamic-content {
	:deep(*) {
		background: transparent !important;
	}
	:deep(span) {
		color: var(--color-text-primary) !important;
	}
	:deep(a) {
		color: var(--color-link-default) !important;
	}
}
</style>
