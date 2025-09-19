<script lang="ts" setup>
import { ref, onMounted } from 'vue'
import { videoConfigList } from '@/api/home'
const info = ref({})
// 视频查询接口
const getVideoConfigList = () => {
	videoConfigList({ type: 'PC', optType: 0, status: 1 }).then((res) => {
		if (res && res.videoConfigList && res.videoConfigList.length) {
			info.value = res.videoConfigList[0]
		}
	})
}
onMounted(() => {
	getVideoConfigList()
})
</script>
<template>
	<div class="h-[636px] bg-always-black text-always-white w-full relative overflow-hidden">
		<div class="w-[800px] mx-auto">
			<h1 class="pt-[120px] text-style-large-700">{{ $t(`about.text1`) }}</h1>
			<div class="mt-10 text-style-body-500 text-center">
				{{ $t(`about.text2`) }}
			</div>
		</div>
	</div>
</template>
<style lang="scss" scoped></style>
