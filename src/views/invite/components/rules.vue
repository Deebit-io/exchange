<script setup lang="ts">
import { useWindowResize } from '@/hooks/useWindowResize'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const { isWeb } = useWindowResize()
</script>
<template>
	<div v-if="isWeb" class="w-[880px] mx-auto py-20" id="rules">
		<div class="p-10 bg-background-secondary rounded-[24px]">
			<h3 class="text-style-h-3-700 text-text-primary text-center mb-10">
				{{ t('welfareCenter.text20') }}
			</h3>
			<h5 class="text-style-h-5-700 text-text-primary">{{ t('invite.text272') }}</h5>
			<div class="text-style-medium-400 text-text-secondary">
				{{ t('invite.text273') }}
			</div>
			<div class="text-style-medium-400 text-text-secondary mb-10">
				{{ t('invite.text274') }}
			</div>
			<h5 class="text-style-h-5-700 text-text-primary">{{ t('invite.text275') }}</h5>
			<div class="text-style-medium-400 text-text-secondary">
				{{ t('invite.text276') }}
			</div>
			<div class="py-10">
				<div class="border border-border-strong rounded-[8px] mb-10">
					<div class="bg-background-tertiary flex rounded-tl-[8px] rounded-tr-[8px]">
						<div class="w-[33%] py-2.5 px-4 border-r border-b border-border-strong">
							<div class="text-text-primary text-style-medium-700 text-center">
								{{ t('invite.text277') }}
							</div>
						</div>
						<div class="w-[33%] py-2.5 px-4 border-r border-border-strong border-b">
							<div class="text-text-primary text-style-medium-700 text-center">
								{{ t('invite.text278') }}
							</div>
						</div>
						<div class="w-[34%] py-2.5 px-4 border-b border-border-strong">
							<div class="text-text-primary text-style-body-400 text-center">
								{{ t('invite.text279') }}
							</div>
						</div>
					</div>
					<div>
						<div class="flex">
							<div class="w-[33%] py-2.5 px-4 border-b border-r border-border-strong">
								<div class="text-style-medium-400 text-center">{{ t('invite.text280') }}</div>
							</div>
							<div class="w-[33%] py-2.5 px-4 border-b border-r border-border-strong">
								<div class="text-style-medium-400 text-center">{{ t('invite.text281') }}</div>
							</div>
							<div class="w-[34%] py-2.5 px-4 border-b border-border-strong">
								<div class="text-style-medium-400 text-center">{{ t('invite.text279') }}</div>
							</div>
						</div>
						<div class="flex">
							<div class="w-[33%] py-2.5 px-4 border-b border-r border-border-strong">
								<div class="text-style-medium-400 text-center">{{ t('invite.text282') }}</div>
							</div>
							<div class="w-[33%] py-2.5 px-4 border-b border-r border-border-strong">
								<div class="text-style-medium-400 text-center">{{ t('invite.text283') }}</div>
							</div>
							<div class="w-[34%] py-2.5 px-4 border-b border-border-strong">
								<div class="text-style-medium-400 text-center">{{ t('invite.text284') }}</div>
							</div>
						</div>
						<div class="flex">
							<div class="w-[33%] py-2.5 px-4 border-b border-r border-border-strong">
								<div class="text-style-medium-400 text-center">{{ t('invite.text285') }}</div>
							</div>
							<div class="w-[33%] py-2.5 px-4 border-b border-r border-border-strong">
								<div class="text-style-medium-400 text-center">{{ t('invite.text286') }}</div>
							</div>
							<div class="w-[34%] py-2.5 px-4 border-b border-border-strong">
								<div class="text-style-medium-400 text-center">{{ t('invite.text287') }}</div>
							</div>
						</div>
						<div class="flex">
							<div class="w-[33%] py-2.5 px-4 border-r border-border-strong">
								<div class="text-style-medium-400 text-center">{{ t('invite.text288') }}</div>
							</div>
							<div class="w-[33%] py-2.5 px-4 border-r border-border-strong">
								<div class="text-style-medium-400 text-center">{{ t('invite.text289') }}</div>
							</div>
							<div class="w-[34%] py-2.5 px-4 border-border-strong">
								<div class="text-style-medium-400 text-center">{{ t('invite.text290') }}</div>
							</div>
						</div>
					</div>
				</div>
				<h5 class="text-style-h-5-700 text-text-primary">{{ t('invite.text291') }}</h5>
				<div class="text-style-medium-400 text-text-secondary">{{ t('invite.text292') }}</div>
			</div>
		</div>
	</div>
	<div v-else class="px-4 py-10 bg-background-secondary" id="rules">
		<h3 class="text-style-h-3-700 text-text-primary text-center mb-8">
			{{ t('welfareCenter.text20') }}
		</h3>
		<h5 class="text-style-h-5-700 text-text-primary mb-2">{{ t('invite.text272') }}</h5>
		<div class="text-style-medium-400 text-text-secondary mb-2">
			{{ t('invite.text273') }}
		</div>
		<div class="text-style-medium-400 text-text-secondary mb-8">
			{{ t('invite.text274') }}
		</div>
		<h5 class="text-style-h-5-700 text-text-primary">{{ t('invite.text275') }}</h5>
		<div class="text-style-medium-400 text-text-secondary py-2">
			{{ t('invite.text276') }}
		</div>
		<div class="pb-8">
			<div class="py-2 border-b border-border-subtle">
				<div class="flex items-center">
					<div class="text-style-medium-400 text-text-primary w-[50%]">
						{{ t('invite.text277') }}
					</div>
					<div class="text-style-medium-700">{{ t('invite.text280') }}</div>
				</div>
				<div class="flex items-center py-1">
					<div class="text-style-medium-400 text-text-primary w-[50%]">
						{{ t('invite.text278') }}
					</div>
					<div class="text-style-medium-400">{{ t('invite.text281') }}</div>
				</div>
				<div class="flex items-center">
					<div class="text-style-medium-400 text-text-primary w-[50%]">
						{{ t('invite.text293') }}
					</div>
					<div class="text-style-medium-400">{{ t('invite.text279') }}</div>
				</div>
			</div>
			<div class="py-2 border-b border-border-subtle">
				<div class="flex items-center">
					<div class="text-style-medium-400 text-text-primary w-[50%]">
						{{ t('invite.text277') }}
					</div>
					<div class="text-style-medium-700">{{ t('invite.text282') }}</div>
				</div>
				<div class="flex items-center py-1">
					<div class="text-style-medium-400 text-text-primary w-[50%]">
						{{ t('invite.text278') }}
					</div>
					<div class="text-style-medium-400">{{ t('invite.text283') }}</div>
				</div>
				<div class="flex items-center">
					<div class="text-style-medium-400 text-text-primary w-[50%]">
						{{ t('invite.text293') }}
					</div>
					<div class="text-style-medium-400">{{ t('invite.text284') }}</div>
				</div>
			</div>
			<div class="py-2 border-b border-border-subtle">
				<div class="flex items-center">
					<div class="text-style-medium-400 text-text-primary w-[50%]">
						{{ t('invite.text277') }}
					</div>
					<div class="text-style-medium-700">{{ t('invite.text285') }}</div>
				</div>
				<div class="flex items-center py-1">
					<div class="text-style-medium-400 text-text-primary w-[50%]">
						{{ t('invite.text278') }}
					</div>
					<div class="text-style-medium-400">{{ t('invite.text286') }}</div>
				</div>
				<div class="flex items-center">
					<div class="text-style-medium-400 text-text-primary w-[50%]">
						{{ t('invite.text293') }}
					</div>
					<div class="text-style-medium-400">{{ t('invite.text287') }}</div>
				</div>
			</div>
			<div class="py-2 border-b border-border-subtle">
				<div class="flex items-center">
					<div class="text-style-medium-400 text-text-primary w-[50%]">
						{{ t('invite.text277') }}
					</div>
					<div class="text-style-medium-700">{{ t('invite.text288') }}</div>
				</div>
				<div class="flex items-center py-1">
					<div class="text-style-medium-400 text-text-primary w-[50%]">
						{{ t('invite.text278') }}
					</div>
					<div class="text-style-medium-400">{{ t('invite.text289') }}</div>
				</div>
				<div class="flex items-center">
					<div class="text-style-medium-400 text-text-primary w-[50%]">
						{{ t('invite.text293') }}
					</div>
					<div class="text-style-medium-400">{{ t('invite.text290') }}</div>
				</div>
			</div>
		</div>
		<h5 class="text-style-h-5-700 text-text-primary">{{ t('invite.text291') }}</h5>
		<div class="text-style-medium-400 text-text-secondary">{{ t('invite.text291') }}</div>
	</div>
</template>
