<script lang="ts" setup>
import AboutCeo from './components/about-ceo.vue'
import CompanyStory from './components/company-story.vue'
import EveryOne from './components/every-one.vue'
import CustomerFirst from './components/customer-first.vue'
import JoinUs from './components/join-us.vue'
</script>
<template>
	<div>
		<AboutCeo />
		<CompanyStory />
		<CustomerFirst />
		<EveryOne />
		<JoinUs />
	</div>
</template>
<style lang="scss" scoped>
:deep(.flow-animated) {
	background: linear-gradient(
		48deg,
		#ffc067,
		#f4b37d,
		#e9a592,
		#7ab4d2,
		#33c1e2,
		#287496,
		#1d274a,
		#287496,
		#33c1e2,
		#7ab4d2,
		#e9a592,
		#f4b37d,
		#ffc067
	);
	background-size: 200% 200%;
	animation: animateGlow 4.25s linear infinite;
	background-clip: text;
	-webkit-background-clip: text;
	color: transparent;
}

@keyframes animateGlow {
	0% {
		background-position: 0% 50%;
	}
	100% {
		background-position: 200% 50%;
	}
}
</style>
