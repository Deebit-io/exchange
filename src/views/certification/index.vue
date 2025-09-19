<script lang="ts" setup>
import HomeTop from './components/home-top.vue'
import ReserveRatio from './components/reserve-ratio.vue'
import ProofReserve from './components/proof-reserve.vue'
import Commitment from './components/commitment.vue'
import MerkleTree from './components/merkle-tree.vue'
import { useConnectAppStore } from '@/store/modules/connect-app/connect-app-store.ts'
const connectAppStore = useConnectAppStore()
connectAppStore.injectWindowFn()
</script>
<template>
	<div>
		<HomeTop />
		<ReserveRatio />
		<ProofReserve />
		<Commitment />
		<MerkleTree />
	</div>
</template>
